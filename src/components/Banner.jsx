import React from 'react';

const Banner = ({ inProgressCount, resolvedCount }) => {
    return (
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12 px-6 rounded-2xl shadow-lg mb-8 mx-auto max-w-7xl mt-6">
            <div className="text-center">
                <h2 className="text-3xl font-extrabold sm:text-4xl">Customer Support Dashboard</h2>
                <p className="mt-4 text-lg text-blue-100 max-w-2xl mx-auto">
                    Manage, track, and resolve customer issues efficiently. Real-time updates on ticket progress.
                </p>
            </div>

            <div className="mt-10 flex justify-center gap-6 sm:gap-12 flex-wrap">
                <div className="bg-white/20 backdrop-blur-md px-6 py-4 rounded-xl border border-white/30 text-center min-w-[150px]">
                    <p className="text-sm font-medium text-blue-100 uppercase tracking-widest">In Progress</p>
                    <p className="mt-2 text-4xl font-bold">{inProgressCount}</p>
                </div>

                <div className="bg-white/20 backdrop-blur-md px-6 py-4 rounded-xl border border-white/30 text-center min-w-[150px]">
                    <p className="text-sm font-medium text-blue-100 uppercase tracking-widest">Resolved</p>
                    <p className="mt-2 text-4xl font-bold">{resolvedCount}</p>
                </div>
            </div>
        </div>
    );
};

export default Banner;
