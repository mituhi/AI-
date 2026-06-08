/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Settings, ShieldAlert, UserCheck, Plus, RefreshCw, Layers, Database } from 'lucide-react';
import { UserControl, AuditLogItem } from '../types';

interface SystemManagementViewProps {
  users: UserControl[];
  fetchUsers: () => void;
  auditLogs: AuditLogItem[];
  fetchLogs: () => void;
}

export const SystemManagementView: React.FC<SystemManagementViewProps> = ({
  users,
  fetchUsers,
  auditLogs,
  fetchLogs,
}) => {
  const [newUsername, setNewUsername] = useState('');
  const [newRole, setNewRole] = useState('高级交易员');
  const [newDept, setNewDept] = useState('现货运营处');
  const [addingUser, setAddingUser] = useState(false);

  const stats = [
    { label: '核心算法算力负载 (CPU Loads)', val: '22.3%', color: 'bg-[#a0ec58]' },
    { label: '系统本地临时缓存 (RAM Offsets)', val: '45.1%', color: 'bg-[#00daf3]' },
    { label: 'API 网闸调度平均延时 (Latency)', val: '12 ms', color: 'bg-[#fec931]' },
  ];

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUsername.trim()) return;
    setAddingUser(true);
    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: newUsername,
          role: newRole,
          department: newDept,
        }),
      });
      const data = await response.json();
      if (data && !data.error) {
        setNewUsername('');
        fetchUsers(); // reload user accounts list
        fetchLogs();  // reload audits to capture creation log
      }
    } catch (err) {
      console.error('Error adding user account profile:', err);
    } finally {
      setAddingUser(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-24 gap-4 pb-8 select-none">
      
      {/* 1. System Metrics & Admin Provision Form (13 columns) */}
      <div className="lg:col-span-13 flex flex-col gap-4">
        
        {/* Performance indicators */}
        <div className="bg-[#151d1e]/50 backdrop-blur-xl border border-white/10 rounded-lg p-4 flex flex-col justify-between">
          <div className="flex items-center gap-1.5 mb-3">
            <Layers className="w-4 h-4 text-[#00daf3]" />
            <span className="text-xs font-bold text-[#dce4e5] tracking-widest uppercase">
              高性能云端算法总线负载 (Performance monitor)
            </span>
          </div>

          <div className="flex flex-col gap-3.5">
            {stats.map((st, i) => (
              <div key={i} className="flex flex-col gap-1 select-none">
                <div className="flex justify-between items-center text-[10px] font-mono">
                  <span className="text-[#bac9cc]/55">{st.label}</span>
                  <span className="font-bold text-[#dce4e5]">{st.val}</span>
                </div>
                {/* Meter gauge */}
                <div className="h-2 bg-[#010304]/60 rounded-full overflow-hidden border border-white/5">
                  <div
                    className={`h-full ${st.color} transition-all duration-500`}
                    style={{ width: st.val.includes('ms') ? '15%' : st.val }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* User Accounts Management list & Form */}
        <div className="bg-[#151d1e]/50 backdrop-blur-xl border border-white/10 rounded-lg p-4 flex flex-col gap-4">
          <div className="flex justify-between items-center pb-1.5 border-b border-white/5">
            <span className="text-xs font-bold text-[#dce4e5] tracking-widest uppercase flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-[#ffb4ab]" />
              授权交易员与系统运维列表 (Accounts Manager)
            </span>
            <Database className="w-4 h-4 text-[#bac9cc]/40" />
          </div>

          {/* User addition mini-form */}
          <form onSubmit={handleCreateUser} className="bg-[#010304]/50 border border-white/5 rounded p-3 flex flex-col gap-3">
            <div className="text-[10px] font-bold text-[#00daf3] tracking-widest uppercase">
              新增数字交易员入册
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              <input
                type="text"
                required
                value={newUsername}
                onChange={(e) => setNewUsername(e.target.value)}
                placeholder="请输入姓名, e.g. K.Chen"
                className="h-8 bg-[#010304] border border-white/10 rounded px-2.5 text-xs font-mono text-[#dce4e5] focus:outline-none focus:border-[#00daf3] placeholder:text-[#bac9cc]/20"
              />

              <select
                value={newRole}
                onChange={(e) => setNewRole(e.target.value)}
                className="h-8 bg-[#010304] border border-white/10 rounded px-2 text-xs text-[#dce4e5] focus:outline-none focus:border-[#00daf3]"
              >
                <option value="高级交易员">高级交易员 (Trader)</option>
                <option value="IT运维专家">IT运维专家 (Ops)</option>
                <option value="风控总监">风控总监 (Risk Mgr)</option>
              </select>

              <select
                value={newDept}
                onChange={(e) => setNewDept(e.target.value)}
                className="h-8 bg-[#010304] border border-white/10 rounded px-2 text-xs text-[#dce4e5] focus:outline-none focus:border-[#00daf3]"
              >
                <option value="现货运营处">现货运营处</option>
                <option value="电力调度科">电力调度科</option>
                <option value="合规内控部">合规内控部</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={addingUser}
              className="h-8 bg-[#00daf3]/10 hover:bg-[#00daf3]/20 border border-[#00daf3] rounded font-bold text-xs text-[#c3f5ff] flex items-center justify-center gap-1 cursor-pointer hover:shadow-[0_0_8px_rgba(0,218,243,0.3)] disabled:opacity-50 transition-all ml-auto px-4"
            >
              <Plus className="w-4 h-4 shrink-0" />
              <span>{addingUser ? '授权建立中...' : '建立安全账户 (Authorize Profile)'}</span>
            </button>
          </form>

          {/* Users grid list */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-[170px] overflow-y-auto">
            {users.map((us) => (
              <div
                key={us.id}
                className="p-2.5 rounded bg-[#010304]/30 border border-white/5 flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#151d1e] border border-white/10 flex items-center justify-center text-[10px] font-bold text-[#00daf3] uppercase">
                    {us.avatarInitials}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-bold text-[#dce4e5] truncate">{us.username}</span>
                    <span className="text-[9px] text-[#bac9cc]/50 truncate">{us.role} | {us.department}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <span
                    className={`text-[8px] px-1 rounded-sm font-bold border ${
                      us.status === '活跃'
                        ? 'bg-[#a0ec58]/10 text-[#a0ec58] border-[#a0ec58]/30'
                        : us.status === '锁定'
                        ? 'bg-[#ffb4ab]/10 text-[#ffb4ab] border-[#ffb4ab]/30'
                        : 'bg-[#bac9cc]/10 text-[#bac9cc]/55 border-[#bac9cc]/30'
                    }`}
                  >
                    {us.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* 2. System SSO Logs & Audit Records Console (11 columns) */}
      <div className="lg:col-span-11 bg-[#151d1e]/50 backdrop-blur-xl border border-white/10 rounded-lg p-4 flex flex-col justify-between h-[360px] md:h-auto">
        
        <div className="flex flex-col flex-grow h-[85%]">
          <div className="flex justify-between items-center pb-2 border-b border-white/10 mb-3">
            <span className="text-xs font-bold text-[#dce4e5] tracking-widest uppercase flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-[#fec931]" />
              操作安全审计日志 (Core Audit Logger)
            </span>
            <button
              onClick={() => { fetchLogs(); }}
              className="text-[10px] text-[#00daf3] hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
            >
              <RefreshCw className="w-3 h-3" />
              刷盘日志
            </button>
          </div>

          {/* Console feed */}
          <div className="flex-grow bg-[#010304]/80 border border-white/5 rounded font-mono text-[10px] p-2.5 overflow-y-auto max-h-[300px] flex flex-col gap-2">
            {auditLogs.map((log) => {
              let tagStyle = 'text-[#bac9cc]/50';
              if (log.category === 'AUTH') tagStyle = 'text-[#00daf3] font-bold';
              else if (log.category === 'TRADE') tagStyle = 'text-[#a0ec58] font-bold';
              else if (log.category === 'WARN') tagStyle = 'text-[#ffb4ab] font-bold';
              else if (log.category === 'SYSTEM') tagStyle = 'text-[#fec931] font-bold';
              else if (log.category === 'CONFIG') tagStyle = 'text-[#b6c4ff] font-bold';

              return (
                <div key={log.id} className="leading-relaxed hover:bg-white/5 py-0.5 px-1 rounded">
                  <span className="text-[#bac9cc]/30 mr-1.5">[{log.timestamp}]</span>
                  <span className={`${tagStyle} mr-2`}>[{log.category}]</span>
                  <span className="text-[#bac9cc]">{log.message}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-[9px] font-semibold text-[#bac9cc]/40 leading-none mt-2 pt-2 border-t border-white/5">
          日志终端只写，强制哈希认证，禁止篡改。
        </div>

      </div>

    </div>
  );
};
