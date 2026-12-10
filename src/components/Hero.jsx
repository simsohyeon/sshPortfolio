import { useState } from "react";
import resume, { careerLength } from "../data/resume";

export default function Hero() {
  const emailUrl = `mailto:${resume.contact.email}?subject=${encodeURIComponent("채용 문의")}`;
  // 기본 메일 앱이 없는 PC에서는 mailto 클릭이 무반응이라, 클릭 시 주소를 복사해 두고 복사됨을 표시.
  // 클립보드까지 막힌 환경을 위해 주소는 버튼 아래에 항상 노출.
  const [copied, setCopied] = useState(false);
  const copyEmail = () => {
    navigator.clipboard?.writeText(resume.contact.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {});
  };
  // 주 버튼: 실무 경력 섹션으로 스크롤 (해시 이동 대신 부드럽게)
  const goProjects = e => {
    const el = document.getElementById("projects");
    if (el) { e.preventDefault(); el.scrollIntoView({ behavior: "smooth", block: "start" }); }
  };

  return (
    <section id="hero" style={{
      paddingTop: "calc(var(--nav-height) + 40px)",
      paddingBottom: "48px",
      background: "var(--color-bg)",
    }}>
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">{resume.heroEyebrow}</p>

          <h1 style={{
            fontFamily: "var(--font-sans)",
            fontSize: "clamp(1.85rem, 4.6vw, 2.6rem)",
            fontWeight: 600,
            color: "var(--color-text-strong)",
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
            margin: "10px 0 0",
          }}>
            {resume.name},{" "}
            <span style={{ color: "var(--color-accent)", whiteSpace: "pre-line" }}>{resume.heroTitle || resume.title}</span>
          </h1>


          {/* 직무·경력 / 주력 기술 - 본문보다 선명하게 */}
          {resume.heroMeta && (
            <p style={{
              fontFamily: "var(--font-sans)",
              fontSize: "1rem",
              fontWeight: 600,
              color: "var(--color-text-strong)",
              marginTop: "14px",
              lineHeight: 1.7,
              whiteSpace: "pre-line",
            }}>
              {[resume.heroMeta[0] + " · 경력 " + careerLength(), ...resume.heroMeta.slice(1)].join("\n")}
            </p>
          )}

          {/* 무엇을 잘하는 개발자인지 - 두 문장 */}
          <p style={{
            fontFamily: "var(--font-sans)",
            fontSize: "1.02rem",
            fontWeight: 400,
            color: "var(--color-text-soft)",
            marginTop: "16px",
            lineHeight: 1.75,
            textWrap: "pretty",
          }}>
            {resume.heroIntro}
          </p>

          {/* 주 버튼은 개인 프로젝트(화면 순서상 About 다음), 보조는 경력기술서. 연락처·GitHub 는 아래 작은 링크로 */}
          <div className="cta-group" style={{ marginTop: "26px" }}>
            <a href="#projects" onClick={goProjects} className="btn btn-primary">
              프로젝트 보기
            </a>
            <a href={`${import.meta.env.BASE_URL}resume.html`} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              경력기술서 ↗
            </a>
          </div>

          <p className="hero-links no-print">
            <a href={emailUrl} onClick={copyEmail} title="클릭하면 주소가 복사됩니다">
              {copied ? "주소 복사됨 ✓" : resume.contact.email}
            </a>
            <a href={resume.contact.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </p>

          {/* 인쇄/PDF 저장 시에만 노출되는 연락처 영역 */}
          <div className="print-only print-contact">
            <div><strong>Email</strong> &nbsp; {resume.contact.email}</div>
            <div><strong>Phone</strong> &nbsp; {resume.contact.phone}</div>
            <div><strong>GitHub</strong> &nbsp; {resume.contact.github}</div>
          </div>
        </div>

        {/* 우측: (사진이 있으면) 프로필 + 팩트 카드 - 경력 · 역할 범위 · 대표 성과 */}
        <div className="hero-side">
          {resume.photo && (
            <img
              className="hero-photo"
              src={`${import.meta.env.BASE_URL}${resume.photo.src}`}
              alt={resume.photo.alt || resume.name}
              width={112}
              height={112}
            />
          )}
          <dl className="fact-card" style={{ width: "100%" }}>
            {resume.stats.map((s, i) => (
              <div key={i} className="fact">
                <dt>{s.label}</dt>
                <dd>
                  <strong>{s.value}</strong>
                  <span>{s.sub}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
