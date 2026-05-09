import { FC, useState, useEffect } from 'react';
import { Page } from '@/components/Page';
import Navbar from '@/components/Navbar';

/**
 * AirDrop page showing countdown, listing date, allocation points, and tasks.
 */
export const AirDropPage: FC = () => {
  // Listing date for the airdrop
  const listingDate = new Date('2026-09-26T00:00:00');
  // State for countdown values
  const [timeLeft, setTimeLeft] = useState({ days: '00', hours: '00', minutes: '00', seconds: '00' });

  // Calculate countdown
  useEffect(() => {
    const update = () => {
      console.log('Updating countdown...');
      const now = new Date().getTime();
      const diff = listingDate.getTime() - now;
      if (diff <= 0) {
        setTimeLeft({ days: '00', hours: '00', minutes: '00', seconds: '00' });
        clearInterval(timer);
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft({
        days: String(days).padStart(2, '0'),
        hours: String(hours).padStart(2, '0'),
        minutes: String(minutes).padStart(2, '0'),
        seconds: String(seconds).padStart(2, '0'),
      });
    };
    // Initial call

    update();
    // Update every second
    const timer = setInterval(update, 1000);

    // Cleanup interval on component unmount
    return () => clearInterval(timer);
  }, []);

  const items = [
    'Passive Income',
    'Earn tasks',
    'Friends',
    'Achievements',
    'Telegram subscriptions',
  ];

  return (
    <Page back={false}>
      <div className="flex flex-col h-screen bg-[#0A0F24] text-white">
        {/* Main content scrollable */}
        <div className="overflow-auto grow px-4 pb-4 scrollbar-hide">
          <div className="flex flex-col items-center px-4">
            <h2 className="mt-2 text-2xl font-semibold">Air Drop</h2>
            <img
              src="/airdrop_header.png"
              alt="Air Drop"
              className="h-50 mt-2"
            />
          </div>
          {/* Countdown blocks */}
          <div className="flex space-x-2 mt-6">
            <div className="flex-1 bg-[#1B213A] rounded-xl p-3 flex flex-col items-center">
              <span className="text-2xl font-semibold">{timeLeft.days}</span>
              <span className="text-xs text-gray-400">Day</span>
            </div>
            <div className="flex-1 bg-[#1B213A] rounded-xl p-3 flex flex-col items-center">
              <span className="text-2xl font-semibold">{timeLeft.hours}</span>
              <span className="text-xs text-gray-400">Hours</span>
            </div>
            <div className="flex-1 bg-[#1B213A] rounded-xl p-3 flex flex-col items-center">
              <span className="text-2xl font-semibold">{timeLeft.minutes}</span>
              <span className="text-xs text-gray-400">Min</span>
            </div>
            <div className="flex-1 bg-[#1B213A] rounded-xl p-3 flex flex-col items-center">
              <span className="text-2xl font-semibold">{timeLeft.seconds}</span>
              <span className="text-xs text-gray-400">Sec</span>
            </div>
          </div>
          {/* Listing date */}
          <div className="mt-4 text-xs uppercase text-gray-400">Listing Date</div>
          <div className="mt-1 text-lg font-semibold">September 26, 2026</div>
          {/* Allocation points card */}
          <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-4 mt-6">
            <div className="flex items-center justify-between">
              <span className="font-medium">AirDrop allocation points</span>
              <span className="w-5 h-5 border border-white rounded-full flex items-center justify-center text-xs">i</span>
            </div>
            <div className="flex items-center justify-center mt-3">
              <img src="/coin.png" alt="Coin" className="w-5 h-5" />
              <span className="ml-2 font-semibold">TBA</span>
            </div>
          </div>
          {/* Tabs */}
          <div className="flex bg-[#1B213A] rounded-xl p-1 mt-6">
            <button className="flex-1 py-2 text-center bg-blue-500 rounded-lg text-white font-medium">
              League
            </button>
            <button className="flex-1 py-2 text-center text-gray-400 font-medium">
              League
            </button>
          </div>
          {/* List of items */}
          <div className="mt-4">
            {items.map((label) => (
              <div key={label} className="flex items-center justify-between bg-[#1B213A] rounded-xl p-3 mb-2">
                <span className="text-sm">{label}</span>
                <div className="flex items-center space-x-2">
                  <img src="/coin.png" alt="Coin" className="w-4 h-4" />
                  <span className="text-sm">TBA</span>
                  <span className="w-4 h-4 border border-gray-500 rounded-full flex items-center justify-center text-xs">i</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Bottom navigation */}
        <Navbar />
      </div>
    </Page>
  );
};