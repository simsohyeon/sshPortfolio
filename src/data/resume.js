import careerCases from "../print/careerCases.js";

// ✏️ 이 파일만 수정하면 포트폴리오 전체에 반영됩니다.
//
// 구조: 프로젝트(projects)가 1급 단위입니다. 회사 경력은 career(연표)로 분리했습니다.
//
// 🔴 [확인필요] 표시가 붙은 값은 제가 기존 내용에서 추론해 채운 "초안"입니다.
//    면접에서 그대로 말할 내용이므로, 반드시 본인 경험·표현으로 검토/수정하세요.
//    특히 role(기여도), decision(의사결정), retrospective(회고), 링크 URL을 확인하세요.

const resume = {
  name: "심소현",
  nameEn: "Sim Sohyeon",
  title: "Full Stack Developer",
  // 첫 화면 상단 작은 라벨. 재직 중 공개 페이지라 구직 표시 대신 중립 문구
  heroEyebrow: "Portfolio · 2026",
  // 프로필 사진(선택). public/images 에 넣고 { src: "images/profile.jpg", alt: "심소현" } 으로 채우면 첫 화면 우측 상단에 표시. 없으면 자리 없이 렌더
  photo: null,
  // 경력기술서(resume.html) 1쪽 상단 사진. 웹 첫 화면(photo)과 별개. 원본 354×472, 인쇄 22×30mm
  resumePhoto: { src: "images/profile.jpg", alt: "심소현" },
  tagline: "IT 서비스·자산관리 제품의 데이터 모델·API부터 화면까지 만드는 풀스택 개발자",
  contact: {
    email: "tlathgus3466@gmail.com",
    phone: "010-4415-3460",
    github: "https://github.com/simsohyeon",
    portfolio: "https://simsohyeon.github.io/sshPortfolio/",
  },
  keywords: [
    "도메인·API 설계",
    "화면 개발",
    "조회 성능 개선",
    "개발 자동화"
  ],
  aboutShort: "엔키아에서 IT 서비스·자산관리 제품을 개발해 왔고, 현재는 금융권 3곳과 공공기관 1곳에 납품된 노코드 신제품의 자산관리 영역을 풀스택으로 전담합니다. 원장 이관·입고 승인 같은 일괄 처리 성능 개선을 맡았고, Polestar 10에서는 공통 화면 컴포넌트와 권한 기반 통합검색, 결재 위임·채번 같은 업무 공통 기능을 개발했습니다. AI 코딩 도구에는 커밋 전 테스트·영향도 점검을 적용했으며, 직접 만든 매뉴얼 생성·개발환경 설정 도구는 팀 표준이 됐습니다.",
  about: "엔키아에서 IT 서비스·자산관리 제품을 개발해 왔습니다. 현재는 노코드 신제품의 자산관리 영역을 풀스택으로 전담하고 있고, 제품은 금융권 3곳과 공공기관 1곳 등 4곳에 고객사별 분기 소스 없이 동일 소스로 납품되어 운영 중입니다.\n\n신제품에서는 관리 항목 빌더 기반 데이터 구조 설계와 원장 이관·입고 승인 성능 개선을 맡았습니다. Polestar 10에서는 서비스 요청·자산·업무 지식·포털 영역의 동적 화면과 공통 컴포넌트를 개발하고, 권한 기반 통합검색과 결재 위임·채번 같은 업무 공통 기능을 구현했습니다. 그 전에는 고객사별 구축형 솔루션 5곳의 구축을 전담했습니다.\n\nAI 코딩 도구로 개발할 때는 커밋 전에 테스트와 영향도 점검을 반드시 거치게 해 두었습니다. 직접 만든 매뉴얼 생성·개발환경 설정 도구는 팀 표준이 됐습니다.",
  stats: [
    {
      "label": "주력 기술",
      "value": "Java / Spring",
      "sub": "React · Vue · TypeScript 화면 개발"
    },
    {
      "label": "경력",
      "value": "약 4년",
      "sub": "IT 서비스·자산관리 제품 · 의료정보시스템"
    },
    {
      "label": "현재",
      "value": "신제품 자산관리 영역 전담",
      "sub": "금융권 3곳·공공기관 1곳 납품 · 운영 중"
    }
  ],
  skills: {
  "Frontend·Desktop": [
    "React",
    "Vue",
    "TypeScript",
    "Webix",
    "C# · .NET WinForms",
    "ASP.NET"
  ],
  "Backend": [
    "Java",
    "Spring Boot",
    "JPA",
    "MyBatis",
    "Spring Batch",
    "JSch",
    "REST API"
  ],
  "Database": [
    "PostgreSQL",
    "MongoDB",
    "Oracle",
    "Tibero"
  ],
  "AI 개발 도구": [
    "Claude Code",
    "Hooks",
    "Skills"
  ],
  "프로젝트 환경": [
    "Spring Cloud(MSA)",
    "Docker",
    "Jenkins"
  ]
},
  // 카테고리별 활용 수준 - 웹·경력기술서 공용
  skillLevels: {
  "Frontend·Desktop": "업무 화면·공통 컴포넌트 개발",
  "Backend": "업무 API·연동 배치 개발",
  "Database": "업무 데이터 활용 및 Oracle·Tibero 집계 쿼리·SQL 튜닝",
  "AI 개발 도구": "커밋 전 테스트·영향 점검, 매뉴얼 생성·개발환경 설정 도구 개발",
  "프로젝트 환경": "MSA 구성 제품 개발과 Docker·Jenkins 배포 환경에서 작업"
},
  // 주력으로 강조할 카테고리
  primarySkillCategories: ["Backend"],

  // ───────────────────────────────────────────────
  // 프로젝트 (1급 단위). 웹은 모든 프로젝트를 같은 카드로 그린다 - 회사 프로젝트는 텍스트만, 개인 프로젝트는 우측에 화면 이미지.
  // 웹 카드: summary(한 문장) + highlights 앞 2개만 노출. oneLiner·cases는 경력기술서(resume.html)에서 사용.
  // role·status·summary는 oneLiner에서 추린 초안 🔴 [확인필요]
  // 각 case는 problem → solution(접근) → decision(왜) → results(결과) → retrospective(회고).
  // ───────────────────────────────────────────────
  projects: [
    {
      id: "next-product",
      name: "IT 서비스·자산관리 신제품 (Polestar 10 후속)",
      org: "엔키아 NKIA",
      period: "2026.04 ~ 현재",
      type: "회사",
      role: "개발 5명 중 자산관리 영역 풀스택 전담: 데이터 구조 설계, Spring Boot API·외부 수집 연동·Vue 화면 개발",
      // team 은 챗봇 컨텍스트 전용 (웹·경력기술서는 role 첫 줄에 인원을 함께 적음)
      team: "개발 5명 중 자산관리 영역 백엔드·화면 전담",
      // 챗봇 컨텍스트 전용 (웹 카드·경력기술서엔 노출 안 함). "AI 하네스가 구체적으로 뭐예요?", "어떤 도구 쓰세요?" 질문용
      techNotes: ["Claude Code와 규칙 문서·Hooks·Skills를 활용. 설계 판단과 최종 코드 리뷰는 직접 수행", "커밋 전 테스트·변경 영향 점검 절차 적용, 매뉴얼 생성·개발환경 설정 도구 개발", "JPA는 사용자·메뉴·코드, 빌더 메타처럼 스키마가 고정된 테이블에 사용. 빌더가 컬럼을 동적으로 늘리는 자산 원장과 커스텀 쿼리·DDL은 JdbcTemplate으로 처리"],
      status: "운영 중",
      statusKind: "live",
      featured: true,
      summary: "관리자가 데이터 항목과 화면을 설정으로 정의하는 IT 서비스·자산관리 플랫폼입니다. 자산관리 영역을 풀스택으로 전담하며, 제품은 금융권 3곳과 공공기관 1곳 등 4곳에 고객사별 분기 소스 없이 동일 소스로 납품되어 운영 중입니다.",
      oneLiner: "기업의 IT 자산과 서비스 요청 절차를 관리하는 플랫폼입니다. Polestar 10은 화면을 설정으로 구성하고 데이터 구조는 코드로 관리했다면, 후속 제품은 데이터 항목까지 관리자가 빌더로 정의합니다. 자산관리 영역을 전담하며 관리 항목 빌더를 활용한 데이터 구조 설계, Spring Boot API·Vue 화면 개발과 외부 수집 연동을 맡고 있습니다. 2026.11부터는 금감원 IT 검사 대응을 위한 자산 통합 동기화 기능을 설계·개발하고 있습니다. 제품은 금융권 3곳과 공공기관 1곳 등 4곳에 고객사별 분기 소스 없이 동일 소스로 납품되어 운영 중입니다.",
      stack: ["Vue", "TypeScript", "Java 21", "Spring Boot", "JPA", "PostgreSQL"],
      clients: ["금융권 3곳", "공공기관 1곳"],
      links: [],
      // 웹 카드 기본 노출 - 한 줄 불릿. 케이스 전문은 접기와 경력기술서에서.
      highlights: [
  "금융권 3곳과 공공기관 1곳 등 4곳에 고객사별 분기 소스 없이 동일 소스로 납품 - 관리 항목·승인 방식 변경은 설정 배포로 반영",
  "원장 이관 2,000행 190.2초 → 41.5초, 입고 승인 300건 140.6초 → 40.2초 단축",
  "금감원 IT 검사 대응 자산 통합 동기화 설계·개발 - 식별 키 우선순위 매칭 엔진, 자동·승인 반영 이원화와 변경 이력 기록",
  "보안취약점 관리 기능 구현 - 외부 API 연동, 취약점 우선순위·조치기한 및 조치 요청·예외 관리"
],
      cases: careerCases["next-product"],
    },
    {
      id: "polestar10",
      name: "IT 서비스·자산관리 제품 Polestar 10",
      org: "엔키아 NKIA",
      period: "2025.02 ~ 2026.03",
      type: "회사",
      role: "포털·공통 엔진·공통 컴포넌트 담당 (개발 5명): 서비스 요청·자산·업무 지식·포털 영역의 동적 화면·공통 컴포넌트 개발, 결재 위임·채번·통합검색 등 업무 공통 기능 개발",
      team: "개발 5명 · 포털·공통 엔진·공통 컴포넌트 영역 개발",
      status: "운영 중",
      statusKind: "live",
      featured: true,
      summary: "화면을 JSON 설정으로 구성하는 IT 서비스·자산관리 통합 웹 제품입니다. 업무 화면이 공통 컴포넌트 위에서 설정으로 렌더링되며, 서비스 요청·자산·업무 지식·포털 영역을 담당했습니다.",
      oneLiner: "화면을 JSON 설정으로 구성하는 IT 서비스·자산관리 통합 웹 제품입니다. 업무 화면이 공통 컴포넌트 위에서 설정으로 렌더링되며, 서비스 요청·자산·업무 지식·포털 영역을 담당했습니다.",
      stack: ["React", "TypeScript", "Spring Boot", "Spring Cloud (MSA)", "MongoDB"],
      // 챗봇 컨텍스트 전용 (웹 카드·경력기술서엔 노출 안 함): 기술을 어디에 썼는지. "X를 어디에 썼나요?" 질문용
      techNotes: [
        "여러 업무 모듈이 사용하는 동적 화면·공통 컴포넌트 개발",
        "운영 설정 관리 화면은 기존 공통 API 및 설정 로딩 구조 활용",
        "부서·역할 권한 조건을 조회 쿼리에 적용하는 검색 기능",
        "MongoDB: 서비스 요청 등록 시 참조하는 대용량 데이터의 조회·채번 성능을 인덱스 추가와 쿼리 최적화로 개선 (상세는 성능 개선 사례 참고)",
      ],
      clients: ["증권사·생명보험사 등 금융권", "고용 분야 공공기관"],
      links: [], // 회사 코드 비공개 - 공개 가능한 데모/문서가 있으면 {label, url} 추가
      highlights: [
  "여러 업무 영역을 한 번에 검색하고, 사용자 권한에 맞는 데이터로만 결과·건수·페이지 구성",
  "화면 엔진의 무한 렌더링을 공통 구조에서 해소해, 같은 엔진을 쓰는 화면 전체에 적용"
],
      cases: careerCases["polestar10"],
    },
    {
      id: "solution-build",
      name: "IT 서비스·자산관리 솔루션 구축",
      org: "엔키아 NKIA",
      period: "2024.01 ~ 2025.02",
      type: "회사",
      role: "고객사 5곳 구축, 비즈니스 로직 개발 전담 (고객사당 2~3명 투입): Java/Spring 백엔드·Webix 화면 개발",
      team: "고객사당 2~3명 투입 · 비즈니스 로직 개발 전담",
      status: "고객사 5곳 구축 완료",
      statusKind: "done",
      featured: false,
      summary: "고객사마다 소스를 수정해 현장에 패치하는 구축형 IT 서비스·자산관리 솔루션입니다. 요구사항 협의부터 백엔드·화면 개발, SQL 튜닝, 사용자 교육과 운영 인계까지 맡았습니다.",
      oneLiner: "고객사마다 소스를 수정해 현장에 패치하는 구축형 IT 서비스·자산관리 솔루션입니다. 요구사항 협의부터 백엔드·화면 개발, SQL 튜닝, 사용자 교육과 운영 인계까지 맡았습니다.",
      stack: ["Java", "Spring", "Oracle", "Tibero", "Webix"],
      clients: ["지방자치단체·중앙행정기관", "형사사법 분야 공공 시스템", "리조트·교통 결제 분야 대기업"],
      links: [],
      highlights: [
  "사내 SSO·인사 정보 연계 개발 - 입사·퇴사·인사이동에 따른 사용자·부서·기본 권한 변경을 배치로 자동 반영해 계정 수동 반영 작업 자동화",
  "공공·민간 고객사 5곳의 요구사항 협의부터 개발·현장 적용·운영 인계까지 전담, 모두 예정된 릴리즈 일정에 납품"
],
      cases: careerCases["solution-build"],
    },
    {
      id: "gangneung-asan",
      name: "강릉아산병원 차세대 의료정보시스템 (EMR)",
      org: "엠투아이티 M2IT",
      period: "2022.01 ~ 2023.03",
      type: "회사 · 헬스케어/의료",
      role: "공통 파트 3명 중 1명: 외부 의료 API 연동 배치 설계·구현, C#/.NET EMR 업무 화면 개발",
      team: "대형 종합병원 EMR 구축 · 공통 파트 3명 중 1명",
      status: "구축 완료",
      statusKind: "done",
      featured: false,
      summary: "대형 종합병원 차세대 EMR 구축 프로젝트입니다. 외부 기관과 주고받는 데이터를 실시간 호출 대신 파일 교환과 배치 수집 방식으로 연동했습니다.",
      oneLiner: "대형 종합병원 차세대 EMR 구축 프로젝트입니다. 외부 기관과 주고받는 데이터를 실시간 호출 대신 파일 교환과 배치 수집 방식으로 연동했습니다.",
      stack: ["Java", "Spring", "MyBatis", "Spring Batch", "JSch", "C# · .NET WinForms", "ASP.NET"],
      links: [],
      highlights: [
  "실시간 호출 대신 파일 교환 배치로 연동해, 외부 기관의 응답 지연·장애가 병원 업무 처리에 직접 전파되지 않도록 구성하고 변경 데이터는 정해진 주기에 수집",
  "C#/.NET 기반 EMR 업무 화면과 Java/Spring 기반 백엔드 개발"
],
      cases: careerCases["gangneung-asan"],
    },
  ],

  // ───────────────────────────────────────────────
  // 사이드 프로젝트 (개인)
  // ───────────────────────────────────────────────
  sideProjects: [
{
  "id": "timeboard",
  "name": "타임보드 (Timeboard) - 직원별 예약 스케줄 보드",
  "period": "2026.10 ~ 현재",
  "featured": true,
  "status": "실제 매장 사용 중",
  "statusKind": "live",
  "context": "강릉 소재 매장에서 실사용 중 · 개인 프로젝트",
  "stack": [
    "React 19",
    "Vite",
    "Supabase",
    "PostgreSQL",
    "Vercel",
    "PWA"
  ],
  "links": [
    { "label": "사이트", "url": "https://timeboard-five.vercel.app/" },
    {
      "label": "GitHub",
      "url": "https://github.com/simsohyeon/Timeboard"
    }
  ],
  "image": { "src": "images/timeboard-demo.png", "alt": "타임보드 직원별 예약 보드 - 가상 직원과 예약을 사용한 예시 화면", "width": 1280, "height": 720 },
  "summary": "소규모 매장의 직원별 예약과 빈 시간을 한 화면에서 관리하는 예약 보드입니다. 실제 매장에서 사용하며 현장 요청을 반영해 개선하고 있습니다.",
  "contributions": [
    "직원별 예약·빈 시간을 시간축으로 표시하고, 빈 시간 선택으로 예약을 등록하는 보드 화면 설계·구현",
    "예약 소요시간·금액 자동 반영, 직원별 근무·휴가 일정 관리 및 예약 가능 시간 조회 기능 개발",
    "별도 애플리케이션 서버 없이 Supabase PostgreSQL에 연결하는 데이터 접근 구조 구성",
    "Vercel 배포 및 모바일·태블릿 홈 화면 설치를 위한 PWA 구성"
  ]
},
    {
      id: "staymaru",
      name: "쉼마루 (StayMaru) - 경북 전통문화 여행 일정 추천",
      period: "2026.05 ~ 2026.09",
      featured: true,
      context: "2026 관광데이터 활용 데이터 공모전 출품작 · 개인 프로젝트",
      stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Zustand", "i18next", "Kakao Map SDK", "PWA"],
      links: [
        { label: "사이트", url: "https://staymaru.vercel.app" },
        { label: "GitHub", url: "https://github.com/simsohyeon/StayMaru" },
      ],
      // public/images 기준 경로. 배포 사이트 /insights(지금 경북) 화면 캡처(1200×630)
      image: { src: "images/staymaru-insights.jpg", alt: "쉼마루 지금 경북 화면 - 이번 주말 한적한 지역 추천과 붐빔 데이터", width: 1200, height: 630 },
      summary:
        "챗봇 문답으로 지역·일정·동행·취향을 입력받아, 한옥·서원·사찰·체험·시장·축제 등 경북 전통문화 관광지를 잇는 여행 일정을 자동 생성하는 모바일 우선 웹앱.",
      // 개인 프로젝트라 전 영역 담당. 기존 요약·스택 내용을 역할 단위로 나눈 초안 🔴 [확인필요]
      contributions: [
        "챗봇 문답으로 지역·일정·동행·취향을 입력받는 일정 생성 흐름 설계·구현",
        "한국관광공사 관광데이터 API 5종을 조합한 가중치 점수·경로 최적화 일정 생성 로직",
        "카테고리·지역 필터와 지도 기반 장소 탐색 화면",
        "한·영·일·중 4개국어와 오프라인 사용 지원",
      ],
    },
    {
      id: "ansim-corona",
      name: "안심코로나 - 실시간 위치 기록 안드로이드 앱",
      period: "2021.03 ~ 2021.12",
      context: "가톨릭관동대 캡스톤디자인 졸업작품 - 2021 LINC+ 캡스톤디자인 경진대회 우수상",
      stack: ["Android", "Java", "SQLite", "Google Maps API"],
      // 앱 화면 5장(홈 · 이동 경로 · 의료시설 지도)
      image: { src: "images/ansim-corona.png", alt: "안심코로나 앱 화면 - 홈, 이동 경로, 의료시설 지도", width: 823, height: 308 },
      summary:
        "사용자의 이동 경로를 자동으로 기록하고, 주변 약국·병원·접종센터를 지도에서 함께 확인할 수 있는 안드로이드 앱.",
      contributions: [
        "실시간 위치 데이터를 주기적으로 수집·저장하는 로직 설계 및 구현",
        "위치 권한 요청과 권한 상태별 예외 처리 로직 개발",
        "이동 경로 데이터를 저장·조회하는 로컬 DB 구조 설계",
        "지도에 약국·병원·접종센터 위치를 오버레이로 표시하는 기능 구현",
      ],
    },
  ],

  // ───────────────────────────────────────────────
  // 경력 연표 (이력서 요약 - 프로젝트 상세는 projects에서)
  // ───────────────────────────────────────────────
  career: [
    {
      company: "엔키아 NKIA",
      position: "대리",
      period: "2024.01 ~ 현재",
      role: "IT 서비스·자산관리 제품의 데이터 모델·API·화면 개발 및 고객사 구축",
    },
    {
      company: "엠투아이티 M2IT",
      position: "사원",
      period: "2022.01 ~ 2023.03",
      role: "강릉아산병원 차세대 의료정보시스템 풀스택 개발",
    },
  ],
  // 챗봇 컨텍스트 전용 - 경력 공백 질문에 한 문장으로 답하기 위한 사실 (웹·경력기술서엔 노출 안 함)
  careerNote: "엠투아이티 퇴사(2023.03) 후 엔키아 입사(2024.01) 전까지는 이직을 준비하며 정보처리기사 자격증을 공부해 취득한 기간(2023.09 취득)",

  certifications: [
    { name: "SQLD - SQL 개발자", org: "한국데이터산업진흥원", date: "2024.04" },
    { name: "정보처리기사", org: "한국산업인력공단", date: "2023.09" },
  ],
  awards: [
    { name: "2021 LINC+ 캡스톤디자인 경진대회 우수상", date: "2021.07" },
    { name: "공과대학 자유주제 경진대회 우수상", date: "2021.06" },
    { name: "공과대학 창의적 아이디어 경진대회 우수상", date: "2019.11" },
  ],
  activities: [
    "소프트웨어학과 부학회장 (2021)",
    "공과대학 학생회 홍보부장 (2019)",
    "2018 평창 동계올림픽 자원봉사",
  ],
  education: {
    school: "가톨릭관동대학교 소프트웨어학과",
    period: "2018.03 ~ 2022.02",
    gpa: "4.1 / 4.5",
  },
};

export default resume;
