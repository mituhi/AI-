/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TrendingUp, Sliders, Calendar, CheckSquare, Download, FileSpreadsheet, RefreshCw } from 'lucide-react';

export const MarketAnalysisView: React.FC = () => {
  const [filterPeriod, setFilterPeriod] = useState<string>('Quarterly');
  const [regions, setRegions] = useState({ North: true, East: true, South: false, Central: true });
  const [assets, setAssets] = useState({ Wind: true, Solar: true, Hydro: false, Coal: true });
  const [exporting, setExporting] = useState<string | null>(null);

  const rawLedger = [
    { tradeDate: '2026-06-05', node: 'N-HZ-01', avgPrice: '¥420.5', peakLoad: '42,500 MW', clearingRate: '94.2%' },
    { tradeDate: '2026-06-06', node: 'E-SH-02', avgPrice: '¥290.0', peakLoad: '31,200 MW', clearingRate: '88.1%' },
    { tradeDate: '2026-06-07', node: 'S-GZ-12', avgPrice: '¥550.2', peakLoad: '54,100 MW', clearingRate: '96.5%' },
    { tradeDate: '2026-06-08', node: 'C-ZZ-05', avgPrice: '¥320.0', peakLoad: '28,900 MW', clearingRate: '91.0%' },
  ];

  const handleFakeExport = (format: string) => {
    setExporting(format);
    setTimeout(() => {
      setExporting(null);
      alert(`[导出成功] 市场分析报表已转换为其最优 ${format} 离线压缩镜像，数据校验码 SHA-256 合格。`);
    }, 1500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-24 gap-4 pb-8 select-none">
      
      {/* 1. Left Side: Parameter config filter cabinet (7 columns) */}
      <div className="lg:col-span-7 bg-[#151d1e]/50 backdrop-blur-xl border border-white/10 rounded-lg p-4 flex flex-col justify-between">
        
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 pb-2 border-b border-white/15">
            <Sliders className="w-4 h-4 text-[#00daf3]" />
            <span className="text-xs font-bold text-[#dce4e5] tracking-widest uppercase">
              多维研判条件过滤 (Filters)
            </span>
          </div>

          {/* Time range picker */}
          <div>
            <label className="text-[10px] font-bold text-[#bac9cc]/50 uppercase tracking-widest block mb-1.5 label-sans">
              时段决策颗粒 (Span Period)
            </label>
            <div className="grid grid-cols-3 gap-1 bg-[#010304]/60 border border-white/5 p-1 rounded font-mono text-[10px]">
              {['Daily', 'Quarterly', 'Spot-Time'].map((per) => (
                <button
                  key={per}
                  onClick={() => setFilterPeriod(per)}
                  className={`py-1 rounded text-center cursor-pointer transition-all ${
                    filterPeriod === per ? 'bg-[#00daf3]/20 text-[#00daf3]' : 'text-[#bac9cc]/55 hover:text-white'
                  }`}
                >
                  {per}
                </button>
              ))}
            </div>
          </div>

          {/* Region grid selectors */}
          <div>
            <label className="text-[10px] font-bold text-[#bac9cc]/50 uppercase tracking-widest block mb-1.5">
              网段结算分区 (Regions)
            </label>
            <div className="flex flex-col gap-1.5 text-xs text-[#bac9cc]">
              {Object.keys(regions).map((key) => {
                const checked = (regions as any)[key];
                return (
                  <button
                    key={key}
                    onClick={() => setRegions((prev) => ({ ...prev, [key]: !checked }))}
                    className="flex items-center gap-2.5 py-1 text-left hover:text-white cursor-pointer group"
                  >
                    <div
                      className={`w-3.5 h-3.5 rounded border border-[#00daf3]/30 flex items-center justify-center shrink-0 transition-all ${
                        checked ? 'bg-[#00daf3]/10 border-[#00daf3]' : 'bg-[#010304]'
                      }`}
                    >
                      {checked && <div className="w-1.5 h-1.5 rounded-sm bg-[#00daf3]" />}
                    </div>
                    <span className="font-semibold text-[11px] uppercase tracking-wider">
                      {(key === 'North' && '华北 Division') ||
                        (key === 'East' && '华东 Division') ||
                        (key === 'South' && '南方 Division') ||
                        '华中 Link'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Assets Checkboxes */}
          <div>
            <label className="text-[10px] font-bold text-[#bac9cc]/50 uppercase tracking-widest block mb-1.5">
              装机资产分类 (Assets)
            </label>
            <div className="flex flex-col gap-1.5 text-xs text-[#bac9cc]">
              {Object.keys(assets).map((key) => {
                const checked = (assets as any)[key];
                return (
                  <button
                    key={key}
                    onClick={() => setAssets((prev) => ({ ...prev, [key]: !checked }))}
                    className="flex items-center gap-2.5 py-1 text-left hover:text-white cursor-pointer group"
                  >
                    <div
                      className={`w-3.5 h-3.5 rounded border border-[#a0ec58]/30 flex items-center justify-center shrink-0 transition-all ${
                        checked ? 'bg-[#a0ec58]/10 border-[#a0ec58]' : 'bg-[#010304]'
                      }`}
                    >
                      {checked && <div className="w-1.5 h-1.5 rounded-sm bg-[#a0ec58]" />}
                    </div>
                    <span className="font-semibold text-[11px] uppercase tracking-wider">
                      {(key === 'Wind' && '合风新能源 Wind') ||
                        (key === 'Solar' && '集中光伏 Solar') ||
                        (key === 'Hydro' && '大型水电 Hydro') ||
                        '火电煤焦 Coal'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Small footprint info */}
        <div className="text-[9px] font-semibold text-[#bac9cc]/40 leading-relaxed mt-4 pt-4 border-t border-white/5">
          支持大宗现货历史多维研判，算法缓存频率 1h/次。
        </div>

      </div>

      {/* 2. Middle & Right: High density reports (17 columns) */}
      <div className="lg:col-span-17 flex flex-col gap-4">
        
        {/* Trend grid stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* YoY Price curves panel */}
          <div className="bg-[#151d1e]/50 backdrop-blur-xl border border-white/10 rounded-lg p-4 flex flex-col justify-between">
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] font-bold tracking-widest text-[#bac9cc]/55 uppercase">
                同比日均出厂含税电价效益 (YoY Price Curve)
              </span>
              <TrendingUp className="w-3.5 h-3.5 text-[#00daf3]" />
            </div>

            {/* Price Curvature SVG Drawing */}
            <div className="h-28 relative flex items-end">
              <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                {/* 2025 past curves (dashed gray) */}
                <path d="M0 60 Q 30 70, 50 40 T 100 30" fill="none" stroke="#bac9cc" strokeWidth="0.4" strokeDasharray="1 1" />
                {/* 2026 present curves (cyan) */}
                <path d="M0 50 Q 25 35, 50 45 T 100 15" fill="none" stroke="#00daf3" strokeWidth="1" />
              </svg>

              <div className="absolute right-2 top-2 flex gap-3 text-[8px] font-mono select-none">
                <span className="text-[#bac9cc]/40">-- 2025 历史</span>
                <span className="text-[#00daf3] font-bold">— 2026 本期</span>
              </div>
            </div>
          </div>

          {/* Clustered seasonal demand columns */}
          <div className="bg-[#151d1e]/50 backdrop-blur-xl border border-white/10 rounded-lg p-4 flex flex-col justify-between">
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] font-bold tracking-widest text-[#bac9cc]/55 uppercase">
                网段机组极值消费区间 (Seasonal Demands)
              </span>
              <Calendar className="w-3.5 h-3.5 text-[#fec931]" />
            </div>

            {/* SVG columns */}
            <div className="h-28 flex items-end justify-between px-4 select-none relative pt-4">
              {[
                { s: 'Q1 春', H1: 'h-[40%]', H2: 'h-[50%]' },
                { s: 'Q2 夏', H1: 'h-[85%]', H2: 'h-[95%]' },
                { s: 'Q3 秋', H1: 'h-[50%]', H2: 'h-[62%]' },
                { s: 'Q4 冬', H1: 'h-[70%]', H2: 'h-[80%]' },
              ].map((season, i) => (
                <div key={i} className="flex-1 flex flex-col items-center justify-end h-full relative">
                  <div className="flex gap-1.5 items-end h-full w-full justify-center">
                    <div className="w-2.5 bg-[#4c5557] rounded-t-sm transition-all hover:bg-white/30" style={{ height: season.H1.split('-')[1] }} />
                    <div className="w-2.5 bg-[#fec931] rounded-t-sm transition-all hover:shadow-[0_0_6px_#fec931]" style={{ height: season.H2.split('-')[1] }} />
                  </div>
                  <span className="text-[8px] text-[#bac9cc]/55 mt-2 font-bold">{season.s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Ledger & Export */}
        <div className="bg-[#151d1e]/50 backdrop-blur-xl border border-white/10 rounded-lg p-4 flex flex-col justify-between flex-grow">
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-bold text-[#dce4e5] tracking-widest uppercase">
                交易执行审计核心底账列表 (Historical Ledger)
              </span>
              
              {/* Action dropdown for simulated downloads */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleFakeExport('JSON-Format')}
                  disabled={!!exporting}
                  className="px-2 py-1 text-[9px] bg-white/5 border border-white/10 text-[#c3f5ff] rounded font-mono uppercase flex items-center gap-1 cursor-pointer hover:bg-white/10 disabled:opacity-50"
                >
                  {exporting === 'JSON-Format' ? (
                    <RefreshCw className="w-3 h-3 animate-spin" />
                  ) : (
                    <Download className="w-3 h-3 text-[#00daf3]" />
                  )}
                  Export JSON
                </button>
                
                <button
                  onClick={() => handleFakeExport('Excel-Sheet')}
                  disabled={!!exporting}
                  className="px-2 py-1 text-[9px] bg-white/5 border border-white/10 text-[#a0ec58] rounded font-mono uppercase flex items-center gap-1 cursor-pointer hover:bg-white/10 disabled:opacity-50"
                >
                  {exporting === 'Excel-Sheet' ? (
                    <RefreshCw className="w-3 h-3 animate-spin" />
                  ) : (
                    <FileSpreadsheet className="w-3 h-3 text-[#a0ec58]" />
                  )}
                  Export CSV
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#2e3638]/40 text-[10px] font-bold text-[#bac9cc]/75 uppercase tracking-wider border-b border-white/10">
                    <th className="py-2 px-2 font-normal">交易物理结算期</th>
                    <th className="py-2 px-2 font-normal">标的节点母线</th>
                    <th className="py-2 px-2 font-normal text-right">结算均价</th>
                    <th className="py-2 px-2 font-normal text-right">网架极值负荷</th>
                    <th className="py-2 px-2 font-normal text-center">平均出清率</th>
                  </tr>
                </thead>
                <tbody className="text-xs font-mono text-[#dce4e5]">
                  {rawLedger.map((row, idx) => (
                    <tr key={idx} className="border-b border-white/5 hover:bg-white/5">
                      <td className="py-2 px-2 font-sans font-semibold text-[#bac9cc]/80">
                        {row.tradeDate}
                      </td>
                      <td className="py-2 px-2 font-bold text-[#00daf3]">{row.node}</td>
                      <td className="py-2 px-2 text-right">{row.avgPrice}</td>
                      <td className="py-2 px-2 text-right">{row.peakLoad}</td>
                      <td className="py-2 px-2 text-center text-[#ffb4ab] font-bold">{row.clearingRate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
