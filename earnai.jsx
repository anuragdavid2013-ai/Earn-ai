import { useState, useEffect } from "react";

const TOOLS = [
  {
    id: "ideas",
    emoji: "💡",
    label: "Earning Ideas",
    desc: "Personalized ways to make money",
    color: "#f59e0b",
    bg: "#fef3c7",
  },
  {
    id: "youtube",
    emoji: "▶️",
    label: "YouTube Script",
    desc: "Ready-to-film video scripts",
    color: "#ef4444",
    bg: "#fee2e2",
  },
  {
    id: "instagram",
    emoji: "📸",
    label: "Reels Caption",
    desc: "Viral Instagram & Reels captions",
    color: "#ec4899",
    bg: "#fce7f3",
  },
  {
    id: "affiliate",
    emoji: "🔗",
    label: "Affiliate Ideas",
    desc: "Products to promote & earn",
    color: "#8b5cf6",
    bg: "#ede9fe",
  },
  {
    id: "guide",
    emoji: "📚",
    label: "Step-by-Step Guide",
    desc: "Simple action plan to start earning",
    color: "#10b981",
    bg: "#d1fae5",
  },
];

const SKILLS = ["Writing", "Gaming", "Drawing / Art", "Coding", "Video Editing", "Photography", "Teaching / Tutoring", "Social Media", "Music", "Cooking", "Fitness", "Design", "Translation", "No specific skill"];

const buildPrompt = (tool, inputs) => {
  const { skill, niche, topic, platform } = inputs;
  switch (tool) {
    case "ideas":
      return `You are a friendly online earning coach for teenagers and beginners. The user's skill is: "${skill || "no specific skill"}". Suggest 8 realistic, beginner-friendly ways to earn money online using this skill. For each idea include: 💰 Method name, 📖 Simple 1-sentence explanation, 🚀 How to get started (2 steps max), 💵 Realistic earning range per month for beginners. Keep it encouraging, simple, and motivating. No jargon.`;
    case "youtube":
      return `You are a YouTube coach for teen creators. Write a complete, fun YouTube video script on the topic: "${topic || "How to earn money online as a teenager"}". Niche: ${niche || "online earning"}. Include: 🎬 Hook (first 10 seconds to grab attention), intro, 4-5 main points with simple explanations, and an outro with a subscribe CTA. Use simple language a 15-year-old can understand. Add energy and personality!`;
    case "instagram":
      return `You are a social media expert for teen creators. Write 5 different viral Instagram/Reels captions for content about: "${topic || "earning money online"}". Each caption should have: a punchy first line, story or value, relevant emojis, and 15-20 hashtags. Make them feel real, relatable, and not salesy. Vary the tone: one motivational, one funny, one educational, one story-based, one question-based.`;
    case "affiliate":
      return `You are an affiliate marketing mentor for beginners. The user's niche/interest is: "${niche || "general"}". Suggest 8 beginner-friendly affiliate marketing ideas. For each include: 🏷️ Product/program name, 💡 Why it's great for beginners, 📣 How to promote it (platform + content idea), 💵 Commission rate or earning potential. Also include 3 beginner tips for affiliate marketing success. Keep it simple and actionable.`;
    case "guide":
      return `You are a friendly mentor helping a teenager earn their first money online. Create a simple step-by-step guide for someone with "${skill || "no specific skill"}" to start earning online. Make it a 7-day action plan with daily tasks. Format:\n📅 Day 1: [Task]\n📅 Day 2: [Task]\n...etc\nAfter the plan, add 3 motivational tips and common beginner mistakes to avoid. Keep language super simple — like talking to a 14-year-old friend.`;
    default:
      return "";
  }
};

export default function EarnAI() {
  const [activeTool, setActiveTool] = useState("ideas");
  const [inputs, setInputs] = useState({ skill: "", niche: "", topic: "", platform: "" });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const tool = TOOLS.find((t) => t.id === activeTool);

  const generate = async () => {
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: buildPrompt(activeTool, inputs) }],
        }),
      });
      const data = await res.json();
      setOutput(data.content?.map((b) => b.text || "").join("") || "Something went wrong. Please try again!");
    } catch {
      setOutput("⚠️ Connection error. Please try again.");
    }
    setLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderInputs = () => {
    const inputStyle = {
      width: "100%", padding: "12px 16px", borderRadius: 12,
      border: `2px solid ${tool.color}33`, background: "#fff",
      fontSize: 15, color: "#1e293b", outline: "none",
      fontFamily: "inherit", transition: "border-color 0.2s",
    };
    const labelStyle = { fontSize: 13, fontWeight: 700, color: "#64748b", marginBottom: 6, display: "block", letterSpacing: "0.03em" };

    switch (activeTool) {
      case "ideas":
      case "guide":
        return (
          <div>
            <label style={labelStyle}>🧠 What's your skill or interest?</label>
            <select style={inputStyle} value={inputs.skill} onChange={(e) => setInputs({ ...inputs, skill: e.target.value })}>
              <option value="">Choose a skill...</option>
              {SKILLS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        );
      case "youtube":
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <label style={labelStyle}>🎬 Video Topic</label>
              <input style={inputStyle} placeholder="e.g. How I made ₹5000 online as a student..." value={inputs.topic} onChange={(e) => setInputs({ ...inputs, topic: e.target.value })} />
            </div>
            <div>
              <label style={labelStyle}>📂 Your Niche</label>
              <input style={inputStyle} placeholder="e.g. Finance, Gaming, Study tips..." value={inputs.niche} onChange={(e) => setInputs({ ...inputs, niche: e.target.value })} />
            </div>
          </div>
        );
      case "instagram":
        return (
          <div>
            <label style={labelStyle}>📱 What's your Reel / post about?</label>
            <input style={inputStyle} placeholder="e.g. My first freelancing payment story..." value={inputs.topic} onChange={(e) => setInputs({ ...inputs, topic: e.target.value })} />
          </div>
        );
      case "affiliate":
        return (
          <div>
            <label style={labelStyle}>🎯 Your niche or interest</label>
            <input style={inputStyle} placeholder="e.g. Tech gadgets, Beauty, Gaming, Finance..." value={inputs.niche} onChange={(e) => setInputs({ ...inputs, niche: e.target.value })} />
          </div>
        );
    }
  };

  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', 'Nunito', sans-serif", background: "#f8fafc", minHeight: "100vh", color: "#1e293b" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes shimmer { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes popIn { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        .tool-card { transition: all 0.2s; cursor: pointer; }
        .tool-card:hover { transform: translateY(-3px); }
        .gen-btn:hover:not(:disabled) { filter: brightness(1.08); transform: translateY(-1px); }
        .gen-btn:active:not(:disabled) { transform: translateY(0); }
      `}</style>

      {/* Top bar */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e2e8f0", padding: "16px 20px", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, #f59e0b, #10b981)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>💸</div>
        <div>
          <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 20, letterSpacing: "-0.02em", color: "#0f172a" }}>EarnAI</div>
          <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600 }}>Your AI money-making assistant</div>
        </div>
        <div style={{ marginLeft: "auto", background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 20, padding: "4px 12px", fontSize: 12, color: "#16a34a", fontWeight: 700 }}>✨ Free to use</div>
      </div>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "24px 16px" }}>

        {/* Hero */}
        <div style={{ textAlign: "center", marginBottom: 32, animation: mounted ? "fadeUp 0.5s ease" : "none" }}>
          <div style={{ display: "inline-block", background: "#fef3c7", border: "1px solid #fde68a", borderRadius: 20, padding: "5px 16px", fontSize: 13, color: "#b45309", fontWeight: 700, marginBottom: 14 }}>
            🚀 Start Earning Online — No Experience Needed
          </div>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(26px, 5vw, 38px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.2, color: "#0f172a" }}>
            Turn your skills into<br />
            <span style={{ background: "linear-gradient(90deg, #f59e0b, #10b981)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>real income 💰</span>
          </h1>
          <p style={{ marginTop: 12, color: "#64748b", fontSize: 15, lineHeight: 1.6 }}>
            Pick a tool below, enter your details, and let AI do the hard work for you.
          </p>
        </div>

        {/* Tool Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10, marginBottom: 24 }}>
          {TOOLS.map((t, i) => (
            <div
              key={t.id}
              className="tool-card"
              onClick={() => { setActiveTool(t.id); setOutput(""); }}
              style={{
                background: activeTool === t.id ? t.bg : "#fff",
                border: `2px solid ${activeTool === t.id ? t.color : "#e2e8f0"}`,
                borderRadius: 16, padding: "16px",
                boxShadow: activeTool === t.id ? `0 4px 20px ${t.color}33` : "0 1px 3px rgba(0,0,0,0.05)",
                animation: mounted ? `fadeUp 0.4s ease ${i * 0.07}s both` : "none",
                gridColumn: i === 4 ? "span 2" : "auto",
              }}
            >
              <div style={{ fontSize: 24, marginBottom: 6 }}>{t.emoji}</div>
              <div style={{ fontWeight: 800, fontSize: 14, color: activeTool === t.id ? t.color : "#1e293b" }}>{t.label}</div>
              <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 3 }}>{t.desc}</div>
            </div>
          ))}
        </div>

        {/* Input Card */}
        <div style={{
          background: "#fff", borderRadius: 20, padding: "24px",
          border: `2px solid ${tool.color}44`,
          boxShadow: `0 4px 24px ${tool.color}22`,
          marginBottom: 16, animation: "popIn 0.25s ease",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <div style={{ width: 40, height: 40, background: tool.bg, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{tool.emoji}</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 16, color: "#0f172a" }}>{tool.label}</div>
              <div style={{ fontSize: 12, color: "#94a3b8" }}>{tool.desc}</div>
            </div>
          </div>

          {renderInputs()}

          <button
            className="gen-btn"
            onClick={generate}
            disabled={loading}
            style={{
              marginTop: 18, width: "100%", padding: "14px",
              borderRadius: 12, border: "none",
              background: loading ? "#e2e8f0" : `linear-gradient(135deg, ${tool.color}, ${tool.color}cc)`,
              color: loading ? "#94a3b8" : "#fff",
              fontFamily: "inherit", fontWeight: 800, fontSize: 15,
              cursor: loading ? "not-allowed" : "pointer",
              transition: "all 0.2s",
              boxShadow: loading ? "none" : `0 4px 16px ${tool.color}55`,
            }}
          >
            {loading ? (
              <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                <span style={{ width: 18, height: 18, border: "2px solid #cbd5e1", borderTopColor: tool.color, borderRadius: "50%", display: "inline-block", animation: "spin 0.7s linear infinite" }} />
                AI is thinking...
              </span>
            ) : `✨ Generate ${tool.label}`}
          </button>
        </div>

        {/* Output */}
        {output && (
          <div style={{ background: "#fff", borderRadius: 20, padding: "24px", border: "2px solid #e2e8f0", animation: "popIn 0.3s ease" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div style={{ fontWeight: 800, fontSize: 15, color: "#0f172a" }}>✅ Your AI Result</div>
              <button
                onClick={handleCopy}
                style={{ background: copied ? "#f0fdf4" : "#f8fafc", border: `1px solid ${copied ? "#bbf7d0" : "#e2e8f0"}`, borderRadius: 8, padding: "6px 14px", fontSize: 12, fontWeight: 700, color: copied ? "#16a34a" : "#64748b", cursor: "pointer", transition: "all 0.2s" }}
              >
                {copied ? "✓ Copied!" : "📋 Copy"}
              </button>
            </div>
            <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.85, fontSize: 14, color: "#334155" }}>{output}</div>
            <div style={{ marginTop: 20, padding: "14px 16px", background: "#fffbeb", borderRadius: 12, border: "1px solid #fde68a", fontSize: 13, color: "#92400e" }}>
              💡 <strong>Pro tip:</strong> Save this result and take action today. The first step is always the hardest — you got this! 🚀
            </div>
          </div>
        )}

        {/* Empty state */}
        {!output && !loading && (
          <div style={{ textAlign: "center", padding: "32px 20px", color: "#cbd5e1" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>💸</div>
            <div style={{ fontWeight: 700, fontSize: 15, color: "#94a3b8" }}>Your result will appear here</div>
            <div style={{ fontSize: 13, marginTop: 6 }}>Fill in the details above and hit Generate!</div>
          </div>
        )}

        {/* Footer */}
        <div style={{ textAlign: "center", marginTop: 40, paddingBottom: 24, color: "#cbd5e1", fontSize: 12, fontWeight: 600 }}>
          Made for teens & beginners 🌟 · EarnAI · Powered by Claude AI
        </div>
      </div>
    </div>
  );
}
