import React, { useState, useCallback } from 'react';
import { Book } from './types';
import { fetchBookRecommendations } from './services/geminiService';
import Header from './components/Header';
import BookRecommendationForm from './components/BookRecommendationForm';
import ResultsDisplay from './components/ResultsDisplay';
import BookDetailModal from './components/BookDetailModal';
import ErrorMessage from './components/ErrorMessage';
import InitialChoice from './components/InitialChoice';
import SpecificBookSearch from './components/SpecificBookSearch';
import ProjectHub from './components/ProjectHub';

type AppMode = 'initial' | 'recommendation' | 'specificBookSearch' | 'projectHub';

const App: React.FC = () => {
  const [appMode, setAppMode] = useState<AppMode>('initial');
  const [projectBook, setProjectBook] = useState<Book | null>(null);

  const [recommendations, setRecommendations] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const handleGetRecommendations = useCallback(async (params: any) => {
    setIsLoading(true);
    setError(null);
    setRecommendations([]);
    try {
      const books = await fetchBookRecommendations(params);
      setRecommendations(books);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred. Please check the console and ensure your API key is correctly configured.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSelectBook = (book: Book) => {
    setSelectedBook(book);
  };

  const handleCloseModal = () => {
    setSelectedBook(null);
  };
  
  const handleStartProject = (book: Book) => {
    setProjectBook(book);
    setAppMode('projectHub');
    setSelectedBook(null);
  };

  const handleReset = () => {
    setAppMode('initial');
    setProjectBook(null);
    setRecommendations([]);
    setError(null);
    setIsLoading(false);
    setSelectedBook(null);
  };

  const renderContent = () => {
    switch(appMode) {
      case 'initial':
        return <InitialChoice onSelectMode={setAppMode} />;
      case 'recommendation':
        return (
          <>
            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-slate-200">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-700 mb-2">AI 도서 추천받기</h2>
              <p className="text-slate-500 mb-6">수업 목표와 학급 특성에 맞는 온책읽기 도서를 AI가 추천해 드립니다.</p>
              <BookRecommendationForm onGetRecommendations={handleGetRecommendations} isLoading={isLoading} />
            </div>
            {error && <ErrorMessage message={error} />}
            <ResultsDisplay 
              books={recommendations}
              isLoading={isLoading}
              onSelectBook={handleSelectBook} 
            />
          </>
        );
      case 'specificBookSearch':
        return <SpecificBookSearch onBookConfirmed={handleStartProject} />;
      case 'projectHub':
        if (projectBook) {
          return <ProjectHub book={projectBook} />;
        }
        // Fallback if no project book is set
        handleReset();
        return null;
      default:
        return <InitialChoice onSelectMode={setAppMode} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <Header showReset={appMode !== 'initial'} onReset={handleReset} />
      <main className="container mx-auto p-4 md:p-8">
        {renderContent()}
      </main>
      
      {selectedBook && (
        <BookDetailModal 
          book={selectedBook} 
          onClose={handleCloseModal}
          onStartProject={handleStartProject}
        />
      )}
    </div>
  );
};

export default App;