import { useState, useEffect } from "react";

const colors = {
  bg: "#FFFBF5",
  card: "#FFFFFF",
  coral: "#FF6B5B",
  amber: "#FFAB3E",
  sage: "#5BBF8E",
  sky: "#4BADE8",
  violet: "#9B72CF",
  ink: "#1A1A2E",
  muted: "#7A7A9A",
  warm: "#F5ECD7",
  border: "#EDE8DC",
};

const experiences = [
  {
    id: 1, icon: "🏕️", title: "Acampar no quintal",
    desc: "Uma noite de barraca, lanterna e histórias antes de dormir.",
    cost: 0, category: "sem custo", color: colors.sage, points: 120,
  },
  {
    id: 2, icon: "🎬", title: "Noite de cinema em casa",
    desc: "Miguel escolhe o filme, a pipoca e o horário. Tudo.",
    cost: 0, category: "sem custo", color: colors.sky, points: 80,
  },
  {
    id: 3, icon: "🚵", title: "Passeio de bicicleta",
    desc: "Rota e destino escolhidos pelo Miguel. Vocês dois.",
    cost: 0, category: "sem custo", color: colors.amber, points: 100,
  },
  {
    id: 4, icon: "🎭", title: "Peça de teatro",
    desc: "Um espetáculo para ver juntos e conversar depois.",
    cost: 1, category: "baixo custo", color: colors.violet, points: 180,
  },
  {
    id: 5, icon: "🏔️", title: "Trilha ecológica",
    desc: "Um dia na natureza, longe das telas, explorando juntos.",
    cost: 1, category: "baixo custo", color: colors.sage, points: 160,
  },
  {
    id: 6, icon: "🌊", title: "Fim de semana na praia",
    desc: "Grande conquista — dois dias só para a família.",
    cost: 2, category: "grande marco", color: colors.coral, points: 400,
  },
];

const TOTAL_POINTS = 340;

const categoryLabels = ["todos", "sem custo", "baixo custo", "grande marco"];
const costColors = [colors.sage, colors.amber, colors.coral];
const costLabels = ["sem custo", "baixo custo", "grande marco"];

const StarBurst = ({ x, y, color }) => (
  <div style={{
    position: "absolute", left: x, top: y,
    width: 8, height: 8, borderRadius: "50%",
    background: color, opacity: 0.7,
    animation: "burst 1.2s ease forwards",
    pointerEvents: "none",
  }} />
);

export default function Friday({ navigate }) {
  const [phase, setPhase] = useState("reserve"); // reserve | browse | confirm | celebrate
  const [filter, setFilter] = useState("todos");
  const [selected, setSelected] = useState(null);
  const [stars, setStars] = useState([]);
  const [points, setPoints] = useState(TOTAL_POINTS);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fraunces:ital,wght@0,700;1,700&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body { background: ${colors.bg}; }
      @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
      @keyframes fadeIn { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
      @keyframes burst { 0%{transform:scale(0);opacity:1} 100%{transform:scale(3) translateY(-30px);opacity:0} }
      @keyframes pop { 0%{transform:scale(1)} 40%{transform:scale(1.15)} 100%{transform:scale(1)} }
      @keyframes shimmer {
        0%{background-position:200% center}
        100%{background-position:-200% center}
      }
      @keyframes celebrateIn {
        0%{opacity:0;transform:scale(0.8) translateY(30px)}
        60%{transform:scale(1.04) translateY(-4px)}
        100%{opacity:1;transform:scale(1) translateY(0)}
      }
      @keyframes spin { 0%{transform:rotate(0deg)} 100%{transform:rotate(360deg)} }
      .float { animation: float 3s ease infinite; }
      .fade-in { animation: fadeIn 0.4s ease both; }
      .celebrate-in { animation: celebrateIn 0.7s cubic-bezier(.34,1.56,.64,1) both; }
      .pop { animation: pop 0.5s ease; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const filtered = filter === "todos"
    ? experiences
    : experiences.filter(e => e.category === filter);

  const handleSelect = (exp) => {
    setSelected(exp);
    setPhase("confirm");
  };

  const handleConfirm = () => {
    setPoints(p => p - selected.points);
    const newStars = Array.from({ length: 14 }, (_, i) => ({
      id: i,
      x: `${10 + Math.random() * 80}%`,
      y: `${10 + Math.random() * 70}%`,
      color: [colors.amber, colors.coral, colors.violet, colors.sage, colors.sky][i % 5],
    }));
    setStars(newStars);
    setPhase("celebrate");
    setTimeout(() => setStars([]), 2000);
  };

  // ── FASE: reserva ──────────────────────────────────────────────
  if (phase === "reserve") return (
    <div style={{
      minHeight: "100vh", background: colors.bg,
      fontFamily: "'Nunito', sans-serif",
      maxWidth: 420, margin: "0 auto", paddingBottom: 100,
    }}>

      {/* Hero sexta */}
      <div style={{
        background: `linear-gradient(160deg, ${colors.amber} 0%, ${colors.coral} 100%)`,
        padding: "56px 24px 32px",
        position: "relative", overflow: "hidden",
      }}>
        {[
          { w: 120, h: 120, top: -30, right: -30, op: 0.15 },
          { w: 60, h: 60, top: 30, right: 80, op: 0.12 },
          { w: 40, h: 40, top: 80, left: 20, op: 0.1 },
        ].map((b, i) => (
          <div key={i} style={{
            position: "absolute", width: b.w, height: b.h, borderRadius: "50%",
            background: "#fff", opacity: b.op,
            top: b.top, right: b.right, left: b.left,
          }} />
        ))}

        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{
            fontSize: 11, fontWeight: 700, color: "#fff9",
            letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8,
          }}>sexta-feira · dia de escolher</div>

          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
            <div style={{
              fontFamily: "'Fraunces', serif", fontStyle: "italic",
              fontSize: 30, fontWeight: 700, color: "#fff", lineHeight: 1.15,
            }}>
              hora de escolher<br />sua próxima<br />aventura, Miguel!
            </div>
            <div style={{ fontSize: 52, marginTop: -4 }} className="float">🌟</div>
          </div>

          {/* Pontos */}
          <div style={{
            marginTop: 20, background: "rgba(255,255,255,0.22)",
            backdropFilter: "blur(8px)",
            borderRadius: 16, padding: "12px 16px",
            border: "1px solid rgba(255,255,255,0.3)",
            display: "flex", alignItems: "center", justifyContent: "space-between",
          }}>
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: "#fff9", textTransform: "uppercase", letterSpacing: 0.5 }}>
                reserva acumulada
              </div>
              <div style={{
                fontSize: 34, fontWeight: 900, color: "#fff", lineHeight: 1,
                marginTop: 2,
              }}>{points} <span style={{ fontSize: 14, fontWeight: 600, color: "#fff9" }}>pts</span></div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: "#fff9" }}>esta semana</div>
              <div style={{ fontSize: 20, fontWeight: 900, color: "#fff" }}>+110 pts</div>
              <div style={{ fontSize: 10, color: "#fff9", marginTop: 2 }}>4 missões · 2 verdes · 1 treino</div>
            </div>
          </div>
        </div>
      </div>

      {/* Resumo semanal */}
      <div style={{ padding: "20px 20px 0" }}>
        <div style={{
          fontFamily: "'Fraunces', serif", fontSize: 17, fontWeight: 700,
          color: colors.ink, marginBottom: 12,
        }}>como foi a semana</div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
          {[
            { icon: "🧩", label: "comportamento", value: "4/5 missões", color: colors.violet, pts: "+80" },
            { icon: "📖", label: "leitura", value: "2 sessões", color: colors.amber, pts: "+10" },
            { icon: "🥦", label: "alimentação", value: "3 dias verdes", color: colors.sage, pts: "+30" },
            { icon: "🥋", label: "judô", value: "2 treinos", color: colors.coral, pts: "+20" },
          ].map((item) => (
            <div key={item.label} style={{
              background: colors.card, borderRadius: 16, padding: "12px 14px",
              border: `1.5px solid ${colors.border}`,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{
                  width: 34, height: 34, borderRadius: 10,
                  background: item.color + "22",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 17,
                }}>{item.icon}</div>
                <div style={{ fontWeight: 900, fontSize: 14, color: item.color }}>{item.pts}</div>
              </div>
              <div style={{ marginTop: 8, fontSize: 11, fontWeight: 800, color: colors.ink }}>{item.label}</div>
              <div style={{ fontSize: 10, color: colors.muted, fontWeight: 600 }}>{item.value}</div>
            </div>
          ))}
        </div>

        <button
          onClick={() => setPhase("browse")}
          style={{
            width: "100%", padding: "16px 0", borderRadius: 16, border: "none",
            background: `linear-gradient(135deg, ${colors.amber}, ${colors.coral})`,
            color: "#fff", fontFamily: "'Nunito', sans-serif",
            fontWeight: 900, fontSize: 16, cursor: "pointer",
            boxShadow: `0 6px 24px ${colors.amber}55`,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
          }}
        >
          <span style={{ fontSize: 20 }}>🎁</span>
          escolher uma experiência
        </button>

        <div style={{
          marginTop: 12, textAlign: "center",
          fontSize: 11, color: colors.muted, fontWeight: 600,
        }}>
          próxima sexta em 7 dias
        </div>
      </div>

      <BottomNav active="recompensas" navigate={navigate} />
    </div>
  );

  // ── FASE: browse ──────────────────────────────────────────────
  if (phase === "browse") return (
    <div style={{
      minHeight: "100vh", background: colors.bg,
      fontFamily: "'Nunito', sans-serif",
      maxWidth: 420, margin: "0 auto", paddingBottom: 100,
    }}>
      <div style={{
        padding: "52px 24px 16px",
        background: `linear-gradient(160deg, ${colors.amber}18 0%, ${colors.bg} 60%)`,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <div
            onClick={() => setPhase("reserve")}
            style={{
              width: 36, height: 36, borderRadius: 10,
              background: colors.warm, border: `1px solid ${colors.border}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 16, cursor: "pointer",
            }}>←</div>
          <div style={{ fontSize: 11, fontWeight: 700, color: colors.muted, letterSpacing: 1, textTransform: "uppercase" }}>
            catálogo de experiências
          </div>
        </div>

        <div style={{
          fontFamily: "'Fraunces', serif", fontStyle: "italic",
          fontSize: 22, fontWeight: 700, color: colors.ink, lineHeight: 1.2, marginBottom: 4,
        }}>o que vocês vão<br />viver juntos?</div>
        <div style={{ fontSize: 12, color: colors.muted, fontWeight: 600 }}>
          {points} pts disponíveis · toque para escolher
        </div>
      </div>

      {/* Filtros */}
      <div style={{ padding: "0 20px 16px", overflowX: "auto" }}>
        <div style={{ display: "flex", gap: 8 }}>
          {categoryLabels.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                padding: "6px 14px", borderRadius: 20, border: "none",
                background: filter === cat ? colors.ink : colors.warm,
                color: filter === cat ? "#fff" : colors.muted,
                fontFamily: "'Nunito', sans-serif",
                fontWeight: 700, fontSize: 12, cursor: "pointer",
                whiteSpace: "nowrap", transition: "all 0.2s",
              }}
            >{cat}</button>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div style={{ padding: "0 20px", display: "flex", flexDirection: "column", gap: 12 }}>
        {filtered.map((exp, i) => {
          const canAfford = points >= exp.points;
          return (
            <div
              key={exp.id}
              onClick={() => canAfford && handleSelect(exp)}
              className="fade-in"
              style={{
                animationDelay: `${i * 0.07}s`,
                background: colors.card,
                borderRadius: 20, padding: 16,
                border: `1.5px solid ${canAfford ? exp.color + "44" : colors.border}`,
                cursor: canAfford ? "pointer" : "not-allowed",
                opacity: canAfford ? 1 : 0.5,
                boxShadow: canAfford ? `0 4px 18px ${exp.color}18` : "none",
                transition: "all 0.2s",
                display: "flex", gap: 14, alignItems: "flex-start",
              }}
            >
              <div style={{
                width: 54, height: 54, borderRadius: 16, flexShrink: 0,
                background: `linear-gradient(135deg, ${exp.color}33, ${exp.color}18)`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 28,
              }}>{exp.icon}</div>

              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ fontWeight: 800, fontSize: 15, color: colors.ink }}>{exp.title}</div>
                  <div style={{
                    fontSize: 11, fontWeight: 800,
                    color: canAfford ? exp.color : colors.muted,
                    background: canAfford ? exp.color + "18" : colors.warm,
                    padding: "3px 8px", borderRadius: 10, marginLeft: 8, whiteSpace: "nowrap",
                  }}>{exp.points} pts</div>
                </div>
                <div style={{ fontSize: 12, color: colors.muted, marginTop: 4, lineHeight: 1.4 }}>{exp.desc}</div>
                <div style={{ marginTop: 8 }}>
                  <span style={{
                    fontSize: 10, fontWeight: 700, textTransform: "uppercase",
                    color: costColors[exp.cost], background: costColors[exp.cost] + "18",
                    padding: "2px 8px", borderRadius: 10, letterSpacing: 0.5,
                  }}>{costLabels[exp.cost]}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Cadastrar experiência */}
      <div style={{ padding: "16px 20px 0" }}>
        <button style={{
          width: "100%", padding: "12px 0", borderRadius: 14,
          border: `1.5px dashed ${colors.border}`,
          background: "transparent", color: colors.muted,
          fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: 13,
          cursor: "pointer",
        }}>+ cadastrar experiência da nossa família</button>
      </div>

      <BottomNav active="recompensas" navigate={navigate} />
    </div>
  );

  // ── FASE: confirm ──────────────────────────────────────────────
  if (phase === "confirm") return (
    <div style={{
      minHeight: "100vh", background: colors.bg,
      fontFamily: "'Nunito', sans-serif",
      maxWidth: 420, margin: "0 auto", paddingBottom: 100,
    }}>
      <div style={{
        padding: "52px 24px 20px",
        background: `linear-gradient(160deg, ${selected.color}18 0%, ${colors.bg} 65%)`,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <div
            onClick={() => setPhase("browse")}
            style={{
              width: 36, height: 36, borderRadius: 10,
              background: colors.warm, border: `1px solid ${colors.border}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 16, cursor: "pointer",
            }}>←</div>
          <div style={{ fontSize: 11, fontWeight: 700, color: colors.muted, letterSpacing: 1, textTransform: "uppercase" }}>
            confirmar escolha
          </div>
        </div>

        {/* Big card */}
        <div style={{
          background: colors.card, borderRadius: 24, padding: 24,
          border: `2px solid ${selected.color}44`,
          boxShadow: `0 8px 32px ${selected.color}28`,
          textAlign: "center",
        }} className="fade-in">
          <div style={{
            fontSize: 72, marginBottom: 12,
            filter: `drop-shadow(0 4px 12px ${selected.color}44)`,
          }} className="float">{selected.icon}</div>

          <div style={{
            fontFamily: "'Fraunces', serif", fontStyle: "italic",
            fontSize: 26, fontWeight: 700, color: colors.ink, lineHeight: 1.2,
            marginBottom: 10,
          }}>{selected.title}</div>

          <div style={{
            fontSize: 14, color: colors.muted, lineHeight: 1.6, marginBottom: 20,
          }}>{selected.desc}</div>

          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: selected.color + "18", borderRadius: 14, padding: "8px 16px",
          }}>
            <span style={{ fontSize: 16 }}>🌟</span>
            <span style={{ fontWeight: 900, fontSize: 16, color: selected.color }}>
              {selected.points} pts
            </span>
            <span style={{ fontSize: 12, color: colors.muted, fontWeight: 600 }}>
              · restam {points - selected.points} pts
            </span>
          </div>
        </div>

        {/* Quando vai acontecer */}
        <div style={{ marginTop: 20 }}>
          <div style={{
            fontFamily: "'Fraunces', serif", fontSize: 16, fontWeight: 700,
            color: colors.ink, marginBottom: 10,
          }}>quando vai acontecer?</div>

          <div style={{ display: "flex", gap: 8 }}>
            {["este fim de semana", "semana que vem", "em breve"].map(opt => (
              <button
                key={opt}
                style={{
                  flex: 1, padding: "9px 4px", borderRadius: 12,
                  border: `1.5px solid ${colors.border}`,
                  background: colors.warm, color: colors.ink,
                  fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: 11,
                  cursor: "pointer",
                }}
              >{opt}</button>
            ))}
          </div>
        </div>

        <button
          onClick={handleConfirm}
          style={{
            width: "100%", marginTop: 20, padding: "16px 0",
            borderRadius: 16, border: "none",
            background: `linear-gradient(135deg, ${selected.color}, ${colors.amber})`,
            color: "#fff", fontFamily: "'Nunito', sans-serif",
            fontWeight: 900, fontSize: 16, cursor: "pointer",
            boxShadow: `0 6px 24px ${selected.color}55`,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
          }}
        >
          <span style={{ fontSize: 20 }}>✓</span>
          confirmar experiência!
        </button>

        <div style={{ marginTop: 12, textAlign: "center", fontSize: 11, color: colors.muted, fontWeight: 600 }}>
          os pontos serão descontados da reserva
        </div>
      </div>

      <BottomNav active="recompensas" navigate={navigate} />
    </div>
  );

  // ── FASE: celebrate ──────────────────────────────────────────────
  if (phase === "celebrate") return (
    <div style={{
      minHeight: "100vh", background: colors.bg,
      fontFamily: "'Nunito', sans-serif",
      maxWidth: 420, margin: "0 auto",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "40px 24px", textAlign: "center",
      position: "relative", overflow: "hidden",
    }}>

      {/* Confetti stars */}
      {stars.map(s => <StarBurst key={s.id} x={s.x} y={s.y} color={s.color} />)}

      {/* Background blobs */}
      <div style={{
        position: "absolute", top: -60, left: -60,
        width: 200, height: 200, borderRadius: "50%",
        background: colors.amber + "18", zIndex: 0,
      }} />
      <div style={{
        position: "absolute", bottom: -40, right: -40,
        width: 160, height: 160, borderRadius: "50%",
        background: colors.coral + "18", zIndex: 0,
      }} />

      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: 90, marginBottom: 8 }} className="celebrate-in float">
          {selected.icon}
        </div>

        <div style={{
          fontFamily: "'Fraunces', serif", fontStyle: "italic",
          fontSize: 30, fontWeight: 700, color: colors.ink,
          lineHeight: 1.2, marginBottom: 12,
        }} className="celebrate-in">
          combinado,<br />Miguel! 🎉
        </div>

        <div style={{
          fontSize: 14, color: colors.muted, lineHeight: 1.6,
          marginBottom: 28, maxWidth: 300,
        }} className="fade-in">
          <strong style={{ color: colors.ink }}>{selected.title}</strong> está reservado para vocês dois.
          Isso foi conquistado com muito esforço essa semana.
        </div>

        {/* Badge de conquista */}
        <div style={{
          background: `linear-gradient(135deg, ${colors.amber}22, ${colors.coral}22)`,
          border: `2px solid ${colors.amber}55`,
          borderRadius: 20, padding: "16px 24px",
          marginBottom: 28,
        }} className="celebrate-in">
          <div style={{ fontSize: 11, fontWeight: 700, color: colors.amber, textTransform: "uppercase", letterSpacing: 1 }}>
            esta semana o Miguel conquistou
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 10 }}>
            {[
              { v: "4", l: "missões" },
              { v: "3", l: "dias verdes" },
              { v: "2", l: "treinos" },
            ].map(({ v, l }) => (
              <div key={l}>
                <div style={{ fontSize: 26, fontWeight: 900, color: colors.ink }}>{v}</div>
                <div style={{ fontSize: 10, color: colors.muted, fontWeight: 700 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Contagem regressiva simbólica */}
        <div style={{
          background: colors.card, borderRadius: 16, padding: "12px 20px",
          border: `1.5px solid ${colors.border}`, marginBottom: 28,
          display: "flex", alignItems: "center", gap: 12,
        }}>
          <span style={{ fontSize: 24 }}>📅</span>
          <div style={{ textAlign: "left" }}>
            <div style={{ fontWeight: 800, fontSize: 13, color: colors.ink }}>este fim de semana</div>
            <div style={{ fontSize: 11, color: colors.muted }}>contagem regressiva começa agora</div>
          </div>
        </div>

        <button
          onClick={() => { setPhase('reserve'); setSelected(null); if(navigate) navigate('home'); }}
          style={{
            width: "100%", padding: "14px 0", borderRadius: 14, border: "none",
            background: `linear-gradient(135deg, ${colors.amber}, ${colors.coral})`,
            color: "#fff", fontFamily: "'Nunito', sans-serif",
            fontWeight: 900, fontSize: 15, cursor: "pointer",
            boxShadow: `0 6px 20px ${colors.amber}44`,
          }}
        >voltar ao início 🏠</button>

        <div style={{ marginTop: 12, fontSize: 11, color: colors.muted, fontWeight: 600 }}>
          {points} pts ainda na reserva para a próxima sexta
        </div>
      </div>
    </div>
  );
}

function BottomNav({ active, navigate }) {
  return (
    <div style={{
      position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
      width: "100%", maxWidth: 420,
      background: "rgba(255,251,245,0.92)", backdropFilter: "blur(12px)",
      borderTop: `1px solid ${colors.border}`,
      display: "flex", padding: "10px 0 20px",
    }}>
      {[
        { icon: "🏠", label: "início", to: "home" },
        { icon: "📖", label: "leitura", to: "home" },
        { icon: "🌟", label: "recompensas", to: "friday" },
        { icon: "📊", label: "progresso", to: "trail" },
      ].map(({ icon, label, to }) => {
        const isActive = label === active;
        return (
          <div key={label} onClick={() => navigate && navigate(to)} style={{
            flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
            cursor: "pointer",
          }}>
            <div style={{
              width: 42, height: 32, borderRadius: 10,
              background: isActive ? colors.amber + "25" : "transparent",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18,
            }}>{icon}</div>
            <div style={{
              fontSize: 10, fontWeight: isActive ? 800 : 600,
              color: isActive ? colors.amber : colors.muted,
            }}>{label}</div>
          </div>
        );
      })}
    </div>
  );
}
