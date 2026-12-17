#!/usr/bin/env bash
set -euo pipefail

SKILL_SLUG="ai-wedding-planner"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

case "${1:---info}" in
  --info)
    printf 'Skill: %s\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Lập lộ trình chuẩn bị cưới (12-Month Countdown & Timeline): Khi cặp đôi mới đính hôn hoặc còn 3-12 tháng trước ngày cưới và cần phân chia đầu việc theo từng giai đoạn"
  printf '%s\n' "2. Lập & cân đối ngân sách cưới (Budget Allocation & Tracking): Khi cần chia tổng ngân sách thành các hạng mục (nhà hàng, trang phục, chụp ảnh, trang trí, dự phòng) và kiểm soát chi phí phát sinh"
  printf '%s\n' "3. Xây dựng kịch bản ngày cưới (Ceremony & Reception Runbook): Khi cần lịch trình chi tiết cho Lễ Gia Tiên / Rước Dâu truyền thống Việt Nam kết hợp tiệc chiêu đãi hiện đại hoặc lễ cưới phương Tây"
    ;;
  --template)
    python "${SCRIPT_DIR}/run_skill.py" --template "${2:-input-template.json}"
    ;;
  --validate)
    python "${SCRIPT_DIR}/run_skill.py" --validate "${2:?Missing JSON file}"
    ;;
  *)
    echo "Usage: bash scripts/quickstart.sh [--info | --template FILE | --validate FILE]"
    exit 1
    ;;
esac
