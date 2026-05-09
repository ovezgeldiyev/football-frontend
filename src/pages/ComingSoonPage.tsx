import { FC, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Page } from '@/components/Page';
import Navbar from '@/components/Navbar';

export const ComingSoonPage: FC = () => {
  const location = useLocation();
  const path = location.pathname.substring(1); // Remove leading '/'
  const [isVisible, setIsVisible] = useState(false);
  
  // Add entrance animation
  useEffect(() => {
    setTimeout(() => {
      setIsVisible(true);
    }, 100);
  }, []);
  
  // Get the feature name from the current path
  const getFeatureName = () => {
    return path.charAt(0).toUpperCase() + path.slice(1); // Capitalize first letter
  };
  
  // Get feature-specific icon and description
  const getFeatureDetails = () => {
    switch (path) {
      case 'friends':
        return {
          icon: 'users.png',
          description: 'Connect with friends, join teams, and compete together in upcoming football tournaments.',
          color: 'from-purple-500 to-indigo-500'
        };
      case 'earn':
        return {
          icon: 'earn.png',
          description: 'Complete tasks and challenges to earn rewards and boost your coin balance.',
          color: 'from-green-500 to-emerald-600'
        };
      case 'airdrop':
        return {
          icon: 'airdrop.png',
          description: 'Exclusive airdrops and rewards coming to active community members soon.',
          color: 'from-blue-500 to-cyan-500'
        };
      default:
        return {
          icon: 'setting-2.png',
          description: "We're working hard to bring you exciting new features. This section will be available soon!",
          color: 'from-indigo-500 to-blue-600'
        };
    }
  };
  
  const { icon, description, color } = getFeatureDetails();

  return (
    <Page back={false}>
      <div className='flex flex-col h-screen'>
        <div className='flex flex-col items-center justify-center flex-grow px-8'>
          <div className={`text-center space-y-8 transition-all duration-700 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className={`w-28 h-28 bg-gradient-to-br ${color} rounded-full flex items-center justify-center mx-auto shadow-lg shadow-indigo-900/30 transition-transform duration-1000 ease-out`}>
              <img 
                src={icon} 
                alt={getFeatureName()} 
                className="w-14 h-14"
              />
            </div>
            
            <h1 className={`text-2xl font-bold text-white transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              {getFeatureName()} Coming Soon
            </h1>
            
            <p className={`text-indigo-200/70 max-w-md mx-auto transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              {description}
            </p>

            <div className={`w-20 h-1.5 bg-gradient-to-r from-indigo-500 to-blue-500 mx-auto mt-6 rounded-full transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}></div>
            
          </div>
        </div>
        <Navbar />
      </div>
    </Page>
  );
};