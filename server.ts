/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import { BidRecord, UserControl, AuditLogItem } from './src/types';

dotenv.config();

// Lazily initialize GenAI
let ai: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!ai) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("WARNING: GEMINI_API_KEY is not defined. AI suggestions will fallback to local predictions.");
    }
    ai = new GoogleGenAI({
      apiKey: key || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return ai;
}

const app = express();
const PORT = 3000;

app.use(express.json());

// In-Memory Database State
const bids: BidRecord[] = [
  { id: 'b1', timestamp: '2026-06-08 08:00', region: 'NORTH-GRID', asset: 'COAL_G1', volume: 450.5, price: 420.50, status: 'CLEARED' },
  { id: 'b2', timestamp: '2026-06-08 08:15', region: 'EAST-GRID', asset: 'WIND_F2', volume: 120.0, price: 385.20, status: 'CLEARED' },
  { id: 'b3', timestamp: '2026-06-08 08:30', region: 'SOUTH-GRID', asset: 'SOLAR_S1', volume: 85.2, price: 512.00, status: 'PENDING' },
  { id: 'b4', timestamp: '2026-06-08 08:45', region: 'NORTH-GRID', asset: 'GAS_G3', volume: 310.8, price: 425.00, status: 'REJECTED' }
];

const users: UserControl[] = [
  { id: 'u1', username: 'J.Wang', role: '高级交易员', department: '现货交易部', status: '活跃', avatarInitials: 'JW' },
  { id: 'u2', username: 'L.Zhang', role: '系统管理员', department: 'IT运维部', status: '活跃', avatarInitials: 'LZ' },
  { id: 'u3', username: 'M.Chen', role: '风控分析师', department: '合规风控部', status: '离线', avatarInitials: 'MC' },
  { id: 'u4', username: 'H.Liu', role: '初级交易员', department: '现货交易部', status: '锁定', avatarInitials: 'HL' }
];

const auditLogs: AuditLogItem[] = [
  { id: 'log1', timestamp: '14:32:05', category: 'AUTH', message: 'User J.Wang successfully authenticated via SSO.' },
  { id: 'log2', timestamp: '14:30:12', category: 'CONFIG', message: "Risk limits updated for 'EAST-GRID' portfolio by Admin." },
  { id: 'log3', timestamp: '14:25:50', category: 'WARN', message: 'API Rate limit approaching for Market Data Feed B.' },
  { id: 'log4', timestamp: '14:15:00', category: 'SYSTEM', message: 'Scheduled database backup completed successfully.' },
  { id: 'log5', timestamp: '14:02:33', category: 'TRADE', message: 'Order #98421 executed. Volume: 50MW, Price: ¥412.5' },
  { id: 'log6', timestamp: '13:55:10', category: 'AUTH', message: 'Session timeout for user H.Liu. Forced logout.' }
];

// Helper to format timestamps
function getSimpleTime() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
}

function getFullDateTime() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

// REST APIs
app.get('/api/market-pulse', (req, res) => {
  // Return pseudo-randomized live telemetry within precise boundaries matching Kinetics Grid palette
  const fluctuation = () => (Math.random() - 0.5) * 2; // -1% to +1%
  res.json({
    northGridPrice: +(420.50 * (1 + fluctuation() * 0.005)).toFixed(2),
    northGridChange: -1.2,
    eastGridPrice: +(385.20 * (1 + fluctuation() * 0.003)).toFixed(2),
    eastGridChange: 0.5,
    southGridPrice: +(512.00 * (1 + fluctuation() * 0.004)).toFixed(2),
    southGridChange: 2.1,
    timestamp: getFullDateTime(),
    weatherAlert: {
      level: 'HIGH',
      description: '风暴预警 - 华东网段',
      scope: 'Storm system moving rapidly across East Coastal transmission lines.'
    },
    systemStatus: 'Operational',
    aiSyncLatency: 12
  });
});

app.get('/api/bids', (req, res) => {
  res.json(bids);
});

app.post('/api/bids', (req, res) => {
  const { region, asset, volume, price } = req.body;
  if (!region || !volume || !price) {
    res.status(400).json({ error: 'Missing pricing, volume, or region criteria.' });
    return;
  }
  const newBid: BidRecord = {
    id: 'b_' + Date.now(),
    timestamp: getFullDateTime(),
    region,
    asset: asset || 'GENERAL',
    volume: Number(volume),
    price: Number(price),
    status: Math.random() > 0.15 ? 'PENDING' : 'CLEARED' // mostly pending to allow user simulator to run
  };
  bids.unshift(newBid);

  // Add supporting audit trail
  const simpleTime = getSimpleTime();
  auditLogs.unshift({
    id: 'log_' + Date.now(),
    timestamp: simpleTime,
    category: 'TRADE',
    message: `New bid proposal submitted on ${region}: ${volume} MW at ¥${price}/MWh.`
  });

  res.status(201).json(newBid);
});

app.get('/api/users', (req, res) => {
  res.json(users);
});

app.post('/api/users', (req, res) => {
  const { username, role, department } = req.body;
  if (!username || !role || !department) {
    res.status(400).json({ error: 'Missing username, role, or department specifications.' });
    return;
  }
  const initials = username.split('.').map((p: string) => p.trim()[0]).join('').substring(0, 2).toUpperCase() || 'US';
  const newUser: UserControl = {
    id: 'u_' + Date.now(),
    username,
    role,
    department,
    status: '活跃',
    avatarInitials: initials
  };
  users.push(newUser);

  // Add supporting audit log
  auditLogs.unshift({
    id: 'log_' + Date.now(),
    timestamp: getSimpleTime(),
    category: 'AUTH',
    message: `Administrator provisioned new user profile: "${username}" as ${role}.`
  });

  res.status(201).json(newUser);
});

app.get('/api/audit-logs', (req, res) => {
  res.json(auditLogs);
});

// Server-Side Gemini API for Intelligent power trading recommendations
app.post('/api/ai/strategy', async (req, res) => {
  const { currentLoad, currentPrice, weatherAlert, gridRegion } = req.body;
  
  // Guard the SDK client key safely
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    // Elegant fallback to deterministic local intelligence if key is missing
    const predictDelta = +(30 + Math.random() * 25).toFixed(1);
    const confidence = +(90 + Math.random() * 8).toFixed(1);
    const mockResponse = {
      advice: `建议买入: ${getSimpleTime().split(':')[0]}:00 窗口`,
      timeWindow: "14:00 窗口",
      priceDelta: predictDelta,
      confidence: confidence,
      rationale: `[本地备用算法分析] 当前负荷率偏高（当前预测 ${currentLoad || '42,000'} MW），且气象情况（${weatherAlert || '风暴预警'}）加剧了东部和北部网段的供需紧平衡状态。由于煤炭成本平稳在 ¥850~920，建议在预测电价下调窗口锁定量价合约。`
    };
    res.json(mockResponse);
    return;
  }

  try {
    const aiClient = getGenAI();
    const prompt = `
      You are the AI strategic brain of a high-tech state power trading platform.
      Analyze the current power grid conditions:
      - Active Grid Region: ${gridRegion || 'NORTH-GRID'}
      - Active Node Base Price: ¥${currentPrice || '422.50'}
      - Current Power Demand Load: ${currentLoad || '42,000'} MW
      - Pending Weather Hazard alert: ${weatherAlert || 'NONE'}

      Formulate a robust, high-confidence Chinese power trading recommendation.
      Produce response matching exactly this JSON schema constraints.
    `;

    const response = await aiClient.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are the primary AI Engine for the China electricity markets. Formulate tactical buying/selling advices, optimal time window gaps, price spread forecasts (+- CNY/MWh), and strategic justifications in concise, professional Chinese. Keep your advice short and punchy.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            advice: { type: Type.STRING, description: "Chinese recommendation, e.g. '建议买入: 14:00 窗口'" },
            timeWindow: { type: Type.STRING, description: "e.g. '14:00 窗口' or '16:15 窗口'" },
            priceDelta: { type: Type.NUMBER, description: "Predicted spread value in ¥/MWh, e.g. 45" },
            confidence: { type: Type.NUMBER, description: "Confidence level value 0-100, e.g. 94.2" },
            rationale: { type: Type.STRING, description: "A highly analytical 2-sentence rationale in Chinese describing dispatch impact, reserve buffers, and congestion premium." }
          },
          required: ["advice", "timeWindow", "priceDelta", "confidence", "rationale"]
        },
        temperature: 0.2
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    res.json(parsed);

  } catch (err: any) {
    console.error("Gemini API call failed:", err);
    res.status(500).json({ error: "Intelligent analytics error. Propagating back to core client console.", details: err.message });
  }
});

// Configure Vite middleware or production server
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware mounted successfully.");
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log("Serving production build static assets from dist/");
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Mission Control System activated. Streaming live telemetry on http://0.0.0.0:${PORT}`);
  });
}

startServer();
