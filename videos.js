/* 영상 목록입니다. 영상과 표지 그림은 videos 폴더에 넣으세요. en은 영어 페이지에서 나오는 영어판입니다.
   refs의 kind: lead = 연구실이 주도한 연구, joint = 교수진이 공동저자로 참여한 연구, outside = 외부 자료 */
const REF = {
  kim2018: { kind: "lead", text: "Kim DS, Jang IK, Lee MW, et al. Enhanced Immunosuppressive Properties of Human Mesenchymal Stem Cells Primed by Interferon-γ. EBioMedicine. 2018;28:261-273.", url: "https://doi.org/10.1016/j.ebiom.2018.01.002" },
  yi2023: { kind: "lead", text: "Yi ES, Ju HY, Cho HW, et al. Minimal dose of hematopoietic stem cell transplantation without myelosuppressive conditioning for T-B+NK- severe combined immunodeficiency. Clin Immunol. 2023;248:109269.", url: "https://doi.org/10.1016/j.clim.2023.109269" },
  lee2025: { kind: "joint", text: "Lee NH, Ju HY, Yi ES, et al. Survival of Children with Acute Lymphoblastic Leukemia with Risk Group-Based Protocol Changes: A Single-Center Experience with 460 Patients over a 20-Year Period. Cancer Res Treat. 2025;57(2):558-569.", url: "https://doi.org/10.4143/crt.2024.127" },
  hong2025: { kind: "joint", text: "Hong KT, Choi JY, Kim H, et al. Comparable outcomes for pediatric acute lymphoblastic leukemia patients receiving conditioning with total body irradiation or chemotherapy: A nationwide, Korean registry-based study. HemaSphere. 2025;9(6):e70158.", url: "https://doi.org/10.1002/hem3.70158" },
  suh2026: { kind: "outside", text: "Suh JK, Park EH, Park M, et al. Trends in Incidence and Survival of Childhood and Adolescent Cancer in Korea, 2001-2020: Comparison with U.S. SEER Data. Cancer Res Treat. 2026.", url: "https://doi.org/10.4143/crt.2025.722" },
  kclf: { kind: "outside", text: { ko: "한국백혈병어린이재단. 소아암 인식개선.", en: "Korea Childhood Leukemia Foundation. Childhood cancer awareness (in Korean)." }, url: "https://www.kclf.org/weknow" },
  cancer: { kind: "outside", text: { ko: "국가암지식정보센터. 소아청소년 백혈병: 정의 및 종류. 2026.", en: "National Cancer Information Center, Korea. Childhood and adolescent leukemia: definition and types (in Korean). 2026." }, url: "https://www.cancer.go.kr/lay1/program/S1T211C223/cancer/view.do?cancer_seq=4205&menu_seq=4209" },
  konos: { kind: "outside", text: { ko: "국립장기조직혈액관리원. 조혈모세포란.", en: "National Institute of Organ, Tissue and Blood Management (KONOS). What are blood stem cells? (in Korean)." }, url: "https://www.konos.go.kr/page/subPage.do?page=sub1_1_4_1" },
  kmdp: { kind: "outside", text: { ko: "한국조혈모세포은행협회. 숫자로 보는 2026. 나누는 사람들 92호. 2026.", en: "Korea Marrow Donor Program (KMDP). 2026 in numbers. Newsletter no. 92 (in Korean). 2026." }, url: "https://www.kmdp.or.kr/bulletin/story.php?BoardMode=view&UID=2914" },
  konect: { kind: "outside", text: { ko: "국가임상시험지원재단. 임상시험 참여 FAQ.", en: "Korea National Enterprise for Clinical Trials (KoNECT). Clinical trial participation FAQ (in Korean)." }, url: "https://www.konect.or.kr/kr/board/faq/boardList_iframe.do" }
};
const VIDEOS = [
  {
    file: { ko: "patients.mp4", en: "patients-en.mp4" }, poster: { ko: "patients.jpg", en: "patients-en.jpg" }, time: { ko: "1:14", en: "1:11" },
    title: { ko: "환자와 가족에게", en: "For patients and families" },
    text: { ko: "소아 백혈병과 조혈모세포이식, 연구실이 하는 일을 쉽게 설명합니다. 일반적인 정보이며 진료를 대신하지 않습니다.", en: "Childhood leukemia, stem cell transplantation and our work in plain words. General information only, not medical advice." },
    refs: ["kim2018", "yi2023", "suh2026", "kclf", "cancer", "konos", "kmdp", "konect"]
  },
  {
    file: { ko: "recruit.mp4", en: "recruit-en.mp4" }, poster: { ko: "recruit.jpg", en: "recruit-en.jpg" }, time: { ko: "1:08", en: "1:03" },
    title: { ko: "우리의 연구는", en: "Our research" },
    text: { ko: "연구 주제와 그 연구가 환자에게 어떤 의미가 있는지 소개합니다.", en: "What we study and what it means for patients." },
    refs: ["kim2018", "lee2025", "hong2025", "suh2026"]
  }
];
