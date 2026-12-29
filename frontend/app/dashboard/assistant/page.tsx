"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, Copy, MessageCircle, Plus, Send, Sparkles, Trash2 } from "lucide-react";
import type { ChatMessage } from "@/types";
import { conversations } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast-provider";

const suggestions = ["Summarize my latest blood report.", "Show how my hemoglobin changed.", "Compare my recent reports.", "Explain a medical term in simple language."];
const responses = [
  "This prototype uses fictional sample information only, so I can’t review an actual blood report. In a real workspace, a helpful summary would point to the report date, highlight the values and units shown in the source, and link back to the original document.\n\nFor personal interpretation, bring the report and your questions to a qualified healthcare professional.",
  "The sample workspace includes illustrative hemoglobin values from January through May. The demo line moves from 13.1 to 13.8 g/dL. That trend is fictional and shouldn’t be interpreted as a real health change.\n\nA real comparison should show the dates, units, source reports, and any relevant context together.",
  "I can help you think through a comparison, but the records in this workspace are fictional. A useful side-by-side view would preserve each report’s date, value, unit, reference interval, and source so differences are easy to check.\n\nPlease review actual results with your care team.",
  "I can explain general medical terms in plain language. The meaning of a term can depend on the surrounding report and your health history, though, so a general definition is not a personal interpretation.\n\nIf you share a term from your sample records, I can demonstrate how an explanation might be structured without treating it as medical advice.",
];

export default function AssistantPage() {
  const { showToast } = useToast();
  const [messages, setMessages] = useState<ChatMessage[]>([]); const [input, setInput] = useState(""); const [loading, setLoading] = useState(false); const [activeConversation, setActiveConversation] = useState(conversations[0].id); const [showClear, setShowClear] = useState(false); const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => { scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" }); }, [messages, loading]);
  function send(text = input) {
    const value = text.trim(); if (!value || loading) return;
    const nextUser: ChatMessage = { id: `u-${Date.now()}`, role: "user", content: value, time: "Just now" };
    setMessages((current) => [...current, nextUser]); setInput(""); setLoading(true);
    const response = value.toLowerCase().includes("hemoglobin") ? responses[1] : value.toLowerCase().includes("compare") ? responses[2] : value.toLowerCase().includes("term") || value.toLowerCase().includes("explain") ? responses[3] : responses[0];
    window.setTimeout(() => { setMessages((current) => [...current, { id: `a-${Date.now()}`, role: "assistant", content: response, time: "Just now" }]); setLoading(false); }, 850);
  }
  function clearConversation() { setMessages([]); setShowClear(false); showToast("This demo conversation was cleared."); }
  function newConversation() { setMessages([]); setActiveConversation(`new-${Date.now()}`); showToast("Started a new sample conversation."); }
  async function copyMessage(content: string) { try { await navigator.clipboard.writeText(content); showToast("Response copied to clipboard."); } catch { showToast("Clipboard access isn’t available in this browser."); } }
  return <>
    <div className="page-title-row"><div><p className="eyebrow">Explore with context</p><h1>AI assistant</h1><p>Ask about your information, with source context close by.</p></div><div className="page-title-actions"><Button variant="secondary" onClick={() => setShowClear(true)} disabled={!messages.length}><Trash2 size={14} />Clear conversation</Button></div></div>
    <div className="synthetic-banner"><Sparkles size={14} /><span>This is a scripted prototype. It does not analyze actual reports or provide medical advice. Sample responses are fictional and informational only.</span></div>
    <section className="assistant-layout" aria-label="Prototype assistant conversation">
      <aside className="conversation-rail"><Button size="sm" variant="secondary" onClick={newConversation}><Plus size={13} />New conversation</Button><div className="conversation-label">Recent</div>{conversations.map((item) => <button key={item.id} className={`conversation-item${activeConversation === item.id ? " active" : ""}`} onClick={() => { setActiveConversation(item.id); setMessages([]); showToast("Opened a fresh sample conversation."); }}><MessageCircle size={12} /><span>{item.title}</span></button>)}<div className="conversation-label">Demo notes</div><p style={{ padding: "0 8px", color: "#9ba6a2", fontSize: 8, lineHeight: 1.6 }}>Conversation history is illustrative and is not saved.</p></aside>
      <div className="assistant-main"><div className="assistant-top"><div className="assistant-title"><span className="assistant-orb"><Sparkles size={14} /></span><span><strong>Niramaya assistant</strong><small>Prototype · sample responses</small></span></div><span className="badge badge-neutral"><span style={{ width: 5, height: 5, borderRadius: 10, background: "#91a39b" }} />Informational demo</span></div>
        <div className="chat-scroll" ref={scrollRef}>
          {!messages.length && <div className="chat-intro"><span className="assistant-orb"><Sparkles size={18} /></span><h2>What would you like to understand?</h2><p>Explore what a grounded health conversation could feel like. This demo won’t access or interpret real medical records.</p></div>}
          {!messages.length && <div className="suggestion-grid">{suggestions.map((suggestion) => <button className="suggestion" key={suggestion} onClick={() => send(suggestion)}>{suggestion}</button>)}</div>}
          {messages.map((message) => <div className={`chat-message ${message.role}`} key={message.id}>{message.role === "assistant" && <span className="chat-avatar"><Bot size={14} /></span>}<div className="chat-bubble"><p>{message.content}</p><div className="chat-meta">{message.time}{message.role === "assistant" && <button className="copy-button" onClick={() => copyMessage(message.content)}><Copy size={10} /> Copy</button>}</div></div></div>)}
          {loading && <div className="chat-message assistant"><span className="chat-avatar"><Bot size={14} /></span><div className="chat-bubble"><div className="typing-dots" aria-label="Assistant is preparing a sample response"><i /><i /><i /></div></div></div>}
        </div>
        <div className="chat-input-wrap"><p className="chat-disclaimer">Informational prototype only · Not a substitute for professional care</p><form className="chat-composer" onSubmit={(event) => { event.preventDefault(); send(); }}><textarea rows={1} aria-label="Message the sample assistant" placeholder="Ask a question about your sample workspace…" value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); send(); } }} /><button className="send-button" type="submit" aria-label="Send message" disabled={!input.trim() || loading}><Send size={14} /></button></form></div>
      </div>
    </section>
    <Modal open={showClear} onClose={() => setShowClear(false)} title="Clear this conversation?" description="This removes messages from the current browser view." ><p className="muted" style={{ fontSize: 11, lineHeight: 1.6 }}>Your conversation is only a prototype interaction and is not stored. Clear the visible messages?</p><div className="modal-actions"><Button variant="secondary" onClick={() => setShowClear(false)}>Keep conversation</Button><Button variant="danger" onClick={clearConversation}><Trash2 size={13} />Clear</Button></div></Modal>
  </>;
}
