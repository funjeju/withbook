// src/components/worksheets/WorksheetWrapper.tsx
// 모든 인쇄용 학습지의 A4 레이아웃/헤더 담당
import React from "react";
import { PrintSettings } from "../../types";

interface Props {
  children: React.ReactNode;
  printSettings: PrintSettings;
  isForPdf?: boolean;
}

const WorksheetWrapper: React.FC<Props> = ({ children, printSettings, isForPdf = false }) => {
  const getPaddingClass = () => {
    // wrapper 내부 패딩 (여백은 @page로, 내부 여백은 여기서)
    switch (printSettings.margin) {
      case "narrow": return "p-8";   // ~8mm
      case "none":   return "p-6";   // ~6mm
      case "default":
      default:       return "p-10";  // ~10mm
    }
  };

  return (
    <div
      className={`a4-page bg-white ${!isForPdf ? "print-shadow" : ""} ${getPaddingClass()} flex flex-col`}
      style={{ fontFamily: "'Noto Sans KR', ui-sans-serif, system-ui" }}
    >
      <header className="flex justify-between items-start text-sm text-gray-700 flex-shrink-0 mb-6">
        <div>
          <p className="font-bold">{printSettings.schoolName}</p>
          <p>{printSettings.gradeClass}</p>
        </div>
        {printSettings.includeStudentInfo && (
          <div className="text-right">
            <span>반: _____</span>
            <span className="ml-4">번: _____</span>
            <span className="ml-4">이름: ____________</span>
          </div>
        )}
      </header>
      <main className="flex-grow flex flex-col">
        {children}
      </main>
    </div>
  );
};

export default WorksheetWrapper;
