import React from 'react';

interface HeaderProps {
  showReset?: boolean;
  onReset?: () => void;
}

const Header: React.FC<HeaderProps> = ({ showReset, onReset }) => {
  return (
    <header className="bg-white shadow-sm border-b border-slate-200">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <i className="fa-solid fa-book-open text-3xl text-teal-600"></i>
          <h1 className="text-2xl font-bold text-slate-800 ml-3">
            책과 함께
          </h1>
          <span className="ml-2 text-sm text-slate-500 hidden md:inline">AI 온책읽기 통합 지원 솔루션</span>
        </div>
        {showReset && (
          <button
            onClick={onReset}
            className="px-4 py-2 bg-slate-100 text-slate-600 text-sm font-medium rounded-md hover:bg-slate-200 transition-colors"
          >
            <i className="fa-solid fa-rotate-left mr-2"></i>
            처음으로
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;