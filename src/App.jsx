import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import Banner from './components/Banner';
import TicketCard from './components/TicketCard';
import TaskStatus from './components/TaskStatus';
import Footer from './components/Footer';

import ticketsData from './data/tickets.json';

function App() {
  const [availableTickets, setAvailableTickets] = useState(ticketsData);
  const [inProgressTickets, setInProgressTickets] = useState([]);
  const [resolvedCount, setResolvedCount] = useState(0);

  const handleAddToProgress = (ticket) => {
    // Check if already in progress
    if (inProgressTickets.find(t => t.id === ticket.id)) {
      toast.info('Ticket is already in progress!', { position: 'top-right' });
      return;
    }

    setInProgressTickets([...inProgressTickets, ticket]);
    toast.success(`Ticket ${ticket.id} added to In Progress!`, { position: 'top-right' });
  };

  const handleCompleteTask = (ticket) => {
    // Remove from in-progress
    setInProgressTickets(prev => prev.filter(t => t.id !== ticket.id));

    // Increase resolved count
    setResolvedCount(prev => prev + 1);

    // Remove from available tickets list
    setAvailableTickets(prev => prev.filter(t => t.id !== ticket.id));

    toast.success(`Ticket ${ticket.title} resolved successfully!`, { position: 'top-right' });
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800 bg-gray-50">
      <Navbar />

      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <Banner
          inProgressCount={inProgressTickets.length}
          resolvedCount={resolvedCount}
        />

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Side: Ticket Cards (2 Column Grid) */}
          <div className="lg:w-2/3">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Customer Tickets</h2>

            {availableTickets.length === 0 ? (
              <div className="bg-white p-10 rounded-xl text-center border border-gray-100 shadow-sm">
                <svg className="w-16 h-16 mx-auto text-green-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-xl font-bold text-gray-900">All Caught Up!</h3>
                <p className="text-gray-500 mt-2">There are no more tickets requiring your attention.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {availableTickets.map(ticket => (
                  <TicketCard
                    key={ticket.id}
                    ticket={ticket}
                    onAddToProgress={handleAddToProgress}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right Side: Task Status */}
          <div className="lg:w-1/3">
            <TaskStatus
              inProgressTickets={inProgressTickets}
              onCompleteTask={handleCompleteTask}
            />
          </div>
        </div>
      </main>

      <Footer />

      <ToastContainer autoClose={3000} />
    </div>
  );
}

export default App;
