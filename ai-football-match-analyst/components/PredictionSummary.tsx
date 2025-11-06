import React from 'react';
import { PredictionSummaryData } from '../types';

const TrophyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-yellow-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L9 9h6l-3-7z"/><path d="M12 22V9"/><path d="M18.39 12.61c-1.56.86-3.48 1.39-5.39 1.39s-3.83-.53-5.39-1.39"/><path d="M9 22h6"/></svg>
);

const GoalIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 00-3.54 19.46"/><path d="M12 2a10 10 0 013.54 19.46"/></svg>
);

const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-purple-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
);

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
);


// FIX: Replaced JSX.Element with React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
const SummaryCard: React.FC<{ icon: React.ReactElement; title: string; value: string }> = ({ icon, title, value }) => (
    <div className="bg-gray-800/70 p-4 rounded-lg flex flex-col items-center justify-center text-center border border-gray-700 shadow-md">
        <div className="mb-2">{icon}</div>
        <h4 className="text-sm font-bold text-gray-400 mb-1">{title}</h4>
        <p className="text-lg font-semibold text-white">{value}</p>
    </div>
);

const PredictionSummary: React.FC<{ summary: PredictionSummaryData }> = ({ summary }) => {
    return (
        <div id="prediction-summary" className="mb-8">
            <h2 className="text-2xl font-bold text-center text-emerald-400 mb-4">ملخص التوقعات</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <SummaryCard icon={<TrophyIcon />} title="الفائز المتوقع" value={summary.winner} />
                <SummaryCard icon={<GoalIcon />} title="إجمالي الأهداف" value={summary.totalGoals} />
                <SummaryCard icon={<ClockIcon />} title="أهداف الشوط الأول" value={summary.firstHalfGoals} />
                <SummaryCard icon={<CheckIcon />} title="كلا الفريقين يسجل" value={summary.bothTeamsToScore} />
            </div>
        </div>
    );
};

export default PredictionSummary;