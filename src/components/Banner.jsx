import React from 'react';

const Banner = ({ inProgressCount, resolvedCount }) => {
    return (
        <div className="flex flex-col md:flex-row gap-6 mb-8 mt-6">
            <div
                className="flex-1 rounded-md p-10 text-center relative overflow-hidden bg-gradient-to-tr from-[#7a48fb] to-[#966bfa] shadow-sm flex flex-col items-center justify-center min-h-[160px]"
            >
                <div
                    className="absolute inset-0 opacity-20"
                    style={{ backgroundImage: 'url(/vector1.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}
                ></div>
                <h2 className="text-white text-xl font-medium mb-2 relative z-10 tracking-wide">In-Progress</h2>
                <p className="text-white text-5xl font-bold relative z-10">{inProgressCount}</p>
            </div>

            <div
                className="flex-1 rounded-md p-10 text-center relative overflow-hidden bg-gradient-to-tr from-[#1b9a76] to-[#24b288] shadow-sm flex flex-col items-center justify-center min-h-[160px]"
            >
                <div
                    className="absolute inset-0 opacity-20"
                    style={{ backgroundImage: 'url(/vector2.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}
                ></div>
                <h2 className="text-white text-xl font-medium mb-2 relative z-10 tracking-wide">Resolved</h2>
                <p className="text-white text-5xl font-bold relative z-10">{resolvedCount}</p>
            </div>
        </div>
    );
};

export default Banner;
