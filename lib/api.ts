const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:18000';

export interface StatsSummary {
  total_vehicles: number;
  total_distance_km: number;
  total_amo_issued: number;
  total_drives: number;
}

export interface PoolStats {
  total_issued_amo: number;
  paid_amo: number;
  unpaid_amo: number;
}

export interface TrendDay {
  date: string;
  total_distance_km: number;
  total_amo: number;
  drive_count: number;
}

export interface LeaderboardEntry {
  rank: number;
  vehicle_id: string;
  total_distance_km: number;
  total_amo: number;
  drive_count: number;
}

export interface LeaderboardWeeklyResponse {
  week_start: string;
  rankings: LeaderboardEntry[];
}

export interface Transaction {
  vehicle_id: string;
  distance_km: number;
  amo_reward: number;
  timestamp: string;
  txid: string | null;
  tx_status: string | null;
}

export async function fetchStatsSummary(): Promise<StatsSummary> {
  const res = await fetch(`${API_BASE}/api/d2e/stats/summary/`, { cache: 'no-store' });
  if (!res.ok) throw new Error('stats summary fetch failed');
  return res.json();
}

export async function fetchLeaderboardWeekly(limit = 10): Promise<LeaderboardWeeklyResponse> {
  const res = await fetch(`${API_BASE}/api/d2e/leaderboard/weekly/?limit=${limit}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('leaderboard fetch failed');
  return res.json();
}

export async function fetchLeaderboardTop3(): Promise<LeaderboardEntry[]> {
  const res = await fetch(`${API_BASE}/api/d2e/leaderboard/top3/`, { cache: 'no-store' });
  if (!res.ok) throw new Error('top3 fetch failed');
  return res.json();
}

export async function fetchTransactionsRecent(limit = 8): Promise<Transaction[]> {
  const res = await fetch(`${API_BASE}/api/d2e/transactions/recent/?limit=${limit}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('transactions fetch failed');
  return res.json();
}

export async function fetchPool(): Promise<PoolStats> {
  const res = await fetch(`${API_BASE}/api/d2e/pool/`, { cache: 'no-store' });
  if (!res.ok) throw new Error('pool fetch failed');
  return res.json();
}

export async function fetchTrends(): Promise<TrendDay[]> {
  const res = await fetch(`${API_BASE}/api/d2e/trends/`, { cache: 'no-store' });
  if (!res.ok) throw new Error('trends fetch failed');
  return res.json();
}
