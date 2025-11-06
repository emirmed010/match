import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import AnalysisReport from './components/AnalysisReport';
import PredictionSummary from './components/PredictionSummary';
import Loader from './components/Loader';
import { analyzeMatch } from './services/geminiService';
import { AnalysisResult } from './types';

const InputField: React.FC<{label: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, placeholder?: string}> = ({ label, value, onChange, placeholder }) => (
    <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
        <input
            type="text"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full bg-gray-800 border border-gray-600 rounded-md shadow-sm py-2.5 px-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
        />
    </div>
);

const App: React.FC = () => {
  const [teamA, setTeamA] = useState('');
  const [teamB, setTeamB] = useState('');
  const [league, setLeague] = useState('');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalysis = useCallback(async () => {
    if (!teamA || !teamB || !league) {
      setError("يرجى إدخال أسماء الفريقين والدوري.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const result = await analyzeMatch(teamA, teamB, league);
      setAnalysisResult(result);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("An unknown error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  }, [teamA, teamB, league]);
  
  const isButtonDisabled = isLoading || !teamA || !teamB || !league;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="container mx-auto p-4 md:p-8 flex-grow">
        <div className="max-w-3xl mx-auto">
            <section className="bg-gray-800/60 p-6 rounded-xl shadow-lg border border-gray-700/50 mb-8 backdrop-blur-sm">
                <h2 className="text-2xl font-bold text-center text-emerald-400 mb-6">حدد بيانات المباراة</h2>
                <div className="space-y-5">
                    <InputField 
                        label="الفريق الأول"
                        value={teamA}
                        onChange={(e) => setTeamA(e.target.value)}
                        placeholder="مثال: ريال مدريد"
                    />
                     <InputField 
                        label="الفريق الثاني"
                        value={teamB}
                        onChange={(e) => setTeamB(e.target.value)}
                        placeholder="مثال: برشلونة"
                    />
                    <InputField 
                        label="الدوري أو البطولة"
                        value={league}
                        onChange={(e) => setLeague(e.target.value)}
                        placeholder="مثال: الدوري الإسباني"
                    />
                </div>
            </section>
            
            <div className="text-center my-8">
              <button
                onClick={handleAnalysis}
                disabled={isButtonDisabled}
                className="px-12 py-4 text-lg font-bold text-white bg-emerald-600 rounded-lg shadow-lg hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-500/50 transform transition-transform duration-200 ease-in-out hover:scale-105 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:scale-100"
              >
                {isLoading ? '...جاري البحث والتحليل' : 'تحليل المباراة'}
              </button>
            </div>

            {error && <div className="text-center bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg my-4 animate-fade-in">{error}</div>}
            
            {isLoading && <Loader />}

            {analysisResult && (
              <div className="animate-fade-in">
                <PredictionSummary summary={analysisResult.summary} />
                <AnalysisReport report={analysisResult.report} sources={analysisResult.sources} />
              </div>
            )}
        </div>
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm mt-auto border-t border-gray-800/50">
        <p>تم التطوير بواسطة Prime.mr</p>
      </footer>
    </div>
  );
};

export default App;