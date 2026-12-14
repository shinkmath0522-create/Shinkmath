# 케이매쓰 수학학원 공식 홈페이지

안산 단원구 고잔동 **케이매쓰 수학학원** 공식 홈페이지입니다.
시그니처 슬로건은 **“단언컨대 수학은 케이매쓰”** 이고, 고려대 크림슨 · **학원 정식 마크(K.MATH 심화수학케이매쓰 2009 방패 호랑이)** 로 디자인했습니다.
빌드 도구 없이 동작하는 정적 사이트(HTML + CSS + 소량의 JS)로, GitHub Pages에 그대로 배포할 수 있습니다.

## 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 메인 페이지 (히어로 · 교육 철학 · 커리큘럼 · 합격 실적 · 원장진 · 학부모 FAQ · 오시는 길) |
| `styles.css` | 디자인 시스템 (고려대 크림슨 · 아이보리 · 아카데믹 골드), 모바일 우선 반응형 |
| `script.js` | 모바일 메뉴, 운영시간 기반 '지금 상담 가능' 표시, 현수막·포스터 라이트박스, 스크롤 등장 효과 |
| `404.html` | 오류 페이지 |
| `assets/kmath-emblem.png` | **학원 정식 마크** — 간판 사진에서 추출한 `K.MATH 심화수학케이매쓰 2009` 방패 문장 (투명 PNG). 헤더·히어로·슬로건 배너·푸터·404에 사용 |
| `assets/favicon.ico` / `favicon.png` | 마크 기반 파비콘 (16·32·48 / 512) |
| `assets/apple-touch-icon.png` | iOS 홈 화면 아이콘 (180×180, 마크) |
| `assets/og-cover.jpg` | SNS 공유 이미지 (1200×630, 마크 포함) |
| `assets/director-shin.jpg` / `director-bae.jpg` | 신현웅 원장 · 배현주 부원장 실제 포스터 (원장진 섹션) |
| `assets/poster-*.jpg` | 학원 현수막·포스터 — `history-red`(합격 명단), `medical`(의대진학 2021~2024), `list-navy`, `brand-navy`, `philosophy`, `directors-red` |
| `assets/math-concept.jpg` | 히어로 삽화 |
| `assets/crest.svg` · `crest-mark.svg` · `favicon.svg` | 2026-12-14 이전에 직접 그린 임시 문장 — **지금은 쓰지 않습니다** (실제 마크로 교체) |
| `robots.txt` / `sitemap.xml` | 검색 · AI 검색(GEO) 대응 |
| `.nojekyll` | GitHub Pages Jekyll 처리 생략 |

## 이미지 자산 다시 만들기

원본 사진은 `attachments/2026-12-14/`에 있습니다. 마크 추출·아이콘·OG 카드·포스터 리사이즈는
`work/kmath-images/build_assets.py`가 전부 처리합니다(마크 원본: `63622-…jpg`, 의대진학 포스터는
맨 아래 옛 주소 띠를 잘라내고 저장).

```bash
python3 work/kmath-images/build_assets.py
```

## SEO · GEO

- `<title>`, `meta description`, `canonical`, OpenGraph / Twitter 카드
- JSON-LD: `EducationalOrganization`(+`LocalBusiness`), `WebSite`, `FAQPage`
  - 정확한 상호 · 주소 · 전화 · 운영시간(화~금 15:00~22:00, 토·일 10:00~22:00, 월 휴무)
- FAQ는 화면 텍스트와 구조화 데이터가 동일하게 유지되도록 작성했습니다.
  **질문/답변을 수정할 때는 `index.html`의 `#faq` 섹션과 `application/ld+json`의 `FAQPage`를 함께 고쳐 주세요.**

## 로컬 확인

```bash
cd kmath-homepage
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000
```

## GitHub Pages 배포

도메인이 `https://shinkmath0522-create.github.io/Shinkmath/` 이므로 저장소 이름은 반드시
`shinkmath0522-create.github.io` 여야 합니다.

```bash
cd kmath-homepage
git init -b main
git add .
git commit -m "케이매쓰 수학학원 공식 홈페이지"
git remote add origin https://github.com/shinkmath0522-create/shinkmath0522-create.github.io.git
git push -u origin main

# Pages 활성화 (main 브랜치 루트)
gh api repos/shinkmath0522-create/shinkmath0522-create.github.io/pages \
  -X POST -f build_type=legacy -f "source[branch]=main" -f "source[path]=/"
```

배포 후 1~2분 뒤 `https://shinkmath0522-create.github.io/Shinkmath/` 에서 확인합니다.

> 네이버 서치어드바이저 · 구글 서치콘솔에 사이트를 등록하고 `sitemap.xml`을 제출하면
> '안산 고잔동 수학학원' 검색 노출에 도움이 됩니다.

## 내용 수정 시 주의

- 수강료, 합격 실적, 학생 수 등 **확인되지 않은 수치는 넣지 않았습니다.** 추가하려면 원장님 확인이 필요합니다.
  (합격 실적 섹션은 학원 현수막·포스터 이미지를 그대로 걸었고, 인원수 같은 수치는 옮겨 적지 않았습니다.)
- **의대진학 포스터(`poster-medical.jpg`)에는 옛 주소(광덕동로 91 시티프라자 502호)가 있는
  맨 아래 검은 띠를 잘라내고 저장했습니다.** 원본을 다시 쓰거나 포스터를 교체할 때 같은 처리를 해 주세요.
- 주소·전화·운영시간을 바꾸면 `index.html` 본문, JSON-LD, `404.html`, `README`를 함께 수정합니다.
- 현수막 이미지에 `data-lightbox`를 달면 클릭 시 라이트박스로 크게 볼 수 있습니다(JS 없으면 새 탭).
- **네이버 플레이스 링크**: `https://map.naver.com/p/entry/place/21668346` (케이매쓰학원, 플레이스 ID `21668346`).
  히어로 CTA·오시는 길 주소 카드·상담 문의 카드 세 곳과 JSON-LD `sameAs`에 들어 있습니다.
  상호·주소·리뷰 수가 바뀌면 네이버 플레이스에서 확인하고, 링크가 검색 페이지로 돌아가면
  네이버 지도에서 업체를 다시 검색해 `entry/place/{ID}` 번호를 바꿔 주세요.
  (방문자 리뷰 수는 2026-12-14 기준 133개로 본문에 적혀 있습니다.)
