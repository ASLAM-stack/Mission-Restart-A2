import React from 'react';

const Banner = ({ inProgressCount, resolvedCount }) => {
    return (
        <div className="flex flex-col md:flex-row gap-6 mb-8 mt-6">
            <div
                className="flex-1 rounded-2xl p-8 text-center relative overflow-hidden bg-gradient-to-r from-[#6C34EE] to-[#A465F6] shadow-sm flex flex-col items-center justify-center min-h-[160px]"
            >
                <div
                    className="absolute inset-0 opacity-20"
                    style={{ backgroundImage: 'url(/vector1.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}
                ></div>
                <h2 className="text-white text-lg font-medium mb-2 relative z-10">In-Progress</h2>
                <p className="text-white text-6xl font-bold relative z-10">{inProgressCount}</p>
            </div>

            <div
                className="flex-1 rounded-2xl p-8 text-center relative overflow-hidden bg-gradient-to-r from-[#4CDB6B] to-[#0A8874] shadow-sm flex flex-col items-center justify-center min-h-[160px]"
            >
                <div
                    className="absolute inset-0 opacity-20"
                    style={{ backgroundImage: 'url(/vector2.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}
                ></div>
                <h2 className="text-white text-lg font-medium mb-2 relative z-10">Resolved</h2>
                <p className="text-white text-6xl font-bold relative z-10">{resolvedCount}</p>
            </div>
        </div>
    );
};

export default Banner;
