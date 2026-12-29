# Yoo Lab 홈페이지

| 고칠 내용 | 파일 |
|---|---|
| 슬로건, 연구 분야, 구성원, 모집 상태, 주소 | `data.js` |
| 논문 | `papers.js` |
| 사진 게시판 | `photos.js`, 사진은 `images/gallery/` |
| 영상과 참고문헌 | `videos.js`, 영상은 `videos/` (파일 하나에 25MB 이하) |
| 구성원 사진 | `images/` |
| 연구 분야 그림 | `images/area-*.svg`, 연결은 `data.js`의 `image` |
| 메뉴와 제목 | `index.html` (영어는 `data-en`) |
| 색과 배치 | `style.css` |

- `{ ko: "...", en: "..." }`에서 ko는 국문, en은 영문 화면에 나옵니다.
- 모르는 값은 `""`로 둡니다. `data.js` 맨 위 `draft`가 `true`이면 화면에 "입력 필요"로 표시됩니다.
- 공개하기 전에 `draft`를 `false`로 바꿉니다.
- 구성원 사진은 400x500, 연구 분야 이미지는 21:9 비율로 넣습니다.
- 논문 PDF가 있으면 `papers.js`의 해당 논문에 `pdf: "주소"`를 추가합니다.
- `.js`나 `style.css`를 고쳐 올릴 때는 `index.html`의 `?v=` 번호도 모두 새 번호로 바꿉니다. 그래야 새 내용이 바로 보입니다.
