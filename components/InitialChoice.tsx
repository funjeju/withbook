import React from 'react';

interface InitialChoiceProps {
  onSelectMode: (mode: 'recommendation' | 'specificBookSearch') => void;
}

const ChoiceCard: React.FC<{
  icon: string;
  title: string;
  description: string;
  onClick: () => void;
}> = ({ icon, title, description, onClick }) => (
  <div
    onClick={onClick}
    className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200 text-center flex flex-col items-center cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
  >
    <i className={`${icon} text-5xl text-teal-600 mb-4`}></i>
    <h3 className="text-2xl font-bold text-slate-800 mb-2">{title}</h3>
    <p className="text-slate-500">{description}</p>
  </div>
);

const InitialChoice: React.FC<InitialChoiceProps> = ({ onSelectMode }) => {
  return (
    <div className="max-w-4xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-slate-800 mb-4">온책읽기 프로젝트를 어떻게 시작할까요?</h2>
      <p className="text-lg text-slate-500 mb-12">두 가지 방법 중 하나를 선택하여 수업 설계를 시작하세요.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <ChoiceCard
          icon="fa-solid fa-wand-magic-sparkles"
          title="AI 도서 추천받기"
          description="수업 목표와 학급 특성에 맞는 최적의 도서를 AI에게 추천받습니다."
          onClick={() => onSelectMode('recommendation')}
        />
        <ChoiceCard
          icon="fa-solid fa-book-bookmark"
          title="정해진 도서로 시작하기"
          description="이미 읽기로 정한 책이 있다면, 해당 도서를 검색하여 활동 설계를 시작합니다."
          onClick={() => onSelectMode('specificBookSearch')}
        />
      </div>
    </div>
  );
};

export default InitialChoice;
