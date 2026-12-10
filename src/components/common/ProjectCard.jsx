import { useEffect, useState } from "react";

const BASE = import.meta.env.BASE_URL;
// 포트폴리오는 선별본 - 카드당 성과 2개까지만. 전문은 별도 경력기술서(resume.html)에
const VISIBLE_HIGHLIGHTS = 2;
const STATUS_CLASS = { active: "tag tag-accent", live: "tag tag-accent", done: "tag" };

function Period({ children }) {
  return (
    <span style={{
      fontFamily: "var(--font-mono)", fontSize: "0.74rem",
      color: "var(--color-muted)", whiteSpace: "nowrap",
    }}>{children}</span>
  );
}

function Bullets({ items, marginTop = "12px" }) {
  if (!items || items.length === 0) return null;
  return (
    <ul style={{
      margin: `${marginTop} 0 0`, padding: 0, listStyle: "none",
      display: "flex", flexDirection: "column", gap: "6px",
    }}>
      {items.map((text, i) => (
        <li key={i} style={{
          fontFamily: "var(--font-sans)", fontSize: "0.9rem", fontWeight: 400,
          color: "var(--color-text-soft)", display: "flex", alignItems: "flex-start",
          gap: "10px", lineHeight: 1.65,
        }}>
          <span style={{
            width: "5px", height: "5px", borderRadius: "50%",
            background: "var(--color-accent)", flexShrink: 0, marginTop: "9px",
          }} />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

// 화면 이미지 원본 보기 - 배경 클릭·닫기 버튼·Esc 로 닫힘
function Lightbox({ image, onClose }) {
  useEffect(() => {
    const onKey = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [onClose]);
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={image.alt} onClick={onClose}>
      <button type="button" className="lightbox-close" aria-label="닫기" onClick={onClose}>×</button>
      <img src={`${BASE}${image.src}`} alt={image.alt} onClick={e => e.stopPropagation()} style={{ cursor: "default" }} />
    </div>
  );
}

// 우측 패널은 실제 화면 이미지가 있는 개인 프로젝트에만. 회사 프로젝트는 텍스트로만
function Panel({ proj, kind }) {
  const [open, setOpen] = useState(false);
  if (kind !== "personal") return null;
  if (proj.image) {
    return (
      <div className="no-print">
        <button type="button" className="card-image-button" onClick={() => setOpen(true)} aria-label={`${proj.image.alt} 크게 보기`}>
          <img
            className="card-image"
            src={`${BASE}${proj.image.src}`}
            alt={proj.image.alt}
            width={proj.image.width}
            height={proj.image.height}
            loading="lazy"
          />
        </button>
        <span className="card-image-hint">클릭하면 크게 볼 수 있습니다</span>
        {open && <Lightbox image={proj.image} onClose={() => setOpen(false)} />}
      </div>
    );
  }
  return null;
}

// 모든 프로젝트 공용 카드. kind: "company" | "personal"
export default function ProjectCard({ proj, kind = "company" }) {
  const hasPanel = kind === "personal" && Boolean(proj.image);
  const meta = kind === "company" ? proj.role : proj.context;
  const links = (proj.links || []).filter(l => l.url);
  // 회사 프로젝트는 성과 2개, 개인 프로젝트는 담당 역할 - 같은 자리, 같은 모양
  const bullets = kind === "company"
    ? (proj.highlights || []).slice(0, proj.visibleHighlights ?? VISIBLE_HIGHLIGHTS)
    : (proj.contributions || []);
  const bulletLabel = kind === "company" ? "핵심 성과" : "직접 구현한 것";

  return (
    <article className="card" id={proj.id ? `proj-${proj.id}` : undefined} style={{ scrollMarginTop: "80px" }}>
      <div className={hasPanel ? "project-grid" : undefined}>
        <div className="card-text">
          <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "flex-start",
            flexWrap: "wrap", gap: "8px",
          }}>
            <h3 style={{
              fontFamily: "var(--font-sans)", fontSize: "1.08rem", fontWeight: 600,
              color: "var(--color-text-strong)", margin: 0, letterSpacing: "-0.01em", lineHeight: 1.4,
            }}>{proj.name}</h3>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", paddingTop: "3px" }}>
              {proj.status && <span className={STATUS_CLASS[proj.statusKind] || "tag"}>{proj.status}</span>}
              <Period>{proj.period}</Period>
            </div>
          </div>

          {meta && (
            <p style={{
              fontFamily: "var(--font-sans)", fontSize: "0.82rem", fontWeight: 500,
              color: "var(--color-muted)", margin: "4px 0 0",
            }}>{meta}</p>
          )}

          {proj.summary && !proj.why && (
            <p style={{
              fontFamily: "var(--font-sans)", fontSize: "0.9rem", fontWeight: 400,
              color: "var(--color-text-soft)", margin: "12px 0 0", lineHeight: 1.7,
            }}>{proj.summary}</p>
          )}

          {/* 개인 프로젝트: 만든 이유 → 내린 선택·바꾼 점. 본인 확인된 내용이 있을 때만 표시 (resume.js 의 why / choice) */}
          {[["만든 이유", proj.why], ["선택과 바꾼 점", proj.choice]].filter(([, text]) => text).map(([label, text]) => (
            <div key={label} style={{ marginTop: "14px" }}>
              <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.8rem", fontWeight: 600, color: "var(--color-accent)" }}>{label}</span>
              <p style={{
                fontFamily: "var(--font-sans)", fontSize: "0.92rem", color: "var(--color-text)",
                margin: "4px 0 0", lineHeight: 1.75, textWrap: "pretty",
              }}>{text}</p>
            </div>
          ))}

          {proj.clients?.length > 0 && (
            <div style={{
              display: "flex", alignItems: "baseline", flexWrap: "wrap", gap: "6px 12px",
              marginTop: "14px", fontFamily: "var(--font-sans)", lineHeight: 1.6,
            }}>
              <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--color-accent)" }}>적용 기관</span>
              <strong style={{ fontSize: "0.94rem", fontWeight: 600, color: "var(--color-text-strong)" }}>
                {proj.clients.join(" · ")}
              </strong>
            </div>
          )}

          {bullets.length > 0 && (
            <div style={{ marginTop: "14px" }}>
              <span style={{
                fontFamily: "var(--font-mono)", fontSize: "0.68rem", fontWeight: 500,
                letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--color-accent)",
              }}>{bulletLabel}</span>
              <Bullets items={bullets} marginTop="8px" />
            </div>
          )}

          {/* 기술 태그는 보조 정보라 본문 아래에 */}
          <div style={{ display: "flex", gap: "5px", flexWrap: "wrap", marginTop: "14px" }}>
            {proj.stack.map((s, i) => <span key={i} className="tag">{s}</span>)}
          </div>

          {links.length > 0 && (
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "14px" }}>
              {links.map((l, i) => (
                <a key={i} href={l.url} target="_blank" rel="noopener noreferrer"
                  className="btn btn-secondary" style={{ padding: "6px 12px", fontSize: "0.82rem" }}>
                  {l.label} ↗
                </a>
              ))}
            </div>
          )}

        </div>

        <Panel proj={proj} kind={kind} />
      </div>
    </article>
  );
}
