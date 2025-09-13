// src/components/PrintableWorksheetsModal.tsx
import React, { useRef, useState } from "react";
import { Activity, Book, PrintSettings } from "../types";
import CoverExplorationWorksheet from "./worksheets/CoverExplorationWorksheet";
import KwlWorksheet from "./worksheets/KwlWorksheet";
import MindMapWorksheet from "./worksheets/MindMapWorksheet";
import ResearchMissionWorksheet from "./worksheets/ResearchMissionWorksheet";
import WorksheetWrapper from "./worksheets/WorksheetWrapper";
import { smartPrint } from "../utils/printWindow";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
  activities: Activity[];
  book: Book;
  printSettings: PrintSettings;
  worksheetData: Record<string, string>;
}

const PrintableWorksheetsModal: React.FC<Props> = ({
  isOpen, onClose, onComplete, activities, book, printSettings, worksheetData,
}) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const isMouseDownOnBackdrop = useRef(false);
  if (!isOpen) return null;

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) isMouseDownOnBackdrop.current = true;
  };
  const handleMouseUp = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget && isMouseDownOnBackdrop.current) onClose();
    isMouseDownOnBackdrop.current = false;
  };

  const activityToComponent: Record<Activity["type"], React.FC<any> | undefined> = {
    cover_explorer: CoverExplorationWorksheet,
    kwl_board: KwlWorksheet,
    keyword_mindmap: MindMapWorksheet,
    research_mission: ResearchMissionWorksheet,
  };

  const renderSingle = (activity: Activity, isForPdf: boolean) => {
    const C = activityToComponent[activity.type];
    if (!C) {
      return (
        <div className="a4-page bg-white print-shadow p-10 flex items-center justify-center">
          해당 활동({activity.name})은 인쇄용 양식을 지원하지 않습니다.
        </div>
      );
    }
    return (
      <WorksheetWrapper printSettings={printSettings} isForPdf={isForPdf}>
        <C book={book} printSettings={printSettings} data={worksheetData} />
      </WorksheetWrapper>
    );
  };

  const handleDownload = async () => {
    // 클릭 이벤트 동기 흐름에서 바로 새창 오픈/렌더
    setIsDownloading(true);
    try {
      await smartPrint(`${book.title}_사전활동_학습지`, () => (
        <>
          {activities.map((activity, i) => (
            <div key={activity.type} className={i > 0 ? "page-break-before" : ""}>
              {renderSingle(activity, true)}
            </div>
          ))}
        </>
      ), /* @page */ 12);
    } catch (e: any) {
      console.error(e);
      alert(e?.message === "POPUP_BLOCKED"
        ? "브라우저 주소창 우측의 팝업 차단을 '항상 허용'으로 바꿔주세요."
        : "PDF 생성(인쇄)에 실패했습니다. 다시 시도해주세요.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <>
      {/* 미리보기 모달 */}
      <div
        className="fixed inset-0 bg-black bg-opacity-60 flex flex-col items-center justify-center z-50 print:hidden"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
      >
        <div className="w-full max-w-5xl h-full flex flex-col p-4">
          <header className="bg-white rounded-t-lg p-4 flex justify-between items-center border-b border-slate-300">
            <h2 className="text-xl font-bold text-slate-800">학습지 미리보기</h2>
            <div className="flex gap-4 items-center">
              <button
                onClick={handleDownload}
                disabled={isDownloading}
                className="w-40 px-4 py-2 bg-white text-teal-700 font-bold rounded-lg shadow-sm border border-teal-600 hover:bg-teal-50 transition-colors disabled:opacity-50 inline-flex items-center justify-center"
              >
                {isDownloading ? (
                  <>
                    <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-teal-700 mr-2"></span>
                    <span>생성 중...</span>
                  </>
                ) : (
                  <>
                    <i className="fa-solid fa-print mr-2"></i>
                    <span>PDF/인쇄</span>
                  </>
                )}
              </button>
              <button onClick={onComplete} className="px-4 py-2 bg-teal-600 text-white font-semibold rounded-md hover:bg-teal-700">
                다음 단계 넘어가기<i className="fa-solid fa-arrow-right ml-2"></i>
              </button>
              <button onClick={onClose} className="text-slate-500 hover:text-slate-700 text-2xl">&times;</button>
            </div>
          </header>

          <main className="flex-grow bg-slate-200 overflow-y-auto p-4 flex justify-center">
            <div className="w-fit space-y-4">
              {activities.map((activity) => (
                <div key={activity.type}>{renderSingle(activity, false)}</div>
              ))}
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default PrintableWorksheetsModal;
