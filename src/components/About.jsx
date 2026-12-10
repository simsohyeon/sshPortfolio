import FadeIn from "./common/FadeIn";
import resume from "../data/resume";

export default function About() {
  return (
    <section id="about" className="section" style={{ background: "var(--color-bg)" }}>
      <div className="container">
        <FadeIn>
          <p className="eyebrow">About</p>
          <h2 className="section-title">개발자 심소현</h2>

          {/* 빈 줄(\n\n)로 문단 구분 */}
          {resume.aboutShort.split(/\n\s*\n/).map((para, i) => (
            <p key={i} style={{
              fontFamily: "var(--font-sans)",
              fontSize: "1.02rem",
              fontWeight: 400,
              color: "var(--color-text-soft)",
              lineHeight: 1.9,
              marginTop: i === 0 ? "22px" : "14px",
              textWrap: "pretty",
            }}>{para}</p>
          ))}

        </FadeIn>
      </div>
    </section>
  );
}
