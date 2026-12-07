import resume from "../data/resume";

import careerCases from "./careerCases";

const BASE = import.meta.env.BASE_URL;

// 회사 경력만 담는 경력기술서. 1쪽은 표 중심 한 장 요약, 2쪽부터 프로젝트마다 한 쪽씩 같은 표 구성으로 문제·수행·성과 사례.
// 포트폴리오 데이터(resume.js)는 그대로 쓰고, 경력기술서에만 필요한 문구는 이 파일에 둡니다.

// 1쪽 핵심 역량 - "무엇을 잘하는 사람인지" 3줄. 본문 사례(2쪽~)의 확정 문구만 쓰고, **구절**은 굵게 표시.
const STRENGTHS = [
  {
    head: "설정 기반 제품의 데이터 모델·API·화면 설계·개발",
    body: "자산관리 영역 풀스택 전담 - 고객사별 관리 항목·승인 방식을 코드 수정 없이 반영하고, **4개 고객사에 동일 소스 적용**",
  },
  {
    head: "대량 처리 성능 최적화 및 동시성 제어",
    body: "원장 2,000행 이관 **190.2초 → 41.5초**로 단축하고, 행 잠금·UNIQUE 인덱스로 중복 이관과 동시 갱신 유실 방지",
  },
  {
    head: "권한·승인 정책을 서버 처리에 반영",
    body: "조직·역할 기반 검색 권한과 자산 동기화의 자동·승인 반영 로직 구현 - 조회 범위와 원장 변경을 통제하고 변경 이력 기록",
  },
];

// 1쪽 주요 기술 표기 순서 (resume.skills 의 카테고리명)
const SKILL_ORDER = ["Backend", "Database", "Frontend·Desktop", "프로젝트 환경", "AI 개발 도구"];

// 프로젝트별 경력기술서 전용 문구.
// brief/roleShort/teamShort 는 1쪽 프로젝트 표(teamShort 는 "개발 N명" 꼴로 통일), overview/role/tech 는 상세 페이지.
// 인쇄 시 프로젝트는 기본적으로 새 쪽(Sheet)에서 시작하고, samePage 가 true 면 앞 프로젝트에 이어서 같은 쪽에 놓는다.
// 사례 분량이 바뀌면 PDF로 한 쪽을 넘기지 않는지 확인할 것.
const PROJECT_DETAIL = {
  "next-product": {
    brief: "관리자가 데이터 항목·화면을 설정으로 정의하는 노코드 ITSM·ITAM 플랫폼. 금융권 3곳·공공기관 1곳 운영 중",
    roleShort: "자산관리 영역 풀스택 전담",
    teamShort: "개발 5명",
    overview: "Polestar 10의 후속 노코드 IT 서비스·자산관리 플랫폼. 금융권 3곳과 공공기관 1곳 등 4곳에 납품되어 운영 중",
    role: [
      "개발 5명 중 자산관리 영역 풀스택 전담: 데이터 구조 설계, Spring Boot API·외부 수집 연동·Vue 화면 개발",
      "금감원 IT 검사 대응 자산 통합 동기화 설계·개발: 식별 키 우선순위 매칭 엔진, 자동·승인 반영 이원화, 변경 이력 기록",
      "보안취약점 관리 기능 구현: 외부 보안 솔루션 API 연동, 취약점 우선순위·조치기한과 조치·예외·위험수용 상태 추적",
      "엑셀 일괄등록·원장 이관 처리 성능·정합성 개선",
    ],
    tech: "Java 21 · Spring Boot · JPA · Vue · TypeScript · PostgreSQL",
  },
  "polestar10": {
    brief: "JSON 메타데이터로 화면을 구성하는 IT 서비스 요청·결재·자산 관리 통합 웹 제품. 금융권·공공기관 운영 중",
    roleShort: "포털·공통 엔진·공통 컴포넌트",
    teamShort: "개발 5명",
    overview: "JSON 메타데이터로 화면을 구성하는 업무 요청·결재와 자산 관리 통합 웹 제품. 금융권·공공기관 고객사에 적용되어 운영 중",
    role: [
      "포털·공통 엔진·공통 컴포넌트 담당 (개발 5명): 서비스 요청·자산·업무 지식·포털 영역의 동적 화면·공통 컴포넌트 개발",
      "조직·역할 기반 데이터 권한, 통합검색, 결재 위임·채번 등 업무 공통 기능과 운영 설정 관리·화면 설정 버전 관리 개발",
    ],
    tech: "Spring Boot · React · TypeScript · MongoDB",
  },
  "solution-build": {
    brief: "고객사별 소스 수정·현장 패치로 요구를 반영하는 구축형 ITSM·ITAM 솔루션. 공공·민간 고객사 5곳",
    roleShort: "비즈니스 로직 개발 전담",
    teamShort: "개발 2~3명",
    overview: "고객사별 요구를 소스 수정과 현장 패치로 반영하는 구축형 IT 서비스·자산관리 솔루션",
    role: [
      "공공·민간 고객사 5곳 구축, 비즈니스 로직 개발 전담 (고객사당 2~3명 투입): Java/Spring 백엔드·Webix 화면 개발",
      "Oracle/Tibero SQL 튜닝·조직별 대시보드 집계 쿼리 개발 및 현장 대응",
    ],
    tech: "Java · Spring · Quartz · Webix · Oracle · Tibero",
  },
  "gangneung-asan": {
    brief: "대형 종합병원 차세대 의료정보시스템 구축. 외부 의료 데이터 연동과 EMR 업무 화면 개발",
    roleShort: "외부 연동 배치·EMR 화면 개발",
    // teamShort 없음: "개발 3명"이라 적으면 EMR 전체를 3명이 만든 것으로 오해할 수 있음 (공통 파트 인원은 상세 페이지에)
    samePage: true, // 솔루션 구축 아래에 이어서. 사례가 1건이라 한 쪽을 따로 쓰면 절반이 빔
    overview: "대형 종합병원의 차세대 의료정보시스템 구축. 외부 의료 데이터 연동 배치를 설계·구현하고 EMR 업무 화면을 개발",
    role: [
      "공통 파트 3명 중 1명: 외부 의료 API 연동 배치 설계·구현 및 JSch 기반 파일 전송",
      "C#/.NET 기반 EMR 업무 화면 및 Java/Spring 기반 백엔드 개발",
    ],
    tech: "Java · Spring · Spring Batch · MyBatis · JSch · C# · .NET WinForms · ASP.NET",
  },
};

// ── 기간 계산 ──────────────────────────────────────────
function parseYM(text) {
  const m = text.match(/(\d{4})\.(\d{2})/);
  return m ? { y: Number(m[1]), m: Number(m[2]) } : null;
}
// "2022.01 ~ 2023.03" → 15, "2024.01 ~ 현재" → 이번 달 제외 개월 수 (사람인 경력 집계와 같은 방식)
function monthsOf(period) {
  const [from, to] = period.split("~").map(t => t.trim());
  const start = parseYM(from);
  if (!start) return 0;
  const end = parseYM(to);
  if (end) return (end.y - start.y) * 12 + (end.m - start.m) + 1;
  const now = new Date();
  return (now.getFullYear() - start.y) * 12 + (now.getMonth() + 1 - start.m);
}
function fmtMonths(n) {
  const y = Math.floor(n / 12);
  const m = n % 12;
  return [y ? `${y}년` : "", m ? `${m}개월` : ""].filter(Boolean).join(" ") || "0개월";
}

// ── 공통 조각 ──────────────────────────────────────────
function Block({ title, children }) {
  return <section className="rs-block"><h2 className="rs-block-title">{title}</h2>{children}</section>;
}

// 성과 문자열의 **구절**을 굵게 렌더 (경력기술서 전용 표기)
function em(text) {
  return text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

// "IT 서비스·자산관리 신제품 (Polestar 10 후속)" 처럼 끝에 괄호가 붙은 이름은 괄호 안에서 줄이 끊기지 않게
// 괄호 묶음을 한 덩어리로 렌더 → 좁은 칸에서는 "신제품 / (Polestar 10 후속)" 으로 의미 단위로 나뉜다.
function projectName(name) {
  const m = name.match(/^(.*\S)\s+(\([^()]*\))$/);
  if (!m) return name;
  return <>{m[1]} <span className="rs-nowrap">{m[2]}</span></>;
}

// 인쇄 한 쪽 단위. 쪽 번호는 아래에 "n / 전체" 로 표시 (브라우저 머리글·바닥글과 무관하게 항상 찍힘)
function Sheet({ no, total, children }) {
  return (
    <section className="rs-sheet">
      {children}
      <footer className="rs-sheet-no">{no} / {total}</footer>
    </section>
  );
}

// ── 1쪽: 한 장 요약 ──────────────────────────────────────
function Cover({ projects, totalMonths }) {
  const photo = resume.resumePhoto;
  return (
    <section className="rs-cover">
      <header className="rs-top">
        {photo && <img className="rs-photo" src={`${BASE}${photo.src}`} alt={photo.alt || resume.name} width={100} height={140} />}
        <div className="rs-top-text">
          <h1>{resume.name}<span>백엔드 기반 풀스택 개발자 · 경력 {fmtMonths(totalMonths)}</span></h1>
          <div className="rs-contact">
            <a href={`tel:${resume.contact.phone}`}>{resume.contact.phone}</a>
            <a href={`mailto:${resume.contact.email}`}>{resume.contact.email}</a>
            <a href={resume.contact.portfolio} target="_blank" rel="noreferrer">포트폴리오 ↗</a>
            <a href={resume.contact.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>
      </header>

      <Block title="핵심 역량">
        <ul className="rs-strengths">
          {STRENGTHS.map(s => (
            <li key={s.head}><b>{s.head}</b>{em(s.body)}</li>
          ))}
        </ul>
      </Block>

      <Block title="경력">
        <table className="rs-table rs-table-career">
          <thead><tr><th>회사</th><th>기간</th><th>직급</th><th>담당</th></tr></thead>
          <tbody>
            {resume.career.map(c => (
              <tr key={c.company}>
                <td><b>{c.company}</b></td>
                {/* 재직 개월 수는 적지 않는다: PDF로 전달한 뒤 달이 바뀌면 틀린 숫자가 남음 */}
                <td>{c.period}</td>
                <td>{c.position}</td>
                <td>{c.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Block>

      <Block title="주요 기술">
        {SKILL_ORDER.filter(cat => resume.skills[cat]).map(cat => (
          <p className="rs-skill-line" key={cat}><b>{cat}</b><span>{resume.skills[cat].join(" · ")}</span></p>
        ))}
      </Block>

      <Block title="프로젝트">
        <table className="rs-table rs-table-projects">
          <thead><tr><th>프로젝트</th><th>소개</th><th>역할 · 인원</th></tr></thead>
          <tbody>
            {projects.map(p => {
              const d = PROJECT_DETAIL[p.id];
              return (
                <tr key={p.id}>
                  <td><b>{projectName(p.name)}</b><small>{p.org} · {p.period}</small></td>
                  <td>{d.brief}</td>
                  <td>{d.roleShort}{d.teamShort && <small>{d.teamShort}</small>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Block>

      <div className="rs-cols">
        <Block title="자격증">
          <ul className="rs-plain">
            {resume.certifications.map(c => <li key={c.name}><b>{c.name}</b><span>{c.org} · {c.date}</span></li>)}
          </ul>
        </Block>
        <Block title="학력 · 수상">
          <ul className="rs-plain">
            <li><b>{resume.education.school}</b><span>{resume.education.period} · 학점 {resume.education.gpa}</span></li>
            {/* 1쪽에는 대표 수상 1건만. 나머지 수상은 웹 포트폴리오에 */}
            {resume.awards.slice(0, 1).map(a => <li key={a.name}><b>{a.name}</b><span>{a.date}</span></li>)}
          </ul>
        </Block>
      </div>
    </section>
  );
}

// ── 2쪽~: 프로젝트별 사례 상세 (1쪽과 같은 블록 제목 + 표 구성) ──
// 여러 줄 항목(담당 범위·수행·성과)은 표 칸 안에서 점 목록으로 표시
function Lines({ items, emphasis = false }) {
  return <ul className="rs-lines">{items.map((text, i) => <li key={i}>{emphasis ? em(text) : text}</li>)}</ul>;
}

// 사례 하나 = 표 하나. 제목 행(회색) 아래 문제·수행·성과 행. 라벨 열은 1쪽 표의 머리글과 같은 회색 th.
function CaseTable({ item, index }) {
  return (
    <table className="rs-table rs-kv rs-kv-case">
      <thead>
        <tr><th colSpan={2}><span className="rs-case-no">{String(index + 1).padStart(2, "0")}</span>{item.title}</th></tr>
      </thead>
      <tbody>
        {item.problem && <tr><th scope="row">문제</th><td>{item.problem}</td></tr>}
        {item.solution && <tr><th scope="row">수행</th><td>{Array.isArray(item.solution) ? <Lines items={item.solution} /> : item.solution}</td></tr>}
        {item.results?.length > 0 && (
          <tr className="rs-outcome">
            <th scope="row">성과</th>
            <td>
              <Lines items={item.results} emphasis />
              {item.resultNote && <p className="rs-result-note">측정 기준: {item.resultNote}</p>}
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

// 프로젝트 상세: 회사·직급 눈썹 줄 → 프로젝트명(블록 제목) → 개요 표 → "문제 해결 사례" 블록 → 사례 표.
// 어느 쪽(Sheet)에 놓이는지는 ResumePrint 에서 samePage 로 묶어 정한다.
function ProjectPage({ project, company }) {
  const detail = PROJECT_DETAIL[project.id];
  if (!detail) return null; // 경력기술서에 정리하지 않은 프로젝트는 건너뜀 (id 가 바뀌어도 페이지 전체가 깨지지 않게)
  const cases = careerCases[project.id] || [];
  return (
    <article className="rs-project">
      <p className="rs-eyebrow rs-project-eyebrow">경력 상세 · {project.org}{company && ` · ${company.position}`}</p>
      <h2 className="rs-block-title rs-project-title"><span>{projectName(project.name)}</span><span className="rs-period">{project.period}</span></h2>
      <table className="rs-table rs-kv rs-kv-project">
        <tbody>
          <tr><th scope="row">소개</th><td>{detail.overview}</td></tr>
          <tr><th scope="row">담당 범위</th><td><Lines items={detail.role} /></td></tr>
          <tr><th scope="row">사용 기술</th><td>{detail.tech}</td></tr>
        </tbody>
      </table>
      {cases.length > 0 && (
        <section className="rs-block rs-cases">
          <h2 className="rs-block-title">문제 해결 사례</h2>
          {cases.map((item, index) => <CaseTable key={item.title} item={item} index={index} />)}
        </section>
      )}
    </article>
  );
}

export default function ResumePrint() {
  const projects = resume.projects.filter(p => PROJECT_DETAIL[p.id]);
  const totalMonths = resume.career.reduce((sum, c) => sum + monthsOf(c.period), 0);
  // 2쪽~: 프로젝트마다 한 쪽. samePage 인 프로젝트는 바로 앞 쪽에 이어 붙인다.
  const sheets = [];
  projects.forEach(p => {
    if (PROJECT_DETAIL[p.id].samePage && sheets.length) sheets[sheets.length - 1].push(p);
    else sheets.push([p]);
  });
  const total = sheets.length + 1;
  return (
    <main className="rs-page">
      <Sheet no={1} total={total}>
        <div className="rs-toolbar">
          <p className="rs-eyebrow">경력기술서</p>
          <button className="no-print" type="button" onClick={() => window.print()}>PDF로 저장</button>
        </div>
        <Cover projects={projects} totalMonths={totalMonths} />
      </Sheet>

      {sheets.map((group, i) => (
        <Sheet key={group[0].id} no={i + 2} total={total}>
          {group.map(project => (
            <ProjectPage key={project.id} project={project} company={resume.career.find(c => c.company === project.org)} />
          ))}
        </Sheet>
      ))}
    </main>
  );
}
