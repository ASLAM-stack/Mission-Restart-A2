import React from 'react';

const TaskStatus = ({ inProgressTickets, onCompleteTask }) => {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="bg-blue-100 text-blue-600 p-2 rounded-lg mr-3">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                    </svg>
                </span>
                Task Status
            </h3>

            {inProgressTickets.length === 0 ? (
                <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                    <p>No tickets currently in progress.</p>
                    <p className="text-sm mt-1">Select a ticket to begin.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {inProgressTickets.map(ticket => (
                        <div key={ticket.id} className="bg-gray-50 rounded-xl p-4 border border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                            <div className="flex-1">
                                <p className="text-xs font-semibold text-blue-600 mb-1">{ticket.id}</p>
                                <h4 className="font-medium text-gray-900 text-sm leading-snug">{ticket.title}</h4>
                            </div>
                            <button
                                onClick={() => onCompleteTask(ticket)}
                                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors w-full sm:w-auto flex-shrink-0"
                            >
                                Complete
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default TaskStatus;
