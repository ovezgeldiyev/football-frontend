import React from 'react';
import { useUser } from '@/lib/UserContext';
import { formatPrice } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';

export const ProfitPerHour: React.FC = () => {

    // get passive_income from user context
    const { user } = useUser();
    const value = user?.passive_income || 0;


    const navigate = useNavigate();
    return (
        <div className="px-5 py-1 rounded-full flex items-center justify-center secondary-button">
            <div className='flex flex-col items-center justify-center'>
                <p className='text-xs matted-font'>Profit per hour</p>
                <div className='flex flex-row items-center justify-center'>
                    <img
                        className="w-4 h-4 inline-block mr-2"
                        src="coin.png"
                        alt="Key Icon">
                    </img>
                    <p className='font-bold'>
                        +{formatPrice(value)}
                    </p>
                </div>
            </div>
            {/* add divider */}
            <div className="w-[0.6px] h-8 bg-gradient-to-b from-transparent via-gray-300 to-transparent mx-3"></div>
            {/* add settings icon */}
            <button
                onClick={() => navigate('/settings')}
                className="inline-block focus:outline-none"
            >
                <img
                    className="w-6 h-6"
                    src="setting-2.png"
                    alt="Settings Icon"
                />
            </button>
        </div>
    );
};