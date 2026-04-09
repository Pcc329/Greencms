// @ts-nocheck
import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  Home,
  Globe,
  Settings,
  FolderKanban,
  FileCheck2,
  History,
  PieChart,
  ShieldCheck,
  Search,
  Filter,
  Building2,
  FileText,
  Activity,
  Target,
  BarChart3,
  DollarSign,
  Edit,
  CheckCircle2,
  XCircle,
  LayoutList,
  CheckSquare,
  Plus,
  Trash2,
  AlertTriangle,
  Lock,
  Save,
  Bell,
  ServerCrash,
  SlidersHorizontal,
  Database,
  TableProperties,
  LayoutTemplate,
  Link as LinkIcon,
  FileEdit,
  FolderDown,
  UploadCloud,
  GripVertical,
  Monitor,
  Info,
  Image as ImageIcon,
  Megaphone,
  MousePointerClick,
  Star,
  Hash,
  Bot,
  Send,
  X,
  MessageSquare,
  Cpu,
  Brain,
  ScanSearch,
  AlertOctagon,
  Loader2,
  Sparkles,
  MessageSquareText,
  TrendingUp,
  FileUp,
  ArrowLeft,
  Power,
  Mail,
  MailWarning,
  MailCheck,
  Send as SendIcon,
  Zap,
  MapPin,
  ChevronRight,
  RefreshCw,
  ShieldAlert,
} from "lucide-react";

// ==========================================
// 1. 核心資料庫 (V15.2 功能修復版)
// ==========================================
const mockPrograms = [
  {
    id: "PG-113-001",
    name: "113年度協助中小微企業導入AI加值應用計畫",
    year: "113",
    agency: "數位發展部數位產業署",
    type: "補助型",
    status: "受理申請",
    budget: 30000000,
    objective: "推動小微企業AI化",
  },
  {
    id: "PG-113-002",
    name: "113年度製造業智慧化升級轉型計畫",
    year: "113",
    agency: "經濟部產業發展署",
    type: "補助型",
    status: "已下架",
    budget: 80000000,
    objective: "設備聯網與智造",
  },
  {
    id: "PG-113-003",
    name: "113年度地方創生數位賦能輔導計畫",
    year: "113",
    agency: "國家發展委員會",
    type: "輔導型",
    status: "受理申請",
    budget: 25000000,
    objective: "帶動偏鄉商業活力",
  },
  {
    id: "PG-112-001",
    name: "112年度新創企業前瞻技術研發實證計畫",
    year: "112",
    agency: "國家科學及技術委員會",
    type: "專案型",
    status: "已結案",
    budget: 50000000,
    objective: "深科技落地",
  },
];

const initialBanners = [
  {
    id: "b1",
    title: "2024 AI 創新應用徵件開跑",
    imageUrl: "1920x400",
    link: "/programs/PG-113-001",
    status: "上架中",
  },
  {
    id: "b2",
    title: "中小企業數位轉型方案總覽",
    imageUrl: "1920x400",
    link: "/programs/PG-113-002",
    status: "已下架",
  },
];

const initialNews = [
  {
    id: "n1",
    title: "系統維護公告：本週五晚間暫停服務",
    category: "系統通知",
    publishDate: "2026-03-27",
    status: "已發布",
    isPinned: true,
  },
  {
    id: "n2",
    title: "113年度計畫審查結果公告",
    category: "計畫公告",
    publishDate: "2026-03-20",
    status: "已發布",
    isPinned: false,
  },
];

const initialNavItems = [
  { id: 1, label: "首頁", url: "/", position: "header", visible: true },
  {
    id: 2,
    label: "計畫總覽",
    url: "/programs",
    position: "header",
    visible: true,
  },
  { id: 3, label: "常見問題", url: "/faq", position: "header", visible: true },
];

const initialStaticPages = [
  {
    id: "p1",
    title: "關於 AI 跨計畫查詢平台",
    slug: "about-us",
    lastUpdated: "2026-03-15",
    status: "已發布",
  },
  {
    id: "p2",
    title: "服務條款",
    slug: "terms",
    lastUpdated: "2026-01-20",
    status: "已發布",
  },
];

const initialDocs = [
  {
    id: "d1",
    name: "114年度計畫申請書範本.docx",
    category: "申請文件",
    size: "2.4 MB",
    downloads: 1250,
  },
  {
    id: "d2",
    name: "平台操作手冊_v2.pdf",
    category: "操作教學",
    size: "5.1 MB",
    downloads: 843,
  },
];

const featuredIds = ["PG-113-001", "PG-113-002", "PG-112-001"];
const AGENCIES = [
  "系統總管理者 (Super Admin)",
  "數位發展部數位產業署",
  "經濟部產業發展署",
  "國家發展委員會",
];

// ==========================================
// V15.2 主程式：功能實裝回填與權限加固
// ==========================================
export default function App() {
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [viewLayer, setViewLayer] = useState(1);
  const [homeTab, setHomeTab] = useState("banner");
  const [websiteTab, setWebsiteTab] = useState("seo");
  const [currentUserAgency, setCurrentUserAgency] = useState(
    "系統總管理者 (Super Admin)"
  );

  const isSuperAdmin = useMemo(
    () => currentUserAgency.includes("Super Admin"),
    [currentUserAgency]
  );

  const [systemConfig, setSystemConfig] = useState({
    emailSettings: { master: true },
    auditParams: { microLimit: 20 },
    aiModel: "gpt-4o (生產優先)",
  });

  const filteredPrograms = useMemo(() => {
    if (isSuperAdmin) return mockPrograms;
    return mockPrograms.filter((p) => p.agency === currentUserAgency);
  }, [isSuperAdmin, currentUserAgency]);

  const getStatusStyle = (s = "") => {
    if (
      s.includes("執行") ||
      s.includes("上架") ||
      s.includes("發布") ||
      s.includes("通過")
    )
      return "bg-[#e6f5ef] text-[#0d6e52] border-[#9fe1cb]";
    if (s.includes("下架") || s.includes("尚未") || s.includes("草稿"))
      return "bg-[#f0f0f0] text-[#73726c] border-[#dcdcdc]";
    if (s.includes("受理") || s.includes("審查"))
      return "bg-[#faeeda] text-[#854f0b] border-[#fac775]";
    return "bg-white text-slate-400 border-slate-200";
  };

  // 渲染權限不足警示
  const AccessDenied = () => (
    <div className="flex-1 flex items-center justify-center p-10 bg-[#f0f4f0]">
      <div className="text-center bg-white p-16 rounded-3xl border border-red-100 shadow-xl max-w-md">
        <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShieldAlert size={40} className="text-red-500 animate-pulse" />
        </div>
        <h3 className="font-bold text-xl text-red-600">權限不足</h3>
        <p className="text-[13px] text-slate-500 mt-4 leading-relaxed font-medium">
          此模組涉及全站核心配置，目前僅限{" "}
          <span className="font-bold text-slate-800 underline">
            系統總管理者
          </span>{" "}
          進行編輯。
        </p>
        <button
          onClick={() => setActiveMenu("dashboard")}
          className="mt-8 px-6 py-2 bg-slate-800 text-white rounded-lg text-xs font-bold hover:bg-slate-700 transition-all"
        >
          返回戰情室
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen w-full bg-[#eef6f1] text-[#1a1a18] font-sans overflow-hidden">
      {/* 1. Sidebar */}
      <aside className="w-64 bg-white border-r border-[#0000000d] flex flex-col z-20 shrink-0 border-t-[3px] border-t-[#0d6e52]">
        <div className="h-16 flex items-center px-5 gap-3 shrink-0">
          <div className="w-7 h-7 rounded-lg bg-[#0d6e52] flex items-center justify-center">
            <Zap size={14} className="text-white fill-white" />
          </div>
          <div>
            <p className="text-[14px] font-bold text-[#0d6e52]">
              補助資源戰情室
            </p>
            <p className="text-[10px] text-[#73726c]">V15.2 修復版</p>
          </div>
        </div>
        <div className="p-4 flex flex-col gap-6 flex-1 overflow-y-auto">
          {[
            {
              title: "戰情監控",
              items: [
                { id: "dashboard", name: "資源效益戰情室", icon: PieChart },
              ],
            },
            {
              title: "業務管理",
              items: [
                {
                  id: "program_setup",
                  name: "計畫知識架構",
                  icon: FolderKanban,
                },
                { id: "program_review", name: "AI 智慧申審", icon: FileCheck2 },
                { id: "program_history", name: "計畫申請查詢", icon: History },
              ],
            },
            ...(isSuperAdmin
              ? [
                  {
                    title: "內容管理",
                    items: [
                      { id: "home", name: "首頁內容管理", icon: Home },
                      { id: "website", name: "網站內容管理", icon: Globe },
                    ],
                  },
                  {
                    title: "配置",
                    items: [
                      { id: "system", name: "系統參數設定", icon: Settings },
                    ],
                  },
                ]
              : []),
          ].map((group, gIdx) => (
            <div key={gIdx} className="flex flex-col gap-1">
              <p className="text-[10px] font-bold text-[#73726c] mb-1 px-2 uppercase opacity-40">
                {group.title}
              </p>
              {group.items.map((menu) => (
                <button
                  key={menu.id}
                  onClick={() => {
                    setActiveMenu(menu.id);
                    setViewLayer(1);
                  }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all text-[12px] ${
                    activeMenu === menu.id
                      ? "bg-[#e6f5ef] text-[#0d6e52] font-bold"
                      : "text-[#73726c] hover:bg-[#f8fdf9]"
                  }`}
                >
                  <menu.icon size={16} /> {menu.name}
                </button>
              ))}
            </div>
          ))}
        </div>
        <div className="p-4 border-t border-[#0000000d] bg-[#f8fdf9]">
          <p className="text-[10px] text-[#0d6e52] font-bold mb-2">
            切換權限：
          </p>
          <select
            className="w-full bg-white border border-[#9fe1cb] text-[11px] rounded-md px-2 py-1.5 focus:ring-1 focus:ring-[#1D9E75]"
            value={currentUserAgency}
            onChange={(e) => setCurrentUserAgency(e.target.value)}
          >
            {AGENCIES.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden bg-white">
        <header className="bg-white h-12 border-b border-[#0000000d] px-6 flex items-center justify-between shrink-0 z-10 sticky top-0">
          <div className="flex items-center gap-3">
            <div className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#0d6e52] text-white font-bold tracking-widest">
              V15.2
            </div>
            <div className="text-[11px] text-[#73726c] font-medium uppercase">
              {currentUserAgency} / {activeMenu}
            </div>
          </div>
          <div className="w-7 h-7 rounded-full bg-[#e6f5ef] border border-[#9fe1cb] flex items-center justify-center text-[10px] font-bold text-[#0d6e52]">
            管
          </div>
        </header>

        <div className="flex-1 overflow-y-auto bg-[#f0f4f0]">
          {/* Dashboard */}
          {activeMenu === "dashboard" && (
            <div className="p-6 animate-in fade-in grid grid-cols-4 gap-4">
              {[
                { l: "負責計畫", v: filteredPrograms.length },
                { l: "收件數", v: filteredPrograms.length * 127 },
                { l: "預算", v: "2.4", u: "億" },
                { l: "異常案", v: "3" },
              ].map((k, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-6 border border-[#0000000d] shadow-sm"
                >
                  <p className="text-[11px] text-[#73726c] font-bold uppercase mb-2">
                    {k.l}
                  </p>
                  <p className="text-3xl font-bold text-[#0d6e52]">
                    {k.v}
                    <span className="text-[12px] ml-1 opacity-50">
                      {k.u || "件"}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* 🚀 V15.2 修復：實裝回填 首頁內容管理 */}
          {activeMenu === "home" &&
            (!isSuperAdmin ? (
              <AccessDenied />
            ) : (
              <div className="p-8 animate-in fade-in flex flex-col gap-6">
                <div className="flex bg-white rounded-t-xl overflow-hidden border border-[#0000000d] shadow-sm shrink-0">
                  {[
                    { id: "banner", label: "主視覺橫幅", icon: ImageIcon },
                    { id: "news", label: "最新消息", icon: Megaphone },
                    { id: "featured", label: "精選區排序", icon: Star },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setHomeTab(tab.id)}
                      className={`px-8 py-4 text-[13px] font-bold border-b-2 flex items-center gap-2 transition-all ${
                        homeTab === tab.id
                          ? "border-[#0d6e52] text-[#0d6e52] bg-[#f8fdf9]"
                          : "border-transparent text-slate-400"
                      }`}
                    >
                      <tab.icon size={16} /> {tab.label}
                    </button>
                  ))}
                </div>
                <div className="bg-white p-6 rounded-b-xl border-x border-b border-[#0000000d] shadow-sm min-h-[500px]">
                  {homeTab === "banner" && (
                    <table className="w-full text-left text-[12px]">
                      <thead className="bg-[#f8fdf9] text-slate-500 font-bold border-b">
                        <tr>
                          <th className="p-3 w-12 text-center">#</th>
                          <th className="p-3">橫幅標題 / 路徑</th>
                          <th className="p-3 text-center">狀態</th>
                          <th className="p-3 text-center">操作</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {initialBanners.map((b, i) => (
                          <tr key={b.id} className="hover:bg-slate-50">
                            <td className="p-4 text-center font-mono opacity-30">
                              {i + 1}
                            </td>
                            <td className="p-4 font-bold">
                              {b.title}
                              <div className="text-[10px] text-blue-500 font-mono mt-1">
                                {b.link}
                              </div>
                            </td>
                            <td className="p-4 text-center">
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getStatusStyle(
                                  b.status
                                )}`}
                              >
                                {b.status}
                              </span>
                            </td>
                            <td className="p-4 text-center flex justify-center gap-2">
                              <button className="p-1.5 text-[#0d6e52] hover:bg-[#e6f5ef] rounded">
                                <Edit size={14} />
                              </button>
                              <button className="p-1.5 text-red-300 rounded">
                                <Trash2 size={14} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                  {homeTab === "news" && (
                    <table className="w-full text-left text-[12px]">
                      <thead className="bg-[#f8fdf9] text-slate-500 font-bold border-b">
                        <tr>
                          <th className="p-4">消息標題</th>
                          <th className="p-4 text-center">日期</th>
                          <th className="p-4 text-center">狀態</th>
                          <th className="p-4 text-center">操作</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {initialNews.map((n) => (
                          <tr key={n.id} className="hover:bg-slate-50">
                            <td className="p-4 font-bold">
                              {n.isPinned && (
                                <Star
                                  size={12}
                                  className="inline mr-2 fill-amber-400 text-amber-400"
                                />
                              )}
                              {n.title}
                            </td>
                            <td className="p-4 text-center font-mono text-slate-400">
                              {n.publishDate}
                            </td>
                            <td className="p-4 text-center">
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getStatusStyle(
                                  n.status
                                )}`}
                              >
                                {n.status}
                              </span>
                            </td>
                            <td className="p-4 text-center flex justify-center gap-2">
                              <button className="p-1.5 text-[#0d6e52] hover:bg-[#e6f5ef] rounded">
                                <FileEdit size={14} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                  {homeTab === "featured" && (
                    <table className="w-full text-left text-[12px]">
                      <thead className="bg-[#f8fdf9] text-slate-400 font-bold border-b tracking-widest uppercase">
                        <tr>
                          <th className="p-4 w-12 text-center">排序</th>
                          <th className="p-4">計畫名稱</th>
                          <th className="p-4">隸屬機關</th>
                          <th className="p-4 text-center">移除</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {featuredIds.map((id, idx) => {
                          const prog = mockPrograms.find((p) => p.id === id);
                          return prog ? (
                            <tr
                              key={prog.id}
                              className="hover:bg-slate-50 transition-colors"
                            >
                              <td className="p-4 text-center font-mono font-bold text-[#0d6e52]">
                                {idx + 1}
                              </td>
                              <td className="p-4 font-bold">{prog.name}</td>
                              <td className="p-4 text-[11px] text-slate-500 font-medium">
                                {prog.agency}
                              </td>
                              <td className="p-4 text-center">
                                <button className="p-2 text-red-200 hover:text-red-600">
                                  <XCircle size={18} />
                                </button>
                              </td>
                            </tr>
                          ) : null;
                        })}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            ))}

          {/* 🚀 V15.2 修復：實裝回填 網站內容管理 */}
          {activeMenu === "website" &&
            (!isSuperAdmin ? (
              <AccessDenied />
            ) : (
              <div className="p-8 animate-in fade-in flex flex-col gap-6">
                <div className="flex bg-white rounded-t-xl overflow-hidden border border-[#0000000d] shadow-sm">
                  {[
                    { id: "seo", label: "基礎 SEO", icon: Monitor },
                    { id: "nav", label: "導覽選單", icon: LinkIcon },
                    { id: "pages", label: "頁面編輯", icon: LayoutTemplate },
                    { id: "docs", label: "文件中心", icon: FolderDown },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setWebsiteTab(tab.id)}
                      className={`px-8 py-4 text-[13px] font-bold border-b-2 flex items-center gap-2 transition-all ${
                        websiteTab === tab.id
                          ? "border-[#0d6e52] text-[#0d6e52] bg-[#f8fdf9]"
                          : "border-transparent text-slate-400"
                      }`}
                    >
                      <tab.icon size={16} /> {tab.label}
                    </button>
                  ))}
                </div>
                <div className="bg-white p-8 rounded-b-xl border-x border-b border-[#0000000d] shadow-sm min-h-[500px]">
                  {websiteTab === "seo" && (
                    <div className="max-w-2xl space-y-6">
                      <div className="p-6 bg-[#f8fdf9] rounded-2xl border border-[#00000008] space-y-6">
                        <div>
                          <label className="block text-[11px] font-black text-[#0d6e52] mb-2 uppercase">
                            平台顯示名稱
                          </label>
                          <input
                            type="text"
                            className="w-full bg-white border border-[#9fe1cb] rounded-xl px-4 py-3 text-[13px] font-bold outline-none"
                            defaultValue="AI 產業戰略資源跨計畫查詢平台"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-black text-[#0d6e52] mb-2 uppercase">
                            Meta Description
                          </label>
                          <textarea
                            rows="3"
                            className="w-full bg-white border border-[#9fe1cb] rounded-xl px-4 py-3 text-[12px] leading-relaxed resize-none outline-none"
                          >
                            整合全台公務機關政策資源，提供一站式查詢服務。
                          </textarea>
                        </div>
                        <div className="flex justify-end">
                          <button className="bg-[#0d6e52] text-white px-8 py-2.5 rounded-lg text-xs font-bold shadow-lg flex items-center gap-2">
                            <Save size={16} /> 儲存配置
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                  {websiteTab === "docs" && (
                    <div className="grid grid-cols-2 gap-4">
                      {initialDocs.map((d) => (
                        <div
                          key={d.id}
                          className="p-5 bg-[#f8fdf9] border border-[#00000008] rounded-2xl flex justify-between items-center group"
                        >
                          <div className="flex items-center gap-3">
                            <div className="p-3 bg-white rounded-xl text-[#0d6e52] group-hover:scale-110 transition-transform">
                              <FileText size={24} />
                            </div>
                            <div>
                              <p className="font-bold text-[13px]">{d.name}</p>
                              <p className="text-[10px] text-slate-400 font-medium">
                                {d.category} · {d.size}
                              </p>
                            </div>
                          </div>
                          <Trash2
                            size={16}
                            className="text-red-200 cursor-pointer hover:text-red-500"
                          />
                        </div>
                      ))}
                      <div className="p-5 border-2 border-dashed border-[#9fe1cb] rounded-2xl flex items-center justify-center text-[#0d6e52] opacity-40 hover:opacity-100 cursor-pointer font-bold text-xs">
                        <Plus size={16} className="mr-2" /> 上傳新文件
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}

          {/* 🚀 V15.2 修復：實裝回填 系統參數設定 */}
          {activeMenu === "system" &&
            (!isSuperAdmin ? (
              <AccessDenied />
            ) : (
              <div className="p-8 animate-in fade-in flex flex-col gap-6 max-w-4xl mx-auto">
                <div className="bg-white rounded-2xl border border-[#0000000d] shadow-sm overflow-hidden border-t-[5px] border-t-[#0d6e52]">
                  <div className="p-6 border-b flex items-center justify-between bg-[#f8fdf9]">
                    <div>
                      <h4 className="font-bold text-[14px] text-[#0d3d2a] flex items-center gap-2">
                        <Bell size={18} className="text-[#0d6e52]" />{" "}
                        系統信件總閥門
                      </h4>
                      <p className="text-[11px] text-[#73726c] mt-1">
                        控制全站自動化信件發送開關
                      </p>
                    </div>
                    <button
                      className={`w-12 h-6 rounded-full transition-all relative ${
                        systemConfig.emailSettings.master
                          ? "bg-[#0d6e52]"
                          : "bg-slate-300"
                      }`}
                      onClick={() =>
                        setSystemConfig({
                          ...systemConfig,
                          emailSettings: {
                            master: !systemConfig.emailSettings.master,
                          },
                        })
                      }
                    >
                      <div
                        className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-md transition-all ${
                          systemConfig.emailSettings.master
                            ? "right-1"
                            : "left-1"
                        }`}
                      ></div>
                    </button>
                  </div>
                  <div className="p-8 space-y-8">
                    <div className="bg-[#0d3d2a] p-6 rounded-2xl text-white shadow-xl relative overflow-hidden">
                      <div className="absolute right-[-2%] bottom-[-5%] w-32 h-32 bg-[#1D9E75] opacity-20 rounded-full blur-3xl"></div>
                      <div className="flex justify-between items-end mb-4 relative z-10">
                        <div>
                          <p className="text-[11px] text-white/50 font-black uppercase tracking-widest">
                            本月 AI Token 配額
                          </p>
                          <p className="text-3xl font-mono font-black text-[#1D9E75]">
                            452,100{" "}
                            <span className="text-[12px] text-white/30 font-normal">
                              / 1,000,000
                            </span>
                          </p>
                        </div>
                        <Activity
                          size={28}
                          className="text-[#1D9E75] animate-pulse"
                        />
                      </div>
                      <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden relative z-10">
                        <div
                          className="bg-[#1D9E75] h-full"
                          style={{ width: "45.2%" }}
                        ></div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-10">
                      <div className="space-y-4">
                        <label className="text-[11px] font-black text-[#0d6e52] uppercase block border-b pb-2">
                          審核門檻
                        </label>
                        <div className="flex justify-between items-center text-[12px] font-bold">
                          <span>小微企業上限</span>
                          <input
                            type="number"
                            defaultValue={20}
                            className="w-16 border rounded p-1 text-center font-mono"
                          />
                        </div>
                      </div>
                      <div className="space-y-4">
                        <label className="text-[11px] font-black text-[#0d6e52] uppercase block border-b pb-2">
                          AI 模型選擇
                        </label>
                        <select className="w-full border rounded-lg p-2 text-[11px] font-bold text-[#0d6e52] outline-none">
                          <option>gpt-4o (生產優先)</option>
                          <option>gpt-4o-mini (速度優先)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-[#e6f5ef] flex justify-end">
                    <button className="bg-[#0d6e52] text-white px-10 py-2.5 rounded-lg text-xs font-black shadow-lg shadow-green-100 flex items-center gap-2">
                      <Save size={14} /> 儲存系統配置
                    </button>
                  </div>
                </div>
              </div>
            ))}

          {/* 計畫與架構模組 (維持 V15.1 邏輯) */}
          {(activeMenu === "program_setup" ||
            activeMenu === "program_history" ||
            activeMenu === "program_review") && (
            <div className="p-8 animate-in fade-in flex flex-col gap-6">
              <h2 className="text-xl font-bold text-[#0d6e52]">
                {activeMenu === "program_setup"
                  ? "計畫知識管理"
                  : "申審作業平台"}
              </h2>
              <div className="bg-white rounded-xl border border-[#0000000d] overflow-hidden">
                <table className="w-full text-left text-[12px]">
                  <thead className="bg-[#f8fdf9] text-slate-500 font-bold border-b">
                    <tr>
                      <th className="px-5 py-3">計畫名稱</th>
                      <th className="px-5 py-3">所屬機關</th>
                      <th className="px-5 py-3 text-center">狀態</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {filteredPrograms.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50">
                        <td className="px-5 py-4 font-bold">{p.name}</td>
                        <td className="px-5 py-4 text-[#73726c]">{p.agency}</td>
                        <td className="px-5 py-4 text-center">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getStatusStyle(
                              p.status
                            )}`}
                          >
                            {p.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
        .animate-in { animation: fadeIn 0.4s ease-out forwards; }
      `,
        }}
      />
    </div>
  );
}
