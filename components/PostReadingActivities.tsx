import React, { useState } from 'react';
import { Book } from '../types';
import PrintSettingsModal from './PrintSettingsModal';
import PostReadingPrintableModal from './PostReadingPrintableModal';
import { getPostReadingWorksheetData } from '../services/worksheetDataService';
import { PrintSettings } from '../types';
import PostReadingEditorModal from './PostReadingEditorModal';

interface PostReadingActivitiesProps {
  book: Book;
  onPhaseComplete: () => void;
}

const ALL_ACTIVITIES = {
  analytical: [
    { id: 'structured-review', icon: 'fa-solid fa-pen-nib', title: '구조화된 서평 쓰기', description: '논리적인 글쓰기 도구로 책의 가치를 평가합니다.' },
    { id: 'deep-discussion', icon: 'fa-solid fa-comments', title: '최종 심층 토론회', description: '책의 핵심 논제에 대해 공식적인 토론을 진행합니다.' },
  ],
  creative: [
    { id: 'book-trailer', icon: 'fa-solid fa-film', title: '북 트레일러 만들기', description: '간편 영상 편집기로 책 예고편을 제작합니다.' },
    { id: 'cover-design', icon: 'fa-solid fa-palette', title: '나만의 북 커버 디자인', description: '책의 주제를 재해석하여 새로운 표지를 디자인합니다.' },
    { id: 'character-sns', icon: 'fa-solid fa-at', title: '등장인물 SNS 채널', description: '등장인물의 시점에서 가상의 SNS를 만들어봅니다.' },
  ],
  applicative: [
    { id: 'social-campaign', icon: 'fa-solid fa-bullhorn', title: '소셜 캠페인 기획', description: '책의 주제를 사회 문제와 연결하여 캠페인을 기획합니다.' },
    { id: 'ask-author', icon: 'fa-solid fa-microphone-lines', title: '작가/전문가에게 질문', description: '깊이 있는 질문을 모아 작가에게 전달합니다.' },
  ]
};

const ALL_ACTIVITIES_FLAT = [
    ...ALL_ACTIVITIES.analytical, 
    ...ALL_ACTIVITIES.creative, 
    ...ALL_ACTIVITIES.applicative
];

const ActivityCategory: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="flex-1">
    <h3 className="text-lg font-bold text-slate-700 text-center mb-4 pb-2 border-b-2 border-slate-200">{title}</h3>
    <div className="space-y-4">
      {children}
    </div>
  </div>
);

const SelectableActivityCard: React.FC<{ icon: string; title: string; description: string; isSelected: boolean; onSelect: () => void; }> = ({ icon, title, description, isSelected, onSelect }) => (
  <div 
    onClick={onSelect}
    className={`relative bg-white p-4 rounded-lg border-2 shadow-sm hover:shadow-md transition-all cursor-pointer ${isSelected ? 'border-teal-500 bg-teal-50' : 'border-slate-200 hover:border-teal-300'}`}
  >
    <div className={`absolute top-3 right-3 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${isSelected ? 'bg-teal-500 border-teal-600' : 'border-slate-300 bg-white'}`}>
      {isSelected && <i className="fa-solid fa-check text-white text-xs"></i>}
    </div>
    <div className="flex items-start gap-4 pr-6">
      <div className="text-teal-600 text-2xl w-8 text-center pt-1"><i className={icon}></i></div>
      <div>
        <h4 className="font-semibold text-slate-800">{title}</h4>
        <p className="text-sm text-slate-500">{description}</p>
      </div>
    </div>
  </div>
);


const PostReadingActivities: React.FC<PostReadingActivitiesProps> = ({ book, onPhaseComplete }) => {
  const [view, setView] = useState<'selecting' | 'menu'>('selecting');
  const [selectedActivities, setSelectedActivities] = useState<Set<string>>(new Set());
  
  const [isPrintSettingsOpen, setIsPrintSettingsOpen] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isPrintPreviewOpen, setIsPrintPreviewOpen] = useState(false);
  
  const [activityForPrint, setActivityForPrint] = useState<any | null>(null);
  const [printSettings, setPrintSettings] = useState<PrintSettings | null>(null);
  const [worksheetData, setWorksheetData] = useState<Record<string, string> | null>(null);

  const handleSelectActivity = (id: string) => {
    setSelectedActivities(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleConfirmMenu = () => {
    setView('menu');
  };

  const handleGoBackToSelection = () => {
    setView('selecting');
  };
  
  const handleStartWorksheetCreation = (activityId: string) => {
    const activity = ALL_ACTIVITIES_FLAT.find(a => a.id === activityId);
    if (activity) {
      setActivityForPrint(activity);
      setIsPrintSettingsOpen(true);
    }
  };

  const handleOpenEditor = (settings: PrintSettings) => {
    if (!activityForPrint) return;
    const data = getPostReadingWorksheetData(activityForPrint.id, book);
    setPrintSettings(settings);
    setWorksheetData(data);
    setIsPrintSettingsOpen(false);
    setIsEditorOpen(true);
  };
  
  const handleEditorConfirm = (editedData: Record<string, string>) => {
    setWorksheetData(editedData);
    setIsEditorOpen(false);
    setIsPrintPreviewOpen(true);
  };
  
  const renderSelectionView = () => {
    const isButtonDisabled = selectedActivities.size < 3 || selectedActivities.size > 5;
    return (
        <>
            <div className="p-6 md:p-8 border-b border-slate-200">
                <h2 className="text-xl font-bold text-slate-700">독후 활동 설계하기</h2>
                <p className="text-slate-500 mt-1">학생들의 흥미와 강점을 고려하여 다양한 마무리 활동을 설계하고 제시합니다. 아래 활동들 중에서 3~5개를 선택하여 '우리 반 활동 메뉴판'을 구성하세요.</p>
            </div>

            <div className="p-6 md:p-8">
                <div className="flex flex-col lg:flex-row gap-8">
                <ActivityCategory title="분석적 종합">
                    {ALL_ACTIVITIES.analytical.map(act => <SelectableActivityCard key={act.id} {...act} isSelected={selectedActivities.has(act.id)} onSelect={() => handleSelectActivity(act.id)} />)}
                </ActivityCategory>
                <ActivityCategory title="창의적 표현">
                    {ALL_ACTIVITIES.creative.map(act => <SelectableActivityCard key={act.id} {...act} isSelected={selectedActivities.has(act.id)} onSelect={() => handleSelectActivity(act.id)} />)}
                </ActivityCategory>
                <ActivityCategory title="사회적 적용">
                    {ALL_ACTIVITIES.applicative.map(act => <SelectableActivityCard key={act.id} {...act} isSelected={selectedActivities.has(act.id)} onSelect={() => handleSelectActivity(act.id)} />)}
                </ActivityCategory>
                </div>
            </div>
            
            <div className="p-6 md:p-8 text-center bg-slate-100/70 border-t border-slate-200">
                <button 
                disabled={isButtonDisabled} 
                onClick={handleConfirmMenu}
                className="px-8 py-3 bg-teal-600 text-white font-bold rounded-lg shadow-md hover:bg-teal-700 transition-colors duration-200 disabled:bg-slate-400 disabled:cursor-not-allowed"
                >
                <i className="fa-solid fa-list-check mr-2"></i>
                우리 반 활동 메뉴판 구성하기 ({selectedActivities.size}개 선택됨)
                </button>
                {isButtonDisabled && <p className="text-sm text-slate-500 mt-3">활동을 3개에서 5개 사이로 선택해주세요.</p>}
            </div>
        </>
    );
  };

  const renderMenuView = () => {
      const selected = ALL_ACTIVITIES_FLAT.filter(act => selectedActivities.has(act.id));
      return (
          <>
            <div className="p-6 md:p-8 border-b border-slate-200">
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="text-xl font-bold text-slate-700">우리 반 활동 메뉴판</h2>
                        <p className="text-slate-500 mt-1">구성된 활동 메뉴판입니다. 각 활동에 대한 학습지를 만들거나, 이 단계 전체를 완료하고 평가 단계로 넘어갈 수 있습니다.</p>
                    </div>
                    <button
                        onClick={handleGoBackToSelection}
                        className="ml-4 px-4 py-2 bg-white text-slate-700 font-semibold rounded-lg shadow-sm border border-slate-300 hover:bg-slate-100 transition-colors duration-200 flex-shrink-0"
                    >
                        <i className="fa-solid fa-arrow-left mr-2"></i>
                        활동 다시 선택
                    </button>
                </div>
            </div>
            <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {selected.map(activity => (
                    <div key={activity.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
                        <div className="flex items-start gap-4 mb-4">
                            <div className="text-teal-600 text-3xl w-10 text-center"><i className={activity.icon}></i></div>
                            <div>
                                <h4 className="text-lg font-bold text-slate-800">{activity.title}</h4>
                                <p className="text-sm text-slate-500 mt-1">{activity.description}</p>
                            </div>
                        </div>
                        <div className="mt-auto text-right">
                            <button
                                onClick={() => handleStartWorksheetCreation(activity.id)}
                                className="px-4 py-2 bg-white text-teal-700 font-semibold rounded-lg shadow-sm border border-teal-600 hover:bg-teal-50 transition-colors text-sm"
                            >
                                <i className="fa-solid fa-print mr-2"></i>학습지 만들기
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            <div className="p-6 md:p-8 text-center bg-slate-100/70 border-t border-slate-200">
                <button 
                    onClick={onPhaseComplete}
                    className="px-8 py-3 bg-teal-600 text-white font-bold rounded-lg shadow-md hover:bg-teal-700 transition-colors"
                >
                    독후 활동 완료하고 다음 단계로<i className="fa-solid fa-arrow-right ml-2"></i>
                </button>
            </div>
          </>
      );
  };

  return (
    <div className="bg-slate-50 rounded-b-2xl border-x border-b border-slate-200">
      {view === 'selecting' ? renderSelectionView() : renderMenuView()}
      
      {isPrintSettingsOpen && activityForPrint && (
            <PrintSettingsModal
                isOpen={isPrintSettingsOpen}
                onClose={() => setIsPrintSettingsOpen(false)}
                selectedActivities={[{name: activityForPrint.title, type: activityForPrint.id as any, description: '', tags: []}]} // Adapt to fit props
                onConfirm={handleOpenEditor}
            />
        )}
        
        {isEditorOpen && activityForPrint && worksheetData && (
            <PostReadingEditorModal
                isOpen={isEditorOpen}
                onClose={() => setIsEditorOpen(false)}
                initialData={worksheetData}
                onConfirm={handleEditorConfirm}
            />
        )}
        
        {isPrintPreviewOpen && printSettings && activityForPrint && worksheetData && (
            <PostReadingPrintableModal
                isOpen={isPrintPreviewOpen}
                onClose={() => setIsPrintPreviewOpen(false)}
                activity={activityForPrint}
                book={book}
                printSettings={printSettings}
                worksheetData={worksheetData}
            />
        )}
    </div>
  );
};

export default PostReadingActivities;