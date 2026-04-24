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
  ChevronLeft,
  Monitor,
  Phone,
  Calendar,
  Activity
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
  const [loginType, setLoginType] = useState('account'); // 'account' | 'mobile'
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
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4 antialiased relative overflow-hidden">
      {/* 全屏背景渐变与几何元素 */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-cyan-400 via-blue-500 to-blue-700 overflow-hidden text-white/5">
        <svg className="absolute top-0 right-0" width="800" height="800" viewBox="0 0 800 800">
           <path d="M800 0 L800 200 L600 300 L600 100 Z" fill="currentColor" />
           <path d="M600 100 L600 300 L400 200 L400 0 Z" fill="currentColor" opacity="0.5" />
        </svg>
        <div className="absolute top-[20%] left-[10%] w-[40%] h-[40%] bg-white/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-300/10 rounded-full blur-[150px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.98, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative z-10 w-full max-w-[960px] flex flex-col md:flex-row rounded-2xl overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] min-h-[580px] bg-white"
      >
        {/* 左侧：品牌与插图区 (仿原图蓝色背景) */}
        <div className="w-full md:w-[45%] bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 p-10 flex flex-col relative overflow-hidden">
          {/* 装饰性背景 */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
             <div className="absolute top-20 left-10 w-2 h-20 bg-white rounded-full rotate-45" />
             <div className="absolute bottom-20 right-10 w-40 h-40 border-4 border-white rounded-full" />
          </div>

          <div className="relative z-10 flex items-center gap-3 mb-16">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center border border-white/30 shadow-lg">
               <Layers size={22} className="text-white" />
            </div>
            <div className="font-bold text-xl tracking-tight text-white">ProjectX ERP</div>
          </div>

          <div className="relative z-10 text-white space-y-4">
            <p className="text-lg font-medium opacity-80">科技让项目经营管理</p>
            <h1 className="text-5xl font-extrabold tracking-tight">更智能</h1>
          </div>

          {/* 仿图片插图区域 */}
          <div className="flex-1 flex items-center justify-center relative mt-8">
             {/* 此处可放入等轴插图，使用图标组合模拟图片意境 */}
             <div className="relative w-full h-full flex items-center justify-center scale-110">
                <div className="absolute w-40 h-28 bg-white/20 rounded-xl backdrop-blur-sm border border-white/20 rotate-[-12deg] translate-y-4 flex items-center justify-center">
                   <Monitor size={48} className="text-white opacity-80" />
                </div>
                <div className="absolute w-12 h-12 bg-cyan-400 rounded-lg shadow-lg rotate-[15deg] translate-x-24 -translate-y-12 flex items-center justify-center">
                   <Database size={24} className="text-white" />
                </div>
                <div className="absolute w-14 h-14 bg-indigo-400 rounded-lg shadow-lg rotate-[-20deg] -translate-x-24 translate-y-20 flex items-center justify-center">
                   <TrendingUp size={24} className="text-white" />
                </div>
                <div className="absolute w-64 h-64 border-2 border-white/10 rounded-full animate-[spin_20s_linear_infinite]" />
             </div>
          </div>

          <div className="relative z-10 mt-auto text-white/50 text-[11px] font-bold tracking-widest flex justify-between items-center bg-black/5 p-4 rounded-xl backdrop-blur-sm">
             <span>全国服务热线：400-138-258</span>
             <Phone size={14} />
          </div>
        </div>

        {/* 右侧：登录受理区 (仿原图白色背景) */}
        <div className="flex-1 bg-white p-10 lg:p-14 relative flex flex-col">
          {/* 右上角切角装饰 (仿原图二维码入口) */}
          <div className="absolute top-0 right-0 w-16 h-16 cursor-pointer group">
             <div className="absolute top-0 right-0 border-[32px] border-t-cyan-400 border-r-cyan-400 border-b-transparent border-l-transparent transition-all group-hover:border-t-blue-600 group-hover:border-r-blue-600" />
             <div className="absolute top-2 right-2 text-white">
                <Search size={18} />
             </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-bold text-slate-800">欢迎使用</h2>
            <p className="text-blue-600 font-bold text-lg mt-1 tracking-tight">ProjectX 数字化 ERP 云平台</p>
          </div>

          {/* 切换卡 (仿原图文字切换) */}
          <div className="flex gap-10 mb-8 border-b border-slate-100 relative">
            <button 
              onClick={() => setLoginType('account')}
              className={cn(
                "pb-3 text-sm font-bold transition-all relative z-10",
                loginType === 'account' ? "text-blue-600" : "text-slate-400"
              )}
            >
              帐号密码登录
              {loginType === 'account' && <motion.div layoutId="tabLine" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />}
            </button>
            <button 
              onClick={() => setLoginType('mobile')}
              className={cn(
                "pb-3 text-sm font-bold transition-all relative z-10",
                loginType === 'mobile' ? "text-blue-600" : "text-slate-400"
              )}
            >
              手机号登录
              {loginType === 'mobile' && <motion.div layoutId="tabLine" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 flex-1">
            <div className="space-y-1">
               <div className="flex items-center gap-2 px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus-within:bg-white focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
                  <Users size={18} className="text-slate-300" />
                  <input 
                    type="text" 
                    placeholder={loginType === 'account' ? "用户名/工号/手机号" : "手机号"}
                    className="bg-transparent border-none outline-none flex-1 text-sm text-slate-600 placeholder:text-slate-300"
                    required
                  />
               </div>
            </div>

            <div className="space-y-1">
               <div className="flex items-center gap-2 px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus-within:bg-white focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
                  <Settings size={18} className="text-slate-300" />
                  <input 
                    type="password" 
                    placeholder="请输入密码"
                    className="bg-transparent border-none outline-none flex-1 text-sm text-slate-600 placeholder:text-slate-300"
                    required
                  />
               </div>
            </div>

            <div className="flex items-center justify-between text-xs font-bold">
               <div className="flex items-center gap-2 text-slate-400 cursor-pointer">
                  <div className="relative w-4 h-4 rounded-full border-2 border-slate-200 flex items-center justify-center">
                     <div className="w-1.5 h-1.5 bg-blue-500 rounded-full opacity-0 hover:opacity-100 transition-opacity" />
                  </div>
                  <span>记住密码</span>
               </div>
               <button type="button" className="text-slate-400 hover:text-blue-600">忘记密码</button>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3.5 rounded-full text-sm shadow-lg shadow-blue-100 transition-all active:scale-[0.98] disabled:opacity-75 flex items-center justify-center"
            >
              {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : "立即登录"}
            </button>
          </form>

          {/* 辅助操作 (仿原图底部链接) */}
          <div className="mt-10 flex items-center justify-center gap-4 text-[11px] font-bold text-slate-400">
             <span className="hover:text-slate-800 cursor-pointer">中文简体</span>
             <span className="text-slate-200">|</span>
             <span className="hover:text-slate-800 cursor-pointer">中文繁体</span>
             <span className="text-slate-200">|</span>
             <span className="hover:text-slate-800 cursor-pointer">English</span>
          </div>
        </div>
      </motion.div>

      {/* 外部页脚 (仿原图底部说明) */}
      <div className="absolute bottom-6 text-center space-y-1 pointer-events-none">
        <p className="text-[11px] font-bold text-white/50 tracking-widest">
           佛山市 ProjectX 数字化系统有限公司版权所有
        </p>
        <p className="text-[10px] font-medium text-white/30">
           当前版本 V8 2026.04.23.16
        </p>
      </div>
    </div>
  );
};

// --- 门户页面子组件 Portal Dashboard ---

const PortalDashboard = () => {
  const [activeTab, setActiveTab ] = useState('pending');
  
  const tasks = [
    { id: 'ERP2025042301', name: '项目立项申请流程', title: '智造工厂数字化升级项目', initiator: '张伟', time: '2025-04-23', deadline: '24小时' },
    { id: 'ERP2025042215', name: '合同评审审批流程', title: '城投集团ERP二期开发合同', initiator: '建国', time: '2025-04-22', deadline: '2天' },
    { id: 'ERP2025042208', name: '项目成本预算变更', title: '能源管控系统集成-硬件成本', initiator: '李梅', time: '2025-04-22', deadline: '3天' },
    { id: 'ERP2025042144', name: '里程碑款项确认单', title: '金融港智慧物流平台-V1.0交付', initiator: '建国', time: '2025-04-21', deadline: '5天' },
    { id: 'ERP2025042112', name: '供应商结算申请表', title: '外包服务费结算-4月', initiator: '张伟', time: '2025-04-21', deadline: '15天' }
  ];

  const news = [
    { title: "关于发布 2025 年 Q2 项目考核标准的通知", date: "2025-04-20", isNew: true },
    { title: "ProjectX ERP 系统 V2.5 经营大屏模块升级解读", date: "2025-04-18", isNew: false },
    { title: "公司正式启动与 XX 集团的年度战略合作协议", date: "2025-04-15", isNew: false },
    { title: "跨部门经营数据拉通及协同机制试运行通报", date: "2025-04-10", isNew: false },
    { title: "中广核智慧能源项目获评季度‘卓越经营奖’", date: "2025-04-05", isNew: true },
    { title: "2025 年半年度经营分析大会议程预告", date: "2025-04-01", isNew: false }
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 p-6 custom-scrollbar">
      <div className="max-w-[1600px] mx-auto space-y-6">
        
        {/* Top Hero Section */}
        <div className="grid grid-cols-12 gap-6">
          {/* User Profile Card */}
          <div className="col-span-12 lg:col-span-3 bg-blue-600 rounded-xl p-5 text-white flex flex-col relative overflow-hidden shadow-lg shadow-blue-100 min-h-[180px]">
            <div className="flex items-center gap-4 mb-4 relative z-10">
              <div className="w-16 h-16 rounded-full border-2 border-white/30 p-0.5 overflow-hidden shadow-lg">
                <img src="https://picsum.photos/seed/face/128/128" alt="Avatar" className="w-full h-full rounded-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="space-y-0.5">
                <p className="text-xs font-medium opacity-80 uppercase tracking-widest">下午好 Good Afternoon</p>
                <h3 className="text-xl font-bold tracking-tight text-white">王建国</h3>
              </div>
            </div>
            <div className="mt-auto space-y-2 relative z-10">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-white/20 transition-colors cursor-pointer border border-white/5 text-white items-center">
                <Users size={12} />
                <span>经营管理部</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-white/20 transition-colors cursor-pointer border border-white/5 text-white items-center">
                <Briefcase size={12} />
                <span>高级项目经理</span>
              </div>
            </div>
            {/* Background Decoration */}
            <div className="absolute top-[-20px] right-[-20px] w-40 h-40 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          </div>

          {/* Banner Section - 经营指标概览 */}
          <div className="col-span-12 lg:col-span-9 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden flex flex-col group">
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-x divide-slate-50">
              {[
                { label: '年度签约总额', val: '￥1.28亿', sub: '同比 +12.5%', icon: DollarSign, color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: '项目经营利润率', val: '24.8%', sub: '优于行业平均', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                { label: '在研/实施项目', val: '43 个', sub: '本月新增 4', icon: Briefcase, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                { label: '全周期回款率', val: '86.4%', sub: '已超去年同期', icon: Target, color: 'text-orange-600', bg: 'bg-orange-50' }
              ].map((item, idx) => (
                <div key={idx} className="p-6 flex flex-col justify-center gap-1 hover:bg-slate-50/50 transition-colors cursor-pointer group/card">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.label}</span>
                    <div className={cn("p-1.5 rounded-lg transition-transform group-hover/card:scale-110", item.bg)}>
                      <item.icon size={14} className={item.color} />
                    </div>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-slate-900 tracking-tight group-hover/card:text-blue-600 transition-colors">{item.val}</span>
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    <Activity size={10} className="text-slate-300" />
                    <span className="text-[10px] font-medium text-slate-400">{item.sub}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="h-12 bg-slate-50/50 border-t border-slate-100 px-6 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-6 h-6 rounded-full border-2 border-white overflow-hidden shadow-sm">
                      <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest underline decoration-blue-200">24 名成员正在协同处理经营数据</span>
              </div>
              <button className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-[10px] font-black uppercase tracking-widest shadow-sm shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95">
                进入实时看板 <ChevronRight size={12} />
              </button>
            </div>
          </div>
        </div>

        {/* 3-Column Content Layout */}
        <div className="grid grid-cols-12 gap-6 items-start">
          
          {/* Left: Schedule & Timeline */}
          <div className="col-span-12 lg:col-span-3 space-y-6">
            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
               <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-50">
                  <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                     <div className="w-1.5 h-4 bg-blue-600 rounded-full" />
                     日程看板
                  </h4>
                  <Search size={16} className="text-slate-300 cursor-pointer" />
               </div>
               
               {/* Simplified Calendar */}
               <div className="mb-6">
                  <div className="flex justify-between items-center mb-4 px-2">
                    <span className="text-xs font-bold text-slate-400">2025-04</span>
                    <div className="flex gap-2 text-slate-300">
                      <ChevronLeft size={16} className="cursor-pointer hover:text-blue-600" />
                      <ChevronRight size={16} className="cursor-pointer hover:text-blue-600" />
                    </div>
                  </div>
                  <div className="grid grid-cols-7 text-center text-[10px] text-slate-300 font-bold mb-2">
                    {['日', '一', '二', '三', '四', '五', '六'].map(d => <span key={d}>{d}</span>)}
                  </div>
                  <div className="grid grid-cols-7 gap-y-2 text-center">
                    {Array.from({length: 30}).map((_, i) => (
                      <div key={i} className={cn(
                        "text-xs font-bold py-1.5 rounded-full cursor-pointer transition-all",
                        i + 1 === 23 ? "bg-blue-600 text-white shadow-md shadow-blue-100" : "text-slate-600 hover:bg-slate-50"
                      )}>
                        {i + 1}
                      </div>
                    ))}
                  </div>
               </div>

               {/* Timeline View */}
               <div className="space-y-3 relative">
                  {[
                    { time: '10:00', title: '周度重点项目经营动态核算会议' },
                    { time: '12:00', title: '城投集团二期合同评审 (Meeting Room 302)' },
                    { time: '15:00', title: '商机跟进汇报与转化率专题分析' },
                    { time: '16:00', title: '年度财务决算第一阶段进度复盘' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-4 items-start relative z-10">
                      <span className="text-[10px] font-bold text-slate-400 w-8 pt-1">{item.time}</span>
                      <div className="flex-1 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100 text-[11px] font-bold text-slate-600 leading-relaxed hover:border-blue-200 transition-colors cursor-pointer">
                        {item.title}
                      </div>
                    </div>
                  ))}
               </div>

               <div className="grid grid-cols-2 gap-3 mt-8 pt-6 border-t border-slate-50">
                  <button className="flex items-center justify-center gap-2 py-2 bg-slate-50 rounded-lg text-[11px] font-bold text-slate-500 hover:bg-slate-100 border border-slate-100 transition-colors font-mono uppercase tracking-tighter">
                    <div className="w-4 h-4 bg-slate-200 rounded-full flex items-center justify-center text-white">+</div>
                    添加日程
                  </button>
                  <button className="flex items-center justify-center gap-2 py-2 bg-slate-50 rounded-lg text-[11px] font-bold text-slate-500 hover:bg-slate-100 border border-slate-100 transition-colors font-mono uppercase tracking-tighter">
                    <Bell size={14} className="text-slate-300" />
                    待办提醒
                  </button>
               </div>
            </div>
          </div>

          {/* Middle: Processes & News */}
          <div className="col-span-12 lg:col-span-6 space-y-6">
            {/* Process Center */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 overflow-hidden">
               <div className="flex items-center justify-between mb-6">
                  <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2 border-l-4 border-blue-600 pl-3 leading-none">
                     经营流程中心
                  </h4>
                  <div className="flex items-center gap-4">
                    <Search size={16} className="text-slate-300 cursor-pointer" />
                    <MoreVertical size={16} className="text-slate-300 cursor-pointer" />
                  </div>
               </div>
               
               <div className="flex items-center gap-8 mb-6 border-b border-slate-50">
                  {['待办流转', '知会待阅', '超时任务'].map((tab, idx) => (
                    <button 
                      key={tab} 
                      onClick={() => setActiveTab(idx === 0 ? 'pending' : (idx === 1 ? 'unread' : 'sign'))}
                      className={cn(
                        "pb-4 text-[13px] font-bold transition-all relative",
                        (idx === 0 && activeTab === 'pending') || (idx === 1 && activeTab === 'unread') || (idx === 2 && activeTab === 'sign')
                          ? "text-blue-600 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-blue-600" 
                          : "text-slate-400 hover:text-slate-600"
                      )}
                    >
                      {tab}
                    </button>
                  ))}
                  <div className="ml-auto flex items-center gap-3 mb-3">
                    <button className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-[10px] font-bold text-slate-500 hover:bg-slate-200 uppercase tracking-widest"><Bell size={12} /> 全部消息</button>
                    <button className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-[10px] font-bold text-slate-500 hover:bg-slate-200 uppercase tracking-widest"><FileText size={12} /> 代理设置</button>
                    <button className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600 text-white text-[10px] font-bold hover:bg-blue-700 uppercase tracking-widest"><Target size={12} /> 批量审批</button>
                  </div>
               </div>

               <div className="overflow-x-auto overflow-hidden">
                 <table className="w-full text-left text-[11px]">
                   <thead>
                     <tr className="text-slate-400 font-bold border-b border-slate-50">
                       <th className="pb-4"><input type="checkbox" className="rounded" /></th>
                       <th className="pb-4 px-2">业务号</th>
                       <th className="pb-4 px-2">流程类别</th>
                       <th className="pb-4 px-2">关联对象 / 标题</th>
                       <th className="pb-4 px-2">发起人</th>
                       <th className="pb-4 px-2">提报时间</th>
                       <th className="pb-4 px-2 text-right">剩余时限</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-50 text-slate-600">
                     {tasks.map((task, i) => (
                       <tr key={i} className="group hover:bg-slate-50/50 transition-colors">
                         <td className="py-4"><input type="checkbox" className="rounded" /></td>
                         <td className="py-4 px-2 font-mono text-blue-600 hover:underline cursor-pointer">{task.id}</td>
                         <td className="py-4 px-2 font-bold text-slate-800">{task.name}</td>
                         <td className="py-4 px-2 text-slate-500 truncate max-w-[150px]">{task.title}</td>
                         <td className="py-4 px-2 text-slate-800 font-medium">{task.initiator}</td>
                         <td className="py-4 px-2 text-slate-400 font-mono">{task.time}</td>
                         <td className="py-4 px-2 text-right font-bold text-slate-900">{task.deadline}</td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
               
               <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                 <div className="flex gap-4">
                   <ChevronLeft size={14} className="cursor-pointer hover:text-blue-600" />
                   <span className="text-blue-600">1</span>
                   <span>共 5 页</span>
                   <ChevronRight size={14} className="cursor-pointer hover:text-blue-600" />
                 </div>
                 <span>经营数据同步时间：2025-04-23 14:15:33</span>
               </div>
            </div>

            {/* News & Announcements */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
               <div className="flex items-center justify-between mb-6">
                  <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2 border-l-4 border-blue-600 pl-3 leading-none">
                     经营公告 & 简报
                  </h4>
                  <ChevronRight size={16} className="text-slate-300 cursor-pointer" />
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                 {news.map((item, idx) => (
                   <div key={idx} className="flex gap-3 justify-between group cursor-pointer border-b border-slate-50 pb-2 last:border-0 overflow-hidden">
                     <div className="flex items-center gap-2 truncate flex-1">
                        <Bell size={12} className="text-slate-200" />
                        {item.isNew && <span className="bg-blue-600 text-white text-[8px] px-1 rounded uppercase font-bold">New</span>}
                        <span className="text-[11px] font-bold text-slate-700 truncate group-hover:text-blue-600 transition-colors uppercase tracking-tight">{item.title}</span>
                     </div>
                     <span className="text-[10px] font-mono text-slate-300 whitespace-nowrap">{item.date}</span>
                   </div>
                 ))}
               </div>
            </div>
          </div>

          {/* Right: Tools & System Links */}
          <div className="col-span-12 lg:col-span-3 space-y-6">
            {/* Desktop / Tools */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
               <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-50">
                  <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2 border-l-4 border-blue-600 pl-3 leading-none">
                     核心经营菜单
                  </h4>
                  <Search size={16} className="text-slate-300 cursor-pointer" />
               </div>
               <div className="grid grid-cols-2 gap-4">
                 {[
                   { icon: Layers, label: '商机管理', color: 'text-blue-500' },
                   { icon: Briefcase, label: '项目中心', color: 'text-indigo-500' },
                   { icon: Database, label: '成本控制', color: 'text-sky-500' },
                   { icon: FileText, label: '合同库', color: 'text-blue-600' },
                   { icon: TrendingUp, label: '回款分析', color: 'text-cyan-500' },
                   { icon: PieChart, label: '经营报表', color: 'text-slate-400' }
                 ].map((tool, idx) => (
                   <div key={idx} className="flex flex-col items-center gap-2 p-4 bg-slate-50/50 rounded-xl border border-transparent hover:border-blue-100 hover:bg-white hover:shadow-lg transition-all group scale-100 hover:scale-105">
                     <tool.icon size={24} className={cn("transition-transform group-hover:scale-110", tool.color)} />
                     <span className="text-[11px] font-bold text-slate-600">{tool.label}</span>
                   </div>
                 ))}
               </div>
            </div>

            {/* System Links */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 overflow-hidden">
               <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-50">
                  <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2 border-l-4 border-blue-600 pl-3 leading-none">
                     经营关联系统
                  </h4>
                  <Search size={16} className="text-slate-300 cursor-pointer" />
               </div>
               <div className="grid grid-cols-3 gap-6 text-center">
                  {[
                    { label: '财务系统', char: '财', bg: 'bg-blue-600' },
                    { label: '项目看板', char: '看', bg: 'bg-green-500' },
                    { label: '经营日报', char: '日', bg: 'bg-blue-800' },
                    { label: 'OA 审批', char: '审', bg: 'bg-cyan-500' },
                    { label: '数据仓库', char: '数', bg: 'bg-orange-500' },
                    { label: '文档中心', char: '文', bg: 'bg-blue-400' }
                  ].map((link, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-2 group cursor-pointer">
                      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-md transition-transform group-hover:scale-110 ring-4 ring-transparent group-hover:ring-slate-50", link.bg)}>
                        {link.char}
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-800 transition-colors uppercase leading-tight tracking-tighter">{link.label}</span>
                    </div>
                  ))}
               </div>
            </div>
          </div>

        </div>

        {/* Footer Area */}
        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] font-bold text-slate-300 uppercase tracking-[0.3em] font-mono mb-12">
           <div className="flex items-center gap-6">
              <span>System Integrity: 99.98%</span>
              <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.5)]" />
              <span>ERP Services Online</span>
           </div>
           <p>© 2025 ProjectX Enterprise Digital Governance Platform</p>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="flex h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-100 antialiased">
      {/* 主内容区 */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 relative z-30">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-black text-slate-900 tracking-tighter flex items-center transition-all hover:opacity-70 cursor-pointer">
              ProjectX ERP <span className="ml-2 font-bold text-slate-400 uppercase tracking-widest text-[11px]">数字化经营管理门户 Portal</span>
            </h1>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              {[Settings, Bell, Search, Layers].map((Icon, i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all cursor-pointer border border-slate-100 hover:border-blue-500 shadow-sm">
                   <Icon size={14} />
                </div>
              ))}
            </div>
            <div className="h-6 w-[1px] bg-slate-200" />
            <div className="flex items-center gap-3 group cursor-pointer">
               <div className="text-right hidden sm:block">
                 <p className="text-[10px] font-black text-slate-900 uppercase">建国</p>
                 <p className="text-[8px] text-slate-400 uppercase tracking-widest">Admin</p>
               </div>
               <div className="w-8 h-8 rounded-full border border-slate-200 overflow-hidden shadow-sm shadow-slate-100">
                  <img src="https://picsum.photos/seed/user/64/64" alt="user" />
               </div>
            </div>
          </div>
        </header>

        {/* 内容 */}
        <PortalDashboard />
      </main>
    </div>
  );
}
