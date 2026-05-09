import { retrieveRawInitData } from '@telegram-apps/sdk';
import type { CardsResponse, UserResponse, BuyCardResponse, CollectResponse, FixturesResponse, CreateLeaderboardResponse, LeaderboardResponse, ReferredUsersResponse } from './types.ts';

const API_BASE_URL = 'https://api.telegram-football.com';

interface RequestOptions extends RequestInit {
  params?: Record<string, string>;
}


async function apiRequest<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const { params, ...fetchOptions } = options;
  
  const initDataRaw = ""
  
  // Add authorization header
  const headers = {
    'Authorization': `tma ${initDataRaw}`,
    'Content-Type': 'application/json',
    ...options.headers,
  };
  
  // Build URL with query parameters if they exist
  let url = `${API_BASE_URL}${endpoint}`;
  if (params) {
    const queryString = new URLSearchParams(params).toString();
    url = `${url}${url.includes('?') ? '&' : '?'}${queryString}`;
  }
  
  const response = await fetch(url, {
    ...fetchOptions,
    headers,
  });
  
  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }
  
  return response.json();
}


export const api = {
  /**
   * Get user information
   */
  getUserInfo: () => {
    const mockUserData: UserResponse = {
      msg: "success",
      user: {
        user_id: 1,
        user_name: 'John Doe',
        profile_picture: 'https://t.me/i/userpic/320/iU9gXInvNDdo_GpMcj_vBwXbncAMnv3baJVkZpMBg9m57mhY14Xl33eGuf1MWBBT.svg',
        coin_balance: 100,
        passive_income: 10,
        last_collected: Date.now(),
        referrer_id: 0,
        referral_code: 'ABC123',
        referral_count: 5,
        last_activity: Date.now(),
        test_user: false,
        created_at: Date.now(),
        points: 1000,
        bets: [
          {
            fixture_id: 1,
            home_team: 'Team A',
            away_team: 'Team B',
            home_goals: 2,
            away_goals: 1,
            home_odds: 1.5,
            away_odds: 2.0,
            amount: 50,
            date: '2023-10-01',
            time: '15:00',
            status: 'PENDING',
          },
        ],
        cards: [
          {
            card_id: 1,
            card_level: 1,
            purchase_date: Date.now(),
          },
          {
            card_id: 2,
            card_level: 2,
            purchase_date: Date.now(),
          },
        ],
        leaderboards: [
          {
            leaderboard_id: 'leaderboard1',
            leaderboard_name: 'Leaderboard A',
          },
          {
            leaderboard_id: 'leaderboard2',
            leaderboard_name: 'Leaderboard B',
          },
        ],
        referred: [2, 3],
        energy_max_time: 0, // 1 hour from now
        energy_max: 1000,
        keys_balance: 10,
      },
    };
    return Promise.resolve(mockUserData);
  },
  
  /**
   * Get all available cards
   */
  getCards: () => apiRequest<CardsResponse>('/cards'),
  
  /**
   * Buy or upgrade a card
   */
  buyCard: (cardId: number) => apiRequest<BuyCardResponse>(`/user/buy_card?card_id=${cardId}`),
  
  /**
   * Register a footabll tap
   */
  tap: () => {
    return Promise.resolve({});
  },
  
  /**
   * Collect passive income
   */
  collect: () => apiRequest<CollectResponse>('/user/collect'),
  
  /**
   * Collect rewards from all referrals
   */
  collectReferrals: () => apiRequest<CollectResponse>('/user/collect_referrals'),
  
  /**
   * Get football fixtures
   * @param date Optional date string in YYYY-MM-DD format
   */
  getFixtures: (date?: string) => {
    const endpoint = date ? `/fixtures?date=${date}` : '/fixtures';
    return apiRequest<FixturesResponse>(endpoint);
  },
  
  /**
   * Get leaderboard data
   * @param leaderboardId The ID of the leaderboard to fetch
   */
  getLeaderboard: (leaderboardId: string) => {
    const mockLeaderboardData: LeaderboardResponse = {
      leaderboard_name: 'Leaderboard A',
      blacklist: [],
      admin_id: 1,
      leaderboard_id: leaderboardId,
      num_members: 10,
      members: [
        {
          joined_at: Date.now(),
          rank: 1,
          user_id: 1,
          confirmed: true,
          user_name: 'John Doe',
          points: {},
        },
        {
          joined_at: Date.now(),
          rank: 2,
          user_id: 2,
          confirmed: false,
          user_name: 'Jane Smith',
          points: {},
        },
        {
          joined_at: Date.now(),
          rank: 3,
          user_id: 3,
          confirmed: true,
          user_name: 'Alice Johnson',
          points: {},
        }
        // Add more members as needed
      ],
    }
    return Promise.resolve(mockLeaderboardData);
  },
  
  /**
   * Get referred users information
   */
  getReferredUsers: () => {
    const mockReferredUsersData: ReferredUsersResponse = {
      success: true,
      message: 'Referred users fetched successfully',
      referred_users: [
        {
          user_id: 2,
          user_name: 'Jane Smith',
          profile_picture: 'https://example.com/profile2.jpg',
          coin_balance: 50,
          passive_income: 5,
          created_at: Date.now(),
          last_activity: Date.now(),
          last_collected: Date.now(),
        },
        {
          user_id: 3,
          user_name: 'Alice Johnson',
          profile_picture: 'https://example.com/profile3.jpg',
          coin_balance: 30,
          passive_income: 3,
          created_at: Date.now(),
          last_activity: Date.now(),
          last_collected: Date.now(),
        }
      ],
      total_count: 2,
      limit: 10,
    }
    return Promise.resolve(mockReferredUsersData);
  },
  
  /**
   * Create a new leaderboard
   * @param name The name of the leaderboard
   */
  createLeaderboard: (name: string) => {
    return apiRequest<CreateLeaderboardResponse>('/user/create_leaderboard', {
      method: 'POST',
      body: JSON.stringify({ "leaderboard_name": name })
    });
  },
  
  /**
   * Join an existing leaderboard
   * @param leaderboardId The ID of the leaderboard to join
   */
  joinLeaderboard: (leaderboardId: string) => {
    return apiRequest<UserResponse>('/user/join_leaderboard', {
      method: 'POST',
      body: JSON.stringify({ "leaderboard_id": leaderboardId })
    });
  },
  
  /**
   * Become a referral using someone's referral code
   * @param referralCode The referral code to use
   */
  becomeReferral: (referralCode: string) => {
    return apiRequest<UserResponse>('/user/become_referral', {
      method: 'POST',
      body: JSON.stringify({ "referral_code": referralCode })
    });
  },
  
  /**
   * Approve a user in a leaderboard (admin only)
   * @param leaderboardId The ID of the leaderboard
   * @param playerId The ID of the player to approve
   */
  approveUser: (leaderboardId: string, playerId: number) => {
    return apiRequest<LeaderboardResponse>('/user/approve_user', {
      method: 'POST',
      body: JSON.stringify({ 
        "leaderboard_id": leaderboardId,
        "user_id": playerId 
      })
    });
  },
  
  /**
   * Generic GET request
   */
  get: <T>(endpoint: string, options: RequestOptions = {}) => 
    apiRequest<T>(endpoint, { ...options, method: 'GET' }),
  
  /**
   * Generic POST request
   */
  post: <T>(endpoint: string, data: any, options: RequestOptions = {}) => 
    apiRequest<T>(endpoint, { 
      ...options, 
      method: 'POST',
      body: JSON.stringify(data)
    }),
  
  /**
   * Generic PUT request
   */
  put: <T>(endpoint: string, data: any, options: RequestOptions = {}) => 
    apiRequest<T>(endpoint, { 
      ...options, 
      method: 'PUT',
      body: JSON.stringify(data)
    }),
  
  /**
   * Generic DELETE request
   */
  delete: <T>(endpoint: string, options: RequestOptions = {}) => 
    apiRequest<T>(endpoint, { ...options, method: 'DELETE' }),
};