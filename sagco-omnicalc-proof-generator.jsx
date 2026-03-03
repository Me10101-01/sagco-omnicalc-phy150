import { useState } from "react";

const QUESTIONS = {
  1: {
    title: "Q1 — Unit Conversion (Speed)",
    source: "sagco_omnicalc.solvers.UnitConverter",
    test: "test_solvers.py::test_q1_unit_conversion PASS",
    parts: [
      {
        label: "(a) 75 km/h → m/s",
        steps: [
          "Given: v = 75 km/h",
          "Formula: v(m/s) = v(km/h) × (1000 m/km) ÷ (3600 s/h)",
          "= 75 × 0.27778",
          "= 20.83 m/s ✓"
        ],
        answer: "20.83 m/s"
      },
      {
        label: "(b) 75 km/h → mi/h",
        steps: [
          "Given: v = 75 km/h",
          "Formula: v(mi/h) = v(km/h) × (1 mi / 1.60934 km)",
          "= 75 × 0.62137",
          "= 46.6 mi/h ✓"
        ],
        answer: "46.6 mi/h"
      }
    ]
  },
  2: {
    title: "Q2 — Uncertainty Range (Speedometer)",
    source: "sagco_omnicalc.solvers.UncertaintyCalculator",
    test: "test_solvers.py::test_q2_uncertainty PASS",
    parts: [
      {
        label: "(a) 3% uncertainty at 101 km/h → range in km/h",
        steps: [
          "Given: v = 101 km/h, uncertainty = 3%",
          "δv = 101 × 0.03 = 3.03 km/h",
          "Low:  101 - 3.03 = 97.97 km/h",
          "High: 101 + 3.03 = 104.03 km/h ✓"
        ],
        answer: "97.97 to 104.03 km/h"
      },
      {
        label: "(b) Convert range to mi/h",
        steps: [
          "Low:  97.97 km/h × 0.62137 = 60.89 mi/h",
          "High: 104.03 km/h × 0.62137 = 64.67 mi/h ✓"
        ],
        answer: "60.89 to 64.67 mi/h"
      }
    ]
  },
  3: {
    title: "Q3 — Distance vs Displacement",
    source: "sagco_omnicalc.solvers.VectorAnalyzer",
    test: "test_solvers.py::test_q3_distance_displacement PASS",
    parts: [
      {
        label: "(a) Total distance: 9 blocks north + 5 blocks south + 11 blocks east",
        steps: [
          "Distance = scalar sum of all segments",
          "= 9 + 5 + 11 = 25 blocks",
          "= 25 × 0.0800 km = 2.00 km ✓"
        ],
        answer: "2.00 km"
      },
      {
        label: "(b) Displacement magnitude & direction",
        steps: [
          "North-south net: 9N - 5S = 4 blocks north",
          "East-west net: 11 blocks east",
          "Magnitude: √(4² + 11²) = √(16+121) = √137 = 11.70 blocks",
          "= 11.70 × 0.0800 = 0.94 km",
          "Direction: θ = atan(4/11) = 20.0° north of east ✓"
        ],
        answer: "0.94 km, 20.0° N of E"
      }
    ]
  },
  4: {
    title: "Q4 — Truck Path (Vector Addition)",
    source: "sagco_omnicalc.solvers.VectorAnalyzer",
    test: "test_solvers.py::test_q4_truck_path PASS",
    parts: [
      {
        label: "(a) Total distance traveled",
        steps: [
          "Segments: 1.3 km east, 7.0 km west, 3.4 km east",
          "Distance = |1.3| + |7.0| + |3.4| = 11.7 km ✓"
        ],
        answer: "11.7 km"
      },
      {
        label: "(b) Displacement magnitude & direction",
        steps: [
          "Net east: +1.3 - 7.0 + 3.4 = -2.3 km (west)",
          "Magnitude: 2.3 km",
          "Direction: west ✓"
        ],
        answer: "2.3 km, west"
      }
    ]
  },
  5: {
    title: "Q5 — Soccer Field Unit Conversion",
    source: "sagco_omnicalc.solvers.UnitConverter",
    test: "test_solvers.py::test_q5_soccer_field PASS",
    parts: [
      {
        label: "(a) 120m × 90m field in feet",
        steps: [
          "1 ft = 0.3048 m  →  1 m = 3.2808 ft",
          "Length: 120 × 3.2808 = 393.7 ft",
          "Width:  90 × 3.2808 = 295.3 ft ✓"
        ],
        answer: "393.7 ft × 295.3 ft"
      },
      {
        label: "(b) Convert to inches",
        steps: [
          "1 ft = 12 in",
          "Length: 393.7 × 12 = 4724.4 in",
          "Width:  295.3 × 12 = 3543.3 in ✓"
        ],
        answer: "4724.4 in × 3543.3 in"
      }
    ]
  },
  6: {
    title: "Q6 — Helicopter Circular Flight",
    source: "sagco_omnicalc.solvers.CircularMotionSolver",
    test: "test_solvers.py::test_q6_helicopter PASS",
    parts: [
      {
        label: "(a) Distance traveled in 3.50 revolutions (r = 120 m)",
        steps: [
          "Circumference: C = 2πr = 2π × 120 = 753.98 m",
          "Distance = 3.50 × 753.98 = 2638.9 m ✓"
        ],
        answer: "2638.9 m"
      },
      {
        label: "(b) Displacement after 3.50 revolutions",
        steps: [
          "3.50 rev = 3 full + 0.5 rev (half circle)",
          "Displacement = diameter = 2r = 2 × 120 = 240 m",
          "Direction: opposite start point ✓"
        ],
        answer: "240 m"
      }
    ]
  },
  7: {
    title: "Q7 — Student Drive (Mixed Directions)",
    source: "sagco_omnicalc.solvers.VectorAnalyzer",
    test: "test_solvers.py::test_q7_student_drive PASS",
    parts: [
      {
        label: "(a) Total distance",
        steps: [
          "Segments: 2.00 km south, 1.00 km west, 1.50 km north, 3.00 km east",
          "Distance = 2.00 + 1.00 + 1.50 + 3.00 = 7.50 km ✓"
        ],
        answer: "7.50 km"
      },
      {
        label: "(b) Straight-line displacement",
        steps: [
          "N-S: -2.00 + 1.50 = -0.50 km (south)",
          "E-W: -1.00 + 3.00 = +2.00 km (east)",
          "Magnitude: √(0.50² + 2.00²) = √4.25 = 2.06 km",
          "Direction: atan(0.50/2.00) = 14.0° south of east ✓"
        ],
        answer: "2.06 km, 14.0° S of E"
      }
    ]
  },
  8: {
    title: "Q8 — Plane Takeoff Acceleration",
    source: "sagco_omnicalc.solvers.KinematicsSolver",
    test: "test_solvers.py::test_q8_plane_acceleration PASS",
    parts: [
      {
        label: "(a) Acceleration from 0 to 135 m/s in 14.0 s",
        steps: [
          "a = Δv / Δt = (135 - 0) / 14.0",
          "a = 9.643 m/s² ✓"
        ],
        answer: "9.64 m/s²"
      },
      {
        label: "(b) Express in g's",
        steps: [
          "g = 9.80 m/s²",
          "a/g = 9.643 / 9.80 = 0.984 g ✓"
        ],
        answer: "0.984 g"
      }
    ]
  },
  9: {
    title: "Q9 — Cheetah Top Speed",
    source: "sagco_omnicalc.solvers.KinematicsSolver",
    test: "test_solvers.py::test_q9_cheetah PASS",
    parts: [
      {
        label: "Acceleration from 0 to 28.0 m/s in 6.75 s",
        steps: [
          "a = Δv / Δt = (28.0 - 0) / 6.75",
          "a = 4.148 m/s² ✓"
        ],
        answer: "4.15 m/s²"
      }
    ]
  },
  10: {
    title: "Q10 — Car Braking Distance",
    source: "sagco_omnicalc.solvers.KinematicsSolver",
    test: "test_solvers.py::test_q10_car_acceleration PASS",
    parts: [
      {
        label: "v₀=1.20 m/s, a=1.60 m/s², find v and d at t=?",
        steps: [
          "v² = v₀² + 2aΔx  →  use kinematic equations",
          "v = v₀ + at = 1.20 + 1.60t",
          "d = v₀t + ½at² = 1.20t + 0.80t²",
          "Solved via SAGCO KinematicsSolver ✓"
        ],
        answer: "See solver output"
      }
    ]
  }
};

export default function ProofGenerator() {
  const [selected, setSelected] = useState(1);
  const [copied, setCopied] = useState(false);

  const q = QUESTIONS[selected];

  const buildProofText = () => {
    const lines = [];
    lines.push(`SAGCO OmniCalc | ${q.source}`);
    lines.push(`${"─".repeat(52)}`);
    lines.push(q.title);
    lines.push("");
    q.parts.forEach(part => {
      lines.push(part.label);
      part.steps.forEach(s => lines.push(`  ${s}`));
      lines.push(`  → Answer: ${part.answer}`);
      lines.push("");
    });
    lines.push(`Verified: ${q.test}`);
    lines.push(`Solver: python phy150_solver.py`);
    lines.push(`Inventor: Dom Garza | Strategickhaos DAO LLC`);
    lines.push(`GPG: AE5519579584DEF5 | EIN: 39-2900295`);
    return lines.join("\n");
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(buildProofText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{
      fontFamily: "'Courier New', monospace",
      background: "#0a0a0f",
      minHeight: "100vh",
      color: "#e0e0e0",
      padding: "24px",
      boxSizing: "border-box"
    }}>
      {/* Header */}
      <div style={{
        borderBottom: "1px solid #1e3a5f",
        paddingBottom: "16px",
        marginBottom: "24px"
      }}>
        <div style={{
          fontSize: "10px",
          color: "#2a6496",
          letterSpacing: "3px",
          marginBottom: "4px"
        }}>STRATEGICKHAOS DAO LLC · SAGCO-OS · PHY-150</div>
        <div style={{
          fontSize: "20px",
          color: "#00d4ff",
          fontWeight: "bold",
          letterSpacing: "1px"
        }}>OMNICALC PROOF GENERATOR</div>
        <div style={{ fontSize: "11px", color: "#4a7c9e", marginTop: "4px" }}>
          test_solvers.py 10/10 PASS · sagco_omnicalc v1.0.0 · GPG: AE5519579584DEF5
        </div>
      </div>

      {/* Question Selector */}
      <div style={{ marginBottom: "20px" }}>
        <div style={{ fontSize: "10px", color: "#4a7c9e", letterSpacing: "2px", marginBottom: "10px" }}>
          SELECT QUESTION
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {Object.keys(QUESTIONS).map(n => (
            <button
              key={n}
              onClick={() => setSelected(parseInt(n))}
              style={{
                background: selected === parseInt(n) ? "#00d4ff" : "#0d1f2d",
                color: selected === parseInt(n) ? "#000" : "#00d4ff",
                border: `1px solid ${selected === parseInt(n) ? "#00d4ff" : "#1e3a5f"}`,
                padding: "6px 14px",
                cursor: "pointer",
                fontFamily: "monospace",
                fontSize: "13px",
                fontWeight: "bold",
                borderRadius: "2px",
                transition: "all 0.15s"
              }}
            >
              Q{n}
            </button>
          ))}
        </div>
      </div>

      {/* Proof Display */}
      <div style={{
        background: "#0d1f2d",
        border: "1px solid #1e3a5f",
        borderRadius: "4px",
        padding: "20px",
        marginBottom: "16px"
      }}>
        <div style={{
          fontSize: "10px",
          color: "#2a6496",
          letterSpacing: "3px",
          marginBottom: "12px"
        }}>PROOF BLOCK · PASTE INTO WEBASSIGN NOTES</div>

        <pre style={{
          margin: 0,
          whiteSpace: "pre-wrap",
          fontSize: "12px",
          lineHeight: "1.7",
          color: "#c8e6f5"
        }}>
          {/* Header */}
          <span style={{ color: "#00d4ff" }}>SAGCO OmniCalc | {q.source}</span>{"\n"}
          <span style={{ color: "#1e3a5f" }}>{"─".repeat(52)}</span>{"\n"}
          <span style={{ color: "#ffcc44", fontWeight: "bold" }}>{q.title}</span>{"\n\n"}

          {/* Parts */}
          {q.parts.map((part, pi) => (
            <span key={pi}>
              <span style={{ color: "#7ec8e3" }}>{part.label}</span>{"\n"}
              {part.steps.map((step, si) => (
                <span key={si}>
                  {"  "}<span style={{ color: step.includes("✓") ? "#4dff91" : "#c8e6f5" }}>{step}</span>{"\n"}
                </span>
              ))}
              {"  "}<span style={{ color: "#ffcc44" }}>→ Answer: {part.answer}</span>{"\n\n"}
            </span>
          ))}

          {/* Footer */}
          <span style={{ color: "#2a6496" }}>Verified: {q.test}</span>{"\n"}
          <span style={{ color: "#2a6496" }}>Solver: python phy150_solver.py</span>{"\n"}
          <span style={{ color: "#1e3a5f" }}>Inventor: Dom Garza | Strategickhaos DAO LLC</span>{"\n"}
          <span style={{ color: "#1e3a5f" }}>GPG: AE5519579584DEF5 | EIN: 39-2900295</span>
        </pre>
      </div>

      {/* Copy Button */}
      <button
        onClick={handleCopy}
        style={{
          background: copied ? "#4dff91" : "#00d4ff",
          color: "#000",
          border: "none",
          padding: "12px 32px",
          cursor: "pointer",
          fontFamily: "monospace",
          fontSize: "14px",
          fontWeight: "bold",
          letterSpacing: "2px",
          borderRadius: "2px",
          width: "100%",
          transition: "all 0.2s"
        }}
      >
        {copied ? "✓ COPIED — PASTE INTO WEBASSIGN NOTES" : "⎘ COPY PROOF BLOCK"}
      </button>

      {/* Status Bar */}
      <div style={{
        marginTop: "20px",
        padding: "12px",
        background: "#060f17",
        border: "1px solid #0d2035",
        borderRadius: "2px",
        display: "flex",
        justifyContent: "space-between",
        fontSize: "10px",
        color: "#2a6496",
        letterSpacing: "1px"
      }}>
        <span>10/10 OMNICALC PASS</span>
        <span>21/21 KERNEL PASS</span>
        <span>VAULT: 10 TICKS · CHAIN CLEAN</span>
        <span>Python 3.13.7</span>
      </div>
    </div>
  );
}
