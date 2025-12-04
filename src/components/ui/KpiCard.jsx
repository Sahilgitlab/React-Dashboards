import React from 'react';
import * as Icons from 'react-icons/fi';
import clsx from 'clsx';

const KpiCard = ({ title, value, subtitle, trend, icon }) => {
    const IconComponent = Icons[`Fi${icon}`] || Icons.FiActivity;

    const trendColor = trend === 'up' ? 'text-emerald-400' : trend === 'down' ? 'text-rose-400' : 'text-slate-400';
    const trendIcon = trend === 'up' ? <Icons.FiTrendingUp className="w-4 h-4 mr-1" /> : trend === 'down' ? <Icons.FiTrendingDown className="w-4 h-4 mr-1" /> : <Icons.FiMinus className="w-4 h-4 mr-1" />;

    return (
        <div className="card hover:border-slate-700 transition-colors duration-200">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
                    <h3 className="text-2xl font-bold text-slate-50">{value}</h3>
                </div>
                <div className="p-2 bg-slate-800 rounded-lg text-indigo-400">
                    <IconComponent className="w-5 h-5" />
                </div>
            </div>
            <div className={clsx("flex items-center mt-4 text-xs font-medium", trendColor)}>
                {trendIcon}
                <span>{subtitle}</span>
            </div>
        </div>
    );
};

export default KpiCard;
