import React, { useState } from 'react';
import { Book } from '../types';
import PreReadingActivities from './PreReadingActivities';
import ImageWithFallback from './ImageWithFallback';
import DuringReadingWizard from './DuringReadingWizard';
import PostReadingActivities from './PostReadingActivities';
import AssessmentPortfolio from './AssessmentPortfolio';

interface ProjectHubProps {
  book: Book;
}

type ActiveTab = 'pre-reading' | 'during-reading' | 'post-reading' | 'assessment';

const ProjectHub: React.FC<ProjectHubProps> = ({ book }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('pre-reading');
  const [completedPhases, setCompletedPhases] = useState<Set<ActiveTab>>(new Set());
  const [unlockedPhases, setUnlockedPhases] = useState<Set<ActiveTab>>(new Set(['pre-reading']));
  const [isWizardOpen, setIsWizardOpen] = useState(false);

  const handlePhaseComplete = (phase: ActiveTab) => {
    const newCompleted = new Set(completedPhases).add(phase);
    setCompletedPhases(newCompleted);

    const newUnlocked = new Set(unlockedPhases);
    if (phase === 'pre-reading') {
        newUnlocked.add('during-reading');
        setActiveTab('during-reading');
    } else if (phase === 'during-reading') {
      newUnlocked.add('post-reading');
      setActiveTab('post-reading');
    } else if (phase === 'post-reading') {
      newUnlocked.add('assessment');
      setActiveTab('assessment');
    }

    setUnlockedPhases(newUnlocked);
  };
  
  const handleWizardCompletion = (proceedToNextPhase: boolean) => {
    setIsWizardOpen(false); // Always close the wizard
    if (proceedToNextPhase) {
        handlePhaseComplete('during-reading');
    }
  };

  const handleStartOnlineActivity = () => {
    if (window.confirm("온라인 활동을 시작하시겠습니까? 학생들에게 참여 링크가 생성됩니다.")) {
        alert("온라인 활동이 시작되었습니다!");
        handlePhaseComplete('during-reading');
    }
  };


  const tabs: { id: ActiveTab; label: string; icon: string }[] = [
    { id: 'pre-reading', label: '사전 활동', icon: 'fa-solid fa-lightbulb' },
    { id: 'during-reading', label: '독서 중 활동', icon: 'fa-solid fa-book-open-reader' },
    { id: 'post-reading', label: '독후 활동', icon: 'fa-solid fa-feather-pointed' },
    { id: 'assessment', label: '평가 및 포트폴리오', icon: 'fa-solid fa-chart-line' },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'pre-reading':
        return <PreReadingActivities book={book} onPhaseComplete={() => handlePhaseComplete('pre-reading')} />;
      case 'during-reading':
        return (
            <div className="text-center p-8 bg-white rounded-b-lg">
                <div className="max-w-md mx-auto">
                    <i className="fa-solid fa-book-open-reader text-5xl text-slate-300 mb-4"></i>
                    <h3 className="text-xl font-bold text-slate-700">독서 중 활동</h3>
                    <p className="text-slate-500 mt-2 mb-6">
                        학생들이 책을 깊이 있게 이해하고 분석할 수 있도록, 다양한 유형의 독서 중 활동을 설계하고 진행합니다.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <button 
                            onClick={() => setIsWizardOpen(true)}
                            className="px-6 py-3 bg-white text-teal-700 font-bold rounded-lg shadow-sm border border-teal-600 hover:bg-teal-50 transition-colors duration-200"
                        >
                            <i className="fa-solid fa-print mr-2"></i>인쇄용 학습지 패키지 만들기
                        </button>
                        <button 
                            onClick={handleStartOnlineActivity}
                            className="px-6 py-3 bg-teal-600 text-white font-bold rounded-lg shadow-md hover:bg-teal-700 transition-colors duration-200"
                        >
                            <i className="fa-solid fa-laptop mr-2"></i>온라인 활동 시작하기
                        </button>
                    </div>
                </div>
            </div>
        );
      case 'post-reading':
        return <PostReadingActivities book={book} onPhaseComplete={() => handlePhaseComplete('post-reading')} />;
      case 'assessment':
        return <AssessmentPortfolio />;
      default:
        return null;
    }
  };

  return (
    <>
      <div className="max-w-6xl mx-auto">
        <header className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-slate-200 flex flex-col md:flex-row gap-8 items-center">
          <ImageWithFallback 
            src={book.coverImageUrl} 
            alt={book.title}
            className="w-32 md:w-40 aspect-[2/3] object-cover rounded-lg shadow-md flex-shrink-0"
            bookTitle={book.title}
            author={book.author}
          />
          <div>
            <span className="text-sm font-semibold text-teal-600">온책읽기 프로젝트</span>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mt-1">{book.title}</h1>
            <p className="text-lg text-slate-500 mt-2">{book.author}</p>
          </div>
        </header>

        <main className="mt-8">
          <div className="border-b border-slate-200">
            <nav className="-mb-px flex space-x-2 md:space-x-8" aria-label="Tabs">
              {tabs.map(tab => {
                  const isUnlocked = unlockedPhases.has(tab.id);
                  const isCompleted = completedPhases.has(tab.id);
                  return (
                      <button
                          key={tab.id}
                          onClick={() => isUnlocked && setActiveTab(tab.id)}
                          disabled={!isUnlocked}
                          className={`flex items-center whitespace-nowrap py-4 px-2 md:px-4 border-b-4 text-base md:text-lg font-semibold transition-colors disabled:cursor-not-allowed ${
                          activeTab === tab.id
                              ? 'border-teal-500 text-teal-600'
                              : 'border-transparent text-slate-400 disabled:text-slate-300'
                          } ${isUnlocked ? 'hover:text-teal-600 hover:border-teal-300' : ''}`}
                      >
                          {isCompleted ? <i className="fa-solid fa-check-circle text-green-500 mr-2"></i> : <i className={`${tab.icon} mr-2`}></i>}
                          {tab.label}
                      </button>
                  )
              })}
            </nav>
          </div>
          <div>
              {renderTabContent()}
          </div>
        </main>
      </div>
      {isWizardOpen && (
        <DuringReadingWizard 
            book={book} 
            isOpen={isWizardOpen} 
            onClose={() => setIsWizardOpen(false)} 
            onWizardComplete={handleWizardCompletion}
        />
      )}
    </>
  );
};

export default ProjectHub;
