/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { History, Shield, Flame, Leaf, Award, CheckCircle, RefreshCw } from 'lucide-react';
import { GecInventoryRow } from '../types';

export const GreenPowerView: React.FC = () => {
  const [filterStatus, setFilterStatus] = useState<'All' | 'Available' | 'Transferred'>('All');

  const staticInventory: GecInventoryRow[] = [
    { projectId: 'PV-TIBET-08', source: 'Highland PV Power', quantity: 1250, status: 'Available', expiration: '2026-12' },
    { projectId: 'WD-GANSU-12', source: 'Hexi Wind Corridor', quantity: 3800, status: 'Available', expiration: '2027-06' },
    { projectId: 'PV-XINJIANG-03', source: 'Tarim Sun Farm', quantity: 2400, status: 'Transferred', expiration: '2026-09' },
    { projectId: 'HY-SICHUAN-02', source: 'Yalong Hydro Station', quantity: 5100, status: 'Available', expiration: '2028-01' },
    { projectId: 'WD-NEIMENG-09', source: 'Ulanqab Wind Ridge', quantity: 4250, status: 'Transferred', expiration: '2026-11' },
  ];

  const filteredInventory = staticInventory.filter((row) => {
    if (filterStatus === 'All') return true;
    return row.status === filterStatus;
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-24 gap-4 pb-8 select-none">
      
      {/* 1. KPI cards representing environmental index levels (Full span - 24 cols) */}
      <div className="lg:col-span-24 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: '累计绿证交易量 (GEC Traded)', val: '16,750 张', desc: '累计结算量', highlight: true, icon: Award, col: '#00daf3' },
          { label: '平价二氧化碳减排 (Carbon Avoidance)', val: '14,350 tCO2e', desc: '根据结算绿电折标', highlight: false, icon: Leaf, col: '#a0ec58' },
          { label: '绿色结算溢价 (Green Premium)', val: '¥18.3 /张', desc: '较火电基准价增值额', highlight: false, icon: Flame, col: '#fec931' },
          { label: '可用权益比例', val: '72.3 %', desc: '持仓可交易比率', highlight: false, icon: Shield, col: '#b6c4ff' },
        ].map((kpi, idx) => {
          const IconComp = kpi.icon;
          return (
            <div
              key={idx}
              className="bg-[#151d1e]/50 backdrop-blur-xl border border-white/10 rounded-lg p-3 flex items-center justify-between relative overflow-hidden group"
            >
              <div className="flex-1">
                <span className="text-[10px] text-[#bac9cc]/50 font-bold block uppercase tracking-wider">
                  {kpi.label}
                </span>
                <span
                  className="text-xl font-black mt-1.5 block tracking-tight transition-transform group-hover:scale-105"
                  style={{ color: kpi.highlight ? '#00daf3' : '#dce4e5' }}
                >
                  {kpi.val}
                </span>
                <span className="text-[9px] text-[#bac9cc]/40 font-mono mt-0.5 block">
                  {kpi.desc}
                </span>
              </div>
              <IconComp className="w-8 h-8 opacity-20 group-hover:opacity-40 transition-opacity shrink-0" style={{ color: kpi.col }} />
            </div>
          );
        })}
      </div>

      {/* 2. Solar/Wind Peak Stack charts (13 columns) */}
      <div className="lg:col-span-14 bg-[#151d1e]/50 backdrop-blur-xl border border-white/10 rounded-lg p-4 flex flex-col justify-between">
        
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="text-xs font-bold text-[#dce4e5] tracking-widest uppercase">
              新能源度电生产与负荷并网对齐 (Renewables Alignment)
            </h3>
            <span className="text-[9px] text-[#bac9cc]/50">
              各省新能源极速吞吐与损耗补偿关系
            </span>
          </div>
          <span className="px-2 py-0.5 rounded bg-[#a0ec58]/10 border border-[#a0ec58]/20 text-[9px] font-bold text-[#a0ec58]">
            GREEN CERT SYNCED
          </span>
        </div>

        {/* Stack Chart Drawing */}
        <div className="h-60 relative flex flex-col justify-end pt-4">
          <div className="absolute inset-0 grid grid-cols-6 grid-rows-3 opacity-[0.03] pointer-events-none">
            {Array.from({ length: 18 }).map((_, idx) => (
              <div key={idx} className="border-b border-r border-[#dce4e5]" />
            ))}
          </div>

          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            {/* Wind Stack Curve (green) */}
            <path
              d="M0 80 Q 20 60, 40 70 T 80 50 T 100 40 L 100 100 L 0 100 Z"
              fill="rgba(160, 236, 88, 0.08)"
            />
            <path
              d="M0 80 Q 20 60, 40 70 T 80 50 T 100 40"
              fill="none"
              stroke="#a0ec58"
              strokeWidth="0.8"
            />

            {/* Solar Stack Area on top (cyan) */}
            <path
              d="M0 90 Q 20 40, 45 40 T 80 60 T 100 45 L 100 100 L 0 100 Z"
              fill="rgba(0, 218, 243, 0.05)"
            />
            <path
              d="M0 90 Q 20 40, 45 40 T 80 60 T 100 45"
              fill="none"
              stroke="#00daf3"
              strokeWidth="0.8"
              strokeDasharray="1.5 1.5"
            />
          </svg>

          {/* Dynamic labels overlay */}
          <div className="absolute right-4 top-4 flex flex-col gap-2 z-15 text-[10px] font-mono p-2.5 bg-[#010304]/60 rounded border border-white/5">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded bg-[#a0ec58]" />
              <span className="text-[#bac9cc]/50">风力输出 (WIND):</span>
              <span className="text-[#a0ec58] font-bold">14,210 tCO2e/d</span>
            </div>
            
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded bg-[#00daf3]" />
              <span className="text-[#bac9cc]/50">光伏输出 (PV):</span>
              <span className="text-[#00daf3] font-bold">9,420 tCO2e/d</span>
            </div>
          </div>

          <div className="flex justify-between w-full px-2 py-1 text-[9px] font-mono text-[#bac9cc]/50 border-t border-white/5 bg-[#0d1516]/40 mt-1">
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

      {/* 3. Green Cert List Group (11 columns) */}
      <div className="lg:col-span-10 bg-[#151d1e]/50 backdrop-blur-xl border border-white/10 rounded-lg p-4 flex flex-col justify-between">
        
        <div>
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-bold text-[#dce4e5] tracking-widest uppercase">
              本网持有绿证项目清单 (Registered GEC Portfolio)
            </span>
            
            {/* Filter buttons */}
            <div className="flex gap-1 bg-[#2e3638]/50 p-1 rounded border border-white/5">
              {['All', 'Available', 'Transferred'].map((st) => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st as any)}
                  className={`px-1.5 py-0.5 text-[8px] font-mono rounded cursor-pointer ${
                    filterStatus === st
                      ? 'bg-[#00daf3]/20 text-[#00daf3]'
                      : 'text-[#bac9cc]/50 hover:text-white'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto max-h-[190px]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#2e3638]/40 text-[9px] font-bold text-[#bac9cc]/75 uppercase tracking-wider border-b border-white/5">
                  <th className="py-1 px-1">项目节点</th>
                  <th className="py-1 px-1">电能来源</th>
                  <th className="py-1 px-1 text-right">绿证量 (张)</th>
                  <th className="py-1 px-1 text-center">交易划转</th>
                </tr>
              </thead>
              <tbody className="text-[10px] font-mono text-[#dce4e5]">
                {filteredInventory.map((row) => (
                  <tr key={row.projectId} className="border-b border-white/5 hover:bg-white/5">
                    <td className="py-1.5 px-1 font-bold text-[#00daf3]">
                      {row.projectId}
                    </td>
                    <td className="py-1.5 px-1 font-sans">{row.source}</td>
                    <td className="py-1.5 px-1 text-right font-bold">{row.quantity}</td>
                    <td className="py-1.5 px-1 flex justify-center mt-1">
                      {row.status === 'Available' ? (
                        <span className="px-1 py-0.2 bg-[#a0ec58]/10 text-[#a0ec58] border border-[#a0ec58]/20 rounded text-[8px] font-bold">
                          可售
                        </span>
                      ) : (
                        <span className="px-1 py-0.2 bg-[#bac9cc]/10 text-[#bac9cc]/50 border border-white/5 rounded text-[8px]">
                          锁定位
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Small informational disclosure footer */}
        <div className="text-[9px] font-semibold text-[#bac9cc]/40 leading-relaxed mt-2 pt-2 border-t border-white/5">
          所有核发绿证皆已锁定区块链唯一溯源码（GEC System），支持国资及外贸绿电追溯认证。
        </div>

      </div>

    </div>
  );
};
