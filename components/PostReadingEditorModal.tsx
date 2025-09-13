import React, { useState, useEffect, useRef } from 'react';

interface PostReadingEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData: Record<string, string>;
  onConfirm: (editedData: Record<string, string>) => void;
}

const PostReadingEditorModal: React.FC<PostReadingEditorModalProps> = ({ isOpen, onClose, initialData, onConfirm }) => {
  const [data, setData] = useState(initialData);
  const isMouseDownOnBackdrop = useRef(false);

  useEffect(() => {
    setData(initialData);
  }, [initialData]);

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

  const handleDataChange = (key: string, value: string) => {
    setData(prev => ({ ...prev, [key]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onConfirm(data);
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" onMouseDown={handleMouseDown} onMouseUp={handleMouseUp}>
      <div 
        className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden"
      >
        <div className="p-6 border-b border-slate-200 flex justify-between items-center flex-shrink-0">
          <h2 className="text-xl font-bold text-slate-800">독후 활동 학습지 편집</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-2xl">&times;</button>
        </div>
        
        <form onSubmit={handleSubmit} className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <p className="text-sm text-gray-600 bg-slate-50 p-3 rounded-md">AI가 추천한 학습지 초안입니다. 수업에 맞게 각 항목의 내용을 자유롭게 수정하세요.</p>
            {Object.entries(data).map(([key, value]) => (
              <div key={key}>
                <label htmlFor={key} className="block text-xs font-semibold text-slate-600 capitalize mb-1">
                  {key.replace(/([A-Z])/g, ' $1').replace(/(\d+)/g, ' $1')}
                </label>
                <textarea
                  id={key}
                  value={value}
                  onChange={e => handleDataChange(key, e.target.value)}
                  rows={value.length > 80 ? 3 : 1}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
                />
              </div>
            ))}
          </div>
          
          <div className="p-6 border-t border-slate-200 bg-slate-50 flex justify-end gap-4 flex-shrink-0">
              <button type="button" onClick={onClose} className="px-4 py-2 bg-white text-slate-700 border border-slate-300 rounded-md hover:bg-slate-50">
                취소
              </button>
              <button type="submit" className="px-6 py-2 bg-teal-600 text-white font-semibold rounded-md hover:bg-teal-700">
                수정 완료 및 미리보기<i className="fa-solid fa-arrow-right ml-2"></i>
              </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostReadingEditorModal;