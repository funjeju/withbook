import React, { useState, useEffect, useRef } from 'react';
import { Activity, PrintSettings } from '../types';

interface PrintSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedActivities: Activity[];
  onConfirm: (settings: PrintSettings) => void;
}

const MarginOption: React.FC<{
  id: string;
  value: 'default' | 'narrow' | 'none';
  label: string;
  checked: 'default' | 'narrow' | 'none';
  setChecked: (value: 'default' | 'narrow' | 'none') => void;
}> = ({ id, value, label, checked, setChecked }) => (
  <label htmlFor={id} className={`w-full text-center p-2 rounded-md cursor-pointer transition-colors text-sm font-semibold ${checked === value ? 'bg-teal-500 text-white' : 'bg-white text-slate-600 hover:bg-slate-200'}`}>
    <input
      type="radio"
      id={id}
      name="margin"
      value={value}
      checked={checked === value}
      onChange={() => setChecked(value)}
      className="sr-only"
    />
    {label}
  </label>
);


const PrintSettingsModal: React.FC<PrintSettingsModalProps> = ({ isOpen, onClose, selectedActivities, onConfirm }) => {
  const [schoolName, setSchoolName] = useState('');
  const [gradeClass, setGradeClass] = useState('5학년 1반');
  const [includeStudentInfo, setIncludeStudentInfo] = useState(true);
  const [includeQrCode, setIncludeQrCode] = useState(true);
  const [margin, setMargin] = useState<'default' | 'narrow' | 'none'>('default');
  const [isLoading, setIsLoading] = useState(false);
  const isMouseDownOnBackdrop = useRef(false);

  useEffect(() => {
    const savedSchoolName = localStorage.getItem('schoolName');
    if (savedSchoolName) {
      setSchoolName(savedSchoolName);
    } else {
      // Placeholder for location-based suggestion
      setSchoolName('자이체 초등학교');
    }
  }, []);

  if (!isOpen) return null;

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      isMouseDownOnBackdrop.current = true;
    }
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget && isMouseDownOnBackdrop.current) {
      onClose();
    }
    isMouseDownOnBackdrop.current = false;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    localStorage.setItem('schoolName', schoolName);
    
    // Simulate PDF generation
    setTimeout(() => {
        onConfirm({ schoolName, gradeClass, includeStudentInfo, includeQrCode, margin });
        setIsLoading(false);
    }, 500);
  };

  const hasQrCompatibleActivity = selectedActivities.some(a => a.type === 'research_mission');

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" onMouseDown={handleMouseDown} onMouseUp={handleMouseUp}>
      <div 
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg"
      >
        <form onSubmit={handleSubmit}>
          <div className="p-6 border-b border-slate-200 flex justify-between items-center">
            <h2 className="text-xl font-bold text-slate-800">인쇄용 학습지 만들기</h2>
            <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-600 text-2xl">&times;</button>
          </div>

          <div className="p-6 space-y-6">
            <p className="text-sm text-gray-600">학습지에 표시될 정보를 입력하고 바로 PDF로 다운로드 받으세요.</p>
            
            <div>
              <p className="block text-sm font-semibold text-slate-700 mb-2">선택된 활동</p>
              <ul className="text-sm text-slate-600 list-disc list-inside">
                {selectedActivities.map(a => <li key={a.type}>{a.name}</li>)}
              </ul>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="schoolName" className="block text-sm font-medium text-slate-700 mb-1">학교/기관명</label>
                <input
                  id="schoolName"
                  type="text"
                  value={schoolName}
                  onChange={e => setSchoolName(e.target.value)}
                  placeholder="예: 제주 자이체 초등학교"
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  required
                />
              </div>
              <div>
                <label htmlFor="gradeClass" className="block text-sm font-medium text-slate-700 mb-1">학년 / 반</label>
                <input
                  id="gradeClass"
                  type="text"
                  value={gradeClass}
                  onChange={e => setGradeClass(e.target.value)}
                  placeholder="예: 5학년 1반"
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>

            <div>
              <p className="block text-sm font-semibold text-slate-700 mb-2">콘텐츠 포함 옵션</p>
              <div className="space-y-2">
                <label className="flex items-center p-3 bg-slate-50 rounded-lg cursor-pointer">
                  <input type="checkbox" checked={includeStudentInfo} onChange={e => setIncludeStudentInfo(e.target.checked)} className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500" />
                  <span className="ml-3 text-sm text-slate-800">학생 정보 기입란 (이름, 번호) 포함</span>
                </label>
                <label className={`flex items-center p-3 bg-slate-50 rounded-lg ${hasQrCompatibleActivity ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'}`}>
                  <input type="checkbox" checked={includeQrCode} onChange={e => setIncludeQrCode(e.target.checked)} disabled={!hasQrCompatibleActivity} className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500" />
                  <span className="ml-3 text-sm text-slate-800">QR 코드 포함 (디지털 연계 활동용)</span>
                </label>
              </div>
            </div>

            <div>
              <p className="block text-sm font-semibold text-slate-700 mb-2">여백 설정</p>
              <div className="grid grid-cols-3 gap-2 rounded-lg bg-slate-100 p-1">
                <MarginOption id="margin-default" value="default" label="기본" checked={margin} setChecked={setMargin} />
                <MarginOption id="margin-narrow" value="narrow" label="좁게" checked={margin} setChecked={setMargin} />
                <MarginOption id="margin-none" value="none" label="없음" checked={margin} setChecked={setMargin} />
              </div>
            </div>

          </div>
          
          <div className="p-6 border-t border-slate-200 bg-slate-50 flex justify-end gap-4">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-white text-slate-700 border border-slate-300 rounded-md hover:bg-slate-50">
              취소
            </button>
            <button type="submit" disabled={isLoading} className="px-4 py-2 bg-teal-600 text-white font-semibold rounded-md hover:bg-teal-700 disabled:bg-slate-400 inline-flex items-center">
              {isLoading && <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></span>}
              {isLoading ? '미리보기 생성 중...' : '미리보기'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PrintSettingsModal;