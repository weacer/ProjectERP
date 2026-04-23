/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  FileText, 
  Database, 
  TrendingUp, 
  DollarSign, 
  PieChart, 
  Settings, 
  Bell, 
  Search, 
  ChevronDown, 
  ChevronRight,
  MoreVertical,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  Layers,
  ChevronLeft
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  Cell,
  PieChart as RePieChart,
  Pie
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- 模拟数据 ---
const KPI_DATA = [
  { title: '年度签约额', value: '￥2,480.00万', change: '+12.5%', trend: 'up', icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
  { title: '待收回款', value: '￥842.50万', change: '-2.4%', trend: 'down', icon: DollarSign, color: 'text-orange-600', bg: 'bg-orange-50' },
  { title: '活跃项目', value: '42个', change: '+5', trend: 'up', icon: Layers, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { title: '商机转化率', value: '34.2%', change: '+1.2%', trend: 'up', icon: Target, color: 'text-purple-600', bg: 'bg-purple-50' },
];

const REVENUE_DATA = [
  { name: '1月', 收入: 240, 成本: 180 },
  { name: '2月', 收入: 300, 成本: 210 },
  { name: '3月', 收入: 450, 成本: 280 },
  { name: '4月', 收入: 380, 成本: 250 },
  { name: '5月', 收入: 520, 成本: 320 },
  { name: '6月', 收入: 600, 成本: 400 },
];

const OPPORTUNITY_DATA = [
  { name: '初步接触', value: 400 },
  { name: '方案演示', value: 300 },
  { name: '商务谈判', value: 200 },
  { name: '合同拟定', value: 80 },
];

const PROJECT_LIST = [
  { id: 'PJ001', name: '智慧城市数字化管理平台', manager: '张晓明', status: '进行中', progress: 65, budget: '￥200万', margin: '32%' },
  { id: 'PJ002', name: '某银行信贷系统升级', manager: '应思远', status: '已逾期', progress: 85, budget: '￥450万', margin: '24%' },
  { id: 'PJ003', name: '电商平台AI推荐算法', manager: '李雅琪', status: '进行中', progress: 30, budget: '￥120万', margin: '45%' },
  { id: 'PJ004', name: '政务云迁移服务', manager: '陈志远', status: '待启动', progress: 0, budget: '￥85万', margin: '38%' },
  { id: 'PJ005', name: '集团财务ERP二期', manager: '王建国', status: '已完成', progress: 100, budget: '￥320万', margin: '28%' },
];

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b'];

// --- 组件部分 ---

const SidebarItem = ({ icon: Icon, label, children, active, expanded, onClick }: any) => {
  return (
    <div className="mb-1">
      <button
        onClick={onClick}
        className={cn(
          "w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all duration-200 group text-sm font-medium",
          active ? "bg-blue-600 text-white shadow-md shadow-blue-200" : "text-slate-600 hover:bg-slate-100"
        )}
      >
        <div className="flex items-center gap-3">
          <Icon size={18} className={cn(active ? "text-white" : "text-slate-400 group-hover:text-blue-600")} />
          <span>{label}</span>
        </div>
        {children && (
          <div className={cn("transition-transform duration-200", expanded ? "rotate-180" : "")}>
            <ChevronDown size={14} />
          </div>
        )}
      </button>
      <AnimatePresence>
        {expanded && children && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden ml-9 mt-1 space-y-1"
          >
            {children.map((child: any, idx: number) => (
              <div key={idx} className="text-sm py-1.5 px-3 text-slate-500 hover:text-blue-600 cursor-pointer rounded-md hover:bg-slate-50 transition-colors">
                {child}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- 登录页面组件 ---
const LoginPage = ({ onLogin }: { onLogin: () => void }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ username: 'admin@projecterp.com', password: '••••••••' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 antialiased relative overflow-hidden">
      {/* 动态背景装饰 - 柔和微光 */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-100/50 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-50/60 rounded-full blur-[100px]" />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-blue-50/40 rounded-full blur-[80px]" />
        
        {/* 微弱的网格线条 */}
        <div className="absolute inset-0" style={{ 
          backgroundImage: `radial-gradient(circle at 1px 1px, #e2e8f0 1px, transparent 0)`,
          backgroundSize: '40px 40px',
          opacity: 0.15 
        }} />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-[480px] w-full relative z-10"
      >
        {/* 顶部品牌背书 */}
        <div className="flex flex-col items-center mb-10">
          <div className="w-14 h-14 bg-white rounded-2xl shadow-xl shadow-blue-100/50 border border-slate-100 flex items-center justify-center mb-6 relative group overflow-hidden">
             <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
             <Layers className="text-blue-600 group-hover:text-white relative z-10 transition-colors" size={28} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">ProjectERP Enterprise</h1>
          <p className="text-slate-400 text-[11px] mt-2 uppercase tracking-[0.3em] font-bold">数字化全经营流程管理平台</p>
        </div>

        <div className="bg-white/80 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white shadow-[0_20px_50px_rgba(0,0,0,0.04)] relative">
          {/* 卡片内发光 */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-400/10 rounded-full blur-3xl" />
          
          <div className="mb-10">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">欢迎回来</h2>
            <p className="text-slate-500 text-xs mt-1">Please enter your credentials to access your dashboard.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">账号 Email</label>
              <div className="relative group">
                <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={16} />
                <input 
                  type="email" 
                  required
                  value={formData.username}
                  onChange={e => setFormData({ ...formData, username: e.target.value })}
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50/50 border border-slate-100 rounded-2xl text-sm focus:bg-white focus:ring-4 focus:ring-blue-100/30 focus:border-blue-400/50 transition-all outline-none text-slate-600"
                  placeholder="name@company.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">密码 Password</label>
                <button type="button" className="text-[10px] font-bold text-blue-600 hover:text-blue-700 transition-colors tracking-tight">忘记密码?</button>
              </div>
              <div className="relative group">
                <Settings className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={16} />
                <input 
                  type="password" 
                  required
                  value={formData.password}
                  onChange={e => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50/50 border border-slate-100 rounded-2xl text-sm focus:bg-white focus:ring-4 focus:ring-blue-100/30 focus:border-blue-400/50 transition-all outline-none text-slate-600"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <div className="relative flex items-center h-5">
                  <input id="remember" type="checkbox" className="w-4 h-4 text-blue-600 bg-slate-50 border-slate-200 rounded focus:ring-blue-500 focus:ring-2 transition-all cursor-pointer" />
                </div>
                <label htmlFor="remember" className="text-[11px] font-semibold text-slate-500 cursor-pointer select-none uppercase tracking-wider">保持登录</label>
              </div>
              <span className="text-[10px] text-slate-300 font-medium">Privacy Policy</span>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl text-sm shadow-xl shadow-slate-200 hover:bg-black hover:-translate-y-0.5 transition-all relative flex items-center justify-center active:translate-y-0 disabled:opacity-70 disabled:hover:translate-y-0"
            >
              <AnimatePresence mode="wait">
                {loading ? (
                  <motion.div 
                    key="loading"
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    exit={{ opacity: 0 }}
                    className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"
                  />
                ) : (
                  <motion.div 
                    key="text"
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, y: 10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                  >
                    <span>进入经营系统</span>
                    <ArrowUpRight size={16} className="text-slate-400" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </form>

          {/* 辅助区域 */}
          <div className="mt-10 flex items-center gap-4">
             <div className="flex-1 h-[1px] bg-slate-100" />
             <span className="text-[9px] font-bold text-slate-300 uppercase tracking-[0.2em]">Partner Login</span>
             <div className="flex-1 h-[1px] bg-slate-100" />
          </div>
          
          <div className="mt-6 flex justify-center gap-10">
             {['SSO', 'OAuth', 'LDAP'].map((item) => (
               <button key={item} className="text-[10px] font-bold text-slate-400 hover:text-blue-600 uppercase tracking-widest transition-colors">
                 {item}
               </button>
             ))}
          </div>
        </div>

        {/* 底部版权 */}
        <p className="text-center mt-12 text-slate-300 text-[9px] font-bold uppercase tracking-[0.4em]">
          Refined Business Engineering · Since 2026
        </p>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['crm', 'projects']);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleMenu = (key: string) => {
    setExpandedMenus(prev => 
      prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]
    );
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="flex h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-100 antialiased">
      {/* 侧边栏 */}
      <aside className={cn(
        "bg-white border-r border-slate-200 transition-all duration-300 flex flex-col relative z-20",
        sidebarCollapsed ? "w-20" : "w-64"
      )}>
        <div className="p-6 border-b border-slate-50 flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold leading-none shadow-sm shadow-blue-200">
            P
          </div>
          {!sidebarCollapsed && (
            <span className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap">
              ProjectERP
            </span>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto p-4 custom-scrollbar">
          {!sidebarCollapsed && <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 px-3">Business Management</p>}
          
          <SidebarItem 
            icon={LayoutDashboard} 
            label={sidebarCollapsed ? "" : "经营驾驶舱"} 
            active={activeMenu === 'dashboard'}
            onClick={() => setActiveMenu('dashboard')}
          />
          
          <SidebarItem 
            icon={Users} 
            label={sidebarCollapsed ? "" : "客户管理 CRM"} 
            expanded={expandedMenus.includes('crm')}
            onClick={() => toggleMenu('crm')}
          >
            {["商机 Leads", "合同 Contracts", "联系人 Archive"]}
          </SidebarItem>

          <SidebarItem 
            icon={Briefcase} 
            label={sidebarCollapsed ? "" : "项目管理 Projects"} 
            expanded={expandedMenus.includes('projects')}
            onClick={() => toggleMenu('projects')}
          >
            {["执行看板 Delivery", "成本中心 Costs", "资源调度"]}
          </SidebarItem>

          <SidebarItem 
            icon={DollarSign} 
            label={sidebarCollapsed ? "" : "财务核算 Finance"} 
          />

          <div className="my-6 border-t border-slate-100" />
          
          <SidebarItem icon={PieChart} label={sidebarCollapsed ? "" : "经营分析 Analysis"} />
          <SidebarItem icon={Settings} label={sidebarCollapsed ? "" : "系统设置"} />
        </nav>

        <div className="p-4 border-t border-slate-50 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-500 overflow-hidden shrink-0">
             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" />
          </div>
          {!sidebarCollapsed && (
            <div className="text-[10px] truncate">
              <p className="font-bold text-slate-900 leading-tight">Admin User</p>
              <p className="text-slate-400">System Manager</p>
            </div>
          )}
        </div>
      </aside>

      {/* 主内容区 */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-2 text-xs text-slate-400 tracking-tight">
            <span>Management</span>
            <ChevronRight size={12} />
            <span className="text-slate-900 font-semibold uppercase tracking-wider">经营状况看板 Contract Overview</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={14} />
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-slate-100 border-none rounded-full px-9 py-1.5 text-xs w-64 focus:ring-1 focus:ring-blue-500 transition-all outline-none"
              />
            </div>
            <button className="px-4 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded-md shadow-sm hover:bg-blue-700 transition-colors">New Contract</button>
          </div>
        </header>

        {/* 内容 */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="max-w-[1400px] mx-auto space-y-6">
            
            {/* Metric Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {KPI_DATA.map((kpi, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 transition-all hover:border-slate-200">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{kpi.title}</p>
                  <h3 className="text-2xl font-bold text-slate-900 mt-2">{kpi.value}</h3>
                  <div className={cn(
                    "text-[10px] font-bold mt-2 flex items-center",
                    kpi.trend === 'up' ? "text-emerald-500" : "text-rose-500"
                  )}>
                    {kpi.trend === 'up' ? "↑" : "↓"} {kpi.change} vs Last Quarter
                  </div>
                </div>
              ))}
            </div>

            {/* Mid Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white p-8 rounded-xl shadow-sm border border-slate-100 h-[380px] flex flex-col">
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm tracking-tight">经营闭环分析 Business Lifecycle</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5 uppercase tracking-wider">Revenue & Cost comparison</p>
                  </div>
                  <select className="text-[10px] font-bold border-slate-200 text-slate-500 rounded bg-white px-2 py-1 outline-none">
                    <option>Last 6 Months</option>
                  </select>
                </div>
                <div className="flex-1 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={REVENUE_DATA} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
                      <defs>
                        <linearGradient id="minColorIncome" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2563eb" stopOpacity={0.05}/>
                          <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '8px', border: '1px solid #f1f5f9', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)', fontSize: '11px' }}
                      />
                      <Area type="monotone" dataKey="收入" stroke="#2563eb" strokeWidth={2} fillOpacity={1} fill="url(#minColorIncome)" dot={{ r: 4, fill: '#2563eb', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 flex flex-col">
                <h4 className="font-bold text-slate-900 text-sm tracking-tight mb-8">商机转化效率 Conversion</h4>
                <div className="space-y-6 flex-1">
                  {[
                    { label: 'Lead to Opp', val: '65%', color: 'bg-blue-500', bar: 65 },
                    { label: 'Opp to Contract', val: '28%', color: 'bg-indigo-500', bar: 28 },
                    { label: 'Avg Cycle Time', val: '42 Days', color: 'bg-emerald-500', bar: 45 }
                  ].map((item, i) => (
                    <div key={i} className="space-y-2">
                       <div className="flex justify-between text-[11px] font-bold">
                         <span className="text-slate-400 uppercase tracking-tighter">{item.label}</span>
                         <span className="text-slate-900">{item.val}</span>
                       </div>
                       <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                         <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${item.bar}%` }}
                          className={cn("h-full", item.color)} 
                         />
                       </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-6 border-t border-slate-50">
                   <p className="text-[10px] text-slate-400 leading-relaxed italic">
                     * Data reflects sales pipeline activities for the current fiscal quarter.
                   </p>
                </div>
              </div>
            </div>

            {/* Bottom Table */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 flex-1 overflow-hidden">
              <div className="px-8 py-5 border-b border-slate-50 flex justify-between items-center">
                 <h4 className="font-bold text-slate-900 text-sm tracking-tight">最新合同及状态 Latest Contracts</h4>
                 <button className="text-[11px] text-blue-600 font-bold hover:underline">View Full Archive</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50/50 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    <tr>
                      <th className="px-8 py-4">Client Name</th>
                      <th className="px-8 py-4">Contract Type</th>
                      <th className="px-8 py-4">Total Value</th>
                      <th className="px-8 py-4">Delivery Status</th>
                      <th className="px-8 py-4">Payment Status</th>
                      <th className="px-8 py-4">Owner</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs divide-y divide-slate-50">
                    {PROJECT_LIST.slice(0, 3).map((pj, i) => (
                      <tr key={i} className="hover:bg-slate-50 transition-colors">
                        <td className="px-8 py-4 font-bold text-slate-900">{pj.name}</td>
                        <td className="px-8 py-4 text-slate-500 font-medium">{i % 2 === 0 ? 'Fixed Price' : 'Retainer'}</td>
                        <td className="px-8 py-4 font-bold text-slate-700">{pj.budget}</td>
                        <td className="px-8 py-4">
                          <span className={cn(
                            "px-2 py-0.5 rounded text-[10px] font-bold",
                            pj.status === '进行中' ? "bg-blue-50 text-blue-600" : "bg-emerald-50 text-emerald-600"
                          )}>
                            {pj.progress}% Delivered
                          </span>
                        </td>
                        <td className="px-8 py-4">
                          <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-bold">
                            {i === 1 ? 'Paid Partial' : 'Pending Milestone'}
                          </span>
                        </td>
                        <td className="px-8 py-4 font-medium text-slate-500">{pj.manager}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
