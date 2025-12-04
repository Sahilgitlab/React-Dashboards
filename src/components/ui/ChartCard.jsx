import React from 'react';

const ChartCard = ({ title, description, children }) => {
    return (
        <div className="card h-full flex flex-col">
            <div className="mb-6">
                <h3 className="text-lg font-semibold text-slate-50">{title}</h3>
                {description && <p className="text-slate-400 text-sm mt-1">{description}</p>}
            </div>
            <div className="flex-grow w-full min-h-[300px]">
                {children}
            </div>
        </div>
    );
};

export default ChartCard;
