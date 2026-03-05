import React from 'react';

const TicketCard = ({ ticket, onAddToProgress }) => {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-3">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {ticket.id}
                </span>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${ticket.priority === 'High' ? 'bg-red-100 text-red-800' :
                        ticket.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                    }`}>
                    {ticket.priority}
                </span>
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-2">{ticket.title}</h3>
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{ticket.description}</p>

            <div className="flex justify-between items-center text-sm text-gray-500 border-t border-gray-50 pt-3">
                <span>👤 {ticket.customer}</span>
                <span className="text-xs">{new Date(ticket.createdAt).toLocaleDateString()}</span>
            </div>

            <button
                onClick={() => onAddToProgress(ticket)}
                className="w-full mt-4 bg-gray-50 hover:bg-blue-50 text-blue-600 font-medium py-2 px-4 border border-blue-100 rounded-lg transition-colors text-sm"
            >
                Work on Ticket
            </button>
        </div>
    );
};

export default TicketCard;
