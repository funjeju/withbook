import React from 'react';
import { Book, PrintSettings } from '../../../types';

interface WorksheetProps {
    book: Book;
    printSettings: PrintSettings;
    data: Record<string, string>;
}

const CharacterSnsWorksheet: React.FC<WorksheetProps> = ({ data }) => {
    const Post: React.FC<{ index: number }> = ({ index }) => (
        <div className="bg-white border border-gray-200 rounded-lg p-3">
            <div className="flex items-center mb-2">
                <div className="w-8 h-8 rounded-full bg-gray-200 mr-2"></div>
                <div className="text-sm font-semibold"></div>
            </div>
            <div className="aspect-square bg-gray-100 border-2 border-dashed border-gray-300 rounded-md mb-2"></div>
            <p className="text-xs text-gray-500">
                <strong>좋아요 0개</strong>
            </p>
            <div className="text-xs mt-1 border-t border-gray-100 pt-1">
                {/* Content area */}
            </div>
        </div>
    );

    return (
        <div className="text-gray-800 bg-gray-50 p-4 h-full">
            <h1 className="text-2xl font-bold text-center mb-4">{data.mainTitle}</h1>
            
            <div className="grid grid-cols-3 gap-4 h-[calc(100%-50px)]">
                {/* Profile Section */}
                <div className="col-span-1 bg-white border border-gray-200 rounded-lg p-4 flex flex-col items-center">
                    <h2 className="text-base font-semibold mb-2">{data.profileTitle}</h2>
                    <div className="w-24 h-24 rounded-full bg-gray-200 border-2 border-dashed border-gray-300 mb-3 flex items-center justify-center text-xs text-gray-400 text-center">프로필 사진</div>
                    <div className="w-full text-center mb-3">
                        <p className="font-bold text-lg">@{data.characterName}</p>
                    </div>
                    <div className="w-full text-center text-sm">
                        <p className="font-semibold mb-1">{data.bioTitle}</p>
                        <div className="border border-gray-200 rounded-md p-2 min-h-[80px] bg-gray-50"></div>
                    </div>
                     <div className="w-full text-center text-sm mt-4">
                        <p className="font-semibold mb-1">{data.friendsTitle}</p>
                        <div className="border border-gray-200 rounded-md p-2 min-h-[60px] bg-gray-50"></div>
                    </div>
                </div>

                {/* Posts Section */}
                <div className="col-span-2 bg-white border border-gray-200 rounded-lg p-4">
                     <h2 className="text-base font-semibold mb-2">{data.feedTitle}</h2>
                     <p className="text-xs text-gray-500 mb-3">{data.feedPrompt}</p>
                     <div className="grid grid-cols-2 gap-3">
                        <Post index={1} />
                        <Post index={2} />
                     </div>
                </div>
            </div>
        </div>
    );
};

export default CharacterSnsWorksheet;