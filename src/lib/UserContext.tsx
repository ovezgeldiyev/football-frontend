import { createContext, useContext, useState, ReactNode, Dispatch, SetStateAction, useCallback } from 'react';
import { Card, User, Fixture } from '@/lib/types';
import { api } from '@/lib/api';

interface UserContextType {
  user: User | null;
  setUser: Dispatch<SetStateAction<User | null>>;
  cards: Card[];
  setCards: Dispatch<SetStateAction<Card[]>>;
  fixtures: Fixture[];
  fixturesDates: string[];
  isLoadingFixtures: boolean;
  fixturesError: string | null;
  fetchFixtures: (force?: boolean) => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [cards, setCards] = useState<Card[]>([]);
  const [fixtures, setFixtures] = useState<Fixture[]>([]);
  const [fixturesDates, setFixturesDates] = useState<string[]>([]);
  const [isLoadingFixtures, setIsLoadingFixtures] = useState(false);
  const [fixturesError, setFixturesError] = useState<string | null>(null);
  const [lastFixturesFetch, setLastFixturesFetch] = useState(0);

  // Fetch fixtures with caching (only fetch if we don't have fixtures or force refresh)
  const fetchFixtures = useCallback(async (force = false) => {
    // Skip fetch if we recently fetched (within 30s) and not forcing refresh
    const halfMinutesAgo = Date.now() - 30 * 1000;
    if (!force && fixtures.length > 0 && lastFixturesFetch > halfMinutesAgo) {
      return;
    }

    try {
      setIsLoadingFixtures(true);
      setFixturesError(null);
      
      // Get today's date in YYYY-MM-DD format
      const today = new Date().toISOString().split('T')[0]; 
      
      const response = await api.getFixtures(today);
      setFixtures(response.fixtures);
      setFixturesDates(response.dates.included);
      setLastFixturesFetch(Date.now());
    } catch (err) {
      console.error('Error fetching fixtures:', err);
      setFixturesError('Failed to load matches');
    } finally {
      setIsLoadingFixtures(false);
    }
  }, []);

  return (
    <UserContext.Provider value={{ 
      user, 
      setUser, 
      cards, 
      setCards,
      fixtures,
      fixturesDates,
      isLoadingFixtures,
      fixturesError,
      fetchFixtures
    }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}