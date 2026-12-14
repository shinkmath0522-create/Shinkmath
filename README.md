# 케이매쓰 수학학원 공식 홈페이지

안산 단원구 고잔동 **케이매쓰 수학학원(Kmath Academy)** 공식 홈페이지입니다.
시그니처 슬로건은 **“단언컨대 수학은 Kmath”** 이고, 고려대 크림슨 · 호랑이(王) · 포물선 문장으로 디자인했습니다.
빌드 도구 없이 동작하는 정적 사이트(HTML + CSS + 소량의 JS)로, GitHub Pages에 그대로 배포할 수 있습니다.

## 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 메인 페이지 (히어로 · 교육 철학 · 커리큘럼 · 원장진 · 학부모 FAQ · 오시는 길) |
| `styles.css` | 디자인 시스템 (고려대 크림슨 · 아이보리 · 아카데믹 골드), 모바일 우선 반응형 |
| `script.js` | 모바일 메뉴, 운영시간 기반 '지금 상담 가능' 표시, 스크롤 등장 효과 |
| `404.html` | 오류 페이지 |
| `assets/math-concept.jpg` | 히어로 삽화 |
| `assets/og-cover.jpg` | SNS 공유 이미지 (1200×630) |
| `assets/favicon.svg` | 파비콘 (크림슨 방패 · 王) |
| `assets/crest.svg` | 크림슨 문장 — 호랑이 얼굴 · 王 · 포물선 |
| `assets/crest-mark.svg` | 문장 워터마크용 모노크롬 방패 윤곽 |
| `assets/apple-touch-icon.png` | iOS 홈 화면 아이콘 (180×180) |
| `robots.txt` / `sitemap.xml` | 검색 · AI 검색(GEO) 대응 |
| `.nojekyll` | GitHub Pages Jekyll 처리 생략 |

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
- 주소·전화·운영시간을 바꾸면 `index.html` 본문, JSON-LD, `404.html`, `README`를 함께 수정합니다.
