import React, { useState, useRef } from 'react';
import { Book } from '../types';
import { searchAndAnalyzeBook } from '../services/geminiService';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';
import ImageWithFallback from './ImageWithFallback';

interface SpecificBookSearchProps {
  onBookConfirmed: (book: Book) => void;
}

const SpecificBookSearch: React.FC<SpecificBookSearchProps> = ({ onBookConfirmed }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchedBook, setSearchedBook] = useState<Book | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    
    setIsLoading(true);
    setError(null);
    setSearchedBook(null);
    try {
      const book = await searchAndAnalyzeBook(searchTerm);
      setSearchedBook(book);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && searchedBook) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSearchedBook({
          ...searchedBook,
          coverImageUrl: reader.result as string,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-slate-200">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-700 mb-2">정해진 도서로 시작하기</h2>
        <p className="text-slate-500 mb-6">온책읽기를 진행할 도서의 제목을 입력하여 검색하세요.</p>
        <form onSubmit={handleSearch} className="flex items-center gap-4">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="예: 시간을 파는 상점"
            className="flex-grow px-4 py-3 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
            aria-label="Book title search"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? <LoadingSpinner /> : <i className="fa-solid fa-search"></i>}
            <span className="ml-2">검색</span>
          </button>
        </form>
      </div>

      {error && <ErrorMessage message={error} />}

      {isLoading && <p className="text-center mt-8 text-slate-600">AI가 책을 분석하고 있습니다. 잠시만 기다려주세요...</p>}

      {searchedBook && (
        <div className="mt-8 bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-slate-200">
            <h3 className="text-xl font-bold text-slate-700 mb-6 text-center">이 책이 맞나요?</h3>
            <div className="max-w-sm mx-auto bg-slate-50 p-4 rounded-lg border border-slate-200">
                <ImageWithFallback 
                    src={searchedBook.coverImageUrl} 
                    alt={`${searchedBook.title} 표지`} 
                    className="w-full aspect-[2/3] object-cover rounded-md shadow-md mx-auto"
                    bookTitle={searchedBook.title}
                    author={searchedBook.author}
                />
                <h4 className="text-lg font-bold text-slate-800 mt-4 text-center">{searchedBook.title}</h4>
                <p className="text-md text-slate-500 text-center">{searchedBook.author}</p>
            </div>
            <div className="text-center mt-6 flex flex-col sm:flex-row justify-center items-center gap-4">
                 <button 
                    onClick={() => onBookConfirmed(searchedBook)}
                    className="w-full sm:w-auto order-1 sm:order-2 px-8 py-3 bg-teal-600 text-white font-bold rounded-lg shadow-md hover:bg-teal-700 transition-colors duration-200"
                >
                    <i className="fa-solid fa-rocket mr-2"></i>네, 이 책으로 프로젝트 시작하기
                </button>
                <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full sm:w-auto order-2 sm:order-1 px-6 py-3 bg-white text-slate-700 font-semibold rounded-lg shadow-sm border border-slate-300 hover:bg-slate-100 transition-colors duration-200"
                >
                    <i className="fa-solid fa-upload mr-2"></i>책 표지 직접 업로드
                </button>
            </div>
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/png, image/jpeg, image/webp"
                className="hidden"
            />
        </div>
      )}
    </div>
  );
};

export default SpecificBookSearch;