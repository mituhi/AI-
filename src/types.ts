/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MarketPulseData {
  northGridPrice: number;
  northGridChange: number;
  eastGridPrice: number;
  eastGridChange: number;
  southGridPrice: number;
  southGridChange: number;
  timestamp: string;
  weatherAlert?: {
    level: string;
    description: string;
    scope: string;
  };
  systemStatus: string;
  aiSyncLatency: number;
}

export interface BidRecord {
  id: string;
  timestamp: string;
  region: string;
  asset: string;
  volume: number; // MWh or MW
  price: number; // ¥
  status: 'CLEARED' | 'PENDING' | 'REJECTED';
}

export interface UserControl {
  id: string;
  username: string;
  role: string;
  department: string;
  status: '活跃' | '离线' | '锁定';
  avatarInitials: string;
}

export interface AuditLogItem {
  id: string;
  timestamp: string;
  category: string; // 'AUTH' | 'CONFIG' | 'WARN' | 'SYSTEM' | 'TRADE'
  message: string;
}

export interface OrderBookRow {
  price: number;
  volume: number;
  myVolume: number | null;
  side: 'BUY' | 'SELL';
}

export interface PositionRow {
  id: string;
  contract: string;
  netPos: number; // e.g. +50, -20
  avgPx: number;
  isActive?: boolean;
}

export interface GecInventoryRow {
  projectId: string;
  source: string;
  quantity: number;
  status: 'Available' | 'Transferred';
  expiration: string;
}

export interface AiStrategyResponse {
  advice: string;
  timeWindow: string;
  priceDelta: number;
  confidence: number;
  rationale: string;
}
