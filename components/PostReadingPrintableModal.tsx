// src/components/PostReadingPrintableModal.tsx
import React, { useRef, useState } from "react";
import { Book, PrintSettings } from "../types";
import WorksheetWrapper from "./worksheets/WorksheetWrapper";
import StructuredReviewWorksheet from "./worksheets/post/StructuredReviewWorksheet";
import BookTrailerPlannerWorksheet from "./worksheets/post/BookTrailerPlannerWorksheet";
import SocialCampaignPlannerWorksheet from "./worksheets/post/SocialCampaignPlannerWorksheet";
import GenericPostReadingWorksheet from "./worksheets/post/GenericPostReadingWorksheet";
import DeepDiscussionWorksheet from "./worksheets/post/DeepDiscussionWorksheet";
import BookCoverDesignWorksheet from "./worksheets/post/BookCoverDesignWorksheet";
import CharacterSnsWorksheet from "./worksheets/post/CharacterSnsWorksheet";
import { smartPrint } from "../utils/printWindow";

interface ActivityStub { id: string; title: string; }

interface Props {
  isOpen: boolean;
  onClose: () => void;
  activity: ActivityStub;
  book: Book;
  printSettings: PrintSettings;
  worksheetData: Record<string, string>;
}

const PostReadingPrintableModal: React.FC<Props> = ({
  isOpen, onClose, activity, book, printSettings, worksheetData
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

  const map: Record<string, React.FC<any>> = {
    "structured-review": StructuredReviewWorksheet,
    "book-trailer": BookTrailerPlannerWorksheet,
    "social-campaign": SocialCampaignPlannerWorksheet,
    "deep-discussion": DeepDiscussionWorksheet,
    "cover-design": BookCoverDesignWorksheet,
    "character-sns": CharacterSnsWorksheet,
  };
  const C = map[activity.id] || GenericPostReadingWorksheet;

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      await smartPrint(`${book.title}_독후활동_${activity.title}`, () => (
        <WorksheetWrapper printSettings={{ ...printSettings, margin: "default" }} isForPdf>
          <C book={book} printSettings={printSettings} data={worksheetData} />
        </WorksheetWrapper>
      ), 12);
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
      <div
        className="fixed inset-0 bg-black bg-opacity-60 flex flex-col items-center justify-center z-50 print:hidden"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
      >
        <div className="w-full max-w-5xl h-full flex flex-col p-4">
          <header className="bg-white rounded-t-lg p-4 flex justify-between items-center border-b border-slate-300">
            <h2 className="text-xl font-bold text-slate-800">학습지 미리보기: {activity.title}</h2>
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
              <button onClick={onClose} className="text-slate-500 hover:text-slate-700 text-2xl">&times;</button>
            </div>
          </header>

          <main className="flex-grow bg-slate-200 overflow-y-auto p-4 flex justify-center">
            <div className="w-fit">
              <WorksheetWrapper printSettings={printSettings}>
                <C book={book} printSettings={printSettings} data={worksheetData} />
              </WorksheetWrapper>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default PostReadingPrintableModal;
