import React from 'react';
import clsx from 'clsx';

const DataTable = ({ columns, data }) => {
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b border-slate-800">
                        {columns.map((col) => (
                            <th key={col.key} className="py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                                {col.header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                    {data.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-800/50 transition-colors duration-150">
                            {columns.map((col) => (
                                <td key={`${idx}-${col.key}`} className="py-3 px-4 text-sm text-slate-300">
                                    {col.render ? col.render(row) : row[col.key]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
            {data.length === 0 && (
                <div className="text-center py-8 text-slate-500 text-sm">
                    No data available
                </div>
            )}
        </div>
    );
};

export default DataTable;
