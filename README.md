# AI Wedding Planner

> **EN:** Organize end-to-end wedding timelines, vendor budgets, seating/checklist trackers, and ceremony runbooks | **VI:** Lập kế hoạch đám cưới trọn gói từ ngân sách, tiến độ nhà cung cấp đến kịch bản ngày cưới
> **Target Users / Đối tượng:** Couples, Wedding Organizers / Cô dâu chú rể, Tổ chức sự kiện | **Group:** Global Bilingual | **Categories:** `Lifestyle`

Organize end-to-end wedding timelines, vendor budgets, seating/checklist trackers, and ceremony runbooks. Lập kế hoạch đám cưới trọn gói từ ngân sách, tiến độ nhà cung cấp đến kịch bản ngày cưới.

---

## When to Use / Khi nào sử dụng

- **Lập lộ trình chuẩn bị cưới (12-Month Countdown & Timeline):** Khi cặp đôi mới đính hôn hoặc còn 3-12 tháng trước ngày cưới và cần phân chia đầu việc theo từng giai đoạn.
- **Lập & cân đối ngân sách cưới (Budget Allocation & Tracking):** Khi cần chia tổng ngân sách thành các hạng mục (nhà hàng, trang phục, chụp ảnh, trang trí, dự phòng) và kiểm soát chi phí phát sinh.
- **Xây dựng kịch bản ngày cưới (Ceremony & Reception Runbook):** Khi cần lịch trình chi tiết cho Lễ Gia Tiên / Rước Dâu truyền thống Việt Nam kết hợp tiệc chiêu đãi hiện đại hoặc lễ cưới phương Tây.
- **Kiểm tra nhà cung cấp & Sơ đồ chỗ ngồi (Vendor Checklist & Seating):** Khi cần bộ câu hỏi đánh giá hợp đồng dịch vụ cưới hoặc quy tắc sắp xếp bàn tiệc gia đình, bạn bè, đồng nghiệp.
- **Không áp dụng khi (Out of Scope):** Không thay thế tư vấn pháp lý về đăng ký kết hôn quốc tế hoặc hợp đồng thương mại có tranh chấp.

## Workflow / Quy trình thực hiện

1. **Thiết lập lộ trình đếm ngược (12-Month Countdown Milestones):**
2. **Phân bổ ngân sách theo tỷ lệ % chuẩn (Budget Allocation % Table):**
3. **Soạn thảo kịch bản ngày cưới (Ceremony & Reception Runbook):**
4. **Rà soát hợp đồng nhà cung cấp & Sơ đồ bàn tiệc (Vendor Contract & Seating Audit):**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-wedding-planner/SKILL.md](./skills/ai-wedding-planner/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-wedding-planner/references/templates.md](./skills/ai-wedding-planner/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-wedding-planner.git
```

### Antigravity (Plugin)
Copy `ai-wedding-planner/` into your plugins directory / Chép thư mục `ai-wedding-planner/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-wedding-planner\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-wedding-planner/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-wedding-planner/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-wedding-planner/SKILL.md` and bilingual templates in `skills/ai-wedding-planner/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.

### Sample Prompts / Câu lệnh mẫu
- *"Lập lộ trình chuẩn bị cưới (12-Month Countdown & Timeline): Khi cặp đôi mới đính hôn hoặc còn 3-12 tháng trước ngày cưới và cần phân chia đầu việc theo từng giai đoạn"*
- *"Lập & cân đối ngân sách cưới (Budget Allocation & Tracking): Khi cần chia tổng ngân sách thành các hạng mục (nhà hàng, trang phục, chụp ảnh, trang trí, dự phòng) và kiểm soát chi phí phát sinh"*
- *"Xây dựng kịch bản ngày cưới (Ceremony & Reception Runbook): Khi cần lịch trình chi tiết cho Lễ Gia Tiên / Rước Dâu truyền thống Việt Nam kết hợp tiệc chiêu đãi hiện đại hoặc lễ cưới phương Tây"*

## English Overview & Agent Prompts

- **Summary:** Organize end-to-end wedding timelines, vendor budgets, seating/checklist trackers, and ceremony runbooks
- **Target Audience:** Couples, Wedding Organizers
- **Operating Manual:** See [skills/ai-wedding-planner/SKILL.md](./skills/ai-wedding-planner/SKILL.md) for full English/Vietnamese instructions, smart defaults, and validation checklists.
- **Sample English Prompts:**
- *"Use ai-wedding-planner to organize end-to-end wedding timelines, vendor budgets, seating/checklist trackers, and ceremony runbooks."*

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
