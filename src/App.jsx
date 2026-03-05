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
  const [resolvedTickets, setResolvedTickets] = useState([]);

  const handleAddToProgress = (ticket) => {
    if (inProgressTickets.find(t => t.id === ticket.id)) {
      toast.info('Ticket is already in progress!', { position: 'top-right' });
      return;
    }

    setInProgressTickets([...inProgressTickets, ticket]);
    toast.success(`Ticket ${ticket.id} added to In Progress!`, { position: 'top-right' });
  };

  const handleCompleteTask = (ticket) => {
    setInProgressTickets(prev => prev.filter(t => t.id !== ticket.id));
    setResolvedTickets(prev => [...prev, ticket]);
    setAvailableTickets(prev => prev.filter(t => t.id !== ticket.id));
    toast.success(`Ticket ${ticket.title} resolved successfully!`, { position: 'top-right' });
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800 bg-[#f4f5f7]">
      <Navbar />

      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-2">
        <Banner
          inProgressCount={inProgressTickets.length}
          resolvedCount={resolvedTickets.length}
        />

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-2/3">
            <h2 className="text-[22px] font-bold text-gray-700 mb-5">Customer Tickets</h2>

            {availableTickets.length === 0 ? (
              <div className="bg-white p-10 rounded-xl text-center shadow-sm">
                <p className="text-gray-500">No more tickets available.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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

          <div className="lg:w-1/3">
            <TaskStatus
              inProgressTickets={inProgressTickets}
              resolvedTickets={resolvedTickets}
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
