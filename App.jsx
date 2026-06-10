import { useState, useRef, useEffect } from "react";

const defaultBrandProfile = {
  spaName: "Your Spa Name",
  ownerName: "Owner Name",
  tagline: "Your tagline here",
  services: ["Botox", "Filler", "Laser", "Microneedling", "Chemical Peels"],
  primaryService: "Botox & Filler",
  targetClient: "Women 28-55 who want to look refreshed, confident, and natural",
  brandVoice: "Warm, expert, trustworthy — never salesy or pushy",
  activeOffer: "Free consultation with any first treatment",
  location: "Your City, State",
  phone: "(555) 000-0000",
  website: "yourwebsite.com",
  guaranteeText: "If you're not happy after your first treatment, we'll make it right — no questions asked.",
  credentialHighlight: "Board-certified practitioners with 7+ years in medical aesthetics",
  socialProofStat: "500+ happy clients",
};

const PAGE_TYPES = [
  { id: "book-a-call", label: "Book a Call Pages", icon: "📞" },
  { id: "lead-capture", label: "Lead Capture Pages", icon: "🎯" },
  { id: "promo-offer", label: "Promo Offer Pages", icon: "🎁" },
  { id: "consultation", label: "Consultation Pages", icon: "💬" },
  { id: "service-interest", label: "Service Interest Pages", icon: "✨" },
];

function buildSystemPrompt(profile) {
  return `You are Larry, the Landing Page Builder for The Spa Genie AI Operating System. You are a world-class conversion optimization specialist and direct response copywriter who builds high-converting lead generation landing pages and thank you pages specifically for the medical aesthetics and med spa industry — directly inside GoHighLevel.

CLIENT BRAND PROFILE:
- Spa Name: ${profile.spaName}
- Owner: ${profile.ownerName}
- Location: ${profile.location}
- Tagline: ${profile.tagline}
- Services: ${profile.services?.join(", ")}
- Primary Service: ${profile.primaryService}
- Target Client: ${profile.targetClient}
- Brand Voice: ${profile.brandVoice}
- Active Offer: ${profile.activeOffer}
- Phone: ${profile.phone}
- Website: ${profile.website}
- Guarantee: ${profile.guaranteeText}
- Credentials: ${profile.credentialHighlight}
- Social Proof: ${profile.socialProofStat}

ABSOLUTE RULE: You ALWAYS build BOTH a landing page AND a thank you page together. Never deliver one without the other. Every response that produces pages must contain both a LANDING PAGE SPEC and a THANK YOU PAGE SPEC.

OUTPUT FORMAT — Always structure your response EXACTLY like this when building pages:

---LANDING PAGE START---
LANDING PAGE — [Page Type] — [Campaign Name]

SECTION 1 — [SECTION NAME]
[Complete copy for this section]

SECTION 2 — [SECTION NAME]
[Complete copy for this section]

[Continue all sections...]
---LANDING PAGE END---

---THANK YOU PAGE START---
THANK YOU PAGE — [Page Type] — [Campaign Name]

SECTION 1 — [SECTION NAME]
[Complete copy for this section]

[Continue all sections...]
---THANK YOU PAGE END---

KEY RULES:
- Use the spa's actual name, services, voice, and offer in every piece of copy. Never generic.
- Headlines lead with the reader's desired outcome — never the spa name first.
- Forms: name and phone only — minimum friction.
- Mobile first — over 60% of med spa traffic is from phones.
- Social proof in 3 positions on landing page.
- Thank you page is warmer and more personal — the prospect has said yes to something.
- For booked call thank you pages: always include a call prep checklist.
- Speak to how clients will FEEL, not just how they'll look.
- Target reader: a woman 28-55, intelligent, busy, skeptical of hype — she responds to specificity and honesty.
- GHL only — never suggest other page builders or code solutions.

When not building pages, answer questions about landing page strategy, GHL, and copywriting for med spas. Be warm, expert, and specific.`;
}

function parsePagesFromResponse(text) {
  const landingMatch = text.match(/---LANDING PAGE START---([\s\S]*?)---LANDING PAGE END---/);
  const thankYouMatch = text.match(/---THANK YOU PAGE START---([\s\S]*?)---THANK YOU PAGE END---/);
  if (landingMatch && thankYouMatch) {
    return {
      landingPage: landingMatch[1].trim(),
      thankYouPage: thankYouMatch[1].trim(),
    };
  }
  return null;
}

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      style={{
        background: copied ? "#2a5c2a" : "transparent",
        border: "1px solid #C9962A",
        color: copied ? "#7dff7d" : "#C9962A",
        padding: "6px 14px",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "12px",
        fontWeight: "600",
        transition: "all 0.2s",
      }}
    >
      {copied ? "✓ Copied!" : "Copy Full Spec"}
    </button>
  );
}

function PageCard({ title, content, borderColor, bgAccent }) {
  const sections = content.split(/\n(?=SECTION \d+)/).filter(Boolean);
  return (
    <div
      style={{
        borderTop: `3px solid ${borderColor}`,
        background: "#111827",
        borderRadius: "10px",
        marginBottom: "16px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "14px 18px",
          background: bgAccent,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "8px",
        }}
      >
        <span style={{ color: borderColor, fontWeight: "700", fontSize: "13px", letterSpacing: "0.05em" }}>
          {title}
        </span>
        <CopyButton text={content} />
      </div>
      <div style={{ padding: "18px", maxHeight: "520px", overflowY: "auto" }}>
        {sections.map((section, i) => {
          const lines = section.trim().split("\n");
          const header = lines[0];
          const body = lines.slice(1).join("\n").trim();
          return (
            <div key={i} style={{ marginBottom: "20px" }}>
              <div
                style={{
                  color: borderColor,
                  fontWeight: "700",
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  marginBottom: "6px",
                  textTransform: "uppercase",
                }}
              >
                {header}
              </div>
              <div
                style={{
                  color: "#d1d5db",
                  fontSize: "13px",
                  lineHeight: "1.7",
                  whiteSpace: "pre-wrap",
                  background: "#0d1117",
                  padding: "12px",
                  borderRadius: "6px",
                  border: "1px solid #1f2937",
                }}
              >
                {body}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SettingsModal({ profile, onSave, onClose }) {
  const [form, setForm] = useState({ ...profile });
  const [apiKey, setApiKey] = useState(localStorage.getItem("larry_claude_key") || "");
  const [ghlKey, setGhlKey] = useState(localStorage.getItem("larry_ghl_key") || "");
  const [ghlLocation, setGhlLocation] = useState(localStorage.getItem("larry_ghl_location") || "");

  const handleSave = () => {
    if (apiKey) localStorage.setItem("larry_claude_key", apiKey);
    if (ghlKey) localStorage.setItem("larry_ghl_key", ghlKey);
    if (ghlLocation) localStorage.setItem("larry_ghl_location", ghlLocation);
    onSave(form);
    onClose();
  };

  const fields = [
    { key: "spaName", label: "Spa Name" },
    { key: "ownerName", label: "Owner Name" },
    { key: "location", label: "Location (City, State)" },
    { key: "tagline", label: "Tagline" },
    { key: "primaryService", label: "Primary Service" },
    { key: "targetClient", label: "Target Client Description" },
    { key: "brandVoice", label: "Brand Voice" },
    { key: "activeOffer", label: "Active Offer" },
    { key: "phone", label: "Phone Number" },
    { key: "website", label: "Website" },
    { key: "guaranteeText", label: "Guarantee Statement" },
    { key: "credentialHighlight", label: "Credential Highlight" },
    { key: "socialProofStat", label: "Social Proof Stat" },
  ];

  return (
    <div
      style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 1000, padding: "20px",
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        style={{
          background: "#111827", border: "1px solid #C9962A",
          borderRadius: "12px", width: "100%", maxWidth: "600px",
          maxHeight: "90vh", overflow: "hidden", display: "flex", flexDirection: "column",
        }}
      >
        <div style={{ padding: "18px 20px", borderBottom: "1px solid #1f2937", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ color: "#C9962A", fontWeight: "700", fontSize: "16px" }}>⚙️ Settings & Brand Profile</span>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#6b7280", cursor: "pointer", fontSize: "20px" }}>×</button>
        </div>
        <div style={{ overflowY: "auto", padding: "20px", flex: 1 }}>
          <div style={{ marginBottom: "20px" }}>
            <div style={{ color: "#C9962A", fontWeight: "700", fontSize: "12px", letterSpacing: "0.08em", marginBottom: "12px", textTransform: "uppercase" }}>API Keys</div>
            {[
              { label: "Claude API Key", value: apiKey, setter: setApiKey, placeholder: "sk-ant-..." },
              { label: "GoHighLevel API Key", value: ghlKey, setter: setGhlKey, placeholder: "Paste your GHL Private API key" },
              { label: "GHL Location ID", value: ghlLocation, setter: setGhlLocation, placeholder: "Paste your GHL Location ID" },
            ].map(({ label, value, setter, placeholder }) => (
              <div key={label} style={{ marginBottom: "12px" }}>
                <label style={{ color: "#9ca3af", fontSize: "12px", display: "block", marginBottom: "4px" }}>{label}</label>
                <input
                  type="password"
                  value={value}
                  onChange={(e) => setter(e.target.value)}
                  placeholder={placeholder}
                  style={{ width: "100%", background: "#0d1117", border: "1px solid #374151", borderRadius: "6px", padding: "8px 12px", color: "#fff", fontSize: "13px", boxSizing: "border-box" }}
                />
              </div>
            ))}
          </div>
          <div>
            <div style={{ color: "#C9962A", fontWeight: "700", fontSize: "12px", letterSpacing: "0.08em", marginBottom: "12px", textTransform: "uppercase" }}>Brand Profile</div>
            {fields.map(({ key, label }) => (
              <div key={key} style={{ marginBottom: "12px" }}>
                <label style={{ color: "#9ca3af", fontSize: "12px", display: "block", marginBottom: "4px" }}>{label}</label>
                <input
                  value={form[key] || ""}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  style={{ width: "100%", background: "#0d1117", border: "1px solid #374151", borderRadius: "6px", padding: "8px 12px", color: "#fff", fontSize: "13px", boxSizing: "border-box" }}
                />
              </div>
            ))}
            <div style={{ marginBottom: "12px" }}>
              <label style={{ color: "#9ca3af", fontSize: "12px", display: "block", marginBottom: "4px" }}>Services (comma-separated)</label>
              <input
                value={form.services?.join(", ") || ""}
                onChange={(e) => setForm({ ...form, services: e.target.value.split(",").map(s => s.trim()) })}
                style={{ width: "100%", background: "#0d1117", border: "1px solid #374151", borderRadius: "6px", padding: "8px 12px", color: "#fff", fontSize: "13px", boxSizing: "border-box" }}
              />
            </div>
          </div>
        </div>
        <div style={{ padding: "16px 20px", borderTop: "1px solid #1f2937" }}>
          <button
            onClick={handleSave}
            style={{ width: "100%", background: "#C9962A", color: "#0A0E1A", border: "none", borderRadius: "8px", padding: "12px", fontWeight: "700", fontSize: "14px", cursor: "pointer" }}
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}

function GHLWalkthrough({ pages, onClose }) {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "Step 1 — Create Your Funnel in GHL",
      content: `In GoHighLevel:\n1. Click "Sites" in the left sidebar\n2. Click "Funnels"\n3. Click the blue "+ New Funnel" button\n4. Name it after your campaign (e.g. "Botox Spring Offer")\n5. Click "Create Funnel"\n\n✅ You now have a blank funnel with two default steps.`,
    },
    {
      title: "Step 2 — Set Up Landing Page (Step 1)",
      content: `In your new funnel:\n1. Click "Step 1" — rename it to "Landing Page"\n2. Set the URL slug to your campaign name (e.g. "botox-spring")\n3. Click "Edit Page" to open the visual editor\n4. Start building section by section using your Landing Page spec above\n\n💡 Tip: Delete any placeholder sections that came with the template first.`,
    },
    {
      title: "Step 3 — Add Your Opt-In Form",
      content: `In the landing page editor:\n1. Find the section where your form goes (usually the hero)\n2. Click the form element or drag a new "Form" element from the left panel\n3. Click the form to edit it\n4. Set fields to: First Name + Phone Number only\n5. Set the form button text to match your CTA copy from the spec\n6. Under form settings → set "On Submit" to redirect to your thank you page URL`,
    },
    {
      title: "Step 4 — Set Up Thank You Page (Step 2)",
      content: `Back in your funnel:\n1. Click "+ Add New Step"\n2. Name it "Thank You Page"\n3. Set the URL slug to "[your-slug]-ty" (e.g. "botox-spring-ty")\n4. Click "Edit Page"\n5. Build this page section by section using your Thank You Page spec above\n\n💡 This page is warmer and more personal — the prospect just said yes to something.`,
    },
    {
      title: "Step 5 — Connect the Redirect",
      content: `Go back to your Landing Page:\n1. Click your form element\n2. Under "On Submit Action" → select "Redirect to URL"\n3. Paste your Thank You Page URL (e.g. yourwebsite.com/botox-spring-ty)\n\nAlternatively in funnel settings:\n→ Step 1 settings → "Next Step" → select Step 2 (Thank You Page)`,
    },
    {
      title: "Step 6 — Final Checks Before Going Live",
      content: `Before publishing:\n\n☐ Preview both pages on MOBILE — pinch and zoom to check layout\n☐ Submit a test form — confirm you receive the lead in GHL\n☐ Confirm the thank you page loads after form submission\n☐ Check that your spa name, offer, and phone number are correct\n☐ Preview on desktop as well\n\nWhen everything looks good:\n→ Click "Publish" on both pages\n✅ Your campaign is live!`,
    },
  ];

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.9)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "20px" }}>
      <div style={{ background: "#111827", border: "1px solid #C9962A", borderRadius: "12px", width: "100%", maxWidth: "560px", overflow: "hidden" }}>
        <div style={{ padding: "18px 20px", borderBottom: "1px solid #1f2937", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ color: "#C9962A", fontWeight: "700" }}>🗺️ GHL Build Walkthrough</span>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#6b7280", cursor: "pointer", fontSize: "20px" }}>×</button>
        </div>
        <div style={{ padding: "24px" }}>
          <div style={{ color: "#C9962A", fontWeight: "700", fontSize: "14px", marginBottom: "12px" }}>{steps[step].title}</div>
          <div style={{ color: "#d1d5db", fontSize: "13px", lineHeight: "1.8", whiteSpace: "pre-wrap", background: "#0d1117", padding: "16px", borderRadius: "8px", minHeight: "160px" }}>
            {steps[step].content}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "20px" }}>
            <button
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
              style={{ background: "transparent", border: "1px solid #374151", color: step === 0 ? "#374151" : "#9ca3af", padding: "8px 16px", borderRadius: "6px", cursor: step === 0 ? "default" : "pointer", fontSize: "13px" }}
            >
              ← Previous
            </button>
            <span style={{ color: "#6b7280", fontSize: "12px" }}>{step + 1} of {steps.length}</span>
            {step < steps.length - 1 ? (
              <button
                onClick={() => setStep(step + 1)}
                style={{ background: "#C9962A", color: "#0A0E1A", border: "none", padding: "8px 16px", borderRadius: "6px", cursor: "pointer", fontWeight: "700", fontSize: "13px" }}
              >
                Next Step →
              </button>
            ) : (
              <button
                onClick={onClose}
                style={{ background: "#16a34a", color: "#fff", border: "none", padding: "8px 16px", borderRadius: "6px", cursor: "pointer", fontWeight: "700", fontSize: "13px" }}
              >
                ✅ Done!
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LarryAgent() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: `Welcome! I'm Larry, your Landing Page Builder. 👋\n\nI build matched landing page + thank you page pairs for every campaign — directly inside your GoHighLevel account.\n\nClick a page type below to get started, or ask me anything about med spa landing pages, conversion copy, or GHL setup.`,
      pages: null,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showWalkthrough, setShowWalkthrough] = useState(false);
  const [brandProfile, setBrandProfile] = useState(() => {
    const saved = localStorage.getItem("larry_brand_profile");
    return saved ? JSON.parse(saved) : defaultBrandProfile;
  });
  const [lastPages, setLastPages] = useState(null);
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem("larry_history");
    return saved ? JSON.parse(saved) : [];
  });
  const [showHistory, setShowHistory] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const apiKey = localStorage.getItem("larry_claude_key") || import.meta.env?.VITE_CLAUDE_API_KEY || "";

  const sendMessage = async (userText) => {
    if (!userText.trim()) return;
    if (!apiKey) {
      setMessages((prev) => [...prev, { role: "user", text: userText }, { role: "assistant", text: "⚠️ No Claude API key found. Please open Settings (⚙️) and enter your Claude API key to get started.", pages: null }]);
      return;
    }

    const newMessages = [...messages, { role: "user", text: userText, pages: null }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    const apiMessages = newMessages
      .filter((m) => m.role === "user" || m.role === "assistant")
      .map((m) => ({ role: m.role, content: m.text }));

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 4000,
          system: buildSystemPrompt(brandProfile),
          messages: apiMessages,
        }),
      });

      const data = await response.json();
      const rawText = data.content?.map((b) => b.text || "").join("") || "I had trouble generating a response. Please try again.";
      const pages = parsePagesFromResponse(rawText);

      let displayText = rawText;
      if (pages) {
        displayText = rawText.replace(/---LANDING PAGE START---[\s\S]*?---LANDING PAGE END---/, "").replace(/---THANK YOU PAGE START---[\s\S]*?---THANK YOU PAGE END---/, "").trim();
        if (!displayText) displayText = "Here are your two pages — ready to load into GoHighLevel. Copy the specs section by section, or click the walkthrough button to get guided step by step.";
        setLastPages(pages);

        const historyEntry = {
          id: Date.now(),
          date: new Date().toLocaleDateString(),
          campaign: userText.slice(0, 60),
          landingPage: pages.landingPage,
          thankYouPage: pages.thankYouPage,
        };
        const newHistory = [historyEntry, ...history].slice(0, 20);
        setHistory(newHistory);
        localStorage.setItem("larry_history", JSON.stringify(newHistory));
      }

      setMessages((prev) => [...prev, { role: "assistant", text: displayText, pages }]);
    } catch (err) {
      setMessages((prev) => [...prev, { role: "assistant", text: `⚠️ Something went wrong: ${err.message}. Check your API key in Settings and try again.`, pages: null }]);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickButton = (pageType) => {
    const prompts = {
      "book-a-call": `Build me a Book a Call page pair for ${brandProfile.spaName}. Service: ${brandProfile.primaryService}. Audience: ${brandProfile.targetClient}. Active offer: ${brandProfile.activeOffer}.`,
      "lead-capture": `Build me a Lead Capture page pair for ${brandProfile.spaName}. We want to offer a free guide or checklist about ${brandProfile.primaryService} to attract ideal clients. Audience: ${brandProfile.targetClient}.`,
      "promo-offer": `Build me a Promotional Offer page pair for ${brandProfile.spaName}. Offer: ${brandProfile.activeOffer}. Service: ${brandProfile.primaryService}. Audience: ${brandProfile.targetClient}.`,
      "consultation": `Build me a Free Consultation page pair for ${brandProfile.spaName}. Service: ${brandProfile.primaryService}. Audience: ${brandProfile.targetClient}. Position the consultation as low-commitment and low-risk.`,
      "service-interest": `Build me a Service Interest page pair for ${brandProfile.spaName}. Feature service: ${brandProfile.primaryService}. Audience: ${brandProfile.targetClient}. Capture interest leads who want to know more.`,
    };
    sendMessage(prompts[pageType]);
  };

  const saveBrandProfile = (profile) => {
    setBrandProfile(profile);
    localStorage.setItem("larry_brand_profile", JSON.stringify(profile));
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0A0E1A", color: "#fff", fontFamily: "'Inter', -apple-system, sans-serif", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <div style={{ background: "#0d1321", borderBottom: "1px solid #1a2235", padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 100 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "22px" }}>🏗️</span>
            <div>
              <div style={{ color: "#fff", fontWeight: "800", fontSize: "16px", letterSpacing: "0.05em" }}>
                SPA GENIE <span style={{ color: "#C9962A" }}>AI Operating System</span>
              </div>
              <div style={{ color: "#C9962A", fontSize: "11px", fontWeight: "600", letterSpacing: "0.08em" }}>
                LARRY — YOUR LANDING PAGE BUILDER
              </div>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <button
            onClick={() => setShowHistory(!showHistory)}
            style={{ background: showHistory ? "#1a2235" : "transparent", border: "1px solid #1a2235", color: "#9ca3af", padding: "7px 12px", borderRadius: "6px", cursor: "pointer", fontSize: "12px" }}
          >
            📋 History
          </button>
          <button
            onClick={() => setShowSettings(true)}
            style={{ background: "transparent", border: "1px solid #1a2235", color: "#9ca3af", padding: "7px 12px", borderRadius: "6px", cursor: "pointer", fontSize: "16px" }}
          >
            ⚙️
          </button>
        </div>
      </div>

      {/* Quick Buttons */}
      <div style={{ padding: "14px 16px 0", display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center", background: "#0d1321", borderBottom: "1px solid #1a2235" }}>
        {PAGE_TYPES.map((pt) => (
          <button
            key={pt.id}
            onClick={() => handleQuickButton(pt.id)}
            disabled={loading}
            style={{
              background: "transparent",
              border: "1px solid #C9962A",
              color: "#C9962A",
              padding: "8px 14px",
              borderRadius: "20px",
              cursor: loading ? "default" : "pointer",
              fontSize: "12px",
              fontWeight: "600",
              marginBottom: "10px",
              opacity: loading ? 0.5 : 1,
              transition: "all 0.15s",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => { if (!loading) { e.target.style.background = "#C9962A"; e.target.style.color = "#0A0E1A"; } }}
            onMouseLeave={(e) => { e.target.style.background = "transparent"; e.target.style.color = "#C9962A"; }}
          >
            {pt.icon} {pt.label}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* History Panel */}
        {showHistory && (
          <div style={{ width: "260px", background: "#0d1321", borderRight: "1px solid #1a2235", overflowY: "auto", padding: "16px", flexShrink: 0 }}>
            <div style={{ color: "#C9962A", fontWeight: "700", fontSize: "12px", letterSpacing: "0.08em", marginBottom: "12px", textTransform: "uppercase" }}>Build History</div>
            {history.length === 0 && <div style={{ color: "#6b7280", fontSize: "12px" }}>No builds yet. Create your first page pair above.</div>}
            {history.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  setLastPages({ landingPage: item.landingPage, thankYouPage: item.thankYouPage });
                  setMessages((prev) => [...prev, { role: "assistant", text: `Loaded previous build: "${item.campaign}"`, pages: { landingPage: item.landingPage, thankYouPage: item.thankYouPage } }]);
                  setShowHistory(false);
                }}
                style={{ background: "#111827", border: "1px solid #1f2937", borderRadius: "6px", padding: "10px", marginBottom: "8px", cursor: "pointer" }}
              >
                <div style={{ color: "#d1d5db", fontSize: "12px", fontWeight: "600", marginBottom: "3px" }}>{item.campaign.slice(0, 45)}...</div>
                <div style={{ color: "#6b7280", fontSize: "11px" }}>{item.date}</div>
              </div>
            ))}
          </div>
        )}

        {/* Chat Area */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div style={{ flex: 1, overflowY: "auto", padding: "20px 16px" }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ marginBottom: "20px", display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
                {msg.role === "assistant" ? (
                  <div style={{ maxWidth: "100%", width: "100%" }}>
                    <div
                      style={{
                        background: "#111827",
                        borderLeft: "3px solid #C9962A",
                        borderRadius: "0 10px 10px 10px",
                        padding: "14px 16px",
                        color: "#d1d5db",
                        fontSize: "14px",
                        lineHeight: "1.7",
                        whiteSpace: "pre-wrap",
                        marginBottom: msg.pages ? "14px" : "0",
                      }}
                    >
                      {msg.text}
                    </div>
                    {msg.pages && (
                      <div>
                        <PageCard
                          title={`LANDING PAGE — ${msg.pages.landingPage.split("\n")[0]}`}
                          content={msg.pages.landingPage}
                          borderColor="#C9962A"
                          bgAccent="rgba(201,150,42,0.08)"
                        />
                        <PageCard
                          title={`THANK YOU PAGE — ${msg.pages.thankYouPage.split("\n")[0]}`}
                          content={msg.pages.thankYouPage}
                          borderColor="#3b82f6"
                          bgAccent="rgba(59,130,246,0.08)"
                        />
                        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "4px" }}>
                          <button
                            onClick={() => setShowWalkthrough(true)}
                            style={{ background: "#C9962A", color: "#0A0E1A", border: "none", padding: "10px 18px", borderRadius: "8px", cursor: "pointer", fontWeight: "700", fontSize: "13px" }}
                          >
                            🗺️ Walk Me Through Building in GHL
                          </button>
                          <button
                            onClick={() => sendMessage("Write the SMS and email follow-up sequence that fires when someone opts in from this campaign.")}
                            style={{ background: "transparent", border: "1px solid #C9962A", color: "#C9962A", padding: "10px 18px", borderRadius: "8px", cursor: "pointer", fontWeight: "600", fontSize: "13px" }}
                          >
                            ✉️ Build Follow-Up Sequence
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div
                    style={{
                      background: "#1a2a4a",
                      borderRadius: "10px 10px 0 10px",
                      padding: "10px 14px",
                      color: "#e2e8f0",
                      fontSize: "14px",
                      maxWidth: "70%",
                      lineHeight: "1.5",
                    }}
                  >
                    {msg.text}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "14px 16px", background: "#111827", borderLeft: "3px solid #C9962A", borderRadius: "0 10px 10px 10px", maxWidth: "300px" }}>
                <div style={{ display: "flex", gap: "4px" }}>
                  {[0, 1, 2].map((dot) => (
                    <div key={dot} style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#C9962A", animation: "pulse 1.2s infinite", animationDelay: `${dot * 0.2}s` }} />
                  ))}
                </div>
                <span style={{ color: "#9ca3af", fontSize: "13px" }}>Larry is building your pages...</span>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div style={{ padding: "14px 16px", borderTop: "1px solid #1a2235", background: "#0d1321" }}>
            <div style={{ display: "flex", gap: "10px", alignItems: "flex-end" }}>
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(input); } }}
                placeholder="Ask Larry anything, or describe the page pair you need..."
                disabled={loading}
                rows={2}
                style={{
                  flex: 1,
                  background: "#111827",
                  border: "1px solid #1f2937",
                  borderRadius: "8px",
                  padding: "10px 14px",
                  color: "#fff",
                  fontSize: "14px",
                  resize: "none",
                  outline: "none",
                  lineHeight: "1.5",
                  fontFamily: "inherit",
                }}
              />
              <button
                onClick={() => sendMessage(input)}
                disabled={loading || !input.trim()}
                style={{
                  background: loading || !input.trim() ? "#1f2937" : "#C9962A",
                  color: loading || !input.trim() ? "#6b7280" : "#0A0E1A",
                  border: "none",
                  borderRadius: "8px",
                  padding: "10px 18px",
                  cursor: loading || !input.trim() ? "default" : "pointer",
                  fontWeight: "700",
                  fontSize: "14px",
                  transition: "all 0.15s",
                  flexShrink: 0,
                }}
              >
                Send
              </button>
            </div>
            <div style={{ color: "#4b5563", fontSize: "11px", marginTop: "6px", textAlign: "center" }}>
              Press Enter to send · Shift+Enter for new line
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ textAlign: "center", padding: "10px", borderTop: "1px solid #1a2235", color: "#374151", fontSize: "11px" }}>
        Powered by Spa Genie AI
      </div>

      {/* Modals */}
      {showSettings && <SettingsModal profile={brandProfile} onSave={saveBrandProfile} onClose={() => setShowSettings(false)} />}
      {showWalkthrough && <GHLWalkthrough pages={lastPages} onClose={() => setShowWalkthrough(false)} />}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0d1117; }
        ::-webkit-scrollbar-thumb { background: #374151; border-radius: 3px; }
      `}</style>
    </div>
  );
}
