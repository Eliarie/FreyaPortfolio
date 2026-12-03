#!/usr/bin/env bash
# 在服务器上运行：拉取 GitHub 上 main 分支的最新代码，构建，发布到网站目录。
#   第一次：curl -fsSL https://raw.githubusercontent.com/Eliarie/FreyaPortfolio/main/scripts/deploy-on-server.sh | bash
#   以后：  bash ~/FreyaPortfolio/scripts/deploy-on-server.sh
set -euo pipefail

REPO_URL="${REPO_URL:-https://github.com/Eliarie/FreyaPortfolio.git}"
REPO_DIR="${REPO_DIR:-$HOME/FreyaPortfolio}"
WEB_ROOT="${WEB_ROOT:-/var/www/siyanfu.com}"
# 国内服务器用 npmmirror 镜像装依赖，快很多
NPM_REGISTRY="${NPM_REGISTRY:-https://registry.npmmirror.com}"

if [ ! -d "$REPO_DIR/.git" ]; then
  echo "==> 下载代码到 $REPO_DIR"
  git clone --depth 1 "$REPO_URL" "$REPO_DIR"
fi
cd "$REPO_DIR"

echo "==> 更新到最新的 main"
git fetch --depth 1 origin main
git checkout -q -B main FETCH_HEAD

echo "==> 安装依赖"
npm ci --no-audit --no-fund --registry="$NPM_REGISTRY"

echo "==> 检查内容并构建"
npm test
npm run build

echo "==> 发布到 $WEB_ROOT"
sudo rm -rf "$WEB_ROOT.new"
sudo cp -r dist "$WEB_ROOT.new"
sudo rm -rf "$WEB_ROOT.old"
if [ -d "$WEB_ROOT" ]; then sudo mv "$WEB_ROOT" "$WEB_ROOT.old"; fi
sudo mv "$WEB_ROOT.new" "$WEB_ROOT"

echo "==> 完成：$(git log -1 --format='%h %s')"
