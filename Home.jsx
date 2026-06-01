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

const daysUntilFriday = () => {
  const today = new Date().getDay();
  const friday = 5;
  const diff = (friday - today + 7) % 7;
  return diff === 0 ? 7 : diff;
};

const ProgressRing = ({ value, max, color, size = 56, stroke = 5 }) => {
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const filled = ((value / max) * circ).toFixed(1);
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={colors.border} strokeWidth={stroke} />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke={color} strokeWidth={stroke}
        strokeDasharray={`${filled} ${circ}`}
        strokeLinecap="round"
        style={{ transition: "stroke-dasharray 1s ease" }}
      />
    </svg>
  );
};

const Badge = ({ label, color }) => (
  <span style={{
    background: color + "22", color, fontSize: 10, fontWeight: 700,
    padding: "2px 8px", borderRadius: 20, letterSpacing: 0.5,
    fontFamily: "'Nunito', sans-serif", textTransform: "uppercase"
  }}>{label}</span>
);

const DimensionCard = ({ icon, label, color, points, progress, max, missions }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? color + "12" : colors.card,
        border: `1.5px solid ${hovered ? color + "55" : colors.border}`,
        borderRadius: 20, padding: "16px 14px",
        display: "flex", flexDirection: "column", gap: 10,
        cursor: "pointer", transition: "all 0.2s ease",
        transform: hovered ? "translateY(-2px)" : "none",
        boxShadow: hovered ? `0 8px 24px ${color}22` : "0 2px 8px #0000000a",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{
          width: 40, height: 40, borderRadius: 12,
          background: color + "22", display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 20
        }}>{icon}</div>
        <ProgressRing value={progress} max={max} color={color} size={44} stroke={4} />
      </div>
      <div>
        <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: 13, color: colors.ink }}>{label}</div>
        <div style={{ fontFamily: "'Nunito', sans-serif", fontSize: 11, color: colors.muted, marginTop: 2 }}>
          {missions} missão{missions !== 1 ? "ões" : ""} esta semana
        </div>
      </div>
      <div style={{
        fontFamily: "'Nunito', sans-serif", fontWeight: 900, fontSize: 18, color,
      }}>
        +{points} <span style={{ fontSize: 11, fontWeight: 600, color: colors.muted }}>pts</span>
      </div>
    </div>
  );
};

const MissionItem = ({ title, dimension, color, icon, done, onToggle }) => (
  <div
    onClick={onToggle}
    style={{
      display: "flex", alignItems: "center", gap: 12,
      padding: "12px 14px", borderRadius: 14,
      background: done ? colors.sage + "12" : colors.warm,
      border: `1.5px solid ${done ? colors.sage + "44" : colors.border}`,
      cursor: "pointer", transition: "all 0.2s",
      opacity: done ? 0.75 : 1,
    }}
  >
    <div style={{
      width: 36, height: 36, borderRadius: 10,
      background: done ? colors.sage + "33" : color + "22",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 17, flexShrink: 0,
      transition: "background 0.2s"
    }}>{done ? "✓" : icon}</div>
    <div style={{ flex: 1 }}>
      <div style={{
        fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: 13,
        color: done ? colors.muted : colors.ink,
        textDecoration: done ? "line-through" : "none"
      }}>{title}</div>
      <Badge label={dimension} color={done ? colors.sage : color} />
    </div>
    <div style={{
      width: 22, height: 22, borderRadius: 50,
      border: `2px solid ${done ? colors.sage : colors.border}`,
      background: done ? colors.sage : "transparent",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 11, color: "#fff", flexShrink: 0,
      transition: "all 0.2s"
    }}>{done ? "✓" : ""}</div>
  </div>
);

const MealDot = ({ type, onSet }) => {
  const opts = [
    { key: "green", color: colors.sage, label: "🥦" },
    { key: "yellow", color: colors.amber, label: "🍞" },
    { key: "red", color: colors.coral, label: "🍟" },
    { key: null, color: colors.border, label: "·" },
  ];
  const cur = opts.find(o => o.key === type) || opts[3];
  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <div
        onClick={onSet}
        style={{
          width: 32, height: 32, borderRadius: 50,
          background: cur.color + "33",
          border: `2px solid ${cur.color}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 14, cursor: "pointer",
          transition: "all 0.2s"
        }}
      >{cur.label}</div>
    </div>
  );
};

export default function Home({ navigate }) {
  const [missions, setMissions] = useState([
    { id: 1, title: "Guardar brinquedos sem lembrete", dimension: "Organização", color: colors.violet, icon: "🧩", done: false },
    { id: 2, title: "30 min de leitura — O Pequeno Príncipe", dimension: "Leitura", color: colors.amber, icon: "📖", done: true },
    { id: 3, title: "Almoço sem tela por 5 dias", dimension: "Saúde", color: colors.sage, icon: "🥗", done: false },
  ]);

  const [meals, setMeals] = useState({
    cafe: "green", almoco: "green", lanche: "yellow", jantar: null
  });

  const [points, setPoints] = useState(340);
  const [animate, setAnimate] = useState(false);

  const toggleMission = (id) => {
    setMissions(prev => prev.map(m => {
      if (m.id === id) {
        if (!m.done) { setPoints(p => p + 20); setAnimate(true); setTimeout(() => setAnimate(false), 600); }
        else setPoints(p => p - 20);
        return { ...m, done: !m.done };
      }
      return m;
    }));
  };

  const cycleMeal = (key) => {
    const order = ["green", "yellow", "red", null];
    setMeals(prev => {
      const cur = prev[key];
      const next = order[(order.indexOf(cur) + 1) % order.length];
      if (next === "green" && cur !== "green") { setPoints(p => p + 10); setAnimate(true); setTimeout(() => setAnimate(false), 600); }
      return { ...prev, [key]: next };
    });
  };

  const doneMissions = missions.filter(m => m.done).length;
  const days = daysUntilFriday();

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fraunces:ital,wght@0,700;1,700&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body { background: ${colors.bg}; }
      @keyframes pop { 0%{transform:scale(1)} 40%{transform:scale(1.18)} 100%{transform:scale(1)} }
      @keyframes slideUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
      .pop { animation: pop 0.5s ease; }
      .slide-up { animation: slideUp 0.4s ease both; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div style={{
      minHeight: "100vh", background: colors.bg,
      fontFamily: "'Nunito', sans-serif",
      maxWidth: 420, margin: "0 auto",
      paddingBottom: 90,
    }}>

      {/* Header */}
      <div style={{
        padding: "52px 24px 24px",
        background: `linear-gradient(160deg, ${colors.amber}22 0%, ${colors.bg} 60%)`,
        position: "relative", overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", top: -30, right: -30,
          width: 140, height: 140, borderRadius: "50%",
          background: colors.coral + "18"
        }} />
        <div style={{
          position: "absolute", top: 20, right: 60,
          width: 60, height: 60, borderRadius: "50%",
          background: colors.amber + "25"
        }} />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: colors.muted, letterSpacing: 1, textTransform: "uppercase" }}>
              boa tarde, Claudio
            </div>
            <div style={{
              fontFamily: "'Fraunces', serif", fontStyle: "italic",
              fontSize: 26, fontWeight: 700, color: colors.ink,
              lineHeight: 1.2, marginTop: 4
            }}>
              como está<br />o Miguel hoje?
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8 }}>
              <div style={{
                background: colors.sage + "33", border: `1px solid ${colors.sage}55`,
                borderRadius: 20, padding: "3px 10px",
                fontSize: 11, fontWeight: 700, color: colors.sage
              }}>2º setênio · 9 anos</div>
            </div>
          </div>

          <div style={{
            width: 52, height: 52, borderRadius: 16,
            background: `linear-gradient(135deg, ${colors.amber}, ${colors.coral})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 24, boxShadow: `0 4px 16px ${colors.amber}55`
          }}>🌱</div>
        </div>

        {/* Points + friday counter */}
        <div style={{
          display: "flex", gap: 10, marginTop: 20
        }}>
          <div style={{
            flex: 1, background: colors.card, borderRadius: 16, padding: "12px 16px",
            border: `1.5px solid ${colors.border}`,
            boxShadow: "0 2px 12px #0000000a"
          }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: colors.muted, textTransform: "uppercase", letterSpacing: 0.5 }}>reserva</div>
            <div style={{
              fontSize: 28, fontWeight: 900, color: colors.amber,
              lineHeight: 1.1, marginTop: 2,
              transition: "all 0.3s"
            }} className={animate ? "pop" : ""}>
              {points}
              <span style={{ fontSize: 12, fontWeight: 600, color: colors.muted }}> pts</span>
            </div>
          </div>

          <div style={{
            flex: 1, background: colors.coral, borderRadius: 16, padding: "12px 16px",
            boxShadow: `0 4px 16px ${colors.coral}44`
          }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#fff9", textTransform: "uppercase", letterSpacing: 0.5 }}>próxima sexta</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: "#fff", lineHeight: 1.1, marginTop: 2 }}>
              {days}
              <span style={{ fontSize: 12, fontWeight: 600, color: "#fff9" }}> {days === 1 ? "dia" : "dias"}</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: "0 20px" }}>

        {/* Dimensões */}
        <div style={{ marginTop: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={{ fontFamily: "'Fraunces', serif", fontSize: 17, fontWeight: 700, color: colors.ink }}>
              trilhas ativas
            </div>
            <span style={{ fontSize: 11, fontWeight: 700, color: colors.sky, cursor: "pointer" }}>ver todas →</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <DimensionCard icon="🧠" label="Comportamento" color={colors.violet} points={60} progress={3} max={5} missions={3} />
            <DimensionCard icon="📚" label="Acadêmico" color={colors.sky} points={30} progress={2} max={5} missions={1} />
            <DimensionCard icon="📖" label="Leitura" color={colors.amber} points={100} progress={4} max={5} missions={2} />
            <DimensionCard icon="🏃" label="Saúde" color={colors.sage} points={40} progress={2} max={5} missions={2} />
          </div>
        </div>

        {/* Leitura atual */}
        <div style={{
          marginTop: 20, background: colors.card,
          borderRadius: 20, padding: 16,
          border: `1.5px solid ${colors.amber}44`,
          boxShadow: `0 4px 20px ${colors.amber}18`
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <div style={{ fontFamily: "'Fraunces', serif", fontSize: 15, fontWeight: 700, color: colors.ink }}>📖 leitura atual</div>
            <Badge label="eixo central" color={colors.amber} />
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div style={{
              width: 44, height: 60, borderRadius: 8,
              background: `linear-gradient(135deg, ${colors.amber}88, ${colors.coral}88)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 22, flexShrink: 0
            }}>📕</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 800, fontSize: 14, color: colors.ink }}>O Pequeno Príncipe</div>
              <div style={{ fontSize: 11, color: colors.muted, marginTop: 2 }}>Antoine de Saint-Exupéry</div>
              <div style={{ marginTop: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 10, color: colors.muted, fontWeight: 700 }}>progresso</span>
                  <span style={{ fontSize: 10, color: colors.amber, fontWeight: 800 }}>68 / 100 págs</span>
                </div>
                <div style={{ height: 6, borderRadius: 4, background: colors.warm, overflow: "hidden" }}>
                  <div style={{
                    width: "68%", height: "100%", borderRadius: 4,
                    background: `linear-gradient(90deg, ${colors.amber}, ${colors.coral})`,
                    transition: "width 1s ease"
                  }} />
                </div>
              </div>
            </div>
          </div>
          <div style={{
            marginTop: 12, display: "flex", gap: 8
          }}>
            <button style={{
              flex: 1, padding: "8px 0", borderRadius: 10, border: "none",
              background: colors.amber + "22", color: colors.amber,
              fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: 12,
              cursor: "pointer"
            }}>+ registrar sessão</button>
            <button style={{
              flex: 1, padding: "8px 0", borderRadius: 10, border: "none",
              background: `linear-gradient(90deg, ${colors.amber}, ${colors.coral})`,
              color: "#fff",
              fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: 12,
              cursor: "pointer",
              boxShadow: `0 3px 10px ${colors.amber}44`
            }}>🎙 gravar resumo</button>
          </div>
        </div>

        {/* Missões do dia */}
        <div style={{ marginTop: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={{ fontFamily: "'Fraunces', serif", fontSize: 17, fontWeight: 700, color: colors.ink }}>
              missões de hoje
            </div>
            <div style={{
              background: doneMissions === missions.length ? colors.sage : colors.amber,
              color: "#fff", borderRadius: 20, padding: "3px 10px",
              fontSize: 11, fontWeight: 800, transition: "background 0.3s"
            }}>{doneMissions}/{missions.length}</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {missions.map((m, i) => (
              <div key={m.id} className="slide-up" style={{ animationDelay: `${i * 0.08}s` }}>
                <MissionItem {...m} onToggle={() => toggleMission(m.id)} />
              </div>
            ))}
          </div>

          <button style={{
            width: "100%", marginTop: 10, padding: "10px 0",
            borderRadius: 12, border: `1.5px dashed ${colors.border}`,
            background: "transparent", color: colors.muted,
            fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: 13,
            cursor: "pointer"
          }}>+ adicionar missão</button>
        </div>

        {/* Alimentação */}
        <div style={{
          marginTop: 20, background: colors.card, borderRadius: 20, padding: 16,
          border: `1.5px solid ${colors.border}`,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div style={{ fontFamily: "'Fraunces', serif", fontSize: 15, fontWeight: 700, color: colors.ink }}>🍽 alimentação hoje</div>
            <span style={{ fontSize: 10, color: colors.muted, fontWeight: 600 }}>toque para registrar</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            {[
              { key: "cafe", label: "Café" },
              { key: "almoco", label: "Almoço" },
              { key: "lanche", label: "Lanche" },
              { key: "jantar", label: "Jantar" },
            ].map(({ key, label }) => (
              <div key={key} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <MealDot type={meals[key]} onSet={() => cycleMeal(key)} />
                <span style={{ fontSize: 10, color: colors.muted, fontWeight: 600 }}>{label}</span>
              </div>
            ))}
          </div>
          <div style={{
            marginTop: 12, padding: "8px 12px", borderRadius: 10,
            background: colors.sage + "18", border: `1px solid ${colors.sage}33`,
            fontSize: 11, color: colors.sage, fontWeight: 700
          }}>
            🥦 2 refeições verdes hoje · +20 pts acumulados
          </div>
        </div>

        {/* Atividade física */}
        <div style={{
          marginTop: 16, background: colors.card, borderRadius: 20, padding: 16,
          border: `1.5px solid ${colors.border}`
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontFamily: "'Fraunces', serif", fontSize: 15, fontWeight: 700, color: colors.ink }}>🥋 judô</div>
              <div style={{ fontSize: 11, color: colors.muted, marginTop: 2 }}>terça e quinta · faixa azul</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 11, color: colors.muted, fontWeight: 600 }}>próxima conquista</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: colors.coral }}>faixa roxa · x2 🏅</div>
            </div>
          </div>
          <button style={{
            width: "100%", marginTop: 12, padding: "9px 0",
            borderRadius: 10, border: "none",
            background: colors.coral + "18", color: colors.coral,
            fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: 12,
            cursor: "pointer"
          }}>✓ registrar treino de hoje</button>
        </div>

      </div>

      {/* Bottom nav */}
      <div style={{
        position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: "100%", maxWidth: 420,
        background: "rgba(255,251,245,0.92)", backdropFilter: "blur(12px)",
        borderTop: `1px solid ${colors.border}`,
        display: "flex", padding: "10px 0 20px",
      }}>
        {[
          { icon: "🏠", label: "início", active: true,  to: "home" },
          { icon: "📖", label: "leitura", active: false, to: "home" },
          { icon: "🌟", label: "recompensas", active: false, to: "friday" },
          { icon: "📊", label: "progresso", active: false, to: "trail" },
        ].map(({ icon, label, active, to }) => (
          <div key={label} style={{
            flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
            cursor: "pointer"
          }}>
            <div style={{
              width: 42, height: 32, borderRadius: 10,
              background: active ? colors.amber + "25" : "transparent",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18, transition: "background 0.2s"
            }}>{icon}</div>
            <div style={{
              fontSize: 10, fontWeight: active ? 800 : 600,
              color: active ? colors.amber : colors.muted
            }}>{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
