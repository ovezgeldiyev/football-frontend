export interface IUserProfile {
  avatar?: string;
  from?: string;
  username?: string;
}
export interface ITeamItem {
  id: string;
  level: number;
  title: string;
  profit_hour: string;
  profit_total: string;
  image: string;
  locked?: boolean;
}
export interface IFriendItem {
  id: string;
  avatar: string;
  name: string;
  level: string;
  balance: string;
  earn: string;
  history_balance: string;
}
export interface IMoreItem {
  id: string;
  icon: string;
  title: string;
  reward?: string;
}
export interface IPlayerItem {
  id: string;
  number: string;
  avatar: string;
  name: string;
  club: string;
  goals?: string;
}
export interface IMatchItem {
  id: string;
  number: string;
  club: string;
  goals: number;
  misses: number;
  pl?: string;
  gd?: string;
  pts?: string;
}
export interface ILeaderItem {
  id: string;
  rank?: string;
  avatar?: string;
  name: string;
  status?: string;
  points?: string;
  cp?: string;
}
