#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-wedding-planner",
  "title": "AI Wedding Planner - Organize end-to-end wedding timelines, vendor budgets, seating/checklist trackers, and ceremony runbooks | Lập kế hoạch đám cưới trọn gói từ ngân sách, tiến độ nhà cung cấp đến kịch bản ngày cưới",
  "description": "Organize end-to-end wedding timelines, vendor budgets, seating/checklist trackers, and ceremony runbooks. Lập kế hoạch đám cưới trọn gói từ ngân sách, tiến độ nhà cung cấp đến kịch bản ngày cưới. Target: Couples, Wedding Organizers / Cô dâu chú rể, Tổ chức sự kiện.",
  "prompts": [
    "Lập lộ trình chuẩn bị cưới (12-Month Countdown & Timeline): Khi cặp đôi mới đính hôn hoặc còn 3-12 tháng trước ngày cưới và cần phân chia đầu việc theo từng giai đoạn",
    "Lập & cân đối ngân sách cưới (Budget Allocation & Tracking): Khi cần chia tổng ngân sách thành các hạng mục (nhà hàng, trang phục, chụp ảnh, trang trí, dự phòng) và kiểm soát chi phí phát sinh",
    "Xây dựng kịch bản ngày cưới (Ceremony & Reception Runbook): Khi cần lịch trình chi tiết cho Lễ Gia Tiên / Rước Dâu truyền thống Việt Nam kết hợp tiệc chiêu đãi hiện đại hoặc lễ cưới phương Tây"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
