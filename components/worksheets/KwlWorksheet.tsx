import React from 'react';
import { Book, PrintSettings } from '../../types';

interface WorksheetProps {
    book: Book;
    printSettings: PrintSettings;
    data: Record<string, string>;
}

const KwlWorksheet: React.FC<WorksheetProps> = ({ book, data }) => {
  
  const Section: React.FC<{title: string; children: React.ReactNode; flexClass?: string}> = ({ title, children, flexClass = 'flex-1' }) => (
    <section className={`border-2 border-gray-300 p-4 rounded-lg flex flex-col ${flexClass}`}>
      <h2 className="text-xl font-bold text-gray-800 mb-2 flex-shrink-0">{title}</h2>
      {children}
    </section>
  );

  const LinedSpace: React.FC<{lines: number}> = ({ lines }) => (
    <div className="mt-2 flex-grow flex flex-col justify-between space-y-1">
      {Array.from({ length: lines }).map((_, i) => (
          <div key={i} className="border-b border-dotted border-gray-400 flex-grow"></div>
      ))}
    </div>
  );

  return (
    <div className="text-gray-800 flex flex-col h-full">
      <div className="flex-shrink-0">
        <h1 className="text-2xl font-bold text-center mb-2">{data.mainTitle}</h1>
        <p className="text-center text-sm text-gray-600 mb-2">
          {data.description}
        </p>
        <p className="text-xs text-red-500 text-center font-light mb-4 py-1 px-3 bg-red-50 border border-red-200 rounded-md">
          {data.infoBox}
        </p>
      </div>

      <div className="flex flex-col flex-grow gap-3">
        <Section title={data.kTitle} flexClass="flex-1">
          <div className="text-sm text-gray-600 flex-shrink-0">
            <p>• {data.kPrompt1}</p>
            <p>• {data.kPrompt2}</p>
          </div>
          <LinedSpace lines={4} />
        </Section>

        <Section title={data.wTitle} flexClass="flex-1">
          <div className="text-sm text-gray-600 flex-shrink-0">
            <p>• {data.wPrompt1}</p>
            <p>• {data.wPrompt2}</p>
          </div>
          <LinedSpace lines={4} />
        </Section>
        
        <Section title={data.lTitle} flexClass="flex-[2]">
           <div className="text-sm text-gray-600 flex-shrink-0">
            <p>• {data.lPrompt1}</p>
          </div>
          <LinedSpace lines={10} />
        </Section>
      </div>
    </div>
  );
};

export default KwlWorksheet;
