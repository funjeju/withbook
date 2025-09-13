import React, { useState, useEffect } from 'react';
import { Book, Activity, PrintSettings } from '../types';
import { fetchPreReadingActivities } from '../services/geminiService';
import { getDefaultWorksheetData } from '../services/worksheetDataService';
import ErrorMessage from './ErrorMessage';
import AssignmentSettingsModal from './AssignmentSettingsModal';
import PreReadingMonitoringDashboard from './PreReadingMonitoringDashboard';
import PrintSettingsModal from './PrintSettingsModal';
import PrintableWorksheetsModal from './PrintableWorksheetsModal';
import PreReadingEditorModal from './PreReadingEditorModal';

interface PreReadingActivitiesProps {
  book: Book;
  onPhaseComplete: () => void;
}

export interface AssignmentSettings {
    instructions: string;
    dueDate: string;
    dueTime: string;
    sharingOption: 'anonymous' | 'realname' | 'private';
    allowFeedback: boolean;
}

const ActivityCard: React.FC<{ 
    activity: Activity; 
    icon: string; 
    color: string;
    isSelected: boolean;
    onSelect: () => void;
}> = ({ activity, icon, color, isSelected, onSelect }) => (
  <div 
    className={`relative bg-white rounded-xl shadow-md border-2 p-6 cursor-pointer transition-all duration-200 flex flex-col ${isSelected ? 'border-teal-500 bg-teal-50 shadow-lg' : 'border-slate-200 hover:shadow-lg hover:border-teal-300'}`}
    onClick={onSelect}
  >
    <div className={`absolute top-4 right-4 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${isSelected ? 'bg-teal-500 border-teal-600' : 'border-slate-300 bg-white'}`}>
      {isSelected && <i className="fa-solid fa-check text-white text-xs"></i>}
    </div>
    <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${color} mb-4`}>
      <i className={`${icon} text-white text-2xl`}></i>
    </div>
    <h3 className="text-lg font-bold text-slate-800 mb-2">{activity.name}</h3>
    <div className="text-slate-600 text-sm leading-6 mb-4 space-y-3 flex-grow">
        {activity.description.split('\\n').map((paragraph, index) => (
            paragraph.trim() && <p key={index}>{paragraph.trim()}</p>
        ))}
    </div>
    <div className="flex flex-wrap gap-2 mt-auto">
        {activity.tags.map(tag => (
            <span key={tag} className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full">{tag}</span>
        ))}
    </div>
  </div>
);

const ActivityCardSkeleton: React.FC = () => (
    <div className="bg-white rounded-xl shadow-md border-2 border-slate-200 p-6 flex flex-col animate-pulse">
        <div className="w-14 h-14 rounded-xl bg-slate-200 mb-4"></div>
        <div className="h-5 bg-slate-200 rounded w-3/4 mb-3"></div>
        <div className="space-y-2 flex-grow mb-4">
            <div className="h-3 bg-slate-200 rounded w-full"></div>
            <div className="h-3 bg-slate-200 rounded w-5/6"></div>
            <div className="h-3 bg-slate-200 rounded w-full"></div>
        </div>
        <div className="flex flex-wrap gap-2 mt-auto">
            <div className="h-5 bg-slate-200 rounded-full w-16"></div>
            <div className="h-5 bg-slate-200 rounded-full w-20"></div>
        </div>
    </div>
);


const PreReadingActivities: React.FC<PreReadingActivitiesProps> = ({ book, onPhaseComplete }) => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [postedActivities, setPostedActivities] = useState<Activity[]>([]);
  
  const [isAssignmentModalOpen, setIsAssignmentModalOpen] = useState(false);
  const [isPrintSettingsModalOpen, setIsPrintSettingsModalOpen] = useState(false);
  const [isEditorModalOpen, setIsEditorModalOpen] = useState(false);
  const [isPrintPreviewModalOpen, setIsPrintPreviewModalOpen] = useState(false);
  
  const [assignmentStatus, setAssignmentStatus] = useState<'selecting' | 'posted'>('selecting');
  const [assignmentSettings, setAssignmentSettings] = useState<AssignmentSettings | null>(null);
  const [printSettings, setPrintSettings] = useState<PrintSettings | null>(null);
  const [worksheetData, setWorksheetData] = useState<Record<string, string> | null>(null);


  useEffect(() => {
    const getActivities = async () => {
      setIsLoading(true);
      setError(null);
      const cacheKey = `preReadingActivities-${book.title}`;

      try {
        const cachedData = sessionStorage.getItem(cacheKey);
        if (cachedData) {
          setActivities(JSON.parse(cachedData));
          return;
        }

        const result = await fetchPreReadingActivities(book);
        sessionStorage.setItem(cacheKey, JSON.stringify(result));
        setActivities(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load activities.');
      } finally {
        setIsLoading(false);
      }
    };
    if (assignmentStatus === 'selecting') {
        getActivities();
    }
  }, [book, assignmentStatus]);

  const handleSelectActivity = (activity: Activity) => {
    setSelectedActivity(prev => 
      prev?.type === activity.type ? null : activity
    );
  };

  const handlePostAssignment = (settings: AssignmentSettings) => {
    if (selectedActivity) {
      setPostedActivities([selectedActivity]);
    }
    setAssignmentSettings(settings);
    setAssignmentStatus('posted');
    setIsAssignmentModalOpen(false);
    onPhaseComplete();
  };

  const handleOpenEditor = (settings: PrintSettings) => {
    if (!selectedActivity) return;
    setPrintSettings(settings);
    setWorksheetData(getDefaultWorksheetData(selectedActivity, book));
    setIsPrintSettingsModalOpen(false);
    setIsEditorModalOpen(true);
  };

  const handleEditorConfirm = (editedData: Record<string, string>) => {
    setWorksheetData(editedData);
    setIsEditorModalOpen(false);
    setIsPrintPreviewModalOpen(true);
  };

  const handleCompletePhase = () => {
    setIsPrintPreviewModalOpen(false);
    onPhaseComplete();
  };


  const getActivityVisuals = (type: Activity['type']) => {
    switch (type) {
      case 'cover_explorer': return { icon: 'fa-solid fa-magnifying-glass', color: 'bg-sky-500' };
      case 'kwl_board': return { icon: 'fa-solid fa-table-columns', color: 'bg-amber-500' };
      case 'keyword_mindmap': return { icon: 'fa-solid fa-brain', color: 'bg-violet-500' };
      case 'research_mission': return { icon: 'fa-solid fa-flag-checkered', color: 'bg-rose-500' };
      default: return { icon: 'fa-solid fa-star', color: 'bg-slate-500' };
    }
  };
  
  const renderSelectionContent = () => {
    if (isLoading) {
      return (
        <div className="p-6 md:p-8">
          <div className="text-center mb-8">
            <h3 className="text-xl font-bold text-slate-700 animate-pulse">AI가 책의 특성을 분석하여 활동을 추천하고 있습니다...</h3>
            <p className="text-slate-500 mt-1">잠시만 기다려 주세요.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <ActivityCardSkeleton />
            <ActivityCardSkeleton />
            <ActivityCardSkeleton />
          </div>
        </div>
      );
    }
    
    if (error) return <div className="p-4"><ErrorMessage message={error} /></div>;

    return (
      <>
        <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {activities.map((activity) => (
            <ActivityCard 
                key={activity.type} 
                activity={activity}
                {...getActivityVisuals(activity.type)} 
                isSelected={selectedActivity?.type === activity.type}
                onSelect={() => handleSelectActivity(activity)}
            />
            ))}
        </div>
        <div className="p-6 md:p-8 text-center bg-slate-100/70 border-t border-slate-200">
            <div className="max-w-xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
                 <button
                    disabled={!selectedActivity}
                    onClick={() => setIsPrintSettingsModalOpen(true)}
                    className="px-6 py-3 bg-white text-teal-700 font-bold rounded-lg shadow-sm border border-teal-600 hover:bg-teal-50 transition-colors duration-200 disabled:bg-slate-200 disabled:text-slate-400 disabled:border-slate-300 disabled:cursor-not-allowed"
                >
                    <i className="fa-solid fa-print mr-2"></i>인쇄용 학습지로 만들기
                </button>
                <button
                    disabled={!selectedActivity}
                    onClick={() => setIsAssignmentModalOpen(true)}
                    className="px-6 py-3 bg-teal-600 text-white font-bold rounded-lg shadow-md hover:bg-teal-700 transition-colors duration-200 disabled:bg-slate-400 disabled:cursor-not-allowed"
                >
                    <i className="fa-solid fa-paper-plane mr-2"></i>온라인 과제로 제시하기
                </button>
            </div>
             {!selectedActivity && <p className="text-sm text-slate-500 mt-3">진행할 활동을 먼저 선택해주세요.</p>}
        </div>
      </>
    );
  };

  return (
    <div className="bg-slate-50 rounded-b-2xl border-x border-b border-slate-200">
       <div className="p-6 md:p-8 border-b border-slate-200">
          <h2 className="text-xl font-bold text-slate-700">데이터 기반 활동 추천</h2>
          <p className="text-slate-500 mt-1">
            {assignmentStatus === 'selecting' 
                ? 'AI가 책의 특성을 분석하여 가장 효과적인 사전 활동 3가지를 추천합니다. 진행할 활동을 선택하세요.'
                : '선택한 활동이 학생들에게 과제로 게시되었습니다.'
            }
        </p>
        </div>
        {assignmentStatus === 'selecting' ? renderSelectionContent() : (
            assignmentSettings && <PreReadingMonitoringDashboard book={book} activities={postedActivities} settings={assignmentSettings} />
        )}
        {isAssignmentModalOpen && selectedActivity && (
            <AssignmentSettingsModal 
                isOpen={isAssignmentModalOpen}
                onClose={() => setIsAssignmentModalOpen(false)}
                selectedActivities={[selectedActivity]}
                onPostAssignment={handlePostAssignment}
            />
        )}
        {isPrintSettingsModalOpen && selectedActivity && (
            <PrintSettingsModal
                isOpen={isPrintSettingsModalOpen}
                onClose={() => setIsPrintSettingsModalOpen(false)}
                selectedActivities={[selectedActivity]}
                onConfirm={handleOpenEditor}
            />
        )}
        {isEditorModalOpen && selectedActivity && worksheetData && (
            <PreReadingEditorModal
                isOpen={isEditorModalOpen}
                onClose={() => setIsEditorModalOpen(false)}
                initialData={worksheetData}
                onConfirm={handleEditorConfirm}
            />
        )}
        {isPrintPreviewModalOpen && printSettings && selectedActivity && worksheetData && (
            <PrintableWorksheetsModal
                isOpen={isPrintPreviewModalOpen}
                onClose={() => setIsPrintPreviewModalOpen(false)}
                onComplete={handleCompletePhase}
                activities={[selectedActivity]}
                book={book}
                printSettings={printSettings}
                worksheetData={worksheetData}
            />
        )}
    </div>
  );
};

export default PreReadingActivities;