import FadeIn from "./common/FadeIn";
import resume from "../data/resume";

// 회사 경력은 타임라인 요약 + 프로젝트별 대표 성과 2개. 문제·수행·성과 전문은 경력기술서(인쇄본) 담당.
const VISIBLE_RESULTS = 2;

// "**구절**" 을 굵게 - 성과 줄에서 핵심 수치·행위만 눈에 띄게 (경력기술서와 같은 표기)
function em(text) {
  return text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

function CompanyTimeline({ company, projects }) {
  return (
    <div className="company-group">
      <div className="company-head">
        <div>
          <span style={{
            fontFamily: "var(--font-sans)", fontSize: "1.05rem", fontWeight: 600,
            color: "var(--color-text-strong)",
          }}>{company.company}</span>
          {company.position && (
            <span style={{ fontSize: "0.88rem", color: "var(--color-text-soft)", marginLeft: "8px" }}>
              {company.position}
            </span>
          )}
          <span style={{
            display: "block", fontFamily: "var(--font-sans)", fontSize: "0.84rem",
            color: "var(--color-muted)", marginTop: "2px",
          }}>{company.role}</span>
        </div>
        <span style={{
          fontFamily: "var(--font-mono)", fontSize: "0.74rem",
          color: "var(--color-muted)", whiteSpace: "nowrap",
        }}>{company.period}</span>
      </div>

      {/* 같은 회사 안의 프로젝트 사이 간격 - 제목·성과 묶음이 서로 구분되도록 넉넉히 (구분선은 두지 않음) */}
      <ul style={{
        listStyle: "none", padding: 0, margin: 0,
        display: "flex", flexDirection: "column", gap: "26px",
      }}>
        {projects.map(p => (
          <li key={p.id} style={{
            display: "flex", justifyContent: "space-between",
            gap: "12px", alignItems: "baseline",
          }}>
            <div style={{ minWidth: 0 }}>
              <span style={{
                fontFamily: "var(--font-sans)", fontSize: "0.94rem", fontWeight: 500,
                color: "var(--color-text)",
              }}>{p.name}</span>
              <span style={{
                display: "block", fontSize: "0.84rem", color: "var(--color-text-soft)",
                marginTop: "3px", lineHeight: 1.6,
              }}>{p.role}</span>
              {p.highlights?.length > 0 && (
                <ul className="exp-results">
                  {p.highlights.slice(0, VISIBLE_RESULTS).map(h => <li key={h}>{em(h)}</li>)}
                </ul>
              )}
            </div>
            <span style={{
              fontFamily: "var(--font-mono)", fontSize: "0.72rem",
              color: "var(--color-muted)", whiteSpace: "nowrap",
            }}>{p.period}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Experience() {
  // 회사(career) 아래로 프로젝트를 묶는다. 데이터 순서(최신순) 유지
  const groups = resume.career.map(c => ({
    company: c,
    projects: resume.projects.filter(p => p.org === c.company),
  }));

  return (
    <section id="experience" className="section" style={{ background: "var(--color-bg-alt)" }}>
      <div className="container">
        <FadeIn>
          <p className="eyebrow">Experience</p>
          <h2 className="section-title">실무 프로젝트</h2>
        </FadeIn>

        <div className="section-content" style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
          {groups.map((g, i) => (
            <FadeIn key={g.company.company} delay={i * 0.05}>
              <CompanyTimeline company={g.company} projects={g.projects} />
            </FadeIn>
          ))}
          <FadeIn>
            <a
              href={`${import.meta.env.BASE_URL}resume.html`}
              target="_blank" rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              실무 프로젝트 상세 보기 ↗
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
