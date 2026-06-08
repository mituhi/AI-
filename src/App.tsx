/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { MarketOverviewView } from './components/MarketOverviewView';
import { SpotTradingView } from './components/SpotTradingView';
import { GreenPowerView } from './components/GreenPowerView';
import { MarketAnalysisView } from './components/MarketAnalysisView';
import { SystemManagementView } from './components/SystemManagementView';

import { MarketPulseData, BidRecord, UserControl, AuditLogItem } from './types';
import { Cpu, AlertCircle, RefreshCw } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [activeScenario, setActiveScenario] = useState<string>('现货交易');
  const [searchText, setSearchText] = useState<string>('');

  // Consolidated Database state
  const [pulse, setPulse] = useState<MarketPulseData | null>(null);
  const [bids, setBids] = useState<BidRecord[]>([]);
  const [users, setUsers] = useState<UserControl[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Sync state helpers
  const fetchPulse = async () => {
    try {
      const res = await fetch('/api/market-pulse');
      const data = await res.json();
      if (data && !data.error) {
        setPulse(data);
      }
    } catch (err) {
      console.error('Error fetching market telemetry:', err);
    }
  };

  const fetchBids = async () => {
    try {
      const res = await fetch('/api/bids');
      const data = await res.json();
      if (data && !data.error) {
        setBids(data);
      }
    } catch (err) {
      console.error('Error fetching bids records:', err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch('/api/users');
      const data = await res.json();
      if (data && !data.error) {
        setUsers(data);
      }
    } catch (err) {
      console.error('Error fetching users system listings:', err);
    }
  };

  const fetchLogs = async () => {
    try {
      const res = await fetch('/api/audit-logs');
      const data = await res.json();
      if (data && !data.error) {
        setAuditLogs(data);
      }
    } catch (err) {
      console.error('Error fetching auditable auditLogs:', err);
    }
  };

  const loadAllTelemetry = async () => {
    setLoading(true);
    await Promise.all([fetchPulse(), fetchBids(), fetchUsers(), fetchLogs()]);
    setLoading(false);
  };

  // Initial load
  useEffect(() => {
    loadAllTelemetry();
    
    // Constant high frequency grid heartbeats (10s polling interval)
    const timer = setInterval(() => {
      fetchPulse();
    }, 10000);

    return () => clearInterval(timer);
  }, []);

  // Logical sync: Navbar Trading Scenario tabs coordinates target Sidebar views nicely
  useEffect(() => {
    if (activeScenario === '现货交易' && currentTab !== 'spot' && currentTab !== 'dashboard') {
      setCurrentTab('spot');
    } else if (activeScenario === '绿电交易' && currentTab !== 'green') {
      setCurrentTab('green');
    } else if (activeScenario === '滚撮交易' && currentTab !== 'spot') {
      setCurrentTab('spot');
    }
  }, [activeScenario]);

  useEffect(() => {
    if (currentTab === 'spot') {
      setActiveScenario('现货交易');
    } else if (currentTab === 'green') {
      setActiveScenario('绿电交易');
    }
  }, [currentTab]);

  return (
    <div className="min-h-screen bg-[#05070a] bg-frosted-gradient text-white overflow-x-hidden font-sans flex flex-col relative">
      
      {/* Decorative Frost mesh background glowing blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] rounded-full bg-[#4f46e5]/20 blur-[80px]" />
        <div className="absolute bottom-[100px] right-[100px] w-[400px] h-[400px] rounded-full bg-[#a855f7]/15 blur-[90px]" />
        <div className="absolute top-[35%] left-[40%] w-[350px] h-[350px] rounded-full bg-[#818cf8]/10 blur-[100px]" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* 1. Header Toolbar */}
        <Navbar
          pulse={pulse}
          activeScenario={activeScenario}
          setActiveScenario={setActiveScenario}
          searchText={searchText}
          setSearchText={setSearchText}
        />

        <div className="flex-1 flex mt-14 mb-7 pl-16">
          
          {/* 2. Left Collapsible control rail */}
          <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} />

          {/* 3. Primary viewport board area */}
          <main className="flex-1 p-4 overflow-y-auto max-w-7xl mx-auto w-full">
            {loading ? (
              <div className="h-[calc(100vh-120px)] flex flex-col items-center justify-center gap-3">
                <div className="w-10 h-10 rounded-full border-2 border-[#00daf3]/30 border-t-[#00daf3] animate-spin shadow-[0_0_8px_rgba(0,218,243,0.2)]" />
                <span className="text-xs font-mono tracking-wider text-[#bac9cc]/60 uppercase">
                  Synchronizing core neural telemetry...
                </span>
              </div>
            ) : (
              <div className="animate-[fadeIn_0.4s_ease-out_forwards]">
                {/* Dynamic Subheader banner */}
                <div className="mb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-2 bg-[#151d1e]/30 border border-white/5 rounded-lg p-3">
                <div>
                  <h1 className="text-sm font-bold text-[#c3f5ff] flex items-center gap-1">
                    <Cpu className="w-4.5 h-4.5 text-[#00daf3]" />
                    {currentTab === 'dashboard' && '全景决策大厅 (Main Cockpit)'}
                    {currentTab === 'overview' && '电力省际潮流地理概览 (Spatial Grid Flows)'}
                    {currentTab === 'spot' && '现货多边滚动结算交易终端 (Rolling Spot Terminal)'}
                    {currentTab === 'green' && '绿证与碳资产交易核算套件 (GEC Carbon Suite)'}
                    {currentTab === 'analysis' && '市场同比与多维执行审计报告 (Execution Ledger)'}
                    {currentTab === 'settings' && '系统网关与SSO账号授权中心 (Gateway System Portal)'}
                  </h1>
                  <p className="text-[10px] text-[#bac9cc]/55 mt-0.5 leading-none">
                    通过时序与NLP大模型联动策略，对分布式电源出力、沿海潮流及负荷惯性做滚动回归，辅助做出最优交易决策。
                  </p>
                </div>

                {pulse && (
                  <div className="flex gap-4 items-center bg-[#010304]/60 p-2 border border-white/5 rounded text-xs select-none font-mono">
                    <span className="text-[#bac9cc]/50">
                      北区 (N-Price):{' '}
                      <span className="text-[#00daf3] font-bold">¥{pulse.northGridPrice}</span>
                    </span>
                    
                    <span className="text-[#bac9cc]/50">
                      南区 (S-Price):{' '}
                      <span className="text-[#ffb4ab] font-bold">¥{pulse.southGridPrice}</span>
                    </span>

                    <button
                      onClick={loadAllTelemetry}
                      className="text-[10px] text-[#bac9cc] hover:text-[#00daf3] ml-1 flex items-center gap-1 cursor-pointer transition-colors"
                      title="手动刷新数据"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {/* View Router */}
              {currentTab === 'dashboard' && (
                <DashboardView pulse={pulse} refreshTelemetry={fetchPulse} bids={bids} />
              )}
              {currentTab === 'overview' && <MarketOverviewView />}
              {currentTab === 'spot' && (
                <SpotTradingView
                  bids={bids}
                  fetchBids={fetchBids}
                  pulsePrice={pulse ? pulse.eastGridPrice : 412.5}
                />
              )}
              {currentTab === 'green' && <GreenPowerView />}
              {currentTab === 'analysis' && <MarketAnalysisView />}
              {currentTab === 'settings' && (
                <SystemManagementView
                  users={users}
                  fetchUsers={fetchUsers}
                  auditLogs={auditLogs}
                  fetchLogs={fetchLogs}
                />
              )}
            </div>
          )}
        </main>
      </div>

      {/* 4. Bottom Scrolling News Ticker footer */}
      <footer className="fixed bottom-0 left-0 w-full h-7 bg-[#0d1516] border-t border-white/5 flex items-center px-4 overflow-hidden z-50 text-[10px] font-mono select-none">
        <div className="flex items-center gap-1.5 shrink-0 bg-[#0d1516] h-full pr-4 text-[#00daf3] font-bold border-r border-white/15 z-10 select-none">
          <AlertCircle className="w-3.5 h-3.5" />
          TICKER FEED
        </div>
        
        {/* Dynamic marquee scrolling */}
        <div className="flex-1 overflow-hidden relative w-full flex items-center">
          <div className="absolute flex whitespace-nowrap gap-12 text-[#bac9cc]/65 animate-[scroll_40s_linear_infinite]">
            <span>【气象快讯】受冷空气及大风天气影响，甘肃河西、内蒙乌兰察布风电机组预测出力系数上浮 18%，建议适度调整现货头寸。</span>
            <span>【市场溢价】本月GEC绿证绿色溢价报价中位数上涨 ¥1.55/张，主要受东部出口企业购电配额结算周期拉动。</span>
            <span>【负荷预报】时序大模型提示：14:00至14:45空调负荷将进入日内极峰（预测峰值 44.5K MW），建议在13:30低价窗口增资购买。</span>
            <span>【系统同步】华东海域台风路径发生 1.2度偏东回归，核心节点网段拥堵费率预计下浮 ¥8.5，同步系统状态。</span>
          </div>
        </div>

        {/* Simple animation rules inline to avoid bundle bloat */}
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes scroll {
            0% { transform: translateX(100%); }
            100% { transform: translateX(-100%); }
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(4px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}} />
      </footer>

      </div>
    </div>
  );
}
