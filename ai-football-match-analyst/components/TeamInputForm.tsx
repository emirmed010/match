
import React from 'react';

type TeamForm = 'ممتازة' | 'جيدة' | 'متوسطة' | 'ضعيفة';

interface TeamData {
  name: string;
  position: string;
  last5Matches: string;
  avgScored: string;
  avgConceded: string;
  absences: string;
  form: string;
}

interface TeamInputFormProps {
  teamLabel: string;
  teamData: TeamData;
  onDataChange: (data: TeamData) => void;
}

const formOptions: TeamForm[] = ['ممتازة', 'جيدة', 'متوسطة', 'ضعيفة'];

const InputField: React.FC<{label: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, placeholder?: string, type?: string}> = ({ label, value, onChange, placeholder, type = 'text' }) => (
    <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
        <input
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
        />
    </div>
);

const TextareaField: React.FC<{label: string, value: string, onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void, placeholder?: string, rows?: number}> = ({ label, value, onChange, placeholder, rows=3 }) => (
    <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
        <textarea
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={rows}
            className="w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
        ></textarea>
    </div>
);


const TeamInputForm: React.FC<TeamInputFormProps> = ({ teamLabel, teamData, onDataChange }) => {
  const handleChange = (field: keyof TeamData, value: string) => {
    onDataChange({ ...teamData, [field]: value });
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700 space-y-4">
      <h3 className="text-xl font-bold text-emerald-400 border-b border-gray-600 pb-2 mb-4">{teamLabel}</h3>
      
      <InputField 
        label="اسم الفريق"
        value={teamData.name}
        onChange={(e) => handleChange('name', e.target.value)}
        placeholder="مثال: ريال مدريد"
      />
      
      <InputField 
        label="الترتيب في الدوري"
        value={teamData.position}
        onChange={(e) => handleChange('position', e.target.value)}
        placeholder="مثال: 1"
        type="number"
      />

      <TextareaField
        label="آخر 5 مباريات (النتيجة والأهداف)"
        value={teamData.last5Matches}
        onChange={(e) => handleChange('last5Matches', e.target.value)}
        placeholder="مثال: فوز 2-1، تعادل 0-0، خسارة 0-3..."
        rows={4}
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField 
          label="متوسط الأهداف المسجلة"
          value={teamData.avgScored}
          onChange={(e) => handleChange('avgScored', e.target.value)}
          placeholder="مثال: 2.5"
          type="number"
        />
        <InputField 
          label="متوسط الأهداف المستقبلة"
          value={teamData.avgConceded}
          onChange={(e) => handleChange('avgConceded', e.target.value)}
          placeholder="مثال: 0.8"
          type="number"
        />
      </div>

      <TextareaField
        label="اللاعبون المصابون أو الغائبون"
        value={teamData.absences}
        onChange={(e) => handleChange('absences', e.target.value)}
        placeholder="مثال: اللاعب أ (إصابة)، اللاعب ب (إيقاف)"
      />

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">مستوى أداء الفريق حاليًا</label>
        <select
          value={teamData.form}
          onChange={(e) => handleChange('form', e.target.value)}
          className="w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
        >
          <option value="">اختر المستوى</option>
          {formOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
      </div>
    </div>
  );
};

export default TeamInputForm;