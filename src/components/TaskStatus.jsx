import React from 'react';

const TaskStatus = ({ inProgressTickets, onCompleteTask, resolvedTickets }) => {
    return (
        <div className="w-full">
            <h3 className="text-[22px] font-bold text-gray-700 mb-5">Task Status</h3>

            <div className="mb-10 space-y-4">
                {inProgressTickets.length === 0 ? (
                    <p className="text-gray-500 text-[15px]">No tasks in progress.</p>
                ) : (
                    inProgressTickets.map(ticket => (
                        <div key={ticket.id} className="bg-white rounded-sm p-4 shadow-sm border border-gray-100">
                            <h4 className="font-medium text-gray-900 text-[15px] mb-4">{ticket.title}</h4>
                            <button
                                onClick={() => onCompleteTask(ticket)}
                                className="w-full bg-[#10b981] hover:bg-[#059669] text-white py-2.5 rounded-sm text-[15px] font-medium transition-colors"
                            >
                                Complete
                            </button>
                        </div>
                    ))
                )}
            </div>

            <h3 className="text-[22px] font-bold text-gray-700 mb-5">Resolved Task</h3>

            <div className="space-y-3">
                {resolvedTickets.length === 0 ? (
                    <p className="text-gray-500 text-[15px]">No resolved tasks yet.</p>
                ) : (
                    resolvedTickets.map(ticket => (
                        <div key={ticket.id} className="bg-[#eef2ff] rounded-sm p-4 text-[#1e1b4b] text-[15px] font-medium">
                            {ticket.title}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default TaskStatus;
