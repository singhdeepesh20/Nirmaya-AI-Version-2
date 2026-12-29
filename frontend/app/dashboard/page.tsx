"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CalendarDays, FileHeart, FilePlus2, Eye, MessageCircle, MoreHorizontal, MoveRight, Sparkles, TrendingUp, Upload, Activity, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { TrendChart } from "@/components/insights/trend-chart";
import { activityItems, demoProfile, documents, metrics, syntheticNotice } from "@/lib/mock-data";
import { formatToday, greetingFor } from "@/lib/utils";
import { useToast } from "@/components/ui/toast-provider";

const ranges = ["1M", "3M", "6M", "1Y"];
const activityIcons = { file: FilePlus2, eye: Eye, chat: MessageCircle };

export default function DashboardPage() {
  const { showToast } = useToast();
  const [range, setRange] = useState("6M"); const primaryMetric = metrics[0];
  return <>
    <div className="page-title-row"><div><p className="eyebrow">{formatToday()}</p><h1>{greetingFor(demoProfile.name.split(" ")[0])}</h1><p>Your health information, thoughtfully brought together.</p></div><div className="page-title-actions"><Link className="button button-primary button-md" href="/dashboard/records"><Upload size={14} />Add a report</Link></div></div>
    <div className="synthetic-banner"><ShieldAlert size={14} /><span>{syntheticNotice}</span></div>
    <section className="stats-grid" aria-label="Health overview">
      <article className="surface stat-card"><div className="stat-top">Medical reports<span className="stat-icon"><FileHeart size={14} /></span></div><div className="stat-value"><strong>12</strong><span>documents</span></div><div className="stat-foot"><em>+2</em> added this month</div></article>
      <article className="surface stat-card"><div className="stat-top">Tracked parameters<span className="stat-icon"><Activity size={14} /></span></div><div className="stat-value"><strong>08</strong><span>health markers</span></div><div className="stat-foot">Across 5 report types</div></article>
      <article className="surface stat-card"><div className="stat-top">Recent uploads<span className="stat-icon"><Upload size={14} /></span></div><div className="stat-value"><strong>03</strong><span>this month</span></div><div className="stat-foot">Last added Dec 18</div></article>
      <article className="surface stat-card"><div className="stat-top">Next reminder<span className="stat-icon"><CalendarDays size={14} /></span></div><div className="stat-value"><strong style={{ fontSize: 19 }}>Jan 14</strong></div><div className="stat-foot">Annual wellness visit</div></article>
    </section>
    <div className="dashboard-grid"><div className="stack">
      <section className="surface chart-panel"><div className="chart-head"><div><h3>Health trends</h3><p>Hemoglobin · illustrative results over time</p></div><div className="range-tabs" role="group" aria-label="Chart time range">{ranges.map((item) => <button className={range === item ? "active" : ""} key={item} onClick={() => setRange(item)} aria-pressed={range === item}>{item}</button>)}</div></div><div className="chart-summary"><strong>{primaryMetric.value} <small style={{ fontSize: 10, color: "#7b8985", fontWeight: 500 }}>{primaryMetric.unit}</small></strong><span><TrendingUp size={11} style={{ verticalAlign: "-2px" }} /> {primaryMetric.change}</span></div><TrendChart points={primaryMetric.points.slice(range === "1M" ? -2 : range === "3M" ? -3 : undefined)} unit={primaryMetric.unit} height={190} /><div className="metric-legend"><i />{primaryMetric.range}<span style={{ marginLeft: "auto" }}>Source: fictional demo records</span></div></section>
      <section className="surface panel"><SectionHeading title="Recent medical records" description="A quick look at the latest in your library" action={<Link className="text-link" href="/dashboard/records">View all <ArrowRight size={13} /></Link>} /><div className="record-list">{documents.slice(0, 4).map((document) => <div className="record-row" key={document.id}><div className="record-info"><span className="file-icon"><FileHeart size={15} /></span><span><strong>{document.name}</strong><small>{document.provider} · {document.category}</small></span></div><span className="record-date">{document.date}</span><Badge tone={document.status === "Ready" ? "success" : document.status === "Processing" ? "soft" : "warning"}>{document.status}</Badge></div>)}</div></section>
    </div><aside className="stack"><section className="surface panel"><SectionHeading title="Quick actions" /><div className="quick-actions"><Link href="/dashboard/records" className="quick-action"><span className="quick-icon"><Upload size={14} /></span><span><strong>Upload a report</strong><small>Add a document to your library</small></span><MoveRight size={14} style={{ marginLeft: "auto", color: "#a2adaa" }} /></Link><Link href="/dashboard/insights" className="quick-action"><span className="quick-icon"><TrendingUp size={14} /></span><span><strong>Explore your insights</strong><small>See health markers over time</small></span><MoveRight size={14} style={{ marginLeft: "auto", color: "#a2adaa" }} /></Link><Link href="/dashboard/assistant" className="quick-action"><span className="quick-icon"><Sparkles size={14} /></span><span><strong>Ask the assistant</strong><small>Explore sample conversations</small></span><MoveRight size={14} style={{ marginLeft: "auto", color: "#a2adaa" }} /></Link></div></section>
      <section className="surface panel"><SectionHeading title="Recent activity" action={<button className="icon-button" aria-label="More activity" title="More activity" onClick={() => showToast("You’re viewing the latest sample activity.")}><MoreHorizontal size={17} /></button>} /><div className="activity-list">{activityItems.map((activity) => { const Icon = activityIcons[activity.icon as keyof typeof activityIcons]; return <div className="activity-item" key={activity.title}><span className="activity-marker"><Icon size={13} /></span><span><strong>{activity.title}</strong><small>{activity.detail}</small></span></div>; })}</div></section>
      <div className="reminder-card"><span className="reminder-icon"><CalendarDays size={16} /></span><div><strong>A moment for your health</strong><p>Your sample annual wellness reminder is coming up on January 14.</p></div></div>
      <div className="insight-explainer"><h3><Sparkles size={13} style={{ verticalAlign: "-2px", marginRight: 5 }} />A little context</h3><p>Trend lines can help you prepare questions. They don’t diagnose a condition; review results with your care team.</p><Link className="text-link mt-12" href="/dashboard/insights">Explore insights <ArrowRight size={12} /></Link></div>
    </aside></div>
  </>;
}
