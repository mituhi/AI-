/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Search, Bell, Clock, User, Cpu } from 'lucide-react';
import { MarketPulseData } from '../types';

interface NavbarProps {
  pulse: MarketPulseData | null;
  activeScenario: string;
  setActiveScenario: (s: string) => void;
  searchText: string;
  setSearchText: (text: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  pulse,
  activeScenario,
  setActiveScenario,
  searchText,
  setSearchText,
}) => {
  return (
    <nav className="fixed top-0 left-0 w-full h-14 bg-[#0d1516]/80 backdrop-blur-xl border-b border-white/10 flex justify-between items-center px-4 z-50">
      {/* Title block */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-[#00daf3]/30 to-[#0050ee]/20 border border-[#00daf3]/50 flex items-center justify-center shadow-[0_0_8px_rgba(0,218,243,0.3)]">
            <Cpu className="w-4.5 h-4.5 text-[#00daf3] animate-pulse" />
          </div>
          <span className="text-lg font-bold text-[#c3f5ff] tracking-tight selection:bg-[#00daf3]/30">
            AI 电力交易辅助决策系统
          </span>
        </div>

        {/* Business Scenario Tab Group */}
        <div className="hidden lg:flex items-center gap-1 bg-[#2e3638]/50 p-1 rounded border border-white/5 ml-4">
          {['现货交易', '绿电交易', '滚撮交易'].map((scenario) => {
            const isActive = activeScenario === scenario;
            return (
              <button
                key={scenario}
                onClick={() => setActiveScenario(scenario)}
                className={`px-3 py-1 text-xs font-medium rounded transition-all cursor-pointer ${
                  isActive
                    ? 'text-[#c3f5ff] bg-[#c3f5ff]/10 border border-[#00daf3]/30 shadow-[0_0_8px_rgba(0,218,243,0.2)]'
                    : 'text-[#bac9cc] hover:text-[#dce4e5] hover:bg-white/5 border border-transparent'
                }`}
              >
                {scenario}
              </button>
            );
          })}
        </div>
      </div>

      {/* Modern Search */}
      <div className="flex-1 max-w-sm mx-4">
        <div className="relative flex items-center w-full h-8 rounded bg-[#010304] border border-white/10 focus-within:border-[#00daf3] focus-within:shadow-[0_0_8px_#00daf3] transition-all">
          <Search className="w-4 h-4 text-[#bac9cc] ml-2.5 shrink-0" />
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full bg-transparent border-none text-xs font-mono text-[#dce4e5] focus:outline-none focus:ring-0 px-2 placeholder:text-[#bac9cc]/30 h-full"
            placeholder="搜索节点、合约或量价策略..."
          />
          {searchText && (
            <button
              onClick={() => setSearchText('')}
              className="px-2 text-[10px] text-[#bac9cc]/50 hover:text-[#dce4e5] mr-1 font-mono"
            >
              CLEAR
            </button>
          )}
        </div>
      </div>

      {/* Core Telemetry and Utilities */}
      <div className="flex items-center gap-3">
        {/* Glow engine alert */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-[#c3f5ff]/10 border border-[#c3f5ff]/20 rounded-full text-[10px] font-bold text-[#c3f5ff] selection:bg-[#c3f5ff]/30">
          <div className="w-1.5 h-1.5 rounded-full bg-[#00daf3] animate-[ping_1.5s_infinite] shadow-[0_0_4px_#00daf3]"></div>
          AI ENGINE ACTIVE
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-1.5">
          <button className="w-8 h-8 rounded flex items-center justify-center text-[#c3f5ff] hover:bg-white/5 hover:text-white transition-all cursor-pointer relative group">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#ffb4ab] rounded-full shadow-[0_0_4px_#ffb4ab]"></span>
            <div className="absolute top-10 right-0 bg-[#192122] text-[#dce4e5] text-[10px] border border-white/10 rounded p-2 shadow-xl whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50">
              当前没有未读系统告警
            </div>
          </button>

          <button className="w-8 h-8 rounded flex items-center justify-center text-[#c3f5ff] hover:bg-white/5 hover:text-white transition-all cursor-pointer group relative">
            <Clock className="w-4 h-4" />
            <div className="absolute top-10 right-0 bg-[#192122] text-[#dce4e5] text-[10px] border border-white/10 rounded p-2 shadow-xl whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 font-mono">
              系统时钟: 持续同步中
            </div>
          </button>

          <button className="w-8 h-8 rounded flex items-center justify-center text-[#c3f5ff] hover:bg-white/5 hover:text-white transition-all cursor-pointer relative group">
            <User className="w-4 h-4" />
            <div className="absolute top-10 right-0 bg-[#192122] text-[#dce4e5] text-[10px] border border-white/10 rounded p-2 shadow-xl whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50">
              高级交易员已授权 (SSO)
            </div>
          </button>
        </div>
      </div>
    </nav>
  );
};
