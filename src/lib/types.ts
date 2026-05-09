export interface UserResponse {
  msg: string;
  user: User;
}

export interface User {
  user_id: number;
  user_name: string;
  profile_picture: string;
  coin_balance: number;
  passive_income: number;
  last_collected: number;
  referrer_id: number;
  referral_code: string;
  last_activity: number;
  test_user: boolean;
  created_at: number;
  points: number;
  energy_max_time: number;
  energy_max: number;
  bets: any[];
  cards: {
    card_id: number;
    card_level: number;
    purchase_date: number;
  }[];
  leaderboards: {
    leaderboard_id: string;
    leaderboard_name: string;
  }[];
  referred: number[];
  referral_count: number;
  keys_balance: number;
}


export interface CardsResponse {
  cards: Card[];
}

export interface Card {
  card_image: string;
  levels: {
    level_cost: number;
    level_name: string;
    level_passive_income: number;
    level_image: string;
    level_id: number;
  }[];
  card_name: string;
  card_id: number;
  card_type: string;
}


export interface BuyCardResponse {
  card_id: number;
  cost: number;
  message: string;
  new_balance: number;
  new_level: number;
  new_passive_income: number;
  previous_level: number;
}


export interface CollectResponse {
  msg: string;
  collected: number;
  new_balance: number;
  hours_since_last_collection: number;
}

export interface Fixture {
  fixture_id: number;
  date: string;
  time: string;
  full_date: string;
  status: {
    long: string;
    short: string;
  };
  teams: {
    home: {
      id: number;
      name: string;
      logo: string;
    };
    away: {
      id: number;
      name: string;
      logo: string;
    };
  };
  goals: {
    home: number;
    away: number;
  };
  league: {
    id: number;
    name: string;
    season: number;
    round: string;
  };
  last_updated: number;
  timestamp: number;
}

export interface FixturesResponse {
  fixtures: Fixture[];
  dates: {
    requested: string;
    included: string[];
  };
}

export interface LeaderboardResponse {
  leaderboard_name: string;
  blacklist: number[];
  admin_id: number;
  leaderboard_id: string;
  num_members: number;
  members: LeaderboardMember[];
}

export interface LeaderboardMember {
  joined_at: number;
  rank: number;
  user_id: number;
  confirmed: boolean;
  user_name: string;
  points: {};
}

export interface CreateLeaderboardResponse {
  msg: string;
  leaderboard_id: string;
  user: User;
}

export interface ReferredUser {
  user_id: number;
  user_name: string;
  profile_picture: string;
  coin_balance: number;
  passive_income: number;
  created_at: number;
  last_activity: number;
  last_collected: number;
}

export interface ReferredUsersResponse {
  success: boolean;
  message: string;
  referred_users: ReferredUser[];
  total_count: number;
  limit: number;
}