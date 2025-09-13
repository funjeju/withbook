import React from 'react';
import { Book } from '../types';
import ImageWithFallback from './ImageWithFallback';

interface BookCardProps {
  book: Book;
  onSelectBook: (book: Book) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onSelectBook }) => {
  return (
    <div 
      className="bg-white rounded-lg shadow-md border border-slate-200 overflow-hidden flex flex-col cursor-pointer group transform hover:-translate-y-1 transition-all duration-300"
      onClick={() => onSelectBook(book)}
    >
      <div className="aspect-[2/3] w-full overflow-hidden">
        <ImageWithFallback 
          src={book.coverImageUrl} 
          alt={`${book.title} 표지`} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          bookTitle={book.title}
          author={book.author}
        />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h4 className="font-bold text-md text-slate-800 truncate" title={book.title}>{book.title}</h4>
        <p className="text-sm text-slate-500 mb-2 truncate" title={book.author}>{book.author}</p>
        <div className="bg-teal-50 text-teal-700 text-xs font-semibold p-2 rounded-md text-center flex-grow flex items-center justify-center">
          <p>{book.oneLineReview}</p>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
