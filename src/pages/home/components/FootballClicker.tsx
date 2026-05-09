import React, { useState, useEffect } from 'react';
// import { postEvent } from '@telegram-apps/sdk';
import { motion } from "motion/react"
import { useUser } from '@/lib/UserContext';
import { User } from '@/lib/types';
import { api } from '@/lib/api';
import { formatQuantity } from '@/lib/utils';

interface FootballClickerProps {
  quantity: number;
}

export const FootballClicker: React.FC<FootballClickerProps> = () => {
  const { user, setUser } = useUser();
  const [accumulatedPassiveIncome, setAccumulatedPassiveIncome] = useState(0);
  const maxEnergy = user?.energy_max || 1000; // Maximum energy capacity
  const [currentEnergy, setCurrentEnergy] = useState(maxEnergy); // Current energy value
  const lastUpdateTime = user?.last_collected || Date.now();
  const [energyMaxTime, setEnergyMaxTime] = useState(user?.energy_max_time || 0);


  // Check collection availability, accumulate passive income, and calculate energy
  useEffect(() => {
    const updateValues = () => {
      if (!user) return;

      const now = Date.now();
      const timeSinceLastUpdate = now - lastUpdateTime;

      // Calculate passive income per millisecond (from hourly rate)
      const passiveIncomePerHour = user.passive_income;
      const passiveIncomePerMs = passiveIncomePerHour / (60 * 60 * 1000);

      // Calculate accumulated passive income for this interval
      const newIncome = passiveIncomePerMs * timeSinceLastUpdate;

      // Update accumulated amount
      setAccumulatedPassiveIncome(newIncome);

      // Calculate current energy based on energy_max_time
      if (user.energy_max_time) {
        const nowS = Math.floor(now / 1000);
        if (nowS >= user.energy_max_time) {
          // Energy is fully regenerated
          setCurrentEnergy(maxEnergy);
        } else {
          // Calculate energy based on remaining time
          const newEnergy = Math.max(0, maxEnergy - Math.max(0, energyMaxTime - nowS));
          setCurrentEnergy(newEnergy);
        }
      } else {
        // If no energy_max_time is set, assume full energy
        setCurrentEnergy(maxEnergy);
      }
    };

    // Run immediately
    updateValues();

    // Set up interval to update regularly (every 33 milliseconds ~30 FPS)
    const intervalId = setInterval(updateValues, 33);

    // Clean up interval on component unmount
    return () => clearInterval(intervalId);
  }, [user?.passive_income, user?.energy_max_time, maxEnergy]);

  const handleTap = async () => {
    // Check if energy is available for tapping
    if (currentEnergy <= 0) {
      return; // No energy, can't tap
    }

    try {
      const now = Math.floor(Date.now() / 1000);
      const newEnergyMaxTime = Math.max(energyMaxTime, now) + 1
      setEnergyMaxTime(newEnergyMaxTime); 

      // Update user data in context with new coin balance and energy_max_time
      setUser((prevUser: User | null) => {
        if (prevUser) {
          return {
            ...prevUser,
            coin_balance: prevUser.coin_balance + 1, // Increment coin balance by 1
            energy_max_time: newEnergyMaxTime
          };
        }
        return prevUser;
      });

      // Make API call to record the tap
      const data = await api.tap();
      console.log(data);

      // console.log(data.coin_balance, user?.coin_balance);
      // console.log(data.energy_max_time, newEnergyMaxTime);
    } catch (error) {
      console.error('Error during tap:', error);
    }
  }

  return (

    <div className="football-div bg-[#1C2847] flex flex-col items-center justify-between w-screen rounded-t-4xl pt-10 pb-6 h-full relative overflow-hidden">
      <div className="flex items-center space-x-2 text-2xl font-bold z-10">
        <img src="coin.png" alt="Coin Icon" className="w-6 h-6 mr-2" />
        <span>{formatQuantity((user?.coin_balance || 0) + Math.floor(accumulatedPassiveIncome))}</span>
      </div>
      <div className="flex items-center space-x-2 text-xl font-bold z-10">
        <img src="lightning.png" alt="Lightning Icon" className="w-6 h-6 mr-2" />
        <span>{currentEnergy} / {maxEnergy}</span>
      </div>
      <div className="absolute inset-0">
        <img 
          src="background.png" 
          alt="Background" 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
        ></img>

        <motion.img
          src="football.png"
          alt="Football"
          className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 ${currentEnergy <= 0 ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.1 }}
          whileTap={{ scale: currentEnergy <= 0 ? 1 : 0.9 }}
          onClick={() => {
            if (currentEnergy > 0) {
              // postEvent('web_app_trigger_haptic_feedback', { type: 'impact', impact_style: 'medium' });
              handleTap();
            }
          }}
        />
      </div>
    </div>
  );
};