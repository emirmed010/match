import { GoogleGenAI } from "@google/genai";
import { AnalysisResult } from '../types';

export async function analyzeMatch(teamA: string, teamB: string, league: string): Promise<AnalysisResult> {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY is not set in environment variables.");
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const today = new Date().toLocaleDateString('ar-EG'); 

    const prompt = `
        أنت محلل كرة قدم محترف بخبرة تزيد عن 10 سنوات. مهمتك هي تقديم تحليل فني دقيق لمباراة قادمة بين ${teamA} و ${teamB} في ${league}.
        استخدم بحث جوجل لجمع أحدث البيانات حتى تاريخ اليوم (${today}).

        **تنسيق الإخراج (إلزامي):**
        يجب أن تكون إجابتك بأكملها عبارة عن كائن JSON صالح واحد فقط. لا تقم بتضمين أي نصوص أو تنسيق markdown خارج كائن JSON هذا. يجب الحرص على أن تكون جميع السلاسل النصية داخل JSON مهيأة بشكل صحيح (escaped).

        **هيكل JSON المطلوب:**
        {
          "summary": {
            "winner": "string",
            "totalGoals": "string",
            "firstHalfGoals": "string",
            "bothTeamsToScore": "string"
          },
          "report": "string"
        }

        **محتوى السلسلة النصية "report":**
        - يجب أن تكون قيمة "report" سلسلة نصية واحدة تحتوي على تحليل كامل.
        - استخدم فواصل أسطر "\\n" للفصل بين الفقرات والأقسام.
        - يجب أن تبدأ كل قسم بعنوان واضح متبوعًا بنقطتين، على سبيل المثال "العنوان: تحليل فني...".
        - يجب أن تتضمن الأقسام التالية:
          - العنوان: تحليل فني لمباراة ${teamA} ضد ${teamB}
          - ملخص البيانات: لخص بإيجاز البيانات الرئيسية التي وجدتها.
          - تحليل شامل للمباراة: حلل نقاط القوة والضعف لكل فريق.
          - توقع النتيجة المحتملة: اشرح سبب توقعك للفائز.
          - توقع عدد الأهداف الإجمالي: اشرح سبب توقعك لعدد الأهداف.
          - توقع عدد الأهداف في الشوط الأول: اشرح السبب.
          - احتمالية تسجيل كل فريق: برر توقع "كلا الفريقين يسجل".
          - تأثير الغيابات: اشرح تأثير أي لاعبين غائبين.
          - نصائح تحليلية: من سيضغط؟ من سيستحوذ على الكرة؟
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                tools: [{googleSearch: {}}],
            },
        });
        
        let jsonString = response.text;
        jsonString = jsonString.replace(/^```json\s*/, '').replace(/\s*```$/, '');

        const parsedResult = JSON.parse(jsonString) as { summary: any; report: string };

        const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        const sources: string[] = [];
        if (groundingChunks && groundingChunks.length > 0) {
            const urls = new Set<string>();
            groundingChunks.forEach(chunk => {
                if (chunk.web && chunk.web.uri) {
                    urls.add(chunk.web.uri);
                }
            });
            sources.push(...Array.from(urls));
        }
        
        return { ...parsedResult, sources };
    } catch (error) {
        console.error("Error parsing Gemini response or API call failed:", error);
        throw new Error("حدث خطأ أثناء تحليل البيانات من النموذج. قد تكون الاستجابة غير صالحة.");
    }
}