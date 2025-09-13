import React from 'react';
import { Book, ReadingPlanItem } from '../../../types';

interface DuringReadingWorksheetProps {
  book: Book;
  planItem: ReadingPlanItem;
  teacherName: string;
}

const WritingArea: React.FC<{ lines: number }> = ({ lines }) => (
    <div className="space-y-5 mt-2">
        {Array.from({ length: lines }).map((_, i) => (
            <div key={i} className="border-b border-gray-300 h-6"></div>
        ))}
    </div>
);

const DashedBox: React.FC<{className?: string, children?: React.ReactNode}> = ({ className, children}) => (
    <div className={`border-2 border-dashed h-32 p-2 ${className || ''}`}>
        {children}
    </div>
)

const DuringReadingWorksheet: React.FC<DuringReadingWorksheetProps> = ({ book, planItem, teacherName }) => {
    
    const details = planItem.details || {};

    const renderWorksheetContent = () => {
        // This logic handles older plan items that might not have the new types
        const worksheetType = planItem.worksheetType.startsWith('ROLE_SHEET') ? 'ROLE_SHEET' : planItem.worksheetType;
        
        switch(worksheetType) {
            case 'SEQUENTIAL_SUMMARY':
                return (
                    <>
                        <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-4">{details.section1Title}</h2>
                        <p className="text-sm text-gray-600 mb-2">{details.section1Instruction}</p>
                        <table className="w-full text-sm">
                            <tbody>
                                <tr className="bg-gray-100">
                                    <th className="border p-2 w-1/4">핵심 사건</th>
                                    <td className="border p-2">{details.section1Event}</td>
                                </tr>
                                <tr>
                                    <th className="border p-2">사건의 원인</th>
                                    <td className="border p-2 h-20"></td>
                                </tr>
                                <tr>
                                    <th className="border p-2">사건의 결과</th>
                                    <td className="border p-2 h-20"></td>
                                </tr>
                            </tbody>
                        </table>
                        <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-4 mt-8">{details.section2Title}</h2>
                        <p className="text-sm text-gray-600 mb-2">{details.section2Instruction}</p>
                        <DashedBox />
                        <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-4 mt-8">{details.section3Title}</h2>
                        <p className="text-sm text-gray-600 mb-2">{details.section3Instruction}</p>
                        <DashedBox />
                    </>
                );

            case 'THEMATIC_EVIDENCE':
                return (
                    <>
                        <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-4">{details.section1Title}</h2>
                        <p className="text-sm text-gray-600 mb-2">{details.section1Instruction}</p>
                         <table className="w-full border-collapse border border-gray-300 text-sm">
                            <thead>
                                <tr className="bg-gray-100">
                                    <th className="border border-gray-300 p-2 w-1/6">페이지</th>
                                    <th className="border border-gray-300 p-2 w-2/5">장면 또는 대사 (증거)</th>
                                    <th className="border border-gray-300 p-2">이 증거가 '편견' 또는 '소통'과 어떤 관련이 있을까?</th>
                                </tr>
                            </thead>
                            <tbody>
                                {Array.from({ length: 4 }).map((_, i) => (
                                    <tr key={i}>
                                        <td className="border border-gray-300 p-2 h-16"></td>
                                        <td className="border border-gray-300 p-2 h-16"></td>
                                        <td className="border border-gray-300 p-2 h-16"></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-4 mt-8">{details.section2Title}</h2>
                        <p className="text-sm text-gray-600 mb-2">{details.section2Instruction}</p>
                        <p className="font-semibold mt-4 text-sm">{details.question1}</p>
                        <DashedBox className="h-24"/>
                        <p className="font-semibold mt-4 text-sm">{details.question2}</p>
                        <DashedBox className="h-24"/>
                    </>
                );

            case 'ROLE_SHEET':
                 if (details.role === '인물 분석가') {
                    return (
                        <>
                            <div className="bg-gray-100 p-3 rounded-lg border border-gray-200 mb-6 text-center">⭐ <strong>나의 임무:</strong> {details.mission}</div>
                            <h2 className="text-lg font-semibold">{details.q1} [ <span className="inline-block w-40 border-b border-gray-400"></span> ]</h2>
                            <p className="font-semibold mt-6 text-sm">• {details.q2}</p><DashedBox className="h-20"/>
                            <p className="font-semibold mt-4 text-sm">• {details.q3}</p><DashedBox className="h-20"/>
                            <p className="font-semibold mt-4 text-sm">• {details.q4}</p><DashedBox className="h-20"/>
                        </>
                    );
                 }
                 if (details.role === '사건 탐정') {
                    return (
                        <>
                            <div className="bg-gray-100 p-3 rounded-lg border border-gray-200 mb-6 text-center">⭐ <strong>나의 임무:</strong> {details.mission}</div>
                            <p className="font-semibold mt-6 text-sm">• {details.q1}</p><DashedBox className="h-20"/>
                            <p className="font-semibold mt-4 text-sm">• {details.q2}</p><DashedBox className="h-20"/>
                            <p className="font-semibold mt-4 text-sm">• {details.q3}</p><DashedBox className="h-20"/>
                            <p className="font-semibold mt-4 text-sm">• {details.q4}</p><DashedBox className="h-20"/>
                        </>
                    );
                 }
                 return <p>정의되지 않은 역할입니다: {details.role}</p>;

            case 'PROJECT_PLANNER':
                return (
                     <>
                        <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-4">{details.section1Title}</h2>
                        <p className="text-sm text-gray-600 mb-2">{details.section1Instruction}</p>
                        <DashedBox className="h-16 bg-gray-50 text-gray-500 flex items-center justify-center">{details.section1Placeholder}</DashedBox>
                        
                        <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-4 mt-8">{details.section2Title}</h2>
                        <p className="text-sm text-gray-600 mb-2">{details.section2Instruction}</p>
                        <table className="w-full border-collapse border border-gray-300 text-sm">
                            <thead>
                                <tr className="bg-gray-100">
                                    <th className="border border-gray-300 p-2">책 속의 문제 상황 ({book.title}의 경험)</th>
                                    <th className="border border-gray-300 p-2">우리 사회의 실제 문제와 연결</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="border border-gray-300 p-2 h-24"></td>
                                    <td className="border border-gray-300 p-2 h-24"></td>
                                </tr>
                            </tbody>
                        </table>

                        <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-4 mt-8">{details.section3Title}</h2>
                        <p className="text-sm text-gray-600 mb-2">{details.section3Instruction}</p>
                        <DashedBox />
                     </>
                );
            
            case 'GENERAL_DISCUSSION':
                return (
                    <>
                        <h2 className="text-lg font-semibold border-b-2 border-gray-300 pb-2 mb-4">{details.section1Title}</h2>
                        <p className="text-sm text-gray-600 mb-2">{details.section1Instruction}</p>
                        <p className="font-semibold mt-4 text-sm">• {details.q1}</p>
                        <DashedBox className="h-24"/>
                        <p className="font-semibold mt-4 text-sm">• {details.q2}</p>
                        <DashedBox className="h-24"/>
                        <p className="font-semibold mt-4 text-sm">• {details.q3}</p>
                        <DashedBox className="h-24"/>
                    </>
                );

            default:
                return (
                     <div>
                        <p className="p-3 bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-md">
                            <strong>토의와 토론:</strong> 자유롭게 생각을 나누고 질문하며 더 깊은 이해에 도달해봅시다.
                        </p>
                        <WritingArea 
                            lines={10}
                        />
                    </div>
                );
        }
    }

    return (
        <div className="text-gray-800 flex flex-col h-full">
            <header className="text-center mb-6">
                <p className="text-teal-600 font-semibold">{planItem.session} 활동</p>
                <h1 className="text-2xl font-bold mt-1">『{book.title}』 - {planItem.worksheetTitle}
                    {details.role && <span className="text-base text-gray-500 ml-2">[{details.role}]</span>}
                </h1>
            </header>
            <main className="flex-grow flex flex-col">
                <div className="border-t-2 border-b-2 border-gray-300 py-3 mb-6">
                    <h2 className="text-lg font-semibold text-center">⭐ 오늘의 학습 목표: {planItem.goal}</h2>
                </div>
                {renderWorksheetContent()}
            </main>
            <footer className="text-center text-xs text-gray-500 mt-auto pt-4">
                <p>이 학습지는 {teacherName} 선생님과 함께하는 즐거운 온책읽기 시간입니다.</p>
            </footer>
        </div>
    );
};

export default DuringReadingWorksheet;