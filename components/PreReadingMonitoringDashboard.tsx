import React, { useState, useEffect } from 'react';
import { Book, Activity, PrintSettings } from '../types';
import { AssignmentSettings } from './PreReadingActivities';
import PrintableWorksheetsModal from './PrintableWorksheetsModal';
import PrintSettingsModal from './PrintSettingsModal';
// Fix: Import service to generate default worksheet content.
import { getDefaultWorksheetData } from '../services/worksheetDataService';

interface PreReadingMonitoringDashboardProps {
  book: Book;
  activities: Activity[];
  settings: AssignmentSettings;
}

const calculateTimeRemaining = (dueDate: string, dueTime: string): string => {
    const targetDate = new Date(`${dueDate}T${dueTime}`);
    const now = new Date();
    const diff = targetDate.getTime() - now.getTime();

    if (diff <= 0) {
        return "마감됨";
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    let result = '';
    if (days > 0) result += `${days}일 `;
    if (hours > 0) result += `${hours}시간 `;
    if (days === 0 && hours === 0 && minutes > 0) result += `${minutes}분 `;
    else if (days === 0 && hours === 0 && minutes <=0) return "곧 마감";
    
    return `${result.trim()} 남음`;
};


const PreReadingMonitoringDashboard: React.FC<PreReadingMonitoringDashboardProps> = ({ book, activities, settings }) => {
    const [timeRemaining, setTimeRemaining] = useState(calculateTimeRemaining(settings.dueDate, settings.dueTime));
    
    const [isPrintSettingsModalOpen, setIsPrintSettingsModalOpen] = useState(false);
    const [isPrintPreviewModalOpen, setIsPrintPreviewModalOpen] = useState(false);
    const [printSettings, setPrintSettings] = useState<PrintSettings | null>(null);
    // Fix: Add state to hold worksheet data for the print preview.
    const [worksheetData, setWorksheetData] = useState<Record<string, string> | null>(null);

    useEffect(() => {
        if (timeRemaining === "마감됨") return;

        const timer = setInterval(() => {
            setTimeRemaining(calculateTimeRemaining(settings.dueDate, settings.dueTime));
        }, 60000); // Update every minute
        return () => clearInterval(timer);
    }, [settings.dueDate, settings.dueTime, timeRemaining]);
    
    const handleCreatePdf = (settings: PrintSettings) => {
        setPrintSettings(settings);
        // Fix: Generate worksheet data when creating the PDF preview.
        // Assuming the first activity is the one to be printed, as per the app's flow.
        if (activities && activities.length > 0) {
            setWorksheetData(getDefaultWorksheetData(activities[0], book));
        }
        setIsPrintSettingsModalOpen(false);
        setIsPrintPreviewModalOpen(true);
    };


    const sharingText = {
        anonymous: '익명으로 공개',
        realname: '실명으로 공개',
        private: '교사에게만 공개',
    };
    
    const totalStudents = 25;
    const submittedStudents = 7;
    const progressPercentage = (submittedStudents / totalStudents) * 100;

    return (
        <>
            <div className="p-6 md:p-8 space-y-6">
                <div className="bg-teal-50 border-l-4 border-teal-400 text-teal-800 p-4 rounded-r-lg">
                    <h3 className="text-xl font-bold">사전 활동이 진행 중입니다.</h3>
                    <p className="mt-1">학생들의 참여 현황을 실시간으로 확인하세요.</p>
                </div>

                <div className="bg-white rounded-lg border border-slate-200 p-6 space-y-4">
                    <h4 className="font-semibold text-slate-800">게시된 활동 정보</h4>
                    <ul className="text-sm text-slate-600 space-y-2">
                        <li><strong className="font-medium text-slate-700">활동명:</strong> {activities.map(a => a.name).join(', ')}</li>
                        <li><strong className="font-medium text-slate-700">제출 마감:</strong> {settings.dueDate} {settings.dueTime} <span className="font-bold text-rose-600">({timeRemaining})</span></li>
                        <li><strong className="font-medium text-slate-700">공유 설정:</strong> {sharingText[settings.sharingOption]}, 동료 피드백 {settings.allowFeedback ? '허용' : '비허용'}</li>
                    </ul>
                </div>

                <div className="bg-white rounded-lg border border-slate-200 p-6">
                    <h4 className="font-semibold text-slate-800 mb-4">실시간 제출 현황</h4>
                    <div className="w-full bg-slate-200 rounded-full h-2.5">
                        <div className="bg-teal-500 h-2.5 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
                    </div>
                    <p className="text-center font-bold text-2xl text-slate-800 my-3">{submittedStudents} / {totalStudents} 명</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                        <button className="w-full px-4 py-3 bg-teal-600 text-white font-semibold rounded-md hover:bg-teal-700 transition-colors">
                            <i className="fa-solid fa-list-check mr-2"></i>제출 결과 전체 보기
                        </button>
                        <button className="w-full px-4 py-3 bg-slate-100 text-slate-700 font-semibold rounded-md hover:bg-slate-200 transition-colors border border-slate-200">
                            <i className="fa-solid fa-bell mr-2"></i>미제출 학생에게 알림 보내기
                        </button>
                    </div>
                </div>
                
                <div className="text-center text-sm text-slate-500 space-x-4">
                    <button className="hover:underline">과제 상세 설정 보기</button>
                    <span>|</span>
                    <button onClick={() => setIsPrintSettingsModalOpen(true)} className="hover:underline">인쇄용 활동지 보기</button>
                    <span>|</span>
                    <button className="hover:underline">과제 조기 마감</button>
                </div>
            </div>
            {isPrintSettingsModalOpen && (
                <PrintSettingsModal
                    isOpen={isPrintSettingsModalOpen}
                    onClose={() => setIsPrintSettingsModalOpen(false)}
                    selectedActivities={activities}
                    onConfirm={handleCreatePdf}
                />
            )}
            {/* Fix: Pass the required 'worksheetData' prop and ensure it's available before rendering. */}
            {isPrintPreviewModalOpen && printSettings && worksheetData && (
                <PrintableWorksheetsModal
                    isOpen={isPrintPreviewModalOpen}
                    onClose={() => setIsPrintPreviewModalOpen(false)}
                    // FIX: Added missing 'onComplete' prop. In this context, it should just close the modal.
                    onComplete={() => setIsPrintPreviewModalOpen(false)}
                    activities={activities}
                    book={book}
                    printSettings={printSettings}
                    worksheetData={worksheetData}
                />
            )}
        </>
    );
};

export default PreReadingMonitoringDashboard;