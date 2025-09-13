
import React, { useState } from 'react';
import { RecommendationParams } from '../types';
import { GRADES, REGIONS, CATEGORIES } from '../constants';
import LoadingSpinner from './LoadingSpinner';

interface BookRecommendationFormProps {
  onGetRecommendations: (params: RecommendationParams) => void;
  isLoading: boolean;
}

const BookRecommendationForm: React.FC<BookRecommendationFormProps> = ({ onGetRecommendations, isLoading }) => {
  const [grade, setGrade] = useState<string>(GRADES[4]); // Default to 5th grade
  const [region, setRegion] = useState<string>(REGIONS[16]); // Default to Jeju
  const [categories, setCategories] = useState<string[]>([]);
  const [goal, setGoal] = useState<string>('');

  const handleCategoryChange = (categoryLabel: string) => {
    setCategories(prev =>
      prev.includes(categoryLabel)
        ? prev.filter(c => c !== categoryLabel)
        : [...prev, categoryLabel]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGetRecommendations({ grade, region, categories, goal });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="grade" className="block text-sm font-medium text-slate-700 mb-1">학년 선택</label>
          <select
            id="grade"
            value={grade}
            onChange={e => setGrade(e.target.value)}
            className="w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
          >
            {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="region" className="block text-sm font-medium text-slate-700 mb-1">지역 정보</label>
          <select
            id="region"
            value={region}
            onChange={e => setRegion(e.target.value)}
            className="w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
          >
            {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">관심 카테고리 (다중 선택 가능)</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {CATEGORIES.map(cat => (
            <label key={cat.id} className="flex items-center space-x-2 p-2 border border-slate-200 rounded-md hover:bg-teal-50 cursor-pointer transition">
              <input
                type="checkbox"
                checked={categories.includes(cat.label)}
                onChange={() => handleCategoryChange(cat.label)}
                className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
              />
              <span className="text-sm text-slate-600">{cat.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="goal" className="block text-sm font-medium text-slate-700 mb-1">수업 목표 (자유 입력)</label>
        <textarea
          id="goal"
          value={goal}
          onChange={e => setGoal(e.target.value)}
          rows={3}
          placeholder="예: 다문화 가정 학생에 대한 이해를 높일 수 있는 책"
          className="w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
        ></textarea>
      </div>

      <div className="text-right">
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors duration-200"
        >
          {isLoading ? (
            <>
              <LoadingSpinner />
              <span className="ml-2">추천받는 중...</span>
            </>
          ) : (
            <>
              <i className="fa-solid fa-wand-magic-sparkles mr-2"></i>
              <span>AI 도서 추천받기</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default BookRecommendationForm;
