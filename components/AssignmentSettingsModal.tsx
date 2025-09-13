import React, { useState, useRef } from 'react';
import { Activity } from '../types';

interface AssignmentSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedActivities: Activity[];
  onPostAssignment: (settings: {
    instructions: string;
    dueDate: string;
    dueTime: string;
    sharingOption: 'anonymous' | 'realname' | 'private';
    allowFeedback: boolean;
  }) => void;
}

const AssignmentSettingsModal: React.FC<AssignmentSettingsModalProps> = ({ isOpen, onClose, selectedActivities, onPostAssignment }) => {
  const [instructions, setInstructions] = useState("책의 표지를 꼼꼼히 살펴보고, 여러분의 첫인상을 자유롭게 남겨주세요. 정답은 없으니 편하게 참여하면 됩니다.");
  
  const getDefaultDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 2);
    return date.toISOString().split('T')[0];
  }
  
  const [dueDate, setDueDate] = useState(getDefaultDate());
  const [dueTime, setDueTime] = useState("17:00");
  const [sharingOption, setSharingOption] = useState<'anonymous' | 'realname' | 'private'>('anonymous');
  const [allowFeedback, setAllowFeedback] = useState(true);
  const isMouseDownOnBackdrop = useRef(false);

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

  const handleSubmit = () => {
    if(window.confirm("과제를 게시하면 더 이상 수정할 수 없습니다. 게시하시겠습니까?")){
        onPostAssignment({ instructions, dueDate, dueTime, sharingOption, allowFeedback });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" onMouseDown={handleMouseDown} onMouseUp={handleMouseUp}>
      <div 
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden"
      >
        <div className="p-6 border-b border-slate-200 flex justify-between items-center flex-shrink-0">
          <h2 className="text-xl font-bold text-slate-800">사전 활동 과제 설정</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-2xl">&times;</button>
        </div>
        
        <form className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">선택한 활동 목록</label>
              <ul className="space-y-1 text-slate-600">
                {selectedActivities.map(activity => (
                  <li key={activity.type} className="bg-slate-50 p-2 rounded-md">
                    <i className="fa-solid fa-check-circle text-teal-500 mr-2"></i>{activity.name}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <label htmlFor="instructions" className="block text-sm font-semibold text-slate-700 mb-2">과제 안내</label>
              <textarea
                id="instructions"
                value={instructions}
                onChange={e => setInstructions(e.target.value)}
                rows={4}
                placeholder="학생들에게 안내할 내용을 입력하세요..."
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">제출 마감일</label>
              <div className="flex gap-4">
                <input 
                  type="date"
                  value={dueDate}
                  onChange={e => setDueDate(e.target.value)}
                  className="flex-grow px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
                <input 
                  type="time"
                  value={dueTime}
                  onChange={e => setDueTime(e.target.value)}
                  className="px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">결과물 공유 옵션</label>
              <div className="space-y-2">
                  <RadioOption id="anon" name="sharing" value="anonymous" label="익명으로 공개" checked={sharingOption === 'anonymous'} onChange={setSharingOption} description="자유롭고 솔직한 의견 개진을 유도합니다."/>
                  <RadioOption id="real" name="sharing" value="realname" label="실명으로 공개" checked={sharingOption === 'realname'} onChange={setSharingOption} description="책임감 있는 참여를 유도합니다."/>
                  <RadioOption id="priv" name="sharing" value="private" label="교사에게만 공개" checked={sharingOption === 'private'} onChange={setSharingOption} description="민감한 주제나 개인적인 생각을 다룰 때 사용합니다."/>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">동료 피드백 허용</label>
              <div 
                onClick={() => setAllowFeedback(!allowFeedback)}
                className="flex items-center justify-between p-3 bg-slate-50 rounded-lg cursor-pointer"
              >
                <p className="text-sm text-slate-600">다른 학생의 의견에 '공감' 또는 '댓글'을 남길 수 있도록 허용합니다.</p>
                <div className={`relative w-11 h-6 rounded-full transition-colors ${allowFeedback ? 'bg-teal-500' : 'bg-slate-300'}`}>
                  <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${allowFeedback ? 'transform translate-x-5' : ''}`}></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-6 border-t border-slate-200 bg-slate-50 flex justify-end gap-4 flex-shrink-0">
              <button type="button" onClick={onClose} className="px-4 py-2 bg-white text-slate-700 border border-slate-300 rounded-md hover:bg-slate-50">
                취소
              </button>
              <button type="button" onClick={handleSubmit} className="px-4 py-2 bg-teal-600 text-white font-semibold rounded-md hover:bg-teal-700">
                최종 과제 게시하기
              </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const RadioOption: React.FC<{id: string, name: string, value: any, label: string, checked: boolean, onChange: (value: any) => void, description: string}> = ({id, name, value, label, checked, onChange, description}) => (
    <label htmlFor={id} className="flex items-start p-3 bg-slate-50 rounded-lg cursor-pointer has-[:checked]:bg-teal-50 has-[:checked]:border-teal-300 border border-transparent">
        <input 
            type="radio" 
            id={id} 
            name={name}
            value={value}
            checked={checked}
            onChange={() => onChange(value)}
            className="h-4 w-4 mt-1 border-slate-300 text-teal-600 focus:ring-teal-500"
        />
        <div className="ml-3 text-sm">
            <p className="font-medium text-slate-800">{label}</p>
            <p className="text-slate-500">{description}</p>
        </div>
    </label>
);

export default AssignmentSettingsModal;