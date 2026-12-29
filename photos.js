/* 사진 게시판. 새 글은 맨 위에 추가하세요. 글이 없으면 사진 칸과 메뉴가 화면에 나오지 않습니다.
   1. 사진을 images/gallery 폴더에 넣습니다. 파일 이름은 영문과 숫자로 짓습니다.
   2. 아래 예시처럼 적습니다. 첫 번째 사진이 목록에 나옵니다. text는 없으면 지워도 됩니다.
      세로 사진이 목록에서 잘리면 whole: true 를 적어 전체가 보이게 합니다.
   예) { date: "2027.03.02", title: { ko: "봄 워크숍", en: "Spring workshop" }, text: { ko: "설명", en: "Description" },
         files: ["workshop-1.jpg", "workshop-2.jpg"] }, */
const PHOTOS = [
  { date: "2026.10.21", title: { ko: "점심 회식", en: "Lab lunch" }, files: ["lunch-2026-1.jpg"] },
  { date: "2026.09.23", title: { ko: "에게안 컨퍼런스 2026", en: "Aegean Conferences 2026" }, whole: true,
    text: { ko: "그리스 크레타, T cells in health and disease", en: "T cells in health and disease, Crete, Greece" }, files: ["aegean-2026-1.jpg"] },
  { date: "2025.06.16", title: { ko: "유럽암연구학회(EACR 2025)", en: "EACR 2025" },
    text: { ko: "포르투갈 리스본, European Association for Cancer Research", en: "European Association for Cancer Research, Lisbon, Portugal" }, files: ["eacr-2025-2.jpg", "eacr-2025-1.jpg", "eacr-2025-3.jpg", "eacr-2025-4.jpg"] },
  { date: "2025.03.27", title: { ko: "대한혈액학회 국제학술대회(ICKSH 2025)", en: "ICKSH 2025" },
    text: { ko: "International Congress of the Korean Society of Hematology", en: "International Congress of the Korean Society of Hematology" }, files: ["icksh-2025-1.jpg"] },
  { date: "2024.03.29", title: { ko: "대한혈액학회 국제학술대회(ICKSH 2024)", en: "ICKSH 2024" },
    text: { ko: "International Congress of the Korean Society of Hematology", en: "International Congress of the Korean Society of Hematology" }, files: ["icksh-2024-1.jpg"] },
  { date: "2023.10.27", title: { ko: "유럽유전자세포치료학회(ESGCT 2023)", en: "ESGCT 2023" },
    text: { ko: "European Society of Gene and Cell Therapy, 포스터 발표", en: "European Society of Gene and Cell Therapy, poster presentation" }, files: ["esgct-2023-1.jpg", "esgct-2023-2.jpg"] }
];
