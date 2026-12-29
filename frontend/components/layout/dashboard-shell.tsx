"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Activity, Bell, ChevronRight, FileHeart, LayoutDashboard, Menu, MessageCircle, Search, Settings, UserRound, X } from "lucide-react";
import { Brand } from "@/components/ui/brand";
import { demoProfile } from "@/lib/mock-data";
import { useToast } from "@/components/ui/toast-provider";

const navItems = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Medical records", href: "/dashboard/records", icon: FileHeart },
  { label: "AI assistant", href: "/dashboard/assistant", icon: MessageCircle },
  { label: "Health insights", href: "/dashboard/insights", icon: Activity },
];
const accountItems = [
  { label: "Profile", href: "/dashboard/profile", icon: UserRound },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname(); const router = useRouter(); const { showToast } = useToast();
  const [mobileOpen, setMobileOpen] = useState(false); const [query, setQuery] = useState("");
  const pageName = [...navItems, ...accountItems].find((item) => item.href === pathname)?.label ?? "Overview";
  function submitSearch(event: React.FormEvent<HTMLFormElement>) { event.preventDefault(); router.push(`/dashboard/records${query.trim() ? `?search=${encodeURIComponent(query.trim())}` : ""}`); setQuery(""); }
  function NavLink({ item }: { item: typeof navItems[number] }) {
    const active = item.href === "/dashboard" ? pathname === item.href : pathname.startsWith(item.href);
    const Icon = item.icon;
    return <Link href={item.href} onClick={() => setMobileOpen(false)} className={`nav-item${active ? " active" : ""}`} aria-current={active ? "page" : undefined}><Icon size={16} />{item.label}</Link>;
  }
  return <div className="app-shell">
    <aside className={`sidebar${mobileOpen ? " open" : ""}`}>
      <Brand href="/dashboard" />
      <div className="workspace-label">Workspace</div><nav className="nav-list" aria-label="Workspace navigation">{navItems.map((item) => <NavLink key={item.href} item={item} />)}</nav>
      <div className="workspace-label" style={{ marginTop: 25 }}>Account</div><nav className="nav-list" aria-label="Account navigation">{accountItems.map((item) => <NavLink key={item.href} item={item} />)}</nav>
      <div className="sidebar-spacer" />
      <div className="sidebar-upgrade"><strong>A note about this demo</strong><p>Sample information is fictional and for illustration only.</p><Link href="/">About this prototype <ChevronRight size={12} style={{ verticalAlign: "middle" }} /></Link></div>
      <Link className="sidebar-profile" href="/dashboard/profile"><span className="avatar">{demoProfile.initials}</span><span><strong>{demoProfile.name}</strong><small>Personal workspace</small></span><ChevronRight size={14} style={{ marginLeft: "auto", color: "#aab4b0" }} /></Link>
    </aside>
    <button aria-label="Close navigation" tabIndex={mobileOpen ? 0 : -1} className={`mobile-scrim${mobileOpen ? " visible" : ""}`} onClick={() => setMobileOpen(false)} />
    <div className="main-column"><header className="topbar"><div className="topbar-left"><button className="icon-button mobile-menu-button" aria-label={mobileOpen ? "Close menu" : "Open menu"} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X size={18} /> : <Menu size={18} />}</button><div className="crumb">Workspace <ChevronRight size={12} style={{ verticalAlign: "middle", margin: "0 3px" }} /> <strong>{pageName}</strong></div></div><div className="topbar-right"><form className="top-search" onSubmit={submitSearch}><Search size={14} /><input aria-label="Search records" placeholder="Search your records…" value={query} onChange={(e) => setQuery(e.target.value)} /></form><span className="topbar-divider" /><button className="icon-button notification-button" aria-label="Notifications" onClick={() => showToast("You’re all caught up on this demo.")}><Bell size={16} /><i className="notification-dot" /></button><Link href="/dashboard/profile" className="avatar" aria-label="Open profile">{demoProfile.initials}</Link></div></header><main className="page-content">{children}</main></div>
  </div>;
}
