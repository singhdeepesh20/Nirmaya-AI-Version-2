import Link from "next/link";
import { ArrowDownRight, ArrowRight, BarChart3, FileHeart, LockKeyhole, Sparkles } from "lucide-react";
import { Brand } from "@/components/ui/brand";

function ProductPreview() {
  return <div className="hero-visual" aria-label="Illustration of a fictional health dashboard">
    <div className="hero-glow" />
    <div className="float-note float-note-one"><span className="float-icon"><Sparkles size={14} /></span><span><strong>A clearer picture</strong><small>Your records, connected</small></span></div>
    <div className="preview-window">
      <div className="preview-top"><span className="preview-dots"><i /><i /><i /></span><span className="preview-top-label">YOUR HEALTH WORKSPACE</span><span className="preview-avatar">AM</span></div>
      <div className="preview-body">
        <div className="preview-heading"><div><strong>Your health at a glance</strong><small>A little more connected, every day.</small></div></div>
        <div className="preview-stats">
          <div className="preview-stat"><span>MEDICAL REPORTS</span><strong>12</strong><em>↑ 2 this month</em></div>
          <div className="preview-stat"><span>TRACKED MARKERS</span><strong>08</strong><em>Across 4 reports</em></div>
          <div className="preview-stat"><span>LAST UPDATED</span><strong>May 18</strong><em>Blood work</em></div>
        </div>
        <div className="preview-lower">
          <div className="preview-chart"><div className="preview-subtitle">Hemoglobin · last 5 results</div><svg className="sparkline" viewBox="0 0 260 60" preserveAspectRatio="none" aria-label="Illustrative rising trend"><path d="M0 43 C22 42 28 35 48 38 S80 43 100 30 S130 35 150 24 S180 28 198 18 S225 21 260 8" fill="none" stroke="#378d79" strokeWidth="2.5" /><path d="M0 43 C22 42 28 35 48 38 S80 43 100 30 S130 35 150 24 S180 28 198 18 S225 21 260 8 L260 60 L0 60Z" fill="url(#preview-fill)" opacity=".65" /><defs><linearGradient id="preview-fill" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#aad9c9" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient></defs></svg></div>
          <div className="preview-records"><div className="preview-subtitle">Recent records</div><div className="preview-record"><i />Complete blood count</div><div className="preview-record"><i />Vitamin D panel</div><div className="preview-record"><i />Wellness summary</div></div>
        </div>
      </div>
    </div>
    <div className="float-note float-note-two"><span className="float-icon"><LockKeyhole size={13} /></span><span><strong>Private by design</strong><small>Your information stays yours</small></span></div>
  </div>;
}

const features = [
  { icon: FileHeart, title: "A home for your records", description: "Keep reports, notes, and results organized in one calm, searchable place." },
  { icon: BarChart3, title: "See the bigger picture", description: "Follow health markers over time and bring thoughtful context to your next visit." },
  { icon: Sparkles, title: "Understand with confidence", description: "Explore plain-language explanations that stay connected to your source records." },
];

export default function HomePage() {
  return <main className="landing">
    <nav className="landing-nav"><Brand /><div className="landing-links"><a href="#features">Features</a><a href="#how-it-works">How it works</a><a href="#privacy">Privacy</a></div><div className="landing-actions"><Link className="landing-signin" href="/login">Sign in</Link><Link className="button button-primary button-sm" href="/register">Explore the demo <ArrowRight size={14} /></Link></div></nav>
    <section className="hero">
      <div className="hero-copy-wrap"><div className="hero-kicker"><span />A more thoughtful health workspace</div><h1>Your health information. <em>Finally, connected.</em></h1><p className="hero-copy">Bring your medical reports, health history, and insights together in one intelligent healthcare workspace.</p><div className="hero-buttons"><Link className="button button-primary button-lg" href="/register">Get started <ArrowRight size={15} /></Link><Link className="button button-secondary button-lg" href="/dashboard">Explore platform <ArrowDownRight size={15} /></Link></div><p className="hero-note"><LockKeyhole size={13} /> Designed around your control. Demo only.</p></div>
      <ProductPreview />
    </section>
    <section className="landing-section" id="features"><div className="landing-center"><p className="eyebrow">One connected view</p><h2>Make room for the full picture.</h2><p>Your health information deserves more than scattered files and hard-to-follow timelines. Niramaya brings it into focus.</p></div><div className="feature-grid">{features.map(({ icon: Icon, title, description }) => <article className="feature-card" key={title}><span className="feature-icon"><Icon size={17} strokeWidth={1.8} /></span><h3>{title}</h3><p>{description}</p></article>)}</div></section>
    <section className="landing-section alt" id="how-it-works"><div className="landing-center"><p className="eyebrow">A clearer path forward</p><h2>Simple by design. Useful by nature.</h2><p>Start with what you already have. Build a more connected health history at your own pace.</p></div><div className="steps"><article className="step"><span className="step-number">01 / BRING IT TOGETHER</span><h3>Gather your records</h3><p>Collect your reports and visit notes in one organized workspace, ready when you need them.</p></article><article className="step"><span className="step-number">02 / FIND THE THREADS</span><h3>Notice what changes</h3><p>See your results alongside past measurements and keep dates, units, and source context close.</p></article><article className="step"><span className="step-number">03 / ASK BETTER QUESTIONS</span><h3>Understand with context</h3><p>Explore your records in plain language and bring more informed questions to your care team.</p></article></div></section>
    <section className="landing-section" id="privacy"><div className="privacy-band"><div><p className="eyebrow">Privacy, built into the experience</p><h2>Your health story belongs to you.</h2><p>We’re designing Niramaya around personal control, clear source context, and careful handling of sensitive information. This interactive prototype uses fictional demo data only.</p></div><span className="privacy-mark"><LockKeyhole size={25} strokeWidth={1.5} /></span></div></section>
    <section className="landing-cta"><p className="eyebrow">A more connected way to understand</p><h2>Take a look around.</h2><p>Explore the Niramaya prototype and see your health workspace in action.</p><Link className="button button-primary button-lg" href="/dashboard">Explore the platform <ArrowRight size={15} /></Link></section>
    <footer className="landing-footer"><Brand /><span>© 2026 Niramaya AI · A product prototype</span><div className="landing-footer-links"><Link href="/login">Sign in</Link><a href="#privacy">Privacy</a><a href="#features">About</a></div></footer>
  </main>;
}
