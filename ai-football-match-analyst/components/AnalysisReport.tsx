import React from 'react';

interface AnalysisReportProps {
  report: string;
  sources: string[];
}

const AnalysisReport: React.FC<AnalysisReportProps> = ({ report, sources }) => {
    // Replace title-like lines (e.g., "Title:") with h3 tags and newlines for proper HTML rendering
    const formattedReport = report
        .replace(/(^.+?:)/gm, '<h3 class="text-xl font-bold mb-3 mt-6 pb-2 border-b border-gray-600 text-gray-100">$1</h3>')
        .replace(/\\n/g, '<br />');

    return (
        <div id="analysis-report" className="bg-gray-800 p-6 md:p-8 rounded-lg shadow-2xl border border-gray-700 mt-6 animate-fade-in">
            <div className="text-gray-300 leading-relaxed" dangerouslySetInnerHTML={{ __html: formattedReport }} />

            {sources.length > 0 && (
                <div className="mt-8 pt-4 border-t border-gray-700">
                    <h4 className="text-lg font-bold text-gray-100 mb-3">المصادر</h4>
                    <ul className="list-disc list-inside space-y-2">
                        {sources.map((url, i) => (
                            <li key={i}>
                                <a href={url} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline break-all text-sm">
                                    {url}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default AnalysisReport;