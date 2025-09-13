import React from 'react';
import { Book, PrintSettings } from '../../../types';

interface WorksheetProps {
    book: Book;
    printSettings: PrintSettings;
    data: Record<string, string>;
}

const DeepDiscussionWorksheet: React.FC<WorksheetProps> = ({ data }) => {
    const LinedArea: React.FC<{ lines: number, className?: string }> = ({ lines, className }) => (
        <div className={`mt-2 space-y-4 ${className}`}>
          {Array.from({ length: lines }).map((_, i) => (
            <div key={i} className="border-b border-gray-300 h-4"></div>
          ))}
        </div>
    );

    return (
        <div className="text-gray-800">
            <h1 className="text-2xl font-bold text-center mb-8">{data.mainTitle}</h1>
            
            <section className="mb-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                <h2 className="text-lg font-bold text-center text-teal-700">
                    {data.discussionTopicTitle}
                </h2>
                <p className="text-center font-semibold text-xl mt-2">
                    "{data.discussionTopic}"
                </p>
            </section>

            <div className="grid grid-cols-2 gap-x-8">
                <section className="mb-6">
                    <h3 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-3">
                        {data.myOpinionTitle}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">{data.myOpinionPrompt}</p>
                    <LinedArea lines={8} />
                </section>
                
                <section className="mb-6">
                    <h3 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-3">
                        {data.evidenceTitle}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">{data.evidencePrompt}</p>
                    <LinedArea lines={8} />
                </section>
            </div>
            
            <section className="mb-6">
                <h3 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-3">
                    {data.counterArgumentTitle}
                </h3>
                <p className="text-sm text-gray-600 mb-2">{data.counterArgumentPrompt}</p>
                <LinedArea lines={5} />
            </section>
            
            <section>
                <h3 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-3">
                    {data.finalThoughtsTitle}
                </h3>
                <p className="text-sm text-gray-600 mb-2">{data.finalThoughtsPrompt}</p>
                <LinedArea lines={5} />
            </section>
        </div>
    );
};

export default DeepDiscussionWorksheet;