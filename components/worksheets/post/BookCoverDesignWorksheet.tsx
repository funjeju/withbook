import React from 'react';
import { Book, PrintSettings } from '../../../types';

interface WorksheetProps {
    book: Book;
    printSettings: PrintSettings;
    data: Record<string, string>;
}

const BookCoverDesignWorksheet: React.FC<WorksheetProps> = ({ data }) => {
    return (
        <div className="text-gray-800 h-full flex flex-col">
            <h1 className="text-2xl font-bold text-center mb-6">{data.mainTitle}</h1>
            
            <div className="flex-grow grid grid-cols-5 gap-6">
                <div className="col-span-3 flex flex-col">
                    <h2 className="text-lg font-semibold text-center mb-2">{data.canvasTitle}</h2>
                    <div className="flex-grow border-4 border-dashed border-gray-300 rounded-lg p-2 flex items-center justify-center">
                        <span className="text-gray-400">{data.canvasPrompt}</span>
                    </div>
                </div>

                <div className="col-span-2 flex flex-col gap-6">
                    <section>
                        <h3 className="text-base font-semibold border-b-2 border-gray-300 pb-1 mb-2">
                            {data.conceptTitle}
                        </h3>
                        <p className="text-xs text-gray-600 mb-2">{data.conceptPrompt}</p>
                        <div className="border-2 border-gray-200 rounded p-2 h-24"></div>
                    </section>
                    
                    <section>
                        <h3 className="text-base font-semibold border-b-2 border-gray-300 pb-1 mb-2">
                            {data.symbolismTitle}
                        </h3>
                        <p className="text-xs text-gray-600 mb-2">{data.symbolismPrompt}</p>
                        <div className="border-2 border-gray-200 rounded p-2 h-24"></div>
                    </section>

                    <section>
                        <h3 className="text-base font-semibold border-b-2 border-gray-300 pb-1 mb-2">
                            {data.taglineTitle}
                        </h3>
                        <p className="text-xs text-gray-600 mb-2">{data.taglinePrompt}</p>
                        <div className="border-2 border-gray-200 rounded p-2 h-16"></div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default BookCoverDesignWorksheet;