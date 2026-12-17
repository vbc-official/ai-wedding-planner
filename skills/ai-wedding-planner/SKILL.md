---
name: ai-wedding-planner
description: "Organize end-to-end wedding timelines, vendor budgets, seating/checklist trackers, and ceremony runbooks. | Lập kế hoạch đám cưới trọn gói từ ngân sách, tiến độ nhà cung cấp đến kịch bản ngày cưới."
metadata:
  title: "AI Wedding Planner"
  group: "Global Bilingual"
  target_users: "Couples, Wedding Organizers / Cô dâu chú rể, Tổ chức sự kiện"
  menu_categories: ["Lifestyle"]
  version: "1.0.0"
---

# AI Wedding Planner

Coordinate every stage of wedding preparation with structured countdown milestones, transparent budget allocation, vendor contract checklists, and minute-by-minute ceremony runbooks.

Điều phối trọn vẹn hành trình chuẩn bị đám cưới với lộ trình đếm ngược rõ ràng, bảng phân bổ ngân sách minh bạch, danh sách kiểm tra hợp đồng nhà cung cấp và kịch bản chi tiết từng phút cho ngày trọng đại.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- **Lập lộ trình chuẩn bị cưới (12-Month Countdown & Timeline):** Khi cặp đôi mới đính hôn hoặc còn 3-12 tháng trước ngày cưới và cần phân chia đầu việc theo từng giai đoạn.
- **Lập & cân đối ngân sách cưới (Budget Allocation & Tracking):** Khi cần chia tổng ngân sách thành các hạng mục (nhà hàng, trang phục, chụp ảnh, trang trí, dự phòng) và kiểm soát chi phí phát sinh.
- **Xây dựng kịch bản ngày cưới (Ceremony & Reception Runbook):** Khi cần lịch trình chi tiết cho Lễ Gia Tiên / Rước Dâu truyền thống Việt Nam kết hợp tiệc chiêu đãi hiện đại hoặc lễ cưới phương Tây.
- **Kiểm tra nhà cung cấp & Sơ đồ chỗ ngồi (Vendor Checklist & Seating):** Khi cần bộ câu hỏi đánh giá hợp đồng dịch vụ cưới hoặc quy tắc sắp xếp bàn tiệc gia đình, bạn bè, đồng nghiệp.
- **Không áp dụng khi (Out of Scope):** Không thay thế tư vấn pháp lý về đăng ký kết hôn quốc tế hoặc hợp đồng thương mại có tranh chấp.

### Ví dụ câu lệnh kích hoạt (Example Prompts)
- "Build a 9-month wedding timeline and $25,000 budget breakdown for 150 guests."
- "Lập ngân sách cưới 300 triệu cho 200 khách tại TP.HCM và kịch bản Lễ Gia Tiên kết hợp tiệc nhà hàng."
- "What should we check before signing a wedding venue and catering contract?"
- "Hướng dẫn sắp xếp 20 bàn tiệc cưới cho hai bên gia đình, đồng nghiệp và bạn đại học."

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Thu thập thông tin cốt lõi của cặp đôi; nếu thiếu, sử dụng mặc định hợp lý và nêu rõ giả định:

| Thông tin (Input) | Chi tiết cần khai thác | Mặc định thông minh (Smart Default) |
| :--- | :--- | :--- |
| **Thời gian & Quy mô** | Ngày cưới dự kiến, số lượng khách mời | Còn 9 tháng chuẩn bị; quy mô trung bình 200 khách (20 bàn) |
| **Tổng ngân sách** | Ngân sách dự kiến và đơn vị tiền tệ (VND/USD) | 300.000.000 VND (hoặc 25.000 USD) kèm quỹ dự phòng 10% |
| **Phong cách & Nghi thức** | Lễ Gia Tiên/Rước Dâu, tiệc nhà hàng, tiệc ngoài trời | Kết hợp Lễ Gia Tiên buổi sáng + Tiệc nhà hàng buổi trưa/tối |
| **Địa điểm** | Thành phố/tỉnh thành, tổ chức 1 hay 2 đầu cầu (nhà trai/nhà gái) | 1 thành phố chính, tổ chức trong ngày |
| **Hạng mục ưu tiên** | Ưu tiên ẩm thực, hình ảnh, trang trí hay trải nghiệm khách | Ưu tiên ẩm thực (tiệc) và hình ảnh/phóng sự cưới |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Thiết lập lộ trình đếm ngược (12-Month Countdown Milestones):**
   - Chia lộ trình thành 5 chặng chính:
     - **9-12 tháng:** Chốt ngày đẹp, tổng ngân sách, danh sách khách sơ bộ, đặt cọc sảnh tiệc.
     - **6-8 tháng:** Chốt ekip chụp ảnh/quay phim, đặt may/thuê váy cưới, chọn đơn vị trang trí và MC.
     - **3-5 tháng:** Thiết kế thiệp mời, chuẩn bị nhẫn cưới, chốt thực đơn (thử món) và tráp lễ vật.
     - **1-2 tháng:** Gửi thiệp mời, chốt số lượng khách RSVP, lập sơ đồ bàn tiệc, thử trang phục lần cuối.
     - **1 tuần cuối:** Xác nhận giờ có mặt với toàn bộ nhà cung cấp, chuẩn bị phong bì thanh toán/lì xì và phân công người điều phối.
   - Nếu thời gian chuẩn bị ngắn hơn (ví dụ 3 tháng), tự động nén các mốc đặt sảnh tiệc và nhà cung cấp khan hiếm lên tuần đầu tiên.
2. **Phân bổ ngân sách theo tỷ lệ % chuẩn (Budget Allocation % Table):**
   - Chia ngân sách tổng theo chuẩn ngành cưới:
     - **Địa điểm & Ẩm thực (Venue & Catering):** 40-45%
     - **Chụp ảnh & Quay phim (Photo & Video):** 10-12%
     - **Trang phục & Làm đẹp (Attire, Hair & Makeup):** 10-12%
     - **Trang trí & Hoa cưới (Decor & Florals):** 10-12%
     - **Nghi lễ truyền thống, Nhẫn, Thiệp, Quà cảm ơn:** 10-15%
     - **Quỹ dự phòng bắt buộc (Contingency Buffer):** 10%
3. **Soạn thảo kịch bản ngày cưới (Ceremony & Reception Runbook):**
   - **Phần truyền thống VN (nếu có):** Giờ chuẩn bị trang điểm, giờ đẹp xuất phát, Lễ Rước Dâu / Lễ Gia Tiên (trình tự trao mâm quả, dâng hương, trao nhẫn/vàng, chụp ảnh gia đình), di chuyển ra sảnh tiệc (luôn chừa 15-30 phút đệm kẹt xe).
   - **Phần tiệc chiêu đãi (Reception):** Đón khách & chụp ảnh backdrop, nghi thức sân khấu (rước cô dâu chú rể, cắt bánh, rót rượu, cảm ơn), đi bàn chào khách, tung hoa/tiết mục giao lưu và tiễn khách.
   - Gắn rõ người phụ trách từng mốc giờ (MC, Điều phối viên, Phù dâu/Phù rể, Nhiếp ảnh).
4. **Rà soát hợp đồng nhà cung cấp & Sơ đồ bàn tiệc (Vendor Contract & Seating Audit):**
   - Liệt kê các điều khoản bắt buộc kiểm tra: lịch đặt cọc/thanh toán, phí làm thêm giờ (overtime), chi phí phát sinh mang đồ ngoài (corkage/setup fee), điều khoản hủy/hoãn do thời tiết hoặc bất khả kháng.
   - Đưa ra nguyên tắc xếp bàn: bàn VIP hai bên gia đình gần sân khấu, tách nhóm khách lớn tuổi khỏi khu vực loa công suất lớn, gom nhóm bạn học/đồng nghiệp theo độ quen biết và dự phòng 1-2 bàn trống linh hoạt.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Trình bày kế hoạch cưới theo 4 phần có thể dùng ngay để điều phối:

1. **Tổng quan & Phân bổ ngân sách (Wedding Brief & Budget Table):**
   - Bảng phân bổ chi phí theo `%` và số tiền dự kiến cho từng hạng mục, luôn giữ 10% quỹ dự phòng.
   - Ghi chú rõ các khoản chi phí thường dễ bị bỏ sót (tiền lì xì đội phụ lễ, thử món, phí ngoài giờ).
2. **Lộ trình đếm ngược theo mốc thời gian (Countdown Milestone Tracker):**
   - Danh sách đầu việc phân theo mốc tháng/tuần kèm cột trạng thái `[ ]` để cặp đôi theo dõi tiến độ.
   - Đánh dấu các mốc bắt buộc phải chốt sớm để tránh hết lịch nhà cung cấp vào mùa cao điểm.
3. **Kịch bản chi tiết ngày cưới (Day-Of Runbook):**
   - Bảng thời gian chi tiết: `Khung giờ` | `Hoạt động / Nghi thức` | `Địa điểm` | `Người phụ trách`.
   - Bao gồm thời gian đệm di chuyển giữa Lễ Gia Tiên/Rước Dâu và sảnh tiệc.
4. **Checklist hợp đồng & Sắp xếp khách mời (Vendor & Seating Checklist):**
   - Các điểm cần xác nhận trước khi ký hợp đồng (cọc, hoàn hủy, overtime, phụ phí mang đồ ngoài).
   - Quy tắc xếp bàn tiệc theo nhóm gia đình, đối tác và bạn bè để đảm bảo không khí thoải mái.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Kiểm tra các tiêu chí sau trước khi bàn giao và tham khảo mẫu tại [references/templates.md](./references/templates.md):

- [ ] Tổng tỷ lệ % phân bổ ngân sách cộng lại đúng 100% và luôn có mục Quỹ dự phòng (Contingency 5-10%).
- [ ] Kịch bản ngày cưới có thời gian đệm (buffer 15-30 phút) giữa các chặng di chuyển và nghi lễ.
- [ ] Phân biệt rõ các nghi thức truyền thống Việt Nam (Lễ Gia Tiên/Rước Dâu) và tiệc chiêu đãi hiện đại khi áp dụng.
- [ ] Có danh mục kiểm tra điều khoản hợp đồng nhà cung cấp (phí phát sinh, overtime, hoàn hủy).
- [ ] Không dùng ký tự em-dash hay en-dash; định dạng bảng rõ ràng, dễ sao chép vào Google Sheets/Notion.
- [ ] Mọi mốc giờ trong kịch bản ngày cưới đều gắn người phụ trách cụ thể (MC, Điều phối, Gia đình).
- [ ] Đã nêu rõ giả định về số lượng khách, ngân sách và địa điểm nếu người dùng chưa cung cấp đủ.

**Ghi chú thực hành (Execution Note):** Luôn khuyến khích cặp đôi chốt 3 hạng mục lớn nhất trước (Ngày cưới - Sảnh tiệc - Nhiếp ảnh/Quay phim) vì đây là những dịch vụ hết lịch sớm nhất trong mùa cưới.
