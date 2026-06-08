/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Globe, TrendingUp, Cpu, Server, Radio, ArrowUpRight } from 'lucide-react';

export const MarketOverviewView: React.FC = () => {
  const [selectedHub, setSelectedHub] = useState<string | null>('East Grid');

  const entities = [
    { rank: 1, name: '国家能源集团 (CHN Energy)', type: '火电/风电', vol: 14500, ratio: '24.2%', profit: '¥1.2M' },
    { rank: 2, name: '华能集团 (Huaneng Group)', type: '多能互补', vol: 11200, ratio: '18.7%', profit: '¥850K' },
    { rank: 3, name: '三峡集团 (CTG Hydro)', type: '大型水电', vol: 9800, ratio: '16.4%', profit: '¥780K' },
    { rank: 4, name: '国家电投 (SPIC)', type: '光伏新能源', vol: 8500, ratio: '14.2%', profit: '¥920K' },
    { rank: 5, name: '大唐集团 (Datang Power)', type: '燃煤热电', vol: 5400, ratio: '9.0%', profit: '¥410K' },
  ];

  const gridHubs = [
    { name: 'North Grid', cx: 50, cy: 30, color: '#fec931', title: '华北电网联络中枢', activeFlow: '3,150 MW' },
    { name: 'East Grid', cx: 75, cy: 55, color: '#00daf3', title: '华东沿海消费中枢', activeFlow: '5,020 MW' },
    { name: 'South Grid', cx: 55, cy: 80, color: '#ffb4ab', title: '南方西电东送中枢', activeFlow: '4,210 MW' },
    { name: 'Central Link', cx: 35, cy: 55, color: '#b6c4ff', title: '华中核心网间过境', activeFlow: '2,800 MW' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-24 gap-4 pb-8 select-none">
      
      {/* Left: Futuristic SVG China Grid Flow Map (14 columns) */}
      <div className="lg:col-span-14 bg-[#151d1e]/50 backdrop-blur-xl border border-white/10 rounded-lg p-4 flex flex-col relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#00daf3]/5 to-transparent pointer-events-none" />
        
        <div className="flex justify-between items-center mb-3 z-10">
          <div className="flex items-center gap-2">
            <Globe className="w-4.5 h-4.5 text-[#00daf3]" />
            <span className="text-xs font-bold text-[#dce4e5] tracking-widest uppercase">
              全国电能潮流与跨省联络网图
            </span>
          </div>
          <span className="text-[10px] text-[#bac9cc]/55 font-mono">
            UPDATED: Realtime Grid Syncing
          </span>
        </div>

        {/* Map Drawing Container */}
        <div className="flex-1 min-h-[360px] relative bg-[#010304]/60 border border-white/5 rounded flex items-center justify-center pt-2">
          
          {/* Ambient Blueprint Backdrop Lines */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
            <svg width="100%" height="100%">
              {Array.from({ length: 12 }).map((_, i) => (
                <circle key={i} cx="50%" cy="50%" r={`${(i + 1) * 30}`} fill="none" stroke="#dce4e5" strokeWidth="1" />
              ))}
            </svg>
          </div>

          {/* Flow Diagram SVG */}
          <svg className="w-full h-full max-h-[350px] z-10" viewBox="0 0 100 100">
            {/* Draw flowing grid connection pathways (Animated pulses) */}
            <path
              d="M 50 30 Q 62.5 42.5, 75 55"
              fill="none"
              stroke="rgba(0, 218, 243, 0.3)"
              strokeWidth="0.8"
            />
            <path
              d="M 75 55 Q 65 67.5, 55 80"
              fill="none"
              stroke="rgba(255, 180, 171, 0.3)"
              strokeWidth="0.8"
            />
            <path
              d="M 35 55 Q 42.5 42.5, 50 30"
              fill="none"
              stroke="rgba(182, 196, 255, 0.3)"
              strokeWidth="0.8"
            />
            <path
              d="M 35 55 Q 55 55, 75 55"
              fill="none"
              stroke="rgba(0, 218, 243, 0.3)"
              strokeWidth="0.8"
              strokeDasharray="2 2"
            />

            {/* Kinetic pulse dots moving back & forth along path using standard SVG line dash offsets */}
            <path
              d="M 50 30 Q 62.5 42.5, 75 55"
              fill="none"
              stroke="#00daf3"
              strokeWidth="1.2"
              strokeDasharray="10 40"
              className="animate-[dash_4s_linear_infinite]"
              style={{ strokeDashoffset: '100px' }}
            />
            <path
              d="M 75 55 Q 65 67.5, 55 80"
              fill="none"
              stroke="#ffb4ab"
              strokeWidth="1.2"
              strokeDasharray="15 35"
              className="animate-[dash_3s_linear_infinite]"
              style={{ strokeDashoffset: '100px' }}
            />

            {/* Draw the Node hubs */}
            {gridHubs.map((hub) => {
              const isSelected = selectedHub === hub.name;
              return (
                <g key={hub.name} className="cursor-pointer" onClick={() => setSelectedHub(hub.name)}>
                  {/* Glowing ring */}
                  <circle
                    cx={hub.cx}
                    cy={hub.cy}
                    r={isSelected ? 6 : 4}
                    fill="none"
                    stroke={hub.color}
                    strokeWidth="0.5"
                    className={isSelected ? 'animate-ping' : ''}
                  />
                  {/* Stable Core */}
                  <circle
                    cx={hub.cx}
                    cy={hub.cy}
                    r={isSelected ? 3 : 2.2}
                    fill={hub.color}
                    shadow={`0 0 10px ${hub.color}`}
                  />
                  {/* Label Text */}
                  <text
                    x={hub.cx + (hub.cx > 50 ? 5 : -15)}
                    y={hub.cy + 1}
                    fill="#bac9cc"
                    fontSize="2.5"
                    fontFamily="monospace"
                    className="select-none pointer-events-none"
                  >
                    {hub.name}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Interactive Node Data Card */}
          {selectedHub && (
            <div className="absolute left-4 bottom-4 bg-[#192122]/90 border border-white/10 rounded p-3 min-w-[200px] shadow-2xl backdrop-blur-md">
              <span className="text-[9px] font-bold tracking-widest text-[#00daf3] uppercase font-mono block">
                SELECTED REGIONAL HUB
              </span>
              <div className="text-sm font-bold text-[#dce4e5] mt-0.5">
                {selectedHub}
              </div>
              <div className="text-[10px] text-[#bac9cc] mt-1 font-sans">
                {gridHubs.find((h) => h.name === selectedHub)?.title}
              </div>
              <div className="flex justify-between items-center mt-2.5 pt-1.5 border-t border-white/5 text-[10px] font-mono">
                <span className="text-[#bac9cc]/50">瞬时下发流量</span>
                <span className="text-[#00daf3] font-bold">
                  {gridHubs.find((h) => h.name === selectedHub)?.activeFlow}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right side: Top 5 Active Trading Entities & Shares (10 columns) */}
      <div className="lg:col-span-10 flex flex-col gap-4">
        
        {/* Dynamic Regional Market Share Pie chart (direct SVG) */}
        <div className="bg-[#151d1e]/50 backdrop-blur-xl border border-white/10 rounded-lg p-4 flex flex-col justify-between">
          <div className="flex items-center gap-1.5 mb-2">
            <Radio className="w-4 h-4 text-[#ffb4ab]" />
            <span className="text-xs font-bold text-[#dce4e5] tracking-widest uppercase">
              省际并网机组容量份额 (兆瓦)
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 py-2">
            {/* SVG Donut Chart */}
            <div className="w-24 h-24 relative flex items-center justify-center shrink-0">
              <svg className="w-full h-full transform -rotate-95" viewBox="0 0 36 36">
                {/* Gray back */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#2e3638" strokeWidth="2.5" />
                {/* North Grid slice (40%) */}
                <circle
                  cx="18"
                  cy="18"
                  r="15.915"
                  fill="none"
                  stroke="#fec931"
                  strokeWidth="3.2"
                  strokeDasharray="40 60"
                  strokeDashoffset="100"
                />
                {/* East Grid slice (35%) */}
                <circle
                  cx="18"
                  cy="18"
                  r="15.915"
                  fill="none"
                  stroke="#00daf3"
                  strokeWidth="3.2"
                  strokeDasharray="35 65"
                  strokeDashoffset="60"
                />
                {/* South Grid slice (25%) */}
                <circle
                  cx="18"
                  cy="18"
                  r="15.915"
                  fill="none"
                  stroke="#ffb4ab"
                  strokeWidth="3.2"
                  strokeDasharray="25 75"
                  strokeDashoffset="25"
                />
              </svg>
              <div className="absolute flex flex-col justify-center items-center">
                <span className="text-sm font-bold text-[#dce4e5] leading-none">60K</span>
                <span className="text-[7px] text-[#bac9cc]/50 uppercase mt-0.5 leading-none">Total MW</span>
              </div>
            </div>

            {/* Segment Map Info */}
            <div className="flex-1 flex flex-col gap-2">
              <div className="flex justify-between items-center text-[10px] border-b border-white/5 pb-1 select-none">
                <span className="flex items-center gap-1 text-[#bac9cc]">
                  <div className="w-2 h-2 rounded bg-[#fec931]" />
                  华北 (North-Grid)
                </span>
                <span className="font-mono font-bold text-[#dce4e5]">24K MW (40%)</span>
              </div>
              <div className="flex justify-between items-center text-[10px] border-b border-white/5 pb-1 select-none">
                <span className="flex items-center gap-1 text-[#bac9cc]">
                  <div className="w-2 h-2 rounded bg-[#00daf3]" />
                  华东 (East-Grid)
                </span>
                <span className="font-mono font-bold text-[#dce4e5]">21K MW (35%)</span>
              </div>
              <div className="flex justify-between items-center text-[10px] select-none">
                <span className="flex items-center gap-1 text-[#bac9cc]">
                  <div className="w-2 h-2 rounded bg-[#ffb4ab]" />
                  南方 (South-Grid)
                </span>
                <span className="font-mono font-bold text-[#dce4e5]">15K MW (25%)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Entities and Market Volumes */}
        <div className="bg-[#151d1e]/50 backdrop-blur-xl border border-white/10 rounded-lg p-4 flex flex-col justify-between flex-1">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-[#dce4e5] tracking-widest uppercase">
                成交前五大主体机组 (Top 5 Spot Entities)
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#00daf3]" />
            </div>

            {/* List group */}
            <div className="flex flex-col gap-2">
              {entities.map((ent) => (
                <div
                  key={ent.rank}
                  className="flex items-center justify-between p-2 rounded bg-[#010304]/40 border border-white/5 hover:border-white/15 transition-all text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded bg-[#2e3638] text-[10px] font-mono font-bold flex items-center justify-center text-[#00daf3] shrink-0">
                      {ent.rank}
                    </span>
                    <div className="flex flex-col">
                      <span className="font-semibold text-[#dce4e5] leading-normal">{ent.name}</span>
                      <span className="text-[9px] text-[#bac9cc]/50">{ent.type}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-mono font-bold text-[#00daf3]">{ent.vol} MWh</div>
                    <div className="text-[9px] font-mono text-[#bac9cc]/55">结算估值: {ent.profit}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
