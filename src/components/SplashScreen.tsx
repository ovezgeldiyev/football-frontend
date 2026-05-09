import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import { useUser } from '@/lib/UserContext';

interface SplashScreenProps {
  children: React.ReactNode;
}

export function SplashScreen({ children }: SplashScreenProps) {
  const [isLoading, setIsLoading] = useState(true);
  const { setUser, setCards, fetchFixtures } = useUser();

  useEffect(() => {
    // Load user data, cards, and fixtures from API
    const loadData = async () => {
      try {
        // Start loading fixtures in parallel with other data
        const fixturesPromise = fetchFixtures();
        
        // Load user data and cards in parallel
        const [userResponse, cardsResponse] = await Promise.all([
          api.getUserInfo(),
          api.getCards()
        ]);
        
        if (userResponse && userResponse.user) {
          setUser(userResponse.user);
        }
        
        if (cardsResponse && cardsResponse.cards) {
          setCards(cardsResponse.cards);
        }
        
        // Wait for fixtures to complete loading too
        await fixturesPromise;
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        // Ensure splash screen shows for at least 1.5 seconds
        setTimeout(() => {
          setIsLoading(false);
        }, 0);
      }
    };

    loadData();
  }, [setUser, setCards, fetchFixtures]);

  if (isLoading) {
    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: '#1e3a8a', // Dark blue background
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 9999
      }}>
        <img 
          src="/football.png" 
          alt="Loading" 
          style={{
            width: '80px',
            height: '80px',
            animation: 'bounce 1s infinite alternate'
          }}
        />
        <style>{`
          @keyframes bounce {
            from { transform: translateY(0px); }
            to { transform: translateY(-20px); }
          }
        `}</style>
        <h2 style={{ color: 'white', marginTop: '20px', fontWeight: 'bold' }}>
          Loading...
        </h2>
      </div>
    );
  }

  return <>{children}</>;
}