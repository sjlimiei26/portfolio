/* ==========================================================================
   포트폴리오 콘텐츠 데이터 — 이 파일만 수정하면 사이트 전체가 바뀝니다.
   - 빈 문자열("") 이거나 생략한 항목은 화면에서 자동으로 숨겨집니다.
   - [샘플] 표시가 있는 값은 템플릿 예시이므로 실제 데이터로 교체하세요.
   ========================================================================== */
window.PORTFOLIO = {
  /* ── 1. 소개 ─────────────────────────────────────────── */
  profile: {
    name: "임수진",
    position: "백엔드 개발자",
    headline: "문제를 해결하는 개발자",
    tagline: "코드를 쓰기 전에, 이 문제가 왜 발생했는지부터 묻습니다.",
    intro:
      "새로운 기술을 습득할 때도 그 기술이 실제 서비스의 안정성과 확장성에 어떤 기여를 할 수 있을지 먼저 고민합니다. 동료들이 믿고 작업을 맡길 수 있는, 예외 상황까지 고려하는 꼼꼼함으로 비즈니스의 성장을 가속화하는 개발자가 되는 것이 목표입니다.",
    strengths: [
      {
        title: "원인부터 파고드는 문제 정의",
        text: "증상이 아니라 근본 원인을 찾습니다. 지표로 문제를 확인하고, 개선 전후를 데이터로 비교합니다.",
      },
      {
        title: "예외 상황까지 고려하는 꼼꼼함",
        text: "정상 흐름뿐 아니라 실패·경계 케이스를 먼저 떠올려 동료가 믿고 맡길 수 있는 코드를 지향합니다.",
      },
      {
        title: "협업을 이어주는 커뮤니케이션",
        text: "경영학 전공과 기획 인턴 경험으로 요구사항을 정리하고 팀원 간 기술적 의사소통을 조율합니다.",
      },
    ],
    links: {
      github: "https://github.com/sjlimiei26",
      blog: "https://github.com/sjlimiei26", // 기술 블로그 주소가 생기면 교체
      resume: "", // 이력서 PDF 경로/URL (선택)
    },
  },

  /* ── 2. 주요 프로젝트 ───────────────────────────────────
     카드 = problem / solution / result 한 줄 요약
     모달 = details 의 상세 내용
     프로젝트를 추가하려면 객체 하나를 복사해서 붙여 넣으세요.            */
  projects: [
    {
      id: "api-latency", // URL 해시(#project/api-latency)에 쓰이는 고유값
      title: "API 응답 속도 개선", // [샘플] 아래 수치는 템플릿 예시입니다
      period: "2026.01 – 2026.02",
      type: "팀 프로젝트 · 4인",
      role: "백엔드 · DB 설계",
      tags: ["Java", "Spring Boot", "MyBatis", "Oracle"],
      summary: {
        problem: "특정 API의 응답 속도가 저하되어 사용자 이탈률이 15% 증가했습니다.",
        solution: "쿼리 구조를 점검해 인덱스를 재설계하고, 중복 호출 구간에 캐싱 전략을 도입했습니다.",
        result: "응답 속도를 기존 대비 60% 이상 개선했습니다.",
      },
      metrics: [
        { value: "60%↑", label: "응답 속도 개선" },
        { value: "15%", label: "개선 전 이탈률 증가" },
      ],
      links: {
        github: "https://github.com/sjlimiei26",
        demo: "",
        blog: "",
      },
      details: {
        overview:
          "서비스 운영 중 특정 API의 응답 속도가 저하되어 사용자 이탈률이 높아지는 현상을 발견하고, 원인 분석부터 개선, 지표 모니터링까지 진행했습니다.",
        problem:
          "서비스 운영 중 특정 API의 응답 속도가 저하되어 사용자 이탈률이 15% 증가하는 현상을 발견했습니다.",
        cause:
          "단순한 서버 사양의 문제가 아닌, 비효율적인 쿼리 구조와 중복된 데이터 호출이 근본 원인임을 파악했습니다.",
        solution: [
          "실행 계획을 분석해 조회 조건에 맞게 데이터베이스 인덱스를 재설계",
          "반복 호출되는 데이터에 캐싱 전략을 도입해 중복 호출 제거",
          "개선 전후 응답 시간을 같은 조건에서 측정해 효과 검증",
        ],
        result:
          "응답 속도를 기존 대비 60% 이상 개선했습니다. 기술 도입 전후의 데이터 지표를 모니터링하는 습관을 갖게 되었습니다.",
        learned:
          "좋은 코드는 문제를 해결하는 도구라는 확신을 얻었고, 기술적 화려함보다 실질적인 효율성을 우선하게 되었습니다.",
        stack: ["Java", "Spring Boot", "MyBatis", "Oracle"],
        images: [], // 예: ["assets/api-latency-1.png"]
      },
    },
    {
      id: "happy-shop",
      title: "행복 쇼핑몰 사이트 제작", // [샘플] 상세 내용을 실제 프로젝트에 맞게 채워 주세요
      period: "2025.xx – 2025.xx",
      type: "팀 프로젝트 · 4~5인",
      role: "백엔드 API 설계 · DB 모델링",
      tags: ["Java", "Spring MVC", "MyBatis", "Oracle", "Git"],
      summary: {
        problem: "상품·주문·회원 정보가 흩어져 있어 데이터 정합성과 요구사항 정리가 어려웠습니다.",
        solution: "요구사항 명세서를 작성하고 DB를 모델링해 RESTful API 구조로 기능을 나눠 구현했습니다.",
        result: "팀원 간 역할을 명확히 나눠 Git 기반으로 협업하며 쇼핑몰 핵심 기능을 완성했습니다.",
      },
      metrics: [
        { value: "4–5인", label: "팀 규모" },
        { value: "API · DB", label: "담당 영역" },
      ],
      links: { github: "", demo: "", blog: "" },
      details: {
        overview:
          "4~5인 팀으로 진행한 쇼핑몰 웹 서비스입니다. 백엔드 API 설계와 DB 모델링을 담당했습니다.",
        problem: "요구사항이 모호하고 데이터 구조가 정리되지 않으면 이후 기능 구현에서 정합성 문제가 생깁니다.",
        cause: "",
        solution: [
          "기획팀 경험을 살려 요구사항 명세서를 작성하고 팀원 간 기술적 의사소통을 조율",
          "정합성을 고려해 테이블을 설계하고 제약조건·트랜잭션 처리",
          "Spring MVC, 의존성 주입(DI), MyBatis로 Oracle 연동 및 CRUD 구현",
          "Git / GitHub로 형상 관리",
        ],
        result: "실제 결과와 수치를 입력하세요. (예: 주문 처리 오류 0건, 기능 N개 완성)",
        learned: "",
        stack: ["Java", "Spring MVC", "MyBatis", "Oracle", "Git", "GitHub"],
        images: [],
      },
    },
  ],

  /* ── 3. 기술 스택 (카테고리별, 점수 바 없음) ─────────────── */
  skills: [
    {
      category: "Backend",
      description: "자바와 파이썬 기반 백엔드 구성부터 리액트 프론트엔드까지, 웹 서비스의 전 과정을 이해하고 구현합니다.",
      items: [
        { name: "Java · Spring Boot", note: "객체 지향 설계(OOP), 컬렉션·스트림 활용, 패키지 배포" },
        { name: "Spring MVC · MyBatis", note: "MVC 구조, 의존성 주입(DI), Oracle 연동 CRUD 게시판 구현" },
        { name: "Python · Django", note: "MTV 패턴 기반 데이터 모델링, 템플릿 태그/상속 활용" },
        { name: "Git · GitHub", note: "4~5인 팀 프로젝트 형상 관리" },
      ],
    },
    {
      category: "Database & Domain",
      description: "데이터의 정합성을 고려한 설계와 금융 IT에 특화된 보안 인식을 갖추고 있습니다.",
      items: [
        { name: "Oracle · SQL", note: "DB 설치, 조인/서브쿼리 데이터 추출, 트랜잭션 제어, 제약조건 설계" },
        { name: "Secure Coding", note: "금융 IT 솔루션용 시큐어 코딩 원리, 주요 보안 위협 대응" },
        { name: "Financial Domain", note: "대출 상품 구성 요소, 개인 신용정보 점수 계산 등 금융 데이터 도메인 지식" },
      ],
    },
    {
      category: "Data & AI",
      description: "데이터 전처리부터 머신러닝 모델 학습까지의 파이프라인을 경험했습니다.",
      items: [
        { name: "Data Analysis", note: "Numpy, Pandas, Matplotlib 활용 데이터 가공·시각화" },
        { name: "Data Engineering", note: "웹 크롤링 및 Elasticsearch 활용 데이터 적재" },
        { name: "AI Modeling", note: "머신러닝(Random Forest, KNN) 및 Neural Network 원리 이해" },
      ],
    },
    {
      category: "Frontend",
      description: "백엔드 API를 연결해 화면까지 확인할 수 있는 수준입니다.",
      items: [
        { name: "JavaScript · React", note: "ES6+ 문법, 상태 관리(Props, State), 외부 API 연동" },
        { name: "HTML5 · CSS3", note: "시맨틱 마크업, 레이아웃 설계, 고급 스타일 효과" },
      ],
    },
  ],

  /* ── 4. 경력 / 교육 / 활동 ──────────────────────────────── */
  timeline: [
    {
      type: "교육",
      title: "행복대학교 경영학부 학사 졸업",
      org: "",
      period: "2023.03 – 2026.02",
      points: [
        "데이터 기반의 의사결정과 비즈니스 프로세스 이해, 논리적 흐름 기획",
        "기술적 문제 해결을 비즈니스 가치로 연결하는 커뮤니케이션 역량 습득",
      ],
    },
    {
      type: "경력",
      title: "기획팀 인턴",
      org: "행복연구소",
      period: "2026.03 – 2026.08",
      points: [
        "행복 지수 및 사회적 지표 연구 분석, 연구 논문 작성",
        "기획 단계에서 발생할 수 있는 잠재적 리스크를 사전에 파악해 프로젝트 효율성 제고",
      ],
    },
    {
      type: "교육",
      title: "Python & Elasticsearch 기반 금융솔루션 개발자 아카데미",
      org: "KH 정보교육원",
      period: "2025.08 – 2026.03",
      points: [
        "웹 표준 및 프레임워크 활용, RESTful API 설계, 데이터 분석 및 AI 모델링, 검색 엔진 최적화",
        "Java/Python 스터디로 객체 지향 이해와 알고리즘 문제 해결 능력 배양, React 스터디로 컴포넌트 설계 기반 협업",
        "4~5인 팀 프로젝트에서 백엔드 API 설계 및 DB 모델링 담당, 요구사항 명세서 작성과 팀원 간 기술적 의사소통 조율",
      ],
    },
  ],

  certifications: [
    { name: "정보처리기사", date: "2026.06", status: "필기 합격", issuer: "한국산업인력공단" },
    { name: "SQLD", date: "2026.03", status: "응시 예정", issuer: "한국데이터산업진흥원" },
    { name: "운전면허증 (1종 보통)", date: "2021.12", status: "", issuer: "경찰청" },
  ],

  activities: [
    {
      title: "컨퍼런스",
      items: [
        { text: "인프콘 2026 참관 (예정) — 성능 최적화 및 신입 개발자 소프트 스킬 세션, 참관 후 기술 블로그에 정리 공유" },
        { text: "FESTA, 인프런 등을 통해 분기별 컨퍼런스 일정을 확인하고 최신 기술 스택의 실무 적용 사례 학습" },
      ],
    },
    {
      title: "개발자 커뮤니티",
      items: [
        { text: "OKKY — 백엔드 트렌드 및 주니어 개발자 커리어 고민 공유, 질의응답", url: "https://okky.kr" },
        { text: "스택오버플로우 — 글로벌 개발자들의 문제 해결 방식과 영어 공식 문서 기반 해결 역량", url: "https://stackoverflow.com" },
        { text: "요즘IT — 비즈니스 트렌드·협업 방법론 아티클을 주 3회 이상 구독", url: "https://yozm.wishket.com" },
      ],
    },
    {
      title: "기술 기록",
      items: [{ text: "GitHub — 매일 학습한 코드와 알고리즘 문제 풀이를 성실히 기록", url: "https://github.com/sjlimiei26" }],
    },
  ],

  /* ── 5. 연락처 ────────────────────────────────────────── */
  contact: {
    message: "함께 문제를 풀어갈 기회를 기다리고 있습니다. 편하게 연락 주세요.",
    email: "your-email@example.com", // [샘플] 실제 이메일로 교체
    phone: "", // 공개하려면 입력 (예: "010-0000-0000")
    github: "https://github.com/sjlimiei26",
    blog: "",
  },
};
