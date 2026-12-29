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
  email: "hema2170@skku.edu",            // 공동연구 문의
  recruitEmail: "sk22747.lee@sbri.co.kr",  // 연구원 지원

  /* ── 논문 주제 (papers.js의 topic과 같은 이름) ── */
  topics: {
    leukemia: { ko: "백혈병·혈액질환", en: "Leukemia and blood disorders" },
    hsct:     { ko: "조혈모세포이식", en: "Stem cell transplantation" },
    immune:   { ko: "선천면역결핍·면역질환", en: "Inborn errors of immunity and immune diseases" },
    msc:      { ko: "중간엽줄기세포", en: "Mesenchymal stem cells" },
    solid:    { ko: "신경모세포종·고형암", en: "Neuroblastoma and solid tumors" },
    other:    { ko: "기타", en: "Other", hero: false } // hero: false는 첫 화면에 나오지 않습니다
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
      question: { ko: "중간엽줄기세포를 미리 자극하면 면역 조절 효과가 커지는가? 어떤 면역질환에 쓸 수 있는가?",
                  en: "Does priming strengthen the immunomodulatory effect of mesenchymal stem cells, and which immune diseases can they treat?" },
      methods: { ko: "인터페론 감마 등 사이토카인 자극, 배양 조건 비교, 이식편대숙주병 등 마우스 모델",
                 en: "Priming with interferon-γ and other cytokines, comparison of culture conditions, mouse models including graft-versus-host disease" },
      topics: ["msc"], art: "msc", image: "" }
  ],

  boldAuthors: ["Yoo KH", "Ju HY", "Hyun JK"], // 논문 저자 중 굵게 표시할 이름
  pubNote: { ko: "유건희 교수의 주요 논문과 주희영, 현주경 교수의 논문입니다. 병원에 등록된 논문 목록은 {links}에서 볼 수 있습니다. 서지 정보 출처: PubMed",
             en: "Selected papers by Prof. Yoo and papers by Profs. Ju and Hyun. Papers registered with the hospital are listed on ScholarWorks: {links}. Bibliographic data: PubMed" },

  /* ── 교수 (적은 순서대로 나옵니다) ───────────────
     pubName(논문 저자 표기)을 적으면 논문의 교수 선택 칸에 나옵니다. */
  pis: [{
    name: { ko: "유건희", en: "Keon Hee Yoo, MD, PhD" },
    role: { ko: "연구책임자, 교수 · Keon Hee Yoo, MD, PhD", en: "Principal investigator, Professor" },
    email: "hema2170@skku.edu",
    pubName: "Yoo KH", // 논문 저자 표기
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
      ] },
      { title: { ko: "수상", en: "Awards" }, items: [
        ["2021.08", { ko: "대한조혈모세포이식학회 선도연구자상", en: "Leading Researcher Award, Korean Society of Blood and Marrow Transplantation" }],
        ["2017.05", { ko: "대한혈액학회 춘계학술대회 최우수구연상", en: "Best Oral Presentation, Korean Society of Hematology Spring Meeting" }],
        ["2016.08", { ko: "대한조혈모세포이식학회 우수논문상", en: "Outstanding Paper Award, Korean Society of Blood and Marrow Transplantation" }]
      ] }
    ]
  }, {
    name: { ko: "주희영", en: "Hee Young Ju, MD, PhD" },
    role: { ko: "연구책임자, 임상부교수 · Hee Young Ju, MD, PhD", en: "Principal investigator, Clinical Associate Professor" },
    email: "hyju320@gmail.com",
    pubName: "Ju HY",
    photo: "images/ju-heeyoung.jpg",
    bio: { ko: "백혈병, 림프종, 빈혈, 혈소판감소증, 혈관종, 혈관기형을 진료하며, 조혈모세포이식과 CAR-T 세포치료를 담당합니다.",
           en: "Professor Ju treats children with leukemia, lymphoma, anemia, thrombocytopenia, hemangioma and vascular malformations, and provides hematopoietic stem cell transplantation and CAR-T cell therapy." },
    links: [
      ["ORCID", "https://orcid.org/0000-0001-6744-0412"],
      ["ScholarWorks", "https://scholarworks.samsunghospital.com:447/researcher/5f5efd59-2729-4e85-a775-666d47fbf848/item"]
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
  }, {
    name: { ko: "현주경", en: "Ju Kyung Hyun, MD, MS" },
    role: { ko: "입원전담교수 · Ju Kyung Hyun, MD, MS", en: "Hospitalist" },
    email: "grapehjk@hanmail.net",
    pubName: "Hyun JK",
    photo: "images/hyun-jukyung.jpg",
    bio: { ko: "혈액종양병동 입원전담교수로 소아암 환자를 진료합니다.",
           en: "Professor Hyun is a hospitalist in the hematology-oncology ward and treats children with cancer." },
    links: [
      ["ORCID", "https://orcid.org/0000-0001-9371-3808"],
      ["ScholarWorks", "https://scholarworks.samsunghospital.com:447/researcher/016f72fa-5993-4428-b0c2-27116b820416/item"]
    ],
    history: [
      { title: { ko: "경력", en: "Appointments" }, items: [
        ["2023.03~현재", { ko: "삼성서울병원 소아청소년과(혈액종양병동) 입원전담교수", en: "Hospitalist, Department of Pediatrics (hematology-oncology ward), Samsung Medical Center" }],
        ["2021.03~2023.02", { ko: "양산부산대학교병원 진료교수", en: "Clinical Professor, Pusan National University Yangsan Hospital" }],
        ["2019.03~2021.02", { ko: "삼성서울병원 소아청소년과 혈액종양분야 임상강사", en: "Clinical Fellow, Pediatric Hematology-Oncology, Samsung Medical Center" }]
      ] },
      { title: { ko: "학력", en: "Education" }, items: [
        ["2018.02", { ko: "고신대학교 대학원 의학과 석사", en: "MS in Medicine, Kosin University" }],
        ["2014.02", { ko: "고신대학교 의과대학", en: "MD, Kosin University College of Medicine" }]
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

  /* ── 지원 및 문의 ───────────────────────────── */
  join: {
    // open: 모집 중이면 true, 아니면 false
    roles: [
      { open: true, name: { ko: "Wet Lab 연구원", en: "Wet lab researcher" },
        text: { ko: "세포·분자 실험 등 실험실 연구를 담당합니다. 성균관대학교 융합의과학과 대학원 진학을 희망하는 분도 지원할 수 있습니다. 이력서에 희망 과정을 함께 적어 주세요.", en: "Cell and molecular laboratory work. Applicants who plan to enter graduate school at the Department of Health Sciences and Technology, SAIHST, Sungkyunkwan University are also welcome. Please state the intended degree program in your CV." } },
      { open: false, name: { ko: "CRC(임상연구코디네이터)", en: "Clinical research coordinator (CRC)" },
        text: { ko: "소아 혈액암, 세포치료, 희귀질환 임상연구에서 대상자 동의서와 연구 자료를 관리합니다. 간호사 등 의료인만 지원할 수 있습니다.", en: "Manages consent forms and study data for clinical studies in childhood blood cancers, cell therapy and rare diseases. Open only to licensed health professionals such as nurses." } }
    ],
    steps: [
      { ko: "모집 중인 분야를 확인해 주세요.", en: "Check which positions are open." },
      { ko: "이력서(연구·실험 경험 포함), 관심 있는 연구 주제, 시작 가능 시기를 아래 이메일로 보내 주세요.", en: "Email your CV with research experience, topics of interest and available start date to the address below." },
      { ko: "서류 검토 후 면담 일정을 알려 드립니다.", en: "We read your documents and contact you about an interview." }
    ],
    collaboration: { ko: "공동연구 제안 내용을 아래 이메일로 보내 주세요.",
                     en: "Please send your proposal to the address below." }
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
