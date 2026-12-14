#!/usr/bin/env bash
# 케이매쓰 수학학원 홈페이지 — GitHub Pages 배포 스크립트
# 사용: bash kmath-homepage/deploy.sh
set -euo pipefail

REPO="shinkmath0522-create/shinkmath0522-create.github.io"
URL="https://shinkmath0522-create.github.io/"
cd "$(dirname "$0")"

echo "▶ 대상 저장소: $REPO"

if ! gh repo view "$REPO" >/dev/null 2>&1; then
  echo "▶ 저장소가 없습니다. 생성을 시도합니다…"
  if ! gh repo create "$REPO" --public --description "케이매쓰 수학학원 공식 홈페이지"; then
    cat <<'MSG' >&2

!! 저장소 생성 권한이 없습니다 (GitHub App 권한: CreateRepository 없음).
   사용자가 직접 한 번만 만들어 주세요:
     https://github.com/new
       Repository name : shinkmath0522-create.github.io
       Visibility      : Public
       Initialize with README 체크 해제
   생성 후 이 스크립트를 다시 실행하면 됩니다.
   (Pickle의 GitHub 앱이 '선택한 저장소만' 접근으로 설정되어 있다면
    그 저장소를 앱에 추가해야 push 됩니다.)
MSG
    exit 2
  fi
fi

if [ ! -d .git ]; then
  git init -b main >/dev/null
  git config user.name "신현웅"
  git config user.email "shinkmath0522-create@users.noreply.github.com"
fi

git add -A
if ! git diff --cached --quiet; then
  git commit -m "케이매쓰 수학학원 공식 홈페이지" >/dev/null
  echo "▶ 커밋 완료"
else
  echo "▶ 변경 사항 없음"
fi

if ! git remote get-url origin >/dev/null 2>&1; then
  git remote add origin "https://github.com/${REPO}.git"
fi

git push -u origin main
echo "▶ push 완료"

# GitHub Pages 활성화 (이미 켜져 있으면 PUT으로 갱신)
if gh api "repos/${REPO}/pages" >/dev/null 2>&1; then
  gh api "repos/${REPO}/pages" -X PUT -f build_type=legacy \
    -f "source[branch]=main" -f "source[path]=/" >/dev/null || true
  echo "▶ Pages 설정 갱신"
else
  gh api "repos/${REPO}/pages" -X POST -f build_type=legacy \
    -f "source[branch]=main" -f "source[path]=/" >/dev/null || \
    echo "!! Pages 자동 활성화 실패 — 저장소 Settings → Pages 에서 main / (root) 선택"
  echo "▶ Pages 활성화 요청"
fi

echo "▶ 1~2분 뒤 확인: $URL"
