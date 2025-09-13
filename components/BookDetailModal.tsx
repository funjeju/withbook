import React, { useRef } from 'react';
import { Book } from '../types';
import ImageWithFallback from './ImageWithFallback';

interface BookDetailModalProps {
  book: Book;
  onClose: () => void;
  onStartProject: (book: Book) => void;
}

const BookDetailModal: React.FC<BookDetailModalProps> = ({ book, onClose, onStartProject }) => {
  const isMouseDownOnBackdrop = useRef(false);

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

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" onMouseDown={handleMouseDown} onMouseUp={handleMouseUp}>
      <div 
        className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col md:flex-row overflow-hidden"
      >
        <div className="w-full md:w-1/3 flex-shrink-0 bg-slate-100">
          <ImageWithFallback 
            src={book.coverImageUrl} 
            alt={`${book.title} 표지`}
            className="w-full h-full object-cover"
            bookTitle={book.title}
            author={book.author}
          />
        </div>
        <div className="w-full md:w-2/3 p-6 md:p-8 flex flex-col overflow-y-auto">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-3xl font-bold text-slate-800">{book.title}</h2>
              <p className="text-lg text-slate-500 mt-1">{book.author}</p>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-2xl">&times;</button>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {book.keywords.map((keyword, index) => (
              <span key={index} className="bg-slate-100 text-slate-600 text-xs font-semibold px-2.5 py-1 rounded-full">
                {keyword}
              </span>
            ))}
          </div>
          
          <div className="space-y-6 text-slate-700">
            <div>
              <h3 className="text-lg font-bold text-teal-700 border-b-2 border-teal-200 pb-2 mb-3">
                <i className="fa-solid fa-lightbulb mr-2"></i>이 책을 추천하는 이유
              </h3>
              <p className="text-base leading-relaxed">{book.recommendationReason}</p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-teal-700 border-b-2 border-teal-200 pb-2 mb-3">
                <i className="fa-solid fa-puzzle-piece mr-2"></i>온책읽기 활동 연계성 분석
              </h3>
              <p className="text-base leading-relaxed">{book.activitySuitability}</p>
            </div>
          </div>
          
          <div className="mt-auto pt-6 text-right">
            <button 
              onClick={() => onStartProject(book)}
              className="px-6 py-3 bg-teal-600 text-white font-bold rounded-lg shadow-md hover:bg-teal-700 transition-colors duration-200"
            >
              <i className="fa-solid fa-rocket mr-2"></i>이 책으로 온책읽기 시작하기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetailModal;