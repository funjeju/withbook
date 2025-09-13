import React from 'react';

const StatCard: React.FC<{ icon: string; value: string; label: string; color: string }> = ({ icon, value, label, color }) => (
    <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm flex items-center gap-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${color}`}>
            <i className={`${icon} text-white text-xl`}></i>
        </div>
        <div>
            <p className="text-2xl font-bold text-slate-800">{value}</p>
            <p className="text-sm text-slate-500">{label}</p>
        </div>
    </div>
);

const AssessmentPortfolio: React.FC = () => {
    return (
        <div className="bg-slate-50 rounded-b-2xl border-x border-b border-slate-200">
            <div className="p-6 md:p-8 border-b border-slate-200">
                <h2 className="text-xl font-bold text-slate-700">평가 및 포트폴리오</h2>
                <p className="text-slate-500 mt-1">
                    프로젝트 전 과정에 걸친 학생들의 활동 데이터를 종합하여, 성취도를 분석하고 개별 포트폴리오를 생성합니다.
                </p>
            </div>

            <div className="p-6 md:p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard icon="fa-solid fa-users" value="25 / 25명" label="프로젝트 참여율" color="bg-teal-500" />
                    <StatCard icon="fa-solid fa-pen-to-square" value="92%" label="과제 평균 제출율" color="bg-sky-500" />
                    <StatCard icon="fa-solid fa-comments" value="128건" label="총 상호작용 (댓글, 공감)" color="bg-amber-500" />
                </div>

                <div className="bg-white rounded-lg border border-slate-200 p-6">
                    <h3 className="font-semibold text-slate-800 mb-4">AI 기반 종합 분석 리포트</h3>
                    <div className="text-center py-12 bg-slate-50 rounded-md">
                        <i className="fa-solid fa-chart-line text-5xl text-slate-300 mb-4"></i>
                        <p className="text-slate-500 mb-6">아직 분석을 위한 데이터가 충분하지 않습니다.<br/>모든 활동이 종료된 후 리포트 생성이 가능합니다.</p>
                         <button disabled className="px-8 py-3 bg-slate-400 text-white font-bold rounded-lg shadow-md cursor-not-allowed">
                            <i className="fa-solid fa-file-invoice mr-2"></i>
                            종합 리포트 생성하기 (준비중)
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AssessmentPortfolio;
