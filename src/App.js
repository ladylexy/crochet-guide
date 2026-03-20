import { useState } from "react";

const stitches = [
  {
    id: "slip-knot",
    name: "Slip Knot",
    emoji: "🪢",
    difficulty: "Start Here",
    color: "#F4A261",
    bgColor: "#FFF3E8",
    description: "The very first step — this is how every project begins!",
    steps: [
      "Make a loop with your yarn, crossing the tail end behind the working yarn",
      "Pull the working yarn through the loop to create a new loop",
      "Tighten gently by pulling both ends — it should slide but not slip off",
      "Place the loop on your hook. You're ready to go! 🎉",
    ],
    tip: "The loop should be snug but still slide easily along the hook.",
    abbrev: "—",
  },
  {
    id: "chain",
    name: "Chain Stitch",
    emoji: "⛓️",
    difficulty: "Beginner",
    color: "#E76F51",
    bgColor: "#FEF0EC",
    description: "The foundation of almost every crochet project — like casting on in knitting.",
    steps: [
      "Start with a slip knot on your hook",
      "Wrap yarn over the hook from back to front (yarn over / YO)",
      "Pull the yarn through the loop on your hook",
      "One chain made! Repeat steps 2–3 for more chains",
    ],
    tip: "Try to keep all chains the same size — consistent tension is key!",
    abbrev: "ch",
  },
  {
    id: "slip-stitch",
    name: "Slip Stitch",
    emoji: "🔗",
    difficulty: "Beginner",
    color: "#2A9D8F",
    bgColor: "#E8F7F5",
    description: "The flattest stitch — great for joining rounds or moving yarn without adding height.",
    steps: [
      "Insert hook into the stitch",
      "Yarn over (wrap yarn over hook)",
      "Pull yarn through BOTH the stitch AND the loop on your hook in one motion",
      "That's it — one slip stitch done!",
    ],
    tip: "Slip stitches are almost invisible — perfect for seamless joins.",
    abbrev: "sl st",
  },
  {
    id: "single-crochet",
    name: "Single Crochet",
    emoji: "✕",
    difficulty: "Beginner",
    color: "#E9C46A",
    bgColor: "#FEF8E7",
    description: "The workhorse stitch! Short, tight, and perfect for amigurumi like Woobles.",
    steps: [
      "Insert hook into the stitch",
      "Yarn over and pull up a loop (2 loops on hook)",
      "Yarn over again",
      "Pull through BOTH loops on hook — done! 🎊",
    ],
    tip: "Woobles uses single crochet for almost everything. Master this first!",
    abbrev: "sc",
  },
  {
    id: "half-double",
    name: "Half Double Crochet",
    emoji: "↑",
    difficulty: "Easy",
    color: "#6A8EAE",
    bgColor: "#EBF2F8",
    description: "Taller than single crochet with a lovely soft drape — great for hats and blankets.",
    steps: [
      "Yarn over FIRST, then insert hook into stitch",
      "Yarn over and pull up a loop (3 loops on hook)",
      "Yarn over one more time",
      "Pull through ALL 3 loops at once",
    ],
    tip: "That extra yarn over before inserting creates the signature 'third loop' on the back.",
    abbrev: "hdc",
  },
  {
    id: "double-crochet",
    name: "Double Crochet",
    emoji: "↑↑",
    difficulty: "Easy",
    color: "#9B5DE5",
    bgColor: "#F3ECF9",
    description: "Twice the height of single crochet — creates open, flowy fabric fast!",
    steps: [
      "Yarn over, then insert hook into stitch",
      "Yarn over and pull up a loop (3 loops on hook)",
      "Yarn over and pull through first 2 loops (2 loops remain)",
      "Yarn over again and pull through last 2 loops — done!",
    ],
    tip: "Double crochet works up SO fast — great for big projects like blankets.",
    abbrev: "dc",
  },
  {
    id: "magic-ring",
    name: "Magic Ring",
    emoji: "🪄",
    difficulty: "Takes Practice",
    color: "#F72585",
    bgColor: "#FEE8F2",
    description: "The secret to starting amigurumi with a tight center — Woobles' signature start!",
    steps: [
      "Wrap yarn twice around two fingers to make a ring",
      "Insert hook through ring, yarn over, pull up a loop",
      "Chain 1 (doesn't count as stitch) to secure",
      "Work your first round of sc into the ring, then pull the tail to close tight",
    ],
    tip: "Can't get it? Use a simple chain-2 loop instead — it works great too!",
    abbrev: "MR",
  },
  {
    id: "increase",
    name: "Increase (inc)",
    emoji: "📈",
    difficulty: "Beginner",
    color: "#43AA8B",
    bgColor: "#E8F6F2",
    description: "How you make your crochet piece wider — two stitches in one spot!",
    steps: [
      "Work a single crochet into the stitch as normal",
      "Work a SECOND single crochet into the SAME stitch",
      "You've added one extra stitch — your piece will spread outward",
    ],
    tip: "Used to shape the body curves of all those cute Woobles animals!",
    abbrev: "inc",
  },
  {
    id: "decrease",
    name: "Invisible Decrease (dec)",
    emoji: "📉",
    difficulty: "Beginner",
    color: "#F4845F",
    bgColor: "#FEF0EA",
    description: "How you make your piece narrower — combines two stitches into one.",
    steps: [
      "Insert hook through the FRONT LOOP ONLY of the next stitch",
      "Insert hook through the FRONT LOOP ONLY of the stitch after that",
      "Yarn over and pull through both front loops (2 loops on hook)",
      "Yarn over and pull through both remaining loops",
    ],
    tip: "The 'invisible' technique leaves no gap — much neater than a standard decrease!",
    abbrev: "dec",
  },
];

const difficultyColor = {
  "Start Here": "#6EBF8B",
  Beginner: "#4A90D9",
  Easy: "#9B5DE5",
  "Takes Practice": "#F4845F",
};

export default function CrochetGuide() {
  const [active, setActive] = useState(null);
  const [filter, setFilter] = useState("All");

  const levels = ["All", "Start Here", "Beginner", "Easy", "Takes Practice"];
  const filtered = filter === "All" ? stitches : stitches.filter((s) => s.difficulty === filter);

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: "#FEFAF5", minHeight: "100vh" }}>
      <div style={{ background: "linear-gradient(135deg, #F4A261 0%, #E76F51 50%, #F72585 100%)", padding: "48px 24px 36px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.1, backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
        <div style={{ fontSize: "52px", marginBottom: "8px" }}>🧶</div>
        <h1 style={{ color: "white", fontSize: "clamp(28px, 5vw, 44px)", fontWeight: "900", margin: "0 0 8px", letterSpacing: "-1px", textShadow: "0 2px 10px rgba(0,0,0,0.2)" }}>Learn to Crochet</h1>
        <p style={{ color: "rgba(255,255,255,0.9)", fontSize: "clamp(14px, 2.5vw, 18px)", margin: "0 0 4px", fontStyle: "italic" }}>A beginner's visual stitch guide</p>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "13px", margin: 0 }}>Inspired by Woobles-style amigurumi 🐻</p>
      </div>

      <div style={{ background: "#FFF8EE", borderBottom: "2px dashed #F4A261", padding: "16px 24px", textAlign: "center" }}>
        <p style={{ margin: 0, fontSize: "14px", color: "#7A5C3A", maxWidth: "600px", marginInline: "auto", lineHeight: 1.6 }}>
          <strong>👆 Tap any stitch card</strong> to see step-by-step instructions! Start with the <span style={{ color: "#6EBF8B", fontWeight: "bold" }}>Slip Knot</span> and work your way down.
        </p>
      </div>

      <div style={{ padding: "20px 24px 8px", display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center" }}>
        {levels.map((lvl) => (
          <button key={lvl} onClick={() => setFilter(lvl)} style={{ padding: "7px 16px", borderRadius: "999px", border: "2px solid", borderColor: filter === lvl ? (difficultyColor[lvl] || "#E76F51") : "#DDD", background: filter === lvl ? (difficultyColor[lvl] || "#E76F51") : "white", color: filter === lvl ? "white" : "#888", fontWeight: "700", fontSize: "12px", cursor: "pointer", transition: "all 0.2s", fontFamily: "inherit" }}>
            {lvl}
          </button>
        ))}
      </div>

      <div style={{ padding: "16px 20px 40px", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px", maxWidth: "1100px", marginInline: "auto" }}>
        {filtered.map((stitch) => (
          <div key={stitch.id} onClick={() => setActive(active === stitch.id ? null : stitch.id)} style={{ background: active === stitch.id ? stitch.bgColor : "white", border: `2.5px solid ${active === stitch.id ? stitch.color : "#EEE"}`, borderRadius: "20px", padding: "20px", cursor: "pointer", transition: "all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)", transform: active === stitch.id ? "scale(1.02)" : "scale(1)", boxShadow: active === stitch.id ? `0 8px 30px ${stitch.color}44` : "0 2px 8px rgba(0,0,0,0.06)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
              <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: stitch.bgColor, border: `2px solid ${stitch.color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "26px", flexShrink: 0 }}>
                {stitch.emoji}
              </div>
              <div style={{ flex: 1 }}>
                <h2 style={{ margin: "0 0 4px", fontSize: "17px", fontWeight: "800", color: "#2D1B0E" }}>{stitch.name}</h2>
                <div style={{ display: "flex", gap: "6px" }}>
                  <span style={{ background: difficultyColor[stitch.difficulty] || "#888", color: "white", fontSize: "10px", fontWeight: "700", padding: "2px 8px", borderRadius: "999px", fontFamily: "system-ui" }}>{stitch.difficulty}</span>
                  <span style={{ background: "#F3ECE4", color: "#8B6347", fontSize: "11px", fontWeight: "700", padding: "2px 8px", borderRadius: "999px", fontFamily: "monospace" }}>{stitch.abbrev}</span>
                </div>
              </div>
            </div>
            <p style={{ margin: "0 0 8px", fontSize: "13.5px", color: "#5A4A3A", lineHeight: 1.55 }}>{stitch.description}</p>
            {active === stitch.id && (
              <div style={{ marginTop: "16px", borderTop: `2px dashed ${stitch.color}66`, paddingTop: "16px" }}>
                <h3 style={{ margin: "0 0 10px", fontSize: "13px", fontWeight: "800", color: stitch.color, textTransform: "uppercase", letterSpacing: "1px", fontFamily: "system-ui" }}>Step by Step</h3>
                <ol style={{ margin: "0 0 16px", paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  {stitch.steps.map((step, i) => (
                    <li key={i} style={{ fontSize: "13.5px", color: "#3A2A1A", lineHeight: 1.55 }}>{step}</li>
                  ))}
                </ol>
                <div style={{ background: "white", border: `1.5px solid ${stitch.color}55`, borderRadius: "12px", padding: "12px 14px", display: "flex", gap: "8px" }}>
                  <span style={{ fontSize: "16px" }}>💡</span>
                  <p style={{ margin: 0, fontSize: "12.5px", color: "#5A4535", lineHeight: 1.55, fontStyle: "italic" }}><strong>Pro tip:</strong> {stitch.tip}</p>
                </div>
              </div>
            )}
            <div style={{ marginTop: "12px", textAlign: "center", fontSize: "11.5px", color: stitch.color, fontWeight: "700", fontFamily: "system-ui" }}>
              {active === stitch.id ? "▲ Tap to collapse" : "▼ Tap for instructions"}
            </div>
          </div>
        ))}
      </div>

      <div style={{ background: "linear-gradient(135deg, #F4A261, #E76F51)", padding: "28px 24px", textAlign: "center" }}>
        <div style={{ fontSize: "28px", marginBottom: "8px" }}>🧸</div>
        <p style={{ color: "white", fontWeight: "800", fontSize: "16px", margin: "0 0 6px" }}>Ready to make your first Woobles-style critter?</p>
        <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "13px", margin: 0, fontStyle: "italic" }}>Master sc + inc + dec and you can make almost anything! 🐙🐻🦊</p>
      </div>
    </div>
  );
}
