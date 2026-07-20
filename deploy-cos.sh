#!/bin/bash
# ============================================================
# 腾讯云 COS 部署脚本
# 使用方式:
#   1. 安装 COSCLI: pip install coscli
#   2. 配置: coscli config init
#   3. 运行: bash deploy-cos.sh
# ============================================================

set -e

# ===== 配置区域（请根据你的 COS 信息修改）=====
BUCKET_NAME="your-bucket-name"        # 存储桶名称
REGION="ap-guangzhou"                  # 地域（广州）
LOCAL_DIR="./dist"                     # 本地构建目录
REMOTE_DIR="/"                         # 远程路径
# ============================================

echo "🚀 开始上传到腾讯云 COS..."
echo "  存储桶: $BUCKET_NAME"
echo "  地域:   $REGION"
echo "  本地:   $LOCAL_DIR"
echo ""

# 检查 coscli 是否安装
if ! command -v coscli &> /dev/null; then
    echo "❌ 未找到 coscli，请先安装：pip install coscli"
    echo "   然后配置：coscli config init"
    exit 1
fi

# 上传所有文件（并发加速）
echo "📤 上传中..."
coscli sync "$LOCAL_DIR" "cos://$BUCKET_NAME$REMOTE_DIR" -r --force --parallel 10

echo ""
echo "✅ 上传完成！"
echo ""
echo "接下来请完成以下步骤："
echo "1. 登录腾讯云控制台 → COS"
echo "2. 进入存储桶 $BUCKET_NAME"
echo "3. 左侧菜单 → 安全管理 → 开启静态网站"
echo "4. 设置 index.html 为默认首页"
echo "5. 在 CDN 控制台开启加速（可选但推荐）"
echo "6. 访问静态网站域名即可看到效果"
