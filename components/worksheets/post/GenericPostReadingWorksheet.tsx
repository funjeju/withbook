import React from 'react';
import { Book, PrintSettings } from '../../../types';

interface WorksheetProps {
    book: Book;
    printSettings: PrintSettings;
    data: Record<string, string>;
}

const GenericPostReadingWorksheet: React.FC<WorksheetProps> = ({ data }) => {

  const LinedArea: React.FC<{ lines: number }> = ({ lines }) => (
    <div className="mt-2 space-y-5">
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="border-b border-gray-300"></div>
      ))}
    </div>
  );

  return (
    <div className="text-gray-800 h-full flex flex-col">
      <h1 className="text-2xl font-bold text-center mb-8">{data.mainTitle}</h1>
      
      <section className="mb-8">
        <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-4">
            {data.section1Title}
        </h2>
        <p className="text-sm text-gray-600 mb-2">{data.section1Prompt}</p>
        <LinedArea lines={3} />
      </section>

      <section className="mb-8 flex-grow flex flex-col">
        <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-4">
            {data.section2Title}
        </h2>
        <p className="text-sm text-gray-600 mb-2">{data.section2Prompt}</p>
        <div className="flex-grow border-2 border-dashed border-gray-300 rounded-lg p-4">
            {/* Free space for drawing or writing */}
        </div>
      </section>
      
      <section>
        <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-4">
            {data.section3Title}
        </h2>
        <p className="text-sm text-gray-600 mb-2">{data.section3Prompt}</p>
        <LinedArea lines={2} />
      </section>
    </div>
  );
};

export default GenericPostReadingWorksheet;
