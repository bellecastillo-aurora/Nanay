import { useState, useEffect, useRef } from "react";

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

const missions = [
  { id: 1, day: "Seg", title: "Guardar brinquedos sem lembrete", done: true, points: 20, date: "19 mai" },
  { id: 2, day: "Ter", title: "Organizar a mochila sozinho antes de dormir", done: true, points: 20, date: "20 mai" },
  { id: 3, day: "Qua", title: "Arrumar o quarto antes do café", done: true, points: 20, date: "21 mai" },
  { id: 4, day: "Qui", title: "Escolher e separar a roupa do dia seguinte", done: true, points: 20, date: "22 mai" },
  { id: 5, day: "Sex", title: "Guardar brinquedos sem lembrete", done: false, points: 20, date: "hoje" },
  { id: 6, day: "Sáb", title: "Organizar a gaveta de roupas", done: false, points: 20, date: "amanhã" },
  { id: 7, day: "Dom", title: "Preparar a mochila para a semana", done: false, points: 20, date: "26 mai" },
];

const milestones = [
  { at: 3, label: "primeira sequência", icon: "🌱", reached: true },
  { at: 7, label: "uma semana inteira", icon: "⭐", reached: false },
  { at: 14, label: "duas semanas", icon: "🌟", reached: false },
  { at: 30, label: "um mês", icon: "🏆", reached: false },
];

const NODE_COUNT = 7;
const DONE_COUNT = 4;

const TreeNode = ({ index, done, active, milestone, onClick }) => {
  const [hovered, setHovered] = useState(false);
  const isLeft = index % 2 === 0;
  const size = active ? 52 : done ? 44 : 38;

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: isLeft ? "flex-start" : "flex-end",
      width: "100%",
      paddingLeft: isLeft ? 32 : 0,
      paddingRight: isLeft ? 0 : 32,
      position: "relative",
    }}>
      {milestone && (
        <div style={{
          position: "absolute",
          [isLeft ? "right" : "left"]: 24,
          top: "50%", transform: "translateY(-50%)",
          background: milestone.reached ? colors.amber + "22" : colors.border + "88",
          border: `1px solid ${milestone.reached ? colors.amber + "55" : colors.border}`,
          borderRadius: 20, padding: "3px 10px",
          fontSize: 10, fontWeight: 700,
          color: milestone.reached ? colors.amber : colors.muted,
          whiteSpace: "nowrap",
          display: "flex", alignItems: "center", gap: 4,
        }}>
          {milestone.icon} {milestone.label}
        </div>
      )}

      <div
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          width: size, height: size,
          borderRadius: "50%",
          background: active
            ? `linear-gradient(135deg, ${colors.violet}, ${colors.sky})`
            : done
              ? `linear-gradient(135deg, ${colors.violet}cc, ${colors.violet}88)`
              : colors.warm,
          border: active
            ? `3px solid ${colors.violet}88`
            : done
              ? "none"
              : `2px dashed ${colors.border}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          cursor: "pointer",
          boxShadow: active
            ? `0 6px 24px ${colors.violet}44, 0 0 0 6px ${colors.violet}18`
            : done
              ? `0 3px 12px ${colors.violet}33`
              : "none",
          transition: "all 0.3s ease",
          transform: hovered ? "scale(1.08)" : "scale(1)",
          position: "relative",
          zIndex: 2,
        }}
      >
        <span style={{ fontSize: active ? 22 : done ? 18 : 14 }}>
          {active ? "🧩" : done ? "✓" : "·"}
        </span>
        {active && (
          <div style={{
            position: "absolute", inset: -6,
            borderRadius: "50%",
            border: `2px solid ${colors.violet}33`,
            animation: "pulse 2s ease infinite",
          }} />
        )}
      </div>
    </div>
  );
};

const MissionCard = ({ mission, visible }) => (
  <div style={{
    background: mission.done ? colors.violet + "12" : colors.warm,
    border: `1.5px solid ${mission.done ? colors.violet + "33" : colors.border}`,
    borderRadius: 14, padding: "12px 14px",
    display: "flex", alignItems: "center", gap: 12,
    opacity: visible ? 1 : 0,
    transform: visible ? "translateX(0)" : "translateX(20px)",
    transition: "all 0.35s ease",
  }}>
    <div style={{
      width: 36, height: 36, borderRadius: 10, flexShrink: 0,
      background: mission.done ? colors.violet + "25" : colors.border + "88",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 16,
    }}>
      {mission.done ? "✓" : mission.date === "hoje" ? "🧩" : "○"}
    </div>
    <div style={{ flex: 1 }}>
      <div style={{
        fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: 13,
        color: mission.done ? colors.muted : colors.ink,
        textDecoration: mission.done ? "line-through" : "none",
      }}>{mission.title}</div>
      <div style={{ fontSize: 10, color: colors.muted, fontWeight: 600, marginTop: 2 }}>
        {mission.day} · {mission.date}
      </div>
    </div>
    <div style={{
      fontSize: 12, fontWeight: 800,
      color: mission.done ? colors.violet : colors.muted,
    }}>
      {mission.done ? `+${mission.points}` : `${mission.points} pts`}
    </div>
  </div>
);

export default function Trail({ navigate }) {
  const [selectedNode, setSelectedNode] = useState(DONE_COUNT - 1);
  const [showChild, setShowChild] = useState(false);
  const [cardsVisible, setCardsVisible] = useState(false);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fraunces:ital,wght@0,700;1,700&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body { background: ${colors.bg}; }
      @keyframes pulse { 0%,100%{opacity:0.6;transform:scale(1)} 50%{opacity:1;transform:scale(1.06)} }
      @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
      @keyframes fadeIn { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
      .float { animation: float 3s ease infinite; }
      .fade-in { animation: fadeIn 0.4s ease both; }
    `;
    document.head.appendChild(style);
    setTimeout(() => setCardsVisible(true), 200);
    return () => document.head.removeChild(style);
  }, []);

  const progress = DONE_COUNT / NODE_COUNT;

  return (
    <div style={{
      minHeight: "100vh", background: colors.bg,
      fontFamily: "'Nunito', sans-serif",
      maxWidth: 420, margin: "0 auto",
      paddingBottom: 100,
    }}>

      {/* Header */}
      <div style={{
        padding: "52px 24px 20px",
        background: `linear-gradient(160deg, ${colors.violet}18 0%, ${colors.bg} 65%)`,
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: -40, right: -40,
          width: 160, height: 160, borderRadius: "50%",
          background: colors.violet + "12",
        }} />

        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: colors.violet + "22", border: `1px solid ${colors.violet}33`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16, cursor: "pointer",
          }} onClick={() => navigate && navigate('home')}>←</div>
          <div style={{ fontSize: 11, fontWeight: 700, color: colors.muted, letterSpacing: 1, textTransform: "uppercase" }}>
            trilha de habilidade
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <div style={{
                width: 40, height: 40, borderRadius: 12,
                background: `linear-gradient(135deg, ${colors.violet}, ${colors.sky})`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 20, boxShadow: `0 4px 12px ${colors.violet}44`,
              }}>🧩</div>
              <div style={{
                fontFamily: "'Fraunces', serif", fontStyle: "italic",
                fontSize: 22, fontWeight: 700, color: colors.ink, lineHeight: 1.1,
              }}>organização<br />pessoal</div>
            </div>
            <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
              <span style={{
                background: colors.violet + "22", color: colors.violet,
                fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20,
              }}>2º setênio</span>
              <span style={{
                background: colors.amber + "22", color: colors.amber,
                fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20,
              }}>em progresso</span>
            </div>
          </div>

          <div style={{ textAlign: "center" }}>
            <div style={{ position: "relative", width: 72, height: 72 }}>
              <svg width="72" height="72" style={{ transform: "rotate(-90deg)", position: "absolute" }}>
                <circle cx="36" cy="36" r="30" fill="none" stroke={colors.border} strokeWidth="6" />
                <circle cx="36" cy="36" r="30" fill="none"
                  stroke={colors.violet} strokeWidth="6"
                  strokeDasharray={`${progress * 188.5} 188.5`}
                  strokeLinecap="round"
                  style={{ transition: "stroke-dasharray 1.2s ease" }}
                />
              </svg>
              <div style={{
                position: "absolute", inset: 0,
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
              }}>
                <div style={{ fontWeight: 900, fontSize: 18, color: colors.violet, lineHeight: 1 }}>{DONE_COUNT}</div>
                <div style={{ fontSize: 9, color: colors.muted, fontWeight: 700 }}>de {NODE_COUNT}</div>
              </div>
            </div>
            <div style={{ fontSize: 10, fontWeight: 700, color: colors.muted, marginTop: 4 }}>missões</div>
          </div>
        </div>

        {/* Streak */}
        <div style={{
          marginTop: 16, padding: "10px 14px", borderRadius: 14,
          background: colors.card, border: `1.5px solid ${colors.amber}44`,
          display: "flex", alignItems: "center", gap: 10,
        }}>
          <span style={{ fontSize: 22 }} className="float">🔥</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 800, fontSize: 13, color: colors.ink }}>4 dias seguidos</div>
            <div style={{ fontSize: 11, color: colors.muted }}>mais 3 dias para o bônus de sequência</div>
          </div>
          <div style={{
            fontWeight: 900, fontSize: 16, color: colors.amber,
            background: colors.amber + "18", padding: "4px 10px", borderRadius: 10,
          }}>+30</div>
        </div>
      </div>

      {/* Toggle */}
      <div style={{ padding: "16px 20px 0" }}>
        <div style={{
          display: "flex", background: colors.warm,
          borderRadius: 14, padding: 4, gap: 4,
        }}>
          {["trilha visual", "histórico"].map((tab, i) => (
            <button
              key={tab}
              onClick={() => setShowChild(i === 1)}
              style={{
                flex: 1, padding: "8px 0",
                borderRadius: 10, border: "none",
                background: (showChild ? i === 1 : i === 0) ? colors.card : "transparent",
                color: (showChild ? i === 1 : i === 0) ? colors.ink : colors.muted,
                fontFamily: "'Nunito', sans-serif",
                fontWeight: 700, fontSize: 13, cursor: "pointer",
                boxShadow: (showChild ? i === 1 : i === 0) ? "0 2px 8px #0000000f" : "none",
                transition: "all 0.2s",
              }}
            >{tab}</button>
          ))}
        </div>
      </div>

      {/* TRILHA VISUAL */}
      {!showChild && (
        <div style={{ padding: "24px 20px 0" }}>

          {/* Milestones */}
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
            {milestones.map((m, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{
                  width: 34, height: 34, borderRadius: 50,
                  background: m.reached ? colors.amber + "22" : colors.border + "88",
                  border: `2px solid ${m.reached ? colors.amber : colors.border}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 15,
                }}>{m.icon}</div>
                <div style={{ fontSize: 9, color: m.reached ? colors.amber : colors.muted, fontWeight: 700 }}>
                  {m.at}d
                </div>
              </div>
            ))}
          </div>

          {/* Nodes */}
          <div style={{ position: "relative" }}>
            <div style={{
              position: "absolute", left: "50%", top: 0, bottom: 0,
              width: 2, background: `linear-gradient(to bottom, ${colors.violet}44, ${colors.border})`,
              transform: "translateX(-50%)", zIndex: 0,
            }} />
            <div style={{
              position: "absolute", left: "50%", top: 0,
              width: 2, background: colors.violet,
              height: `${(DONE_COUNT / NODE_COUNT) * 100}%`,
              transform: "translateX(-50%)", zIndex: 1,
              transition: "height 1.2s ease",
            }} />
            <div style={{ display: "flex", flexDirection: "column", gap: 28, position: "relative", zIndex: 2 }}>
              {missions.map((m, i) => (
                <div key={m.id} className="fade-in" style={{ animationDelay: `${i * 0.07}s` }}>
                  <TreeNode
                    index={i}
                    done={m.done}
                    active={i === DONE_COUNT || (i === DONE_COUNT - 1 && !missions[DONE_COUNT])}
                    milestone={milestones.find(ml => ml.at - 1 === i)}
                    onClick={() => setSelectedNode(i)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Selected detail */}
          {selectedNode !== null && (
            <div style={{
              marginTop: 28, padding: 16,
              background: colors.card, borderRadius: 20,
              border: `1.5px solid ${missions[selectedNode]?.done ? colors.violet + "44" : colors.border}`,
              boxShadow: `0 4px 20px ${colors.violet}18`,
            }} className="fade-in">
              <div style={{ fontSize: 10, fontWeight: 700, color: colors.muted, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>
                {missions[selectedNode]?.done ? "missão concluída" : "próxima missão"}
              </div>
              <div style={{ fontWeight: 800, fontSize: 15, color: colors.ink, marginBottom: 6 }}>
                {missions[selectedNode]?.title}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: 11, color: colors.muted }}>
                  {missions[selectedNode]?.day} · {missions[selectedNode]?.date}
                </div>
                <div style={{
                  fontWeight: 900, fontSize: 14,
                  color: missions[selectedNode]?.done ? colors.violet : colors.muted,
                }}>
                  {missions[selectedNode]?.done
                    ? `+${missions[selectedNode]?.points} pts ✓`
                    : `${missions[selectedNode]?.points} pts`}
                </div>
              </div>
              {!missions[selectedNode]?.done && (
                <button style={{
                  width: "100%", marginTop: 12, padding: "10px 0",
                  borderRadius: 12, border: "none",
                  background: `linear-gradient(135deg, ${colors.violet}, ${colors.sky})`,
                  color: "#fff", fontFamily: "'Nunito', sans-serif",
                  fontWeight: 800, fontSize: 13, cursor: "pointer",
                  boxShadow: `0 4px 14px ${colors.violet}44`,
                }}>✓ validar missão</button>
              )}
            </div>
          )}

          {/* Momento juntos */}
          <div style={{
            marginTop: 20, padding: 16, borderRadius: 20,
            background: `linear-gradient(135deg, ${colors.violet}14, ${colors.sky}14)`,
            border: `1.5px solid ${colors.violet}33`,
            display: "flex", alignItems: "center", gap: 14,
          }}>
            <div style={{ fontSize: 32 }} className="float">👨‍👦</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: 15, color: colors.ink }}>
                momento juntos
              </div>
              <div style={{ fontSize: 11, color: colors.muted, marginTop: 2 }}>
                Abra esta tela com o Miguel para celebrar o progresso dele
              </div>
            </div>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: colors.violet, display: "flex",
              alignItems: "center", justifyContent: "center",
              fontSize: 16, cursor: "pointer",
              boxShadow: `0 3px 10px ${colors.violet}44`,
            }}>▶</div>
          </div>
        </div>
      )}

      {/* HISTÓRICO */}
      {showChild && (
        <div style={{ padding: "20px 20px 0" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {missions.map((m) => (
              <MissionCard key={m.id} mission={m} visible={cardsVisible} />
            ))}
          </div>
          <div style={{
            marginTop: 16, padding: "14px 16px", borderRadius: 16,
            background: colors.card, border: `1.5px solid ${colors.border}`,
            display: "flex", justifyContent: "space-between", alignItems: "center",
          }}>
            <div>
              <div style={{ fontSize: 11, color: colors.muted, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5 }}>pontos desta trilha</div>
              <div style={{ fontWeight: 900, fontSize: 26, color: colors.violet, lineHeight: 1.1, marginTop: 2 }}>
                80 <span style={{ fontSize: 12, fontWeight: 600, color: colors.muted }}>pts</span>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 11, color: colors.muted, fontWeight: 700 }}>bônus sequência</div>
              <div style={{ fontWeight: 800, fontSize: 16, color: colors.amber }}>+30 em 3 dias</div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom nav */}
      <div style={{
        position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: "100%", maxWidth: 420,
        background: "rgba(255,251,245,0.92)", backdropFilter: "blur(12px)",
        borderTop: `1px solid ${colors.border}`,
        display: "flex", padding: "10px 0 20px",
      }}>
        {[
          { icon: "🏠", label: "início", active: false, to: "home" },
          { icon: "📖", label: "leitura", active: false, to: "home" },
          { icon: "🌟", label: "recompensas", active: false, to: "friday" },
          { icon: "📊", label: "progresso", active: true, to: "trail" },
        ].map(({ icon, label, active, to }) => (
          <div key={label} onClick={() => navigate && navigate(to)} style={{
            flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
            cursor: "pointer",
          }}>
            <div style={{
              width: 42, height: 32, borderRadius: 10,
              background: active ? colors.violet + "25" : "transparent",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18, transition: "background 0.2s",
            }}>{icon}</div>
            <div style={{
              fontSize: 10, fontWeight: active ? 800 : 600,
              color: active ? colors.violet : colors.muted,
            }}>{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
