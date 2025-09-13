import React from 'react';
import { Book, PrintSettings } from '../../types';

interface WorksheetProps {
    book: Book;
    printSettings: PrintSettings;
    data: Record<string, string>;
}

const MindMapWorksheet: React.FC<WorksheetProps> = ({ book, data }) => {
  return (
    <div className="text-gray-800 flex flex-col h-full">
      <h1 className="text-2xl font-bold text-center mb-4">{data.mainTitle}</h1>
      
      <div className="relative flex-grow flex items-center justify-center">
        {/* Free Association Zones */}
        <div className="absolute top-0 left-0 w-40 h-40 border-2 border-dashed border-gray-300 rounded-lg p-2 text-xs text-gray-500">
            이곳에는 그림을 그리거나, 질문을 만들거나, 짧은 문장을 쓰는 등 원하는 모든 방법으로 생각을 표현할 수 있어요.
        </div>
        <div className="absolute top-0 right-0 w-40 h-40 border-2 border-dashed border-gray-300 rounded-lg p-2 text-xs text-gray-500">
            (자유 연상 공간)
        </div>
        <div className="absolute bottom-0 left-0 w-40 h-40 border-2 border-dashed border-gray-300 rounded-lg p-2 text-xs text-gray-500">
            (자유 연상 공간)
        </div>
        <div className="absolute bottom-0 right-0 w-40 h-40 border-2 border-dashed border-gray-300 rounded-lg p-2 text-xs text-gray-500">
            (자유 연상 공간)
        </div>
        
        {/* Central Node */}
        <div className="relative w-48 h-48">
            <div className="absolute inset-0 border-4 border-teal-500 bg-teal-50 rounded-2xl flex flex-col items-center justify-center p-2 text-center">
                <h2 className="text-2xl font-bold text-teal-800">{book.title}</h2>
                <p className="text-xs text-teal-700 mt-1">{book.keywords.slice(0, 5).join(', ')}</p>
            </div>

            {/* Branches and Empty Nodes */}
            {[
                { top: '-top-12', left: 'left-1/2 -translate-x-1/2' },
                { top: 'top-1/2 -translate-y-1/2', right: '-right-28' },
                { bottom: '-bottom-12', left: 'left-1/2 -translate-x-1/2' },
                { top: 'top-1/2 -translate-y-1/2', left: '-left-28' },
                { top: '-top-4', right: '-right-8' },
                { top: '-top-4', left: '-left-8' },
                { bottom: '-bottom-4', right: '-right-8' },
                { bottom: '-bottom-4', left: '-left-8' },
            ].map((pos, i) => (
                <div key={i} className={`absolute w-24 h-16 bg-white border-2 border-gray-300 rounded-full ${pos.top} ${pos.left} ${pos.right} ${pos.bottom}`}></div>
            ))}
        </div>
      </div>

      <footer className="text-center text-sm text-gray-600 mt-4">
        <p>{data.footerText}</p>
      </footer>
    </div>
  );
};

export default MindMapWorksheet;
