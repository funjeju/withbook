import React from 'react';
import { Book, PrintSettings } from '../../../types';

interface WorksheetProps {
    book: Book;
    printSettings: PrintSettings;
    data: Record<string, string>;
}

const SocialCampaignPlannerWorksheet: React.FC<WorksheetProps> = ({ data }) => {
    
    const LinedArea: React.FC<{ lines: number }> = ({ lines }) => (
        <div className="mt-2 space-y-4">
          {Array.from({ length: lines }).map((_, i) => (
            <div key={i} className="border-b border-gray-300"></div>
          ))}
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
                <LinedArea lines={3} />
            </section>
            
            <section className="mb-6">
                <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-3">
                    {data.section2Title}
                </h2>
                <p className="text-sm text-gray-600 mb-2">{data.section2Prompt}</p>
                <div className="border-2 border-dashed border-gray-300 p-3 rounded-lg bg-gray-50 min-h-[50px]"></div>
            </section>
            
            <section className="mb-6">
                <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-3">
                    {data.section3Title}
                </h2>
                <p className="text-sm text-gray-600 mb-2">{data.section3Prompt}</p>
                <div className="border-2 border-dashed border-gray-300 p-3 rounded-lg bg-gray-50 min-h-[50px]"></div>
            </section>

            <section className="mb-6">
                <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-3">
                    {data.section4Title}
                </h2>
                <p className="text-sm text-gray-600 mb-2">{data.section4Prompt}</p>
                <LinedArea lines={6} />
            </section>

            <section>
                <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-3">
                    {data.section5Title}
                </h2>
                <p className="text-sm text-gray-600 mb-2">{data.section5Prompt}</p>
                <LinedArea lines={3} />
            </section>

        </div>
    );
};

export default SocialCampaignPlannerWorksheet;
