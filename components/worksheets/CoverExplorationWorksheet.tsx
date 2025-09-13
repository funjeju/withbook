import React from 'react';
import { Book, PrintSettings } from '../../types';
import ImageWithFallback from '../ImageWithFallback';

interface WorksheetProps {
    book: Book;
    printSettings: PrintSettings;
    data: Record<string, string>;
}

const CoverExplorationWorksheet: React.FC<WorksheetProps> = ({ book, data }) => {
  return (
    <div className="text-gray-800">
      <h1 className="text-2xl font-bold text-center mb-8">{data.mainTitle}</h1>

      <section>
        <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-4">
          {data.section1Title}
        </h2>
        <div className="bg-gray-100 p-4 rounded-lg flex justify-center items-center h-64 border border-gray-200">
            <ImageWithFallback 
                src={book.coverImageUrl} 
                alt={`${book.title} 표지`} 
                className="max-h-full shadow-md aspect-[2/3]"
                bookTitle={book.title}
                author={book.author}
            />
        </div>
        <div className="mt-4 space-y-2 text-sm">
            <p><strong>① {data.q1}</strong></p>
            <div className="border-b border-dotted border-gray-400 h-6"></div>
            <p><strong>② {data.q2}</strong></p>
            <div className="border-b border-dotted border-gray-400 h-6"></div>
            <p><strong>③ {data.q3}</strong></p>
            <div className="border-b border-dotted border-gray-400 h-6"></div>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-4">
          {data.section2Title}
        </h2>
        <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead>
                <tr className="bg-gray-100">
                    <th className="border border-gray-300 p-2 w-1/2 font-medium">{data.tableHeader1}</th>
                    <th className="border border-gray-300 p-2 w-1/2 font-medium">{data.tableHeader2}</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td className="border border-gray-300 p-2 text-gray-400">{data.tableExample1}</td>
                    <td className="border border-gray-300 p-2 text-gray-400">{data.tableExample2}</td>
                </tr>
                {Array.from({ length: 3 }).map((_, i) => (
                    <tr key={i}>
                        <td className="border border-gray-300 p-2 h-10"></td>
                        <td className="border border-gray-300 p-2 h-10"></td>
                    </tr>
                ))}
            </tbody>
        </table>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-4">
            {data.section3Title}
        </h2>
        <p className="text-sm text-gray-600 mb-2">
            {data.section3Instruction}
        </p>
        <div className="space-y-6 mt-4">
            {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="border-b border-gray-300"></div>
            ))}
        </div>
      </section>
    </div>
  );
};

export default CoverExplorationWorksheet;
