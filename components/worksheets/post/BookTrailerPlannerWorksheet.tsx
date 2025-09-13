import React from 'react';
import { Book, PrintSettings } from '../../../types';

interface WorksheetProps {
    book: Book;
    printSettings: PrintSettings;
    data: Record<string, string>;
}

const BookTrailerPlannerWorksheet: React.FC<WorksheetProps> = ({ data }) => {

  const LinedArea: React.FC<{ lines: number }> = ({ lines }) => (
    <div className="mt-2 space-y-4">
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="border-b border-gray-300"></div>
      ))}
    </div>
  );

  const StoryboardPanel: React.FC<{ scene: number }> = ({ scene }) => (
    <div className="flex-1 flex flex-col">
      <div className="aspect-video bg-gray-50 border-2 border-dashed border-gray-300 rounded-md flex items-center justify-center">
        <span className="text-gray-400 text-sm">장면 #{scene}</span>
      </div>
      <div className="mt-2 text-xs border-t border-gray-200 pt-2">
        <p><strong>설명:</strong></p>
      </div>
    </div>
  );

  return (
    <div className="text-gray-800">
      <h1 className="text-2xl font-bold text-center mb-8">{data.mainTitle}</h1>
      
      <section className="mb-6">
        <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-3">
          {data.section1Title}
        </h2>
        <p className="text-sm text-gray-600 mb-2">{data.section1Prompt}</p>
        <LinedArea lines={2} />
      </section>

      <section className="mb-6">
        <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-3">
          {data.section2Title}
        </h2>
        <p className="text-sm text-gray-600 mb-2">{data.section2Prompt}</p>
        <div className="flex gap-4">
          <StoryboardPanel scene={1} />
          <StoryboardPanel scene={2} />
        </div>
        <div className="flex gap-4 mt-4">
          <StoryboardPanel scene={3} />
          <StoryboardPanel scene={4} />
        </div>
      </section>
      
      <div className="grid grid-cols-2 gap-x-8">
        <section className="mb-6">
            <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-3">
                {data.section3Title}
            </h2>
            <p className="text-sm text-gray-600 mb-2">{data.section3Prompt}</p>
            <LinedArea lines={3} />
        </section>
        
        <section className="mb-6">
            <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-3">
                {data.section4Title}
            </h2>
            <p className="text-sm text-gray-600 mb-2">{data.section4Prompt}</p>
            <LinedArea lines={3} />
        </section>
      </div>
    </div>
  );
};

export default BookTrailerPlannerWorksheet;
