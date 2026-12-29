"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Brand } from "@/components/ui/brand";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast-provider";

export default function LoginPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.includes("@") || password.length < 6) { setError("Enter a valid email and a password with at least 6 characters."); return; }
    setError(""); setLoading(true);
    window.setTimeout(() => { setLoading(false); showToast("Demo workspace opened. No account was created or authenticated."); router.push("/dashboard"); }, 650);
  }
  return <main className="auth-page"><aside className="auth-aside"><Brand href="/" /><div className="auth-aside-content"><p className="eyebrow">A more thoughtful health workspace</p><h1>Your health story, <em>all in one place.</em></h1><p>See the details, find the connections, and feel more prepared for the conversations that matter.</p><div className="auth-quote">“The best care conversations start with a clearer picture.”</div></div><div className="auth-footer">Niramaya AI · Interactive product prototype</div></aside><section className="auth-main"><div className="auth-form-wrap"><Brand href="/" /><h2>Welcome back</h2><p className="auth-form-subtitle">Sign in to your personal health workspace.</p><p className="prototype-note">Prototype mode: this form validates in your browser only. No credentials are stored or sent.</p><form onSubmit={submit} noValidate><div className="auth-fields"><div><label className="field-label" htmlFor="email">Email address</label><input className="field-control" id="email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} /></div><div><label className="field-label" htmlFor="password">Password</label><div className="password-wrap"><input className="field-control" id="password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} /><button className="password-toggle" type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></div></div></div><div className="auth-options"><label className="check-label"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />Remember me</label><button type="button" className="text-link" onClick={() => showToast("Password recovery is not available in this prototype.")}>Forgot password?</button></div>{error && <p className="auth-error" role="alert">{error}</p>}<Button className="auth-submit" size="lg" type="submit" disabled={loading}>{loading ? "Opening demo…" : "Sign in"}</Button></form><p className="auth-switch">New to Niramaya? <Link href="/register">Create an account</Link></p></div></section></main>;
}
