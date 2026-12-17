import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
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

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
