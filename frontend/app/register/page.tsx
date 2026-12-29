"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Brand } from "@/components/ui/brand";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast-provider";

export default function RegisterPage() {
  const router = useRouter(); const { showToast } = useToast();
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [confirm, setConfirm] = useState(""); const [terms, setTerms] = useState(false); const [showPassword, setShowPassword] = useState(false); const [error, setError] = useState(""); const [loading, setLoading] = useState(false); const [success, setSuccess] = useState(false);
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (name.trim().length < 2) { setError("Please enter your full name."); return; }
    if (!email.includes("@")) { setError("Please enter a valid email address."); return; }
    if (password.length < 8) { setError("Use at least 8 characters for the demo password."); return; }
    if (password !== confirm) { setError("Your passwords do not match."); return; }
    if (!terms) { setError("Please accept the prototype terms to continue."); return; }
    setError(""); setLoading(true);
    window.setTimeout(() => { setLoading(false); setSuccess(true); showToast("Demo profile created in this browser session only."); }, 700);
  }
  return <main className="auth-page"><aside className="auth-aside"><Brand href="/" /><div className="auth-aside-content"><p className="eyebrow">Start with a clearer picture</p><h1>Make your health history <em>make sense.</em></h1><p>A personal place for the reports, results, and questions that shape your health story.</p><div className="auth-quote">Your demo profile stays on this screen. This prototype does not create an account or save personal information.</div></div><div className="auth-footer">Niramaya AI · Interactive product prototype</div></aside><section className="auth-main"><div className="auth-form-wrap"><Brand href="/" /><h2>Create your workspace</h2><p className="auth-form-subtitle">A calm, connected place for your health information.</p><p className="prototype-note">Prototype mode: this form demonstrates browser-only validation. Don’t enter real personal or health information.</p>{success ? <div className="auth-success" role="status"><strong>You’re all set for the demo.</strong><br />Your information was not sent or saved. You can now explore the sample workspace.<div className="mt-18"><Button onClick={() => router.push("/dashboard")}>Explore the workspace</Button></div></div> : <form onSubmit={submit} noValidate><div className="auth-fields"><div><label className="field-label" htmlFor="name">Full name</label><input className="field-control" id="name" autoComplete="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} /></div><div><label className="field-label" htmlFor="email">Email address</label><input className="field-control" id="email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} /></div><div><label className="field-label" htmlFor="password">Password</label><div className="password-wrap"><input className="field-control" id="password" type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="At least 8 characters" value={password} onChange={(e) => setPassword(e.target.value)} /><button className="password-toggle" type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></div></div><div><label className="field-label" htmlFor="confirm">Confirm password</label><input className="field-control" id="confirm" type="password" autoComplete="new-password" placeholder="Re-enter your password" value={confirm} onChange={(e) => setConfirm(e.target.value)} /></div></div><div className="mt-18"><label className="check-label"><input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} /><span>I agree to the <button type="button" className="text-link" onClick={() => showToast("Prototype terms are illustrative and not a real agreement.")}>prototype terms</button> and understand this demo doesn’t create an account.</span></label></div>{error && <p className="auth-error mt-12" role="alert">{error}</p>}<div className="mt-18"><Button className="auth-submit" size="lg" type="submit" disabled={loading}>{loading ? "Preparing demo…" : "Create demo profile"}</Button></div></form>}<p className="auth-switch">Already exploring? <Link href="/login">Sign in</Link></p></div></section></main>;
}
