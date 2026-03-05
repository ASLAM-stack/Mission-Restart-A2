import React from 'react';

const TicketCard = ({ ticket, onAddToProgress }) => {
    return (
        <div
            className="bg-white rounded-md p-5 shadow-sm hover:shadow-md transition-shadow cursor-pointer flex flex-col justify-between h-full"
            onClick={() => onAddToProgress(ticket)}
        >
            <div>
                <div className="flex justify-between items-start mb-3">
                    <h3 className="text-[15px] font-semibold text-gray-900 leading-tight">{ticket.title}</h3>

                    {ticket.status === 'Open' ? (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-[#dbf5e7] text-[#138e4a] ml-2 shrink-0">
                            <span className="w-2 h-2 rounded-full bg-[#1bc664] mr-1.5"></span>
                            Open
                        </span>
                    ) : (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-[#fef3c7] text-[#d97706] ml-2 shrink-0">
                            <span className="w-2 h-2 rounded-full bg-[#f59e0b] mr-1.5"></span>
                            In- Progress
                        </span>
                    )}
                </div>

                <p className="text-gray-500 text-[13px] leading-relaxed mb-6 line-clamp-2">{ticket.description}</p>
            </div>

            <div className="flex items-center justify-between text-[11px] mt-auto uppercase font-medium">
                <div className="flex items-center space-x-3">
                    <span className="text-gray-500">#{ticket.id}</span>
                    <span className={`${ticket.priority === 'HIGH PRIORITY' ? 'text-red-500' :
                            ticket.priority === 'MEDIUM PRIORITY' ? 'text-yellow-500' :
                                'text-green-500'
                        }`}>{ticket.priority}</span>
                </div>

                <div className="flex items-center space-x-3 text-gray-500 capitalize font-normal">
                    <span className="flex items-center">
                        {ticket.customer}
                    </span>
                    <span className="flex items-center">
                        <svg className="w-3 h-3 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {ticket.createdAt}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default TicketCard;
