/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  LayoutDashboard,
  Globe,
  Coins,
  History,
  TrendingUp,
  Settings,
  ShieldCheck,
} from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, setCurrentTab }) => {
  const tabs = [
    { id: 'dashboard', label: '全景监控中心', icon: LayoutDashboard },
    { id: 'overview', label: '市场全景概览', icon: Globe },
    { id: 'spot', label: '现货连续竞价', icon: Coins },
    { id: 'green', label: '绿电价值合约', icon: History },
    { id: 'analysis', label: '历史分析报告', icon: TrendingUp },
    { id: 'settings', label: '核心系统管理', icon: Settings },
  ];

  return (
    <aside className="fixed left-0 top-14 h-[calc(100vh-56px)] z-40 bg-[#151d1e]/85 backdrop-blur-2xl border-r border-white/10 w-16 hover:w-64 transition-all duration-300 ease-in-out group overflow-hidden flex flex-col group select-none">
      {/* Session indicator (Visible only on hover expand) */}
      <div className="p-4 flex items-center gap-3 border-b border-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 h-16 shrink-0 whitespace-nowrap overflow-hidden">
        <div className="w-8 h-8 rounded-full bg-[#2e3638] flex items-center justify-center border border-[#00daf3]/30 shadow-[0_0_6px_rgba(0,218,243,0.15)] shrink-0">
          <ShieldCheck className="w-4 h-4 text-[#00daf3]" />
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-[10px] tracking-wider text-[#00daf3] font-bold uppercase leading-none font-sans">
            AI Trader Pro
          </span>
          <span className="text-[9px] text-[#bac9cc]/50 font-mono mt-0.5 leading-none">
            v4.2 Neural Core
          </span>
        </div>
      </div>

      {/* Primary tab lists */}
      <div className="flex-1 py-4 flex flex-col gap-1 w-full">
        {tabs.map((tab) => {
          const isActive = currentTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id)}
              className={`w-full h-11 flex items-center relative overflow-hidden transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'text-[#00daf3] bg-[#00daf3]/5'
                  : 'text-[#bac9cc] hover:text-[#dce4e5] hover:bg-white/5'
              }`}
            >
              {/* Highlight bar */}
              <div
                className={`absolute left-0 top-0 h-full w-[2px] transition-all bg-[#00daf3] ${
                  isActive ? 'scale-y-100' : 'scale-y-0'
                }`}
              />

              {/* Icon */}
              <div className="w-16 flex items-center justify-center shrink-0">
                <Icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-110' : ''}`} />
              </div>

              {/* Text label */}
              <span className="text-xs font-semibold uppercase tracking-wider absolute left-16 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 font-sans">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Footer credits inside expanded side nav */}
      <div className="p-4 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 h-14 w-full shrink-0 flex items-center justify-center whitespace-nowrap">
        <span className="text-[9px] font-mono text-[#bac9cc]/30">
          POWERED BY GEMINI 3.5
        </span>
      </div>
    </aside>
  );
};
