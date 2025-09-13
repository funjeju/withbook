
import React from 'react';
import { Book } from '../types';
import BookCard from './BookCard';

interface ResultsDisplayProps {
  books: Book[];
  isLoading: boolean;
  onSelectBook: (book: Book) => void;
}

const SkeletonCard: React.FC = () => (
    <div className="bg-white rounded-lg shadow-md border border-slate-200 p-4 animate-pulse">
        <div className="aspect-[2/3] w-full bg-slate-200 rounded-md mb-4"></div>
        <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
        <div className="h-3 bg-slate-200 rounded w-1/2 mb-4"></div>
        <div className="h-8 bg-slate-200 rounded w-full"></div>
    </div>
);

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ books, isLoading, onSelectBook }) => {
  if (isLoading) {
    return (
      <div className="mt-12">
        <h3 className="text-xl font-bold text-slate-700 mb-6 text-center">AI가 열심히 책을 찾고 있어요...</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {Array.from({ length: 10 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      </div>
    );
  }

  if (books.length === 0) {
    return null;
  }

  return (
    <div className="mt-12">
      <h3 className="text-2xl font-bold text-slate-700 mb-6">AI 추천 도서 목록 (10권)</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {books.map((book, index) => (
          <BookCard key={`${book.title}-${index}`} book={book} onSelectBook={onSelectBook} />
        ))}
      </div>
    </div>
  );
};

export default ResultsDisplay;
