# SASA WORKS

감열 프린터로 뽑아 쓰는 생활 도구 모음의 첫 화면.
https://sasa-sy.github.io/

## 앱 추가
`index.html`의 `APPS` 목록에 `[이름, 설명, 주소]` 한 줄 추가. 주소 대신 앱 목록을 넣으면 눌러서 펼치는 묶음이 된다.

- PLANNER RECEIPT → /planner-receipt/
- LEDGER → /my-ledger/ (빌드 결과물), 로그인 처리: /__/auth/, /__/firebase/
- LEDGER PRINT → /ledger/
- RECEIPTS → /receipt/
- WRITING (묶음)
  - NAMES → /createname/
  - TRAITS → /traits/
  - SYNONYMS → /synonym-note/

## SASA WORLD (/world/)
배포한 웹앱 전체를 모은 도트 세계 지도. 빌드 과정 없이 `world/`의 파일이 그대로 쓰인다.
- 앱 추가: `world/world.js`의 `LANDS`에 한 줄, 세로 화면 위치는 `UP`에 추가. 도장 쪽을 나누려면 `world/passport.js`의 `PAGES`.
- 글꼴: Galmuri11 (SIL OFL, `world/Galmuri-OFL.md`)
- 윈도우 배경화면용 주소: /world/?desk (앱은 새 창으로 열림)
