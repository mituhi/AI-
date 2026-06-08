/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Zap,
  Sparkles,
  CloudLightning,
  Flame,
  ArrowRight,
  Brain,
  TrendingDown,
  Activity,
  Calculator,
  RefreshCw
} from 'lucide-react';
import { MarketPulseData, AiStrategyResponse, BidRecord } from '../types';

interface DashboardViewProps {
  pulse: MarketPulseData | null;
  refreshTelemetry: () => void;
  bids: BidRecord[];
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  pulse,
  refreshTelemetry,
  bids,
}) => {
  const [aiStrategy, setAiStrategy] = useState<AiStrategyResponse>({
    advice: '建议买入: 14:00 窗口',
    timeWindow: '14:00 窗口',
    priceDelta: 45.0,
    confidence: 94.2,
    rationale: '当前负荷高峰将至，风力资源因风暴预警偏少，火电占比暂高。时序大模型分析提示，14:00窗口由于局部新能源并网可能带来短暂价格洼地，是最佳采购锁仓时机。',
  });
  const [loadingAi, setLoadingAi] = useState(false);
  const [selectedHub, setSelectedHub] = useState<string>('strategy');

  // Trigger Gemini API based strategic simulation
  const handleAIEvaluation = async () => {
    setLoadingAi(true);
    try {
      const response = await fetch('/api/ai/strategy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentLoad: 43210,
          currentPrice: pulse?.northGridPrice || 422.5,
          weatherAlert: '华东雷暴大风',
          gridRegion: 'NORTH-GRID',
        }),
      });
      const data = await response.json();
      if (data && !data.error) {
        setAiStrategy(data);
      }
    } catch (err) {
      console.error('Error fetching AI Strategy:', err);
    } finally {
      setLoadingAi(false);
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-24 gap-4 pb-8 select-none">
      {/* 1. Supply-Demand Forecast Chart Panel (Spans 13 columns) */}
      <div className="xl:col-span-14 bg-[#151d1e]/50 backdrop-blur-xl border border-white/10 border-t-[#00daf3] rounded-lg p-4 flex flex-col relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-[#00daf3]/5 to-transparent pointer-events-none" />

        {/* Header toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3 z-10 gap-2">
          <div className="flex items-center gap-3">
            <h2 className="text-sm font-semibold tracking-wider text-[#dce4e5] uppercase">
              实时供需动态预测
            </h2>
            <span className="px-2 py-0.5 rounded bg-[#00daf3]/10 border border-[#00daf3]/20 text-[9px] font-bold text-[#00daf3] flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5 text-[#00daf3] animate-pulse" />
              时序大模型驱动
            </span>
          </div>

          <div className="flex gap-4">
            <span className="flex items-center gap-1.5 text-[11px] font-mono text-[#00daf3]">
              <div className="w-1.5 h-1.5 rounded-full bg-[#00daf3] shadow-[0_0_6px_#00daf3]" />
              实际负荷
            </span>
            <span className="flex items-center gap-1.5 text-[11px] font-mono text-[#fec931]">
              <div className="w-1.5 h-1.5 rounded-full border border-[#fec931] border-dashed" />
              AI 预测负荷
            </span>
            <button
              onClick={handleAIEvaluation}
              disabled={loadingAi}
              className="text-[11px] text-[#00daf3] hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
              title="重新计算智能交易决策"
            >
              <RefreshCw className={`w-3 h-3 ${loadingAi ? 'animate-spin' : ''}`} />
              一键AI测算
            </button>
          </div>
        </div>

        {/* Visual Chart body */}
        <div className="flex-1 relative w-full min-h-[300px] h-full flex flex-col justify-end pt-4">
          {/* Decorative Grid System */}
          <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 opacity-[0.03] pointer-events-none">
            {Array.from({ length: 24 }).map((_, idx) => (
              <div key={idx} className="border-b border-r border-[#dce4e5]" />
            ))}
          </div>

          {/* SVG curves */}
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            <defs>
              <linearGradient id="load-glow" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#c3f5ff" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#0d1516" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* AI Forecast load pathway (yellow dashed) */}
            <path
              d="M0 60 Q 20 40, 40 50 T 80 30 T 100 20"
              fill="none"
              opacity="0.6"
              stroke="#fec931"
              strokeDasharray="2 1"
              strokeWidth="0.5"
            />

            {/* Actual load (solid gradient + sharp edge line) */}
            <path
              d="M0 62 Q 20 45, 40 55 T 80 35 T 100 25 L 100 100 L 0 100 Z"
              fill="url(#load-glow)"
            />
            <path
              d="M0 62 Q 20 45, 40 55 T 80 35 T 100 25"
              fill="none"
              stroke="#c3f5ff"
              strokeWidth="1.2"
            />

            {/* Current Time timeline indicator (e.g. at 60%) */}
            <line
              stroke="#ffb4ab"
              strokeDasharray="1 1"
              strokeWidth="0.2"
              x1="60"
              x2="60"
              y1="0"
              y2="100"
            />
            <circle cx="60" cy="45" fill="#0d1516" r="1.5" stroke="#c3f5ff" strokeWidth="0.5" />

            {/* Emissive pulsing AI Strategy active point on chart */}
            <circle cx="80" cy="35" r="4.5" fill="rgba(0, 218, 243, 0.25)" className="animate-pulse" />
            <circle cx="80" cy="35" r="1.5" fill="#00daf3" />
            <line stroke="#00daf3" strokeWidth="0.3" x1="80" x2="80" y1="35" y2="15" />
            <line stroke="#00daf3" strokeWidth="0.3" x1="80" x2="83" y1="15" y2="15" />
          </svg>

          {/* Smart Decision Overlay box (matches position of line) */}
          <div className="absolute right-[5%] top-[10%] bg-[#192122]/95 border border-[#00daf3]/50 rounded shadow-[0_0_15px_rgba(0,218,243,0.25)] p-3 backdrop-blur-md max-w-[210px] z-20 transition-all hover:scale-105">
            <div className="text-[10px] font-bold text-[#00daf3] tracking-widest flex items-center gap-1.5 mb-1.5 uppercase">
              <Brain className="w-3.5 h-3.5 text-[#00daf3]" />
              AI 智能决策结果
            </div>
            {loadingAi ? (
              <div className="flex flex-col gap-1 py-1">
                <div className="h-3 w-3/4 bg-[#2e3638] animate-pulse rounded"></div>
                <div className="h-2 w-full bg-[#2e3638] animate-pulse mt-1 rounded"></div>
                <div className="h-2 w-5/6 bg-[#2e3638] animate-pulse rounded"></div>
              </div>
            ) : (
              <>
                <div className="text-xs text-[#dce4e5] font-bold font-sans">
                  核心：<span className="text-[#fec931]">{aiStrategy.advice}</span>
                </div>
                <div className="text-[10px] text-[#bac9cc] mt-1 font-mono leading-relaxed">
                  价差预估: <span className="text-[#00daf3]">+{aiStrategy.priceDelta} ¥/MWh</span>
                </div>
                <p className="text-[9px] text-[#bac9cc]/65 leading-tight mt-1">
                  原因: {aiStrategy.rationale}
                </p>
                <div className="flex justify-between items-center mt-2 pt-1 border-t border-white/5">
                  <span className="text-[9px] text-[#bac9cc]/40">模型置信率</span>
                  <span className="text-[10px] font-mono text-[#00daf3] font-bold">{aiStrategy.confidence}%</span>
                </div>
              </>
            )}
          </div>

          {/* Horizontal intervals */}
          <div className="flex justify-between w-full px-2 py-1 text-[9px] font-mono text-[#bac9cc]/50 mt-1 border-t border-white/5 bg-[#0d1516]/40">
            <span>00:00</span>
            <span>04:00</span>
            <span>08:00</span>
            <span>12:00</span>
            <span>16:00</span>
            <span>20:00</span>
            <span>24:00</span>
          </div>
        </div>
      </div>

      {/* 2. Right Side: Capabilities and weather forecasts (Spans 10 columns) */}
      <div className="xl:col-span-10 flex flex-col gap-4">
        
        {/* Hub Capabilities Bento Box */}
        <div className="flex-1 bg-[#151d1e]/50 backdrop-blur-xl rounded-lg p-4 border border-[#00daf3]/30 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute inset-0 bg-gradient-to-br from-[#00daf3]/5 to-transparent pointer-events-none" />
          
          <div>
            <h3 className="text-xs font-bold tracking-widest text-[#00daf3] uppercase flex items-center gap-1.5 mb-3">
              <Zap className="w-3.5 h-3.5 text-[#00daf3]" />
              智慧交易中枢 - 核心能力
            </h3>
            
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'cognitive', text: '认知大模型', info: '多模态舆情与政策研判', icon: Brain, color: '#fec931' },
                { id: 'temporal', text: '时序大模型', info: '极速高频电网负荷预测', icon: Activity, color: '#00daf3' },
                { id: 'weather', text: '气象大模型', info: '微尺度强风暴数值天气', icon: CloudLightning, color: '#b6c4ff' },
                { id: 'strategy', text: '交易策略模型', info: '强化学习最优化报价求解', icon: Calculator, color: '#ffb4ab' },
              ].map((hub) => {
                const isSelected = selectedHub === hub.id;
                const IconComp = hub.icon;
                return (
                  <div
                    key={hub.id}
                    onClick={() => setSelectedHub(hub.id)}
                    className={`p-2.5 rounded border transition-all cursor-pointer flex flex-col justify-center items-center text-center gap-1 group ${
                      isSelected
                        ? 'bg-[#00daf3]/10 border-[#00daf3]/40'
                        : 'bg-[#010304]/40 border-white/5 hover:border-white/20 hover:bg-white/5'
                    }`}
                  >
                    <IconComp className="w-5 h-5 transition-transform group-hover:scale-110" style={{ color: hub.color }} />
                    <span className="text-xs font-bold text-[#dce4e5]">{hub.text}</span>
                    <span className="text-[9px] text-[#bac9cc]/50">{hub.info}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Full capabilities process description based on choice */}
          <div className="mt-3 p-2 bg-[#010304]/60 border border-white/5 rounded text-[10px] leading-relaxed text-[#bac9cc]">
            <span className="font-bold text-[#00daf3]">
              {selectedHub === 'cognitive' && '认知模型：整合宏观能源配额、各省结算细则，做中长期辅助锁定。'}
              {selectedHub === 'temporal' && '时序大模型：秒级滚动分析24小时节点母线电压与区域瞬时潮流。'}
              {selectedHub === 'weather' && '气象大模型：精准追踪沿海台风切变、山地云量消散度，预估新能源。'}
              {selectedHub === 'strategy' && '策略模型：基于纳什均衡深度博弈求解，自动提供买/卖报量报价配对。'}
            </span>
          </div>
        </div>

        {/* Dynamic Storm weather impact panel */}
        <div className="h-32 bg-[#151d1e]/50 backdrop-blur-xl border border-white/10 rounded-lg p-3 relative overflow-hidden flex">
          <div className="flex-grow z-10 flex flex-col justify-between h-full">
            <div>
              <h3 className="text-[10px] font-bold tracking-widest text-[#bac9cc]/55 uppercase leading-none">
                气象大模型影响面
              </h3>
              <div className="text-2xl font-black text-[#00daf3] tracking-tight leading-none mt-1">
                {pulse?.weatherAlert?.level || 'HIGH'}
              </div>
            </div>
            <div className="text-[10px] font-semibold text-[#ffb4ab] uppercase tracking-wider flex items-center gap-1">
              <CloudLightning className="w-3.5 h-3.5 text-[#ffb4ab]" />
              {pulse?.weatherAlert?.description || '台风蓝色预警告警 - 华东网段'}
            </div>
          </div>

          {/* Weather radar map hotlink from the prompt */}
          <div className="w-1/2 h-full absolute right-0 top-0 opacity-40 mix-blend-screen pointer-events-none select-none">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpQ_2dlPZlV7E_P5-3ESxVtAbMn7CbC53HmESf6Fs0lmE8Y-cVzEdVKwfPf1xEadnY4sO6Rmu4S-uqUcEPdOvHEbV4MpXFpnOSym3UqWw_MYiqPHsRwIyDFeD3o-X8FDiYcDVaeznSJP02CktI8qBJYg4O5Gmg04L-gt9nNzMYo5_j2UoBbgYBF06YSVw6OnvbYZaiYFMD_jbWd8nRv6m-RQd2UlIJ5HmuPKIpaCFdMaEqetaDlMUKCJFLZP7HQhTZWCFvy33W8fFw"
              alt="Radar weather track"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Node pricing heatmap matrix */}
        <div className="h-32 bg-[#151d1e]/50 backdrop-blur-xl border border-white/10 rounded-lg p-3 flex flex-col">
          <h3 className="text-[10px] font-bold text-[#bac9cc]/55 uppercase tracking-widest leading-none mb-2">
            核心节点电价热力分布 (￥/MWh)
          </h3>
          <div className="grid grid-cols-5 gap-1.5 flex-1 select-none">
            {[
              { node: 'N-HZ-01', px: pulse ? Math.round(pulse.northGridPrice * 1.2) : 520, c: 'bg-red-800/80' },
              { node: 'N-SH-02', px: pulse ? Math.round(pulse.northGridPrice * 1.1) : 480, c: 'bg-red-950/80' },
              { node: 'N-BJ-03', px: pulse ? Math.round(pulse.northGridPrice * 0.9) : 390, c: 'bg-[#fec931]/60 text-[#251a00]' },
              { node: 'E-HZ-01', px: pulse ? Math.round(pulse.eastGridPrice * 0.8) : 310, c: 'bg-[#212b2d]' },
              { node: 'E-SH-02', px: pulse ? Math.round(pulse.eastGridPrice * 0.75) : 290, c: 'bg-[#212b2d]' },
              { node: 'S-GZ-12', px: pulse ? Math.round(pulse.southGridPrice * 1.08) : 550, c: 'bg-red-900/90' },
              { node: 'S-SZ-13', px: pulse ? Math.round(pulse.southGridPrice * 1.0) : 510, c: 'bg-red-800/70' },
              { node: 'S-BH-14', px: pulse ? Math.round(pulse.southGridPrice * 0.82) : 420, c: 'bg-[#fec931]/80 text-[#251a00]' },
              { node: 'C-ZZ-05', px: pulse ? Math.round(pulse.eastGridPrice * 0.83) : 320, c: 'bg-[#212b2d]' },
              { node: 'W-XN-09', px: pulse ? Math.round(pulse.eastGridPrice * 0.78) : 300, c: 'bg-[#212b2d]' },
            ].map((nodeObj, idx) => (
              <div
                key={idx}
                className={`rounded flex flex-col justify-center items-center font-mono select-none px-1 py-0.5 border border-white/5 text-center ${nodeObj.c}`}
              >
                <span className="text-[8px] opacity-60 leading-none">{nodeObj.node}</span>
                <span className="text-xs font-bold leading-tight mt-0.5">{nodeObj.px}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Bottom Section: Reserve Capacity, Once Energy, and Coal analysis (Spans full 24 column) */}
      <div className="xl:col-span-24 grid grid-cols-1 md:grid-cols-24 gap-4">
        {/* Reserves capabilities progress (6 cols) */}
        <div className="md:col-span-6 bg-[#151d1e]/50 backdrop-blur-xl border border-white/10 rounded-lg p-4 flex flex-col justify-between">
          <h3 className="text-[10px] font-bold text-[#bac9cc]/55 uppercase tracking-widest mb-3">
            网网备用调节容量 (MW)
          </h3>
          <div className="flex-1 flex flex-col justify-center gap-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-[#00daf3] w-6 text-right">正</span>
              <div className="flex-1 bg-[#010304] h-2.5 rounded-sm overflow-hidden border border-white/5">
                <div className="bg-[#00daf3] h-full shadow-[0_0_6px_#00daf3]" style={{ width: '75%' }}></div>
              </div>
              <span className="text-xs font-mono text-[#dce4e5] w-12 text-right">4,200</span>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-[#ffb4ab] w-6 text-right">负</span>
              <div className="flex-1 bg-[#010304] h-2.5 rounded-sm overflow-hidden border border-white/5">
                <div className="bg-[#ffb4ab] h-full" style={{ width: '45%' }}></div>
              </div>
              <span className="text-xs font-mono text-[#dce4e5] w-12 text-right">2,150</span>
            </div>
          </div>
          <div className="text-[10px] text-[#bac9cc]/40 font-semibold leading-relaxed mt-2 pt-2 border-t border-white/5">
            正负备用资源充足，电网频率平稳在 50.02 Hz
          </div>
        </div>

        {/* Once Energy Trends (7 cols) */}
        <div className="md:col-span-7 bg-[#151d1e]/50 backdrop-blur-xl border border-white/10 rounded-lg p-4 flex flex-col">
          <h3 className="text-[10px] font-bold text-[#bac9cc]/55 uppercase tracking-widest mb-3">
            一次能源机组趋势
          </h3>
          <div className="flex-1 flex items-end justify-between px-2 gap-2 h-20 relative select-none">
            {[
              { label: '煤', H: 'h-[40%]', cur: false },
              { label: '气', H: 'h-[80%]', cur: false },
              { label: '水', H: 'h-[30%]', cur: false },
              { label: '风', H: 'h-[60%]', cur: false },
              { label: '光', H: 'h-[90%]', cur: true },
            ].map((bar, i) => (
              <div key={i} className="flex-1 flex flex-col items-center justify-end h-full group relative cursor-pointer">
                <div
                  className={`w-4/5 rounded-t-sm transition-all duration-300 ${
                    bar.cur
                      ? 'bg-[#00daf3] shadow-[0_0_8px_#00daf3]'
                      : 'bg-[#2e3638] hover:bg-[#00daf3]/50'
                  } ${bar.H}`}
                />
                <span
                  className={`text-[9px] font-bold tracking-wider mt-1.5 ${
                    bar.cur ? 'text-[#00daf3]' : 'text-[#bac9cc]/60'
                  }`}
                >
                  {bar.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Gas and Coal Analysis margins (11 cols) */}
        <div className="md:col-span-11 bg-[#151d1e]/50 backdrop-blur-xl border border-white/10 rounded-lg p-4 flex flex-col">
          <h3 className="text-[10px] font-bold text-[#bac9cc]/55 uppercase tracking-widest mb-3">
            燃煤成本与边际度电效益 (¥/吨)
          </h3>
          
          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#2e3638]/50 text-[10px] font-bold text-[#bac9cc] tracking-widest border-b border-white/10">
                  <th className="py-1 px-2 font-normal">机组节点</th>
                  <th className="py-1 px-2 font-normal text-right">标煤单价</th>
                  <th className="py-1 px-2 font-normal text-right">度电成本</th>
                  <th className="py-1 px-2 font-normal text-center">状态</th>
                </tr>
              </thead>
              <tbody className="text-xs font-mono text-[#dce4e5]">
                {[
                  { node: 'N-Gen-01', coalPx: 850.5, powerCost: 0.312, act: true, dot: '#00daf3' },
                  { node: 'E-Gen-04', coalPx: 920.0, powerCost: 0.345, act: false, dot: '#fec931' },
                  { node: 'S-Gen-12', coalPx: 1015.2, powerCost: 0.380, act: false, dot: '#ffb4ab' },
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className={`py-1.5 px-2 font-sans font-semibold ${row.act ? 'text-[#00daf3]' : ''}`}>
                      {row.node}
                    </td>
                    <td className="py-1.5 px-2 text-right">{row.coalPx}</td>
                    <td className={`py-1.5 px-2 text-right ${row.act ? 'text-[#00daf3]' : ''}`}>
                      {row.powerCost}
                    </td>
                    <td className="py-1.5 px-2 flex justify-center">
                      <div
                        className="w-1.5 h-1.5 rounded-full"
                        style={{
                          backgroundColor: row.dot,
                          boxShadow: row.act ? `0 0 6px ${row.dot}` : 'none',
                        }}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
