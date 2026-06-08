/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Coins, ChevronUp, ChevronDown, CheckCircle, Clock, Ban, DollarSign, Activity } from 'lucide-react';
import { BidRecord, OrderBookRow } from '../types';

interface SpotTradingViewProps {
  bids: BidRecord[];
  fetchBids: () => void;
  pulsePrice: number; // base reference price for dynamic updates
}

export const SpotTradingView: React.FC<SpotTradingViewProps> = ({
  bids,
  fetchBids,
  pulsePrice,
}) => {
  const [selectedRegion, setSelectedRegion] = useState('EAST-GRID');
  const [selectedAsset, setSelectedAsset] = useState('WIND_F2');
  const [orderPrice, setOrderPrice] = useState(412.50);
  const [orderVolume, setOrderVolume] = useState(25);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [chartInterval, setChartInterval] = useState('5M');

  // Generate dynamic Order Book rows surrounding the pulse base price
  const basePrice = pulsePrice || 412.50;
  
  const orderBookAsks: OrderBookRow[] = [
    { price: +(basePrice + 1.5).toFixed(2), volume: 154, myVolume: null, side: 'SELL' },
    { price: +(basePrice + 1.2).toFixed(2), volume: 84, myVolume: null, side: 'SELL' },
    { price: +(basePrice + 0.8).toFixed(2), volume: 210, myVolume: null, side: 'SELL' },
    { price: +(basePrice + 0.5).toFixed(2), volume: 95, myVolume: null, side: 'SELL' },
    { price: +(basePrice + 0.2).toFixed(2), volume: 45, myVolume: null, side: 'SELL' },
  ];

  const orderBookBids: OrderBookRow[] = [
    { price: +(basePrice - 0.2).toFixed(2), volume: 65, myVolume: null, side: 'BUY' },
    { price: +(basePrice - 0.5).toFixed(2), volume: 120, myVolume: null, side: 'BUY' },
    { price: +(basePrice - 0.9).toFixed(2), volume: 75, myVolume: null, side: 'BUY' },
    { price: +(basePrice - 1.2).toFixed(2), volume: 195, myVolume: null, side: 'BUY' },
    { price: +(basePrice - 1.6).toFixed(2), volume: 110, myVolume: null, side: 'BUY' },
  ];

  // Submit Bid action posting to Express backend
  const handleSubmitOrder = async (side: 'BUY' | 'SELL') => {
    setSubmitting(true);
    setSuccessMsg(null);
    try {
      const response = await fetch('/api/bids', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          region: selectedRegion,
          asset: `${selectedAsset}_${side}`,
          volume: orderVolume,
          price: orderPrice,
        }),
      });
      const data = await response.json();
      if (data && !data.error) {
        setSuccessMsg(`订单提交成功: ${side === 'BUY' ? '买入' : '卖出'} ${orderVolume} MW @ ¥${orderPrice}`);
        fetchBids(); // refresh live list
        setTimeout(() => setSuccessMsg(null), 4000);
      }
    } catch (err) {
      console.error('Error submitting order proposal:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-24 gap-4 pb-8 select-none">
      
      {/* 1. Left Hand Ask-Bid Order Book Depth panel (8 columns) */}
      <div className="lg:col-span-8 bg-[#151d1e]/50 backdrop-blur-xl border border-white/10 rounded-lg p-3 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-center pb-2 border-b border-white/10 mb-2">
            <span className="text-xs font-bold text-[#dce4e5] tracking-widest uppercase">
              现货连续交易报价深度 (Order Book)
            </span>
            <div className="w-2 h-2 rounded bg-[#00daf3] animate-pulse" />
          </div>

          {/* Asks (Asks goes descending price internally to look top-down) */}
          <div className="flex flex-col gap-[2px] font-mono">
            {orderBookAsks.map((ask, idx) => {
              const pct = Math.min(100, (ask.volume / 250) * 100);
              return (
                <div
                  key={idx}
                  className="flex justify-between items-center text-xs py-1 relative px-2 hover:bg-white/5"
                >
                  <div className="absolute right-0 top-0 bottom-0 bg-[#ffb4ab]/5" style={{ width: `${pct}%` }} />
                  <span className="text-[#ffb4ab] font-semibold z-10">{ask.price}</span>
                  <span className="text-[#bac9cc] z-10">{ask.volume}</span>
                </div>
              );
            })}
          </div>

          {/* Core Spread display row */}
          <div className="my-2.5 py-1.5 px-2 bg-[#010304] border border-white/5 rounded flex justify-between items-center text-[10px] font-mono">
            <span className="text-[#bac9cc]/50 font-bold uppercase">SPREAD: ¥0.40</span>
            <span className="text-[#00daf3] font-bold">LAST: ¥{basePrice.toFixed(2)}</span>
          </div>

          {/* Bids */}
          <div className="flex flex-col gap-[2px] font-mono">
            {orderBookBids.map((bid, idx) => {
              const pct = Math.min(100, (bid.volume / 250) * 100);
              return (
                <div
                  key={idx}
                  className="flex justify-between items-center text-xs py-1 relative px-2 hover:bg-white/5"
                >
                  <div className="absolute right-0 top-0 bottom-0 bg-[#00daf3]/5" style={{ width: `${pct}%` }} />
                  <span className="text-[#00daf3] font-semibold z-10">{bid.price}</span>
                  <span className="text-[#bac9cc] z-10">{bid.volume}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Orderbook footnote */}
        <div className="text-[9px] font-semibold text-[#bac9cc]/40 leading-relaxed mt-2 pt-2 border-t border-white/5">
          五档电价盘口自动生成，基于日内供求母线潮流计算。
        </div>
      </div>

      {/* 2. Middle Interactive Order input forms & Sparkline candles (10 columns) */}
      <div className="lg:col-span-10 bg-[#151d1e]/50 backdrop-blur-xl border border-white/10 rounded-lg p-4 flex flex-col justify-between">
        
        {/* Trading inputs section */}
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold text-[#dce4e5] uppercase tracking-wider flex items-center gap-1">
              <Coins className="w-4 h-4 text-[#00daf3]" />
              快速交易报盘单 (Order Entry)
            </h3>
            <span className="text-[10px] bg-[#00daf3]/10 text-[#00daf3] border border-[#00daf3]/20 px-1.5 py-0.5 rounded font-mono">
              DIRECT PORTAL
            </span>
          </div>

          {/* Notification feedback block */}
          {successMsg && (
            <div className="p-2.5 bg-[#00daf3]/10 border border-[#00daf3]/30 rounded text-[10px] text-[#c3f5ff] flex items-center gap-2 animate-bounce">
              <CheckCircle className="w-4 h-4 text-[#00daf3]" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Select Region and Asset */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold text-[#bac9cc]/50 uppercase tracking-widest block mb-1">
                结算网区区域 (Region)
              </label>
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-full h-8 bg-[#010304] border border-white/10 rounded px-2 text-xs font-mono text-[#dce4e5] focus:outline-none focus:border-[#00daf3]"
              >
                <option value="NORTH-GRID">华北网区 (NORTH)</option>
                <option value="EAST-GRID">华东网区 (EAST)</option>
                <option value="SOUTH-GRID">南方网区 (SOUTH)</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold text-[#bac9cc]/50 uppercase tracking-widest block mb-1">
                资产分类 (Asset Class)
              </label>
              <select
                value={selectedAsset}
                onChange={(e) => setSelectedAsset(e.target.value)}
                className="w-full h-8 bg-[#010304] border border-white/10 rounded px-2 text-xs font-mono text-[#dce4e5] focus:outline-none focus:border-[#00daf3]"
              >
                <option value="COAL_G1">华能煤电 1号机组</option>
                <option value="WIND_F2">东海风电 2号线</option>
                <option value="SOLAR_S1">启明星太阳能 4期</option>
              </select>
            </div>
          </div>

          {/* Price Incrementors */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold text-[#bac9cc]/50 uppercase tracking-widest block mb-1">
                报价出价 (¥/MWh)
              </label>
              <div className="flex h-8 bg-[#010304] border border-white/10 rounded overflow-hidden">
                <button
                  onClick={() => setOrderPrice((p) => +(p - 1.0).toFixed(2))}
                  className="w-8 shrink-0 hover:bg-white/5 border-r border-white/10 font-mono text-[#bac9cc] cursor-pointer"
                >
                  -
                </button>
                <input
                  type="number"
                  step="0.1"
                  value={orderPrice}
                  onChange={(e) => setOrderPrice(Number(e.target.value))}
                  className="w-full bg-transparent text-center text-xs font-mono text-[#dce4e5] focus:outline-none h-full"
                />
                <button
                  onClick={() => setOrderPrice((p) => +(p + 1.0).toFixed(2))}
                  className="w-8 shrink-0 hover:bg-white/5 border-l border-white/10 font-mono text-[#bac9cc] cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-[#bac9cc]/50 uppercase tracking-widest block mb-1">
                报量大小 (MW)
              </label>
              <div className="flex h-8 bg-[#010304] border border-white/10 rounded overflow-hidden">
                <button
                  onClick={() => setOrderVolume((v) => Math.max(1, v - 5))}
                  className="w-8 shrink-0 hover:bg-white/5 border-r border-white/10 font-mono text-[#bac9cc] cursor-pointer"
                >
                  -
                </button>
                <input
                  type="number"
                  value={orderVolume}
                  onChange={(e) => setOrderVolume(Number(e.target.value))}
                  className="w-full bg-transparent text-center text-xs font-mono text-[#dce4e5] focus:outline-none h-full"
                />
                <button
                  onClick={() => setOrderVolume((v) => v + 5)}
                  className="w-8 shrink-0 hover:bg-white/5 border-l border-white/10 font-mono text-[#bac9cc] cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Submit Buying Sell actions bento */}
        <div className="flex flex-col gap-2 mt-4">
          <div className="grid grid-cols-2 gap-3.5">
            <button
              onClick={() => handleSubmitOrder('BUY')}
              disabled={submitting}
              className="h-10 rounded font-bold text-xs uppercase bg-[#00daf3]/10 hover:bg-[#00daf3]/20 border border-[#00daf3] text-[#c3f5ff] cursor-pointer transition-all hover:shadow-[0_0_8px_rgba(0,218,243,0.3)] disabled:opacity-50"
            >
              买入报盘 (BUY / LONG)
            </button>

            <button
              onClick={() => handleSubmitOrder('SELL')}
              disabled={submitting}
              className="h-10 rounded font-bold text-xs uppercase bg-[#ffb4ab]/10 hover:bg-[#ffb4ab]/20 border border-[#ffb4ab] text-[#ffb4ab] cursor-pointer transition-all hover:shadow-[0_0_8px_rgba(255,180,171,0.3)] disabled:opacity-50"
            >
              卖出报盘 (SELL / SHORT)
            </button>
          </div>

          {/* Quick static metrics below inputs */}
          <div className="mt-3 grid grid-cols-3 gap-2 bg-[#010304]/60 border border-white/5 rounded p-2.5">
            <div className="text-center">
              <span className="text-[8px] text-[#bac9cc]/40 block uppercase">冻结资金</span>
              <span className="text-xs font-mono font-bold text-[#dce4e5]">¥0.0</span>
            </div>
            <div className="text-center border-l border-white/5">
              <span className="text-[8px] text-[#bac9cc]/40 block uppercase">多仓头寸</span>
              <span className="text-xs font-mono font-bold text-[#00daf3]">125 MW</span>
            </div>
            <div className="text-center border-l border-white/5">
              <span className="text-[8px] text-[#bac9cc]/40 block uppercase">空仓头寸</span>
              <span className="text-xs font-mono font-bold text-[#ffb4ab]">0 MW</span>
            </div>
          </div>
        </div>

      </div>

      {/* 3. Right side: Live Transaction Monitor feeds & audits (6 columns) */}
      <div className="lg:col-span-6 bg-[#151d1e]/50 backdrop-blur-xl border border-white/10 rounded-lg p-3 flex flex-col justify-between">
        
        <div className="flex flex-col flex-1">
          <div className="flex gap-2 items-center pb-2 border-b border-white/10 mb-2">
            <Activity className="text-[#fec931] w-4 h-4" />
            <span className="text-xs font-bold text-[#dce4e5] tracking-widest uppercase">
              本网撮合成交流 (Recent Operations)
            </span>
          </div>

          {/* Bids queue */}
          <div className="flex-1 overflow-y-auto max-h-[300px] flex flex-col gap-2.5">
            {bids.map((b) => {
              const baseSide = b.asset.includes('SELL') ? 'SELL' : 'BUY';
              return (
                <div
                  key={b.id}
                  className="flex flex-col gap-1 relative border border-white/5 rounded p-2 bg-[#010304]/30"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold font-mono tracking-wider text-[#dce4e5]">
                      {b.region}
                    </span>
                    <span className="text-[9px] font-mono text-[#bac9cc]/55">
                      {b.timestamp.split(' ')[1] || b.timestamp}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-xs mt-0.5">
                    <span className="font-semibold text-[#bac9cc]">
                      {b.asset.split('_')[0]}
                    </span>
                    <span className="font-mono text-[#00daf3]">
                      {b.volume} MW <span className="text-[9px] text-[#bac9cc]/50">@</span> ¥{b.price}
                    </span>
                  </div>

                  {/* Status pills */}
                  <div className="flex justify-between items-center mt-1 pt-1 border-t border-white/5">
                    <span className="text-[8px] opacity-40 font-mono">{b.id}</span>
                    <div className="flex items-center gap-1 select-none">
                      {b.status === 'CLEARED' && (
                        <span className="text-[8px] px-1 bg-[#00daf3]/10 text-[#00daf3] border border-[#00daf3]/20 rounded font-bold flex items-center gap-0.5">
                          <CheckCircle className="w-2.5 h-2.5" /> 已成交
                        </span>
                      )}
                      {b.status === 'PENDING' && (
                        <span className="text-[8px] px-1 bg-[#fec931]/10 text-[#fec931] border border-[#fec931]/20 rounded font-bold flex items-center gap-0.5">
                          <Clock className="w-2.5 h-2.5 animate-spin" /> 已排队
                        </span>
                      )}
                      {b.status === 'REJECTED' && (
                        <span className="text-[8px] px-1 bg-[#ffb4ab]/10 text-[#ffb4ab] border border-[#ffb4ab]/20 rounded font-bold flex items-center gap-0.5">
                          <Ban className="w-2.5 h-2.5" /> 已拒绝
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
};
