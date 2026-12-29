/* 연구실 정보를 고치는 파일입니다. 논문 목록은 papers.js에 있습니다.
   - { ko: "한국어", en: "English" } 는 언어 버튼에 따라 바뀌는 문구입니다.
   - 따옴표 " " 와 줄 끝의 쉼표 , 를 지우지 않도록 주의하세요.
   - 모르는 값은 "" 로 비워 두세요. */

const LAB = {
  // true: 비어 있는 항목을 "입력 필요"로 표시합니다. 공개하기 전에 false로 바꾸면 표시가 모두 사라집니다.
  draft: false,

  /* ── 기본 정보 ─────────────────────────────── */
  name: "Yoo Lab",
  slogan: { ko: "소아 혈액암과 면역질환을 연구합니다",
            en: "Research on childhood blood cancers and immune diseases" },
  affiliation: { ko: "성균관대학교 삼성융합의과학원 융합의과학과\n삼성서울병원 소아청소년과",
                 en: "Department of Health Sciences and Technology, SAIHST, Sungkyunkwan University\nDepartment of Pediatrics, Samsung Medical Center" },
  email: "hema2170@skku.edu",            // 대학원 지원·공동연구 문의
  recruitEmail: "sklee22747@naver.com",  // 연구원 지원

  /* ── 논문 주제 (papers.js의 topic과 같은 이름) ── */
  topics: {
    leukemia: { ko: "백혈병·혈액질환", en: "Leukemia and blood disorders" },
    hsct:     { ko: "조혈모세포이식", en: "Stem cell transplantation" },
    immune:   { ko: "선천면역결핍·면역질환", en: "Inborn errors of immunity and immune diseases" },
    msc:      { ko: "중간엽줄기세포", en: "Mesenchymal stem cells" },
    solid:    { ko: "신경모세포종·고형암", en: "Neuroblastoma and solid tumors" }
  },

  /* ── 연구 분야 ─────────────────────────────────
     image: 대표 이미지 파일(21:9 가로 사진, 예: "images/msc.jpg"). ""이면 세포 그림이 대신 나옵니다. */
  tracks: [
    { name: { ko: "소아 백혈병·혈액질환과 고형암", en: "Pediatric leukemia, blood disorders and solid tumors" },
      question: { ko: "유전자 변화와 치료 반응에 따라 재발률과 생존율이 얼마나 다른가?",
                  en: "How do relapse and survival differ by genetic changes and treatment response?" },
      methods: { ko: "차세대염기서열분석, 미세잔존질환 검사, 단일기관·다기관 치료 성적 분석",
                 en: "Next-generation sequencing, measurable residual disease testing, single- and multicenter outcome studies" },
      topics: ["leukemia", "solid"], art: "cancer", image: "" },
    { name: { ko: "조혈모세포이식", en: "Hematopoietic stem cell transplantation" },
      question: { ko: "이식 실패, 이식편대숙주병, 감염은 어떤 환자에게 많이 생기는가?",
                  en: "Which patients develop graft failure, graft-versus-host disease or infection?" },
      methods: { ko: "이식 환자 코호트, 국내 이식 등록자료 분석, 임상시험",
                 en: "Transplant cohorts, national registry analysis, clinical trials" },
      topics: ["hsct"], art: "hsct", image: "" },
    { name: { ko: "선천면역결핍과 면역질환", en: "Inborn errors of immunity and immune diseases" },
      question: { ko: "희귀 면역질환은 어떻게 진단하고, 이식 전처치는 어디까지 줄일 수 있는가?",
                  en: "How are rare immune diseases diagnosed, and how far can conditioning before transplant be reduced?" },
      methods: { ko: "유세포분석, 유전자 검사, 골수억제 전처치 없는 이식 등 치료 연구",
                 en: "Flow cytometry, genetic testing, studies of transplantation, including without myelosuppressive conditioning" },
      topics: ["immune"], art: "immune", image: "" },
    { name: { ko: "중간엽줄기세포 치료", en: "Mesenchymal stem cell therapy" },
      question: { ko: "중간엽줄기세포를 미리 자극하면 면역 억제 효과가 커지는가? 어떤 면역질환에 쓸 수 있는가?",
                  en: "Does priming make mesenchymal stem cells more immunosuppressive, and which immune diseases can they treat?" },
      methods: { ko: "인터페론 감마 등 사이토카인 자극, 배양 조건 비교, 이식편대숙주병 등 마우스 모델",
                 en: "Priming with interferon-γ and other cytokines, comparison of culture conditions, mouse models including graft-versus-host disease" },
      topics: ["msc"], art: "msc", image: "" }
  ],

  pubNote: { ko: "주요 논문만 실었습니다. {link}에 2002~2026년 논문 229편이 등록되어 있습니다(2026년 12월 기준). 서지 정보 출처: PubMed",
             en: "Selected papers. {link} lists 229 papers from 2002 to 2026 (as of December 2026). Bibliographic data: PubMed" },

  /* ── 연구 과제 ─────────────────────────────────
     role: "pi"(연구책임자) 또는 "member"(참여). period 예: "2024.04~2028.12"
     출처: IRIS 연구수행정보(2026-12-29 확인), 지원기관은 NTIS·ScienceON 공개 자료 */
  grants: {
    current: [
      { role: "pi", period: "2024.04~2028.12", funder: { ko: "산업통상자원부", en: "Ministry of Trade, Industry and Energy" },
        title: { ko: "멀티오믹스 기반 혈액암 기전규명과 이를 통한 전암 및 암 예측 진단용 통합 시스템 개발",
                 en: "Multi-omics study of blood cancer mechanisms and an integrated system for predicting and diagnosing precancer and cancer" },
        note: { ko: "주관: 을지대학교", en: "Lead institution: Eulji University" } },
      { role: "pi", period: "", funder: { ko: "대한혈액학회", en: "Korean Society of Hematology" },
        title: { ko: "중간엽 줄기세포의 내피세포 보호 효과 연구", en: "Analysis of the endothelial protective effect of mesenchymal stem cells" } },
      { role: "pi", period: "", funder: { ko: "삼성서울병원", en: "Samsung Medical Center" }, title: "",
        note: { ko: "면역혈소판감소증 중간엽줄기세포 연구 지원", en: "Supports the study of mesenchymal stem cells for immune thrombocytopenia" } },
      { role: "member", period: "2022.07~2030.12", funder: { ko: "보건복지부", en: "Ministry of Health and Welfare" },
        title: { ko: "GMP 기반 임상등급 유전자치료제 대량생산 시스템 구축",
                 en: "GMP-compliant production system for large-scale manufacturing of clinical-grade gene therapy" } }
    ],
    completed: [
      { role: "pi", period: "2022.03~2025.02", funder: "",
        title: { ko: "기능 강화 중간엽줄기세포의 내피세포 손상 회복을 통한 골수 미세 환경 개선 효과 연구",
                 en: "Improving the bone marrow microenvironment through endothelial repair by enhanced mesenchymal stem cells" } },
      { role: "pi", period: "2019.11~2021.11", funder: { ko: "중소벤처기업부, 중소기업기술정보진흥원", en: "Ministry of SMEs and Startups, TIPA" },
        title: { ko: "고효능 면역조절 줄기세포 치료제 IntenCell®-aGVHD 개발을 위한 상업 임상시험",
                 en: "Commercial clinical trial of IntenCell®-aGVHD, a high-potency immunomodulatory stem cell therapy" },
        note: { ko: "주관: ㈜세렌라이프", en: "Led by an industry partner" } },
      { role: "pi", period: "2019.09~2022.02", funder: { ko: "과학기술정보통신부, 한국연구재단", en: "Ministry of Science and ICT, NRF" },
        title: { ko: "효능 증진 중간엽줄기세포 기반 면역질환 유전자치료제 구축 기술 개발",
                 en: "Technology for enhancing immunosuppressive efficacy of mesenchymal stem cell-based gene therapy for immune disease" } },
      { role: "pi", period: "2018.06~2019.05", funder: { ko: "교육부", en: "Ministry of Education" },
        title: { ko: "Crispr/Cas9을 이용한 SOCS 발현 제어 줄기세포 구현 및 면역억제능 증진 분석",
                 en: "CRISPR/Cas9 control of SOCS expression to enhance the immunosuppressive capacity of stem cells" } },
      { role: "pi", period: "2015.12~2018.11", funder: "",
        title: { ko: "조혈모세포 생착 증진 및 이식편대숙주병 극복을 위한 기능 강화 중간엽줄기세포의 유효성 평가",
                 en: "Efficacy of enhanced mesenchymal stem cells in promoting engraftment and treating graft-versus-host disease" } },
      { role: "pi", period: "2014.05~2017.04", funder: { ko: "미래창조과학부", en: "Ministry of Science, ICT and Future Planning" },
        title: { ko: "인간 간엽줄기세포에서 SOCS의 역할 규명과 기능 제어를 통한 면역억제능 증진 연구",
                 en: "Role and control of SOCS in human mesenchymal stem cells to enhance immunosuppression" } },
      { role: "pi", period: "2011.05~2014.04", funder: { ko: "미래창조과학부", en: "Ministry of Science, ICT and Future Planning" },
        title: { ko: "백혈병에 대한 TRAIL 내성 기전 규명 및 영상 이미지 도입 백혈병 동물모델을 이용한 내성인자 표적 효능 평가",
                 en: "Mechanisms of TRAIL resistance in leukemia and targeting of resistance factors in an imaging animal model" } },
      { role: "member", period: "2021.04~2022.12", funder: { ko: "보건복지부, 국립암센터", en: "Ministry of Health and Welfare, National Cancer Center" },
        title: { ko: "소아청소년암 환자의 진료현황 분석을 통해 전국단위 및 권역단위의 진료제공과 통합지지 연계정책 연구",
                 en: "National and regional care delivery and supportive care policy for children and adolescents with cancer" } },
      { role: "member", period: "2019.07~2019.12", funder: "",
        title: { ko: "글로벌 선도를 위한 줄기세포 재생의료 사업화 촉진 및 개방형 연구 비지니스 플랫폼 활성화",
                 en: "Commercialization of stem cell regenerative medicine and an open research business platform" } },
      { role: "member", period: "2018.07~2020.09", funder: { ko: "보건복지부", en: "Ministry of Health and Welfare" },
        title: { ko: "재발/불응성 악성질환의 종양유전체 기반 표적항암제 치료",
                 en: "Tumor genome-guided targeted therapy for relapsed or refractory malignancies" } },
      { role: "member", period: "2014.12~2023.01", funder: { ko: "보건복지부, 한국보건산업진흥원", en: "Ministry of Health and Welfare, KHIDI" },
        title: { ko: "소아난치성질환 극복을 위한 중간엽 줄기세포 재생치료제 개발",
                 en: "Mesenchymal stem cell regenerative therapy for intractable pediatric diseases" } },
      { role: "member", period: "2014.07~2015.01", funder: "",
        title: { ko: "난치성 혈액종양 극복을 위한 R&D 전략수립", en: "R&D strategy for intractable hematologic malignancies" } }
    ]
  },

  /* 진행 중인 연구. review: true 이면 "심사 중"이 붙습니다. */
  studies: [
    { group: { ko: "진행 중인 기초연구", en: "Laboratory studies" }, items: [
      { review: true, text: { ko: "면역혈소판감소증(ITP) 치료를 위한 인터페론 감마 자극 중간엽줄기세포 연구", en: "Interferon-γ-primed mesenchymal stem cells for immune thrombocytopenia (ITP)" } },
      { review: true, text: { ko: "부설판으로 손상된 혈관내피세포와 중간엽줄기세포의 상호작용 연구", en: "Interaction of mesenchymal stem cells with busulfan-injured endothelial cells" } },
      { text: { ko: "면역질환 치료를 위한 중간엽줄기세포의 면역관문 조절 기전 연구", en: "Immune checkpoint regulation by mesenchymal stem cells for immune diseases" } }
    ] },
    { group: { ko: "진행 중인 임상연구", en: "Clinical studies" }, items: [
      { text: { ko: "영아 및 초고위험군 급성림프모구백혈병 임상연구", en: "Infant and very high-risk acute lymphoblastic leukemia" } },
      { text: { ko: "CAR-T 세포치료 환자의 시판 후 조사와 장기 추적", en: "Post-marketing surveillance and long-term follow-up after CAR-T cell therapy" } },
      { text: { ko: "만성 이식편대숙주병 치료제의 안전성·유효성 조사", en: "Safety and effectiveness of treatment for chronic graft-versus-host disease" } },
      { text: { ko: "혈관종양·혈관기형 환자의 시롤리무스 치료 추적관찰 코호트", en: "Follow-up cohort of patients with vascular tumors or malformations treated with sirolimus" } },
      { text: { ko: "국내 유전용혈빈혈 환자 레지스트리 구축과 운영", en: "Korean registry of hereditary hemolytic anemia" } },
      { text: { ko: "소아청소년 암 관련 유전자 발굴과 혈액암 정밀의료 플랫폼 구축", en: "Cancer gene discovery in children and adolescents and a precision medicine platform for blood cancers" } }
    ] }
  ],

  /* ── 연구책임자 (적은 순서대로 나옵니다) ───────── */
  pis: [{
    name: { ko: "유건희", en: "Keon Hee Yoo, MD, PhD" },
    role: { ko: "연구책임자, 교수 · Keon Hee Yoo, MD, PhD", en: "Principal investigator, Professor" },
    email: "hema2170@skku.edu",
    photo: "images/pi.jpg",
    bio: { ko: "소아 백혈병과 혈액질환을 진료합니다. 주요 연구 분야는 조혈모세포이식이며, 중간엽줄기세포를 이식 합병증을 비롯한 면역질환과 백혈병 치료에 쓰기 위한 전임상 연구도 하고 있습니다.",
           en: "Professor Yoo treats children with leukemia and blood disorders. The main research focus is hematopoietic stem cell transplantation, alongside preclinical work on mesenchymal stem cells for transplant complications, other immune diseases and leukemia." },
    links: [
      ["ORCID", "https://orcid.org/0000-0002-5980-7912"],
      ["ScholarWorks", "https://scholarworks.samsunghospital.com:447/researcher/253a724b-80f9-4a02-aa59-0df9d16f15f4/item"]
    ],
    history: [
      { title: { ko: "경력", en: "Appointments" }, items: [
        ["2017.04~현재", { ko: "성균관의대 삼성서울병원 소아청소년과 교수", en: "Professor, Department of Pediatrics, Samsung Medical Center, Sungkyunkwan University School of Medicine" }],
        ["2011.03~2017.03", { ko: "성균관의대 삼성서울병원 소아청소년과 부교수", en: "Associate Professor, same department" }],
        ["2009.07~2011.02", { ko: "미국 인디애나 의과대학 Research Scholar", en: "Research Scholar, Indiana University School of Medicine, USA" }]
      ] },
      { title: { ko: "학력", en: "Education" }, items: [
        ["2009.02", { ko: "서울대학교 대학원 의학과 박사", en: "PhD in Medicine, Seoul National University" }],
        ["2001.02", { ko: "서울대학교 대학원 의학과 석사", en: "MS in Medicine, Seoul National University" }],
        ["1995.02", { ko: "서울대학교 의과대학 의학사", en: "MD, Seoul National University College of Medicine" }]
      ] }
    ]
  }, {
    name: { ko: "주희영", en: "Hee Young Ju, MD, PhD" },
    role: { ko: "연구책임자, 임상부교수 · Hee Young Ju, MD, PhD", en: "Principal investigator, Clinical Associate Professor" },
    email: "hyju320@gmail.com",
    photo: "images/ju-heeyoung.jpg",
    bio: { ko: "백혈병, 림프종, 빈혈, 혈소판감소증, 혈관종, 혈관기형을 진료하며, 조혈모세포이식과 CAR-T 세포치료를 담당합니다.",
           en: "Professor Ju treats children with leukemia, lymphoma, anemia, thrombocytopenia, hemangioma and vascular malformations, and provides hematopoietic stem cell transplantation and CAR-T cell therapy." },
    links: [
      ["ORCID", "https://orcid.org/0000-0001-6744-0412"]
    ],
    history: [
      { title: { ko: "경력", en: "Appointments" }, items: [
        ["2025.03~현재", { ko: "삼성서울병원 소아청소년과 전임대우임상부교수", en: "Clinical Associate Professor, Department of Pediatrics, Samsung Medical Center" }],
        ["2022.03~2025.02", { ko: "삼성서울병원 소아청소년과 임상조교수", en: "Clinical Assistant Professor, same department" }],
        ["2018.10~2022.02", { ko: "삼성서울병원 소아청소년과 입원전담교수", en: "Hospitalist, same department" }]
      ] },
      { title: { ko: "학력", en: "Education" }, items: [
        ["2021.02", { ko: "서울대학교 의과대학 대학원 박사", en: "PhD, Seoul National University College of Medicine" }],
        ["2014.02", { ko: "서울대학교 의과대학 대학원 석사", en: "MS, Seoul National University College of Medicine" }],
        ["2009.02", { ko: "서울대학교 의과대학 의학과", en: "MD, Seoul National University College of Medicine" }]
      ] }
    ]
  }],

  /* ── 구성원 ───────────────────────────────────
     사진은 세로 4:5 비율(400x500)로 맞춰 images 폴더에 넣으세요.
     연구 주제가 없는 분은 topic: null 로 둡니다. */
  members: [
    { group: { ko: "연구원", en: "Researchers" }, people: [
      { name: { ko: "김병찬", en: "Byungchan Kim" }, role: "Undergraduate Research Assistant", photo: "images/kim-byungchan.jpg",
        topic: { ko: "중간엽줄기세포의 면역 조절", en: "Immunomodulation by mesenchymal stem cells" }, email: "dalkyal12@gmail.com" },
      { name: { ko: "김나희", en: "Nahee Kim" }, role: "CRC", photo: "images/kim-nahee.jpg", topic: "", email: "naheee.kim@sbri.co.kr" },
      { name: { ko: "유민숙", en: "Minsuk Rheu" }, role: "CRC", photo: "images/yoo-minsook.jpg", topic: "", email: "minsuk.rheu@sbri.co.kr" },
      { name: { ko: "최규인", en: "Gyuin Choi" }, role: "CRC", photo: "images/choi-gyuin.jpg", topic: "", email: "gyuine2.choi@sbri.co.kr" },
      { name: { ko: "이슬기", en: "Seulgi Lee" }, role: { ko: "행정연구원", en: "Research Administrator" }, photo: "images/lee-seulgi.jpg", topic: null, email: "sk22747.lee@sbri.co.kr" }
    ] }
  ],

  /* ── 소식과 세미나 (최근 것을 맨 위에) ───────────
     예) { date: "2027.03", type: { ko: "학회", en: "Conference" }, text: { ko: "…", en: "…" }, link: "" } */
  news: [
    { date: "2026", type: { ko: "논문", en: "Paper" }, link: "https://doi.org/10.4143/crt.2025.583",
      text: { ko: "사이토카인으로 자극한 중간엽줄기세포가 급성골수성백혈병 세포에 미치는 영향, Cancer Research and Treatment", en: "Effect of cytokine-primed mesenchymal stromal cells on acute myeloid leukemia cells, Cancer Research and Treatment" } },
    { date: "2026", type: { ko: "논문", en: "Paper" }, link: "https://doi.org/10.1093/nar/gkag486",
      text: { ko: "급성림프모구백혈병에서 ZNF184와 예후의 관계, Nucleic Acids Research", en: "ZNF184 and prognosis in acute lymphoblastic leukemia, Nucleic Acids Research" } },
    { date: "2021.08", type: { ko: "수상", en: "Award" }, text: { ko: "유건희 교수, 대한조혈모세포이식학회 선도연구자상", en: "Prof. Yoo, Leading Researcher Award, Korean Society of Blood and Marrow Transplantation" } },
    { date: "2017.05", type: { ko: "수상", en: "Award" }, text: { ko: "유건희 교수, 대한혈액학회 춘계학술대회 최우수구연상", en: "Prof. Yoo, Best Oral Presentation, Korean Society of Hematology Spring Meeting" } },
    { date: "2016.08", type: { ko: "수상", en: "Award" }, text: { ko: "유건희 교수, 대한조혈모세포이식학회 우수논문상", en: "Prof. Yoo, Outstanding Paper Award, Korean Society of Blood and Marrow Transplantation" } }
  ],
  seminars: [
  ],

  /* ── 지원 및 문의 ───────────────────────────── */
  join: {
    // open: 모집 중이면 true, 아니면 false
    roles: [
      { open: true, name: { ko: "Wet Lab 연구원", en: "Wet lab researcher" },
        text: { ko: "세포·분자 실험 등 실험실 연구를 담당합니다.", en: "Cell and molecular laboratory work." } },
      { open: false, name: { ko: "CRC(임상연구코디네이터)", en: "Clinical research coordinator (CRC)" },
        text: { ko: "소아 혈액암, 세포치료, 희귀질환 임상연구에서 대상자 동의서와 연구 자료를 관리합니다. 간호사 등 의료인만 지원할 수 있습니다.", en: "Manages consent forms and study data for clinical studies in childhood blood cancers, cell therapy and rare diseases. Open only to licensed health professionals such as nurses." } }
    ],
    steps: [
      { ko: "모집 중인 분야를 확인해 주세요.", en: "Check which positions are open." },
      { ko: "이력서(연구·실험 경험 포함), 관심 있는 연구 주제, 시작 가능 시기를 아래 이메일로 보내 주세요.", en: "Email your CV with research experience, topics of interest and available start date to the address below." },
      { ko: "서류 검토 후 면담 일정을 알려 드립니다.", en: "We read your documents and contact you about an interview." }
    ],
    graduate: { ko: "대학원 지원은 이력서와 희망 과정을, 공동연구는 제안 내용을 아래 이메일로 보내 주세요.",
                en: "For graduate study, send your CV and intended degree program to the address below. For collaboration, send your proposal to the same address." },
    // 문의 폼의 종류. to: "recruit"는 연구원 지원 주소로, "lab"은 연구실 주소로 갑니다.
    formTypes: [
      { to: "recruit", name: { ko: "연구원 지원", en: "Research position" } },
      { to: "lab", name: { ko: "대학원 지원", en: "Graduate study" } },
      { to: "lab", name: { ko: "공동연구", en: "Collaboration" } },
      { to: "lab", name: { ko: "기타 문의", en: "Other" } }
    ]
  },

  address: {
    street: { ko: "서울특별시 강남구 일원로 81 삼성서울병원", en: "Samsung Medical Center, 81 Irwon-ro, Gangnam-gu, Seoul, Republic of Korea" },
    room: "", // 예: { ko: "○○관 ○층 ○○○호", en: "Room 000, 0F, … Building" }
    mapQuery: "서울특별시 강남구 일원로 81",
    maps: [
      [{ ko: "네이버 지도", en: "Naver Map" }, "https://map.naver.com/p/search/%EC%82%BC%EC%84%B1%EC%84%9C%EC%9A%B8%EB%B3%91%EC%9B%90"],
      [{ ko: "카카오맵", en: "KakaoMap" }, "https://map.kakao.com/?q=%EC%82%BC%EC%84%B1%EC%84%9C%EC%9A%B8%EB%B3%91%EC%9B%90"]
    ]
  }
};
