import React from 'react';

const ModelPerformance = () => {
    return (
        <div className="flex flex-col items-center justify-center h-[60vh] text-center">
            <div className="bg-slate-900 p-6 rounded-full mb-4">
                <span className="text-4xl">📈</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-100 mb-2">Model Performance</h2>
            <p className="text-slate-400 max-w-md">
                Detailed model metrics and comparison tools will be available here in the next update.
            </p>
        </div>
    );
};

export default ModelPerformance;
