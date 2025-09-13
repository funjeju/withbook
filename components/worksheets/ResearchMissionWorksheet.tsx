import React from 'react';
import { Book, PrintSettings } from '../../types';

interface WorksheetProps {
    book: Book;
    printSettings: PrintSettings;
    data: Record<string, string>;
}

const ResearchMissionWorksheet: React.FC<WorksheetProps> = ({ book, printSettings, data }) => {
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(`https://search.naver.com/search.naver?query=${book.title}`)}`;

  return (
    <div className="text-gray-800">
      <h1 className="text-2xl font-bold text-center mb-8">{data.mainTitle}</h1>

      <section>
        <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-4">
          {data.mission1Title}
        </h2>
        <div className="text-sm space-y-3">
          <p className="font-medium">Q1. {data.q1}</p>
          <div className="border-b border-dotted border-gray-400 h-12"></div>
          <p className="font-medium">Q2. {data.q2}</p>
          <div className="border-b border-dotted border-gray-400 h-12"></div>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-4">
          {data.mission2Title}
        </h2>
        <div className="flex gap-6">
            <div className="flex-grow text-sm space-y-3">
                <p className="font-medium">Q3. {data.q3}</p>
                <div className="border-b border-dotted border-gray-400 h-12"></div>
                <p className="font-medium">Q4. {data.q4}</p>
                <div className="border-b border-dotted border-gray-400 h-12"></div>
            </div>
            {printSettings.includeQrCode && (
                 <div className="flex-shrink-0 text-center">
                    <img src={qrCodeUrl} alt={`QR Code for ${book.title} search`} className="w-28 h-28 border-4 border-white shadow-lg" />
                    <p className="text-xs mt-2 text-gray-600">스마트폰으로 QR을 스캔하여<br />탐사 자료를 찾아보세요!</p>
                </div>
            )}
        </div>
      </section>
      
      <section className="mt-8">
        <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-4">
            {data.mission3Title}
        </h2>
        <p className="text-sm text-gray-600 mb-2">
            {data.mission3Instruction}
        </p>
        <div className="space-y-4 mt-4 text-sm">
            {Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="border-b border-gray-300 h-6"></div>
            ))}
        </div>
      </section>
    </div>
  );
};

export default ResearchMissionWorksheet;
