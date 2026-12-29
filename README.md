# Yoo Lab 홈페이지

빌드 과정이 없는 정적 사이트입니다. `index.html`을 더블클릭하면 바로 볼 수 있습니다.

## 내용 고치기

| 바꿀 내용 | 파일 |
|---|---|
| 구성원, 소식, 교수 소개, 연구 주제, 진행 중인 연구, 모집 상태와 이메일 | `data.js` |
| 논문 | `papers.js` |
| 지원 안내, 주소 등 고정 문구 | `index.html` |
| 색과 배치 | `style.css` |

GitHub에서 파일을 열고 연필 아이콘을 눌러 고친 뒤 저장하면, 잠시 후 홈페이지에 반영됩니다.

논문을 추가할 때는 `papers.js`의 맨 위 항목을 한 줄 복사해 고치세요.
`topic`에는 `leukemia`, `hsct`, `immune`, `msc`, `solid` 중 하나를 적습니다.

## GitHub Pages로 공개하기

1. 연구실 이름으로 GitHub Organization을 만듭니다.
2. `조직이름.github.io`라는 공개 저장소를 만들고 이 폴더의 파일을 모두 올립니다.
3. 저장소의 Settings > Pages에서 배포할 브랜치를 `main`, 폴더를 `/ (root)`로 선택합니다.
