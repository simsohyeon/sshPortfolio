import FadeIn from "./common/FadeIn";
import resume from "../data/resume";

// 구성: 경력 연표 4줄(회사 · 프로젝트 / 역할 / 기간) → 경력기술서 링크. 설명은 붙이지 않는다 - 상세는 경력기술서(resume.html) 담당.
// 회사·프로젝트별 담당 범위와 성과 전문은 경력기술서(resume.html) 담당.

export default function Experience() {
  const timeline = resume.projects.filter(p => p.timeline);

  return (
    <section id="experience" className="section" style={{ background: "var(--color-bg)" }}>
      <div className="container">
        {/* 제목 오른쪽에 경력기술서 버튼 (첫 화면 버튼과 같은 이름) */}
        <FadeIn>
          <p className="eyebrow">Experience</p>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "12px" }}>
            <h2 className="section-title" style={{ margin: 0 }}>경력</h2>
            <a href={`${import.meta.env.BASE_URL}resume.html`} target="_blank" rel="noopener noreferrer" className="btn btn-secondary no-print">
              경력기술서 ↗
            </a>
          </div>
        </FadeIn>

        <FadeIn>
          <ul className="career-timeline section-content">
            {timeline.map(p => (
              <li key={p.id}>
                <div>
                  <strong>{p.timeline.name}</strong>
                  <span>{p.timeline.role}</span>
                </div>
                <time>{p.period}</time>
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
