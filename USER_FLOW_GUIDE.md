# Onboarding Management - User Flow Guide

## 🎯 Quy trình Onboarding Hoàn chỉnh

```
┌─────────────────────────────────────────────────────────────┐
│                    ONBOARDING WORKFLOW                       │
└─────────────────────────────────────────────────────────────┘

    ┌──────────────────────────────────────────────┐
    │  STEP 1: Tạo Kế hoạch Onboarding            │
    │  Route: /onboarding/create                   │
    └────────────────┬─────────────────────────────┘
                     │
    ┌────────────────▼─────────────────────────────┐
    │  STEP 2: Quản lý Nhiệm vụ                   │
    │  Route: /onboarding                         │
    │  (Danh sách tất cả kế hoạch)                │
    └────────────────┬─────────────────────────────┘
                     │
    ┌────────────────▼─────────────────────────────┐
    │  STEP 3: Theo dõi Tiến độ                   │
    │  Route: /onboarding/[id]/checklist          │
    │  (Danh sách kiểm tra chi tiết)              │
    └────────────────┬─────────────────────────────┘
                     │
    ┌────────────────▼─────────────────────────────┐
    │  STEP 4: Đánh giá Cuối cùng                 │
    │  Route: /onboarding/[id]/review             │
    │  (Xác nhận & Kích hoạt)                    │
    └──────────────────────────────────────────────┘
```

---

## 📖 Chi tiết từng bước

### STEP 1: Tạo Kế hoạch Onboarding
**URL**: `/onboarding/create`

**Người dùng sẽ**:
1. Nhấp vào "Tạo kế hoạch" từ menu sidebar hoặc từ trang danh sách
2. Chọn nhân viên từ dropdown
3. Nhập/xác nhận vị trí công việc
4. Chọn ngày bắt đầu
5. Thêm các nhiệm vụ onboarding:
   - Chọn loại (Asset, System, Document, Training, Other)
   - Mô tả nhiệm vụ
   - Người/phòng chịu trách nhiệm
   - Ngày hạn
   - Đánh dấu bắt buộc (nếu cần)
6. Nhấp "Lưu và phát hành kế hoạch"

**Dữ liệu gửi đi**:
```javascript
{
  employeeId: 5,
  startDate: "2024-02-01",
  tasks: [
    {
      type: "asset",
      description: "Issue Macbook Pro 15\"",
      responsible: "IT Support Dept",
      dueDate: "2024-02-03",
      required: true
    },
    // ... more tasks
  ]
}
```

**Kết quả**: Kế hoạch được tạo → Redirect đến `/onboarding`

---

### STEP 2: Quản lý Kế hoạch (Danh sách)
**URL**: `/onboarding`

**Người dùng sẽ**:
1. Xem 3 thẻ thống kê:
   - Tổng nhân viên mới: 128 (+12%)
   - Đang tiến hành: 45 (+5%)
   - Hoàn thành: 83 (+18%)

2. Lọc theo tab:
   - "Tất cả kế hoạch" (128)
   - "Chưa bắt đầu" (12)
   - "Đang tiến hành" (45)
   - "Hoàn thành" (71)

3. Xem bảng danh sách:
   | Tên nhân viên | Ngày bắt đầu | Trạng thái | Tiến độ | Hành động |
   |---------------|--------------|-----------|---------|-----------|
   | John Doe | Oct 12, 2023 | Đang tiến hành | 65% | Xem danh sách |
   | Jane Smith | Oct 15, 2023 | Chưa bắt đầu | 0% | Xem danh sách |
   | Robert Brown | Sep 28, 2023 | Hoàn thành | 100% | Xem danh sách |

4. Nhấp "Xem danh sách" → `/onboarding/[id]/checklist`
5. Hoặc nhấp icon xóa → Xóa kế hoạch

**Lọc & Tìm kiếm**:
- Nhấp "Bộ lọc" để mở menu lọc
- Nhấp "Xuất" để xuất danh sách Excel

---

### STEP 3: Theo dõi Tiến độ
**URL**: `/onboarding/[id]/checklist`

**Giao diện chính**:
```
┌─────────────────────────────────────────────────┐
│ Header: Tên nhân viên                           │
│ Tiến độ: 65% (9/14 hoàn thành)                │
│ Thanh tiến độ [=========→     ]                │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ Sẵn sàng Onboarding                             │
│ 9/14 (65%)     [Xác nhận hoàn thành] (disabled) │
└─────────────────────────────────────────────────┘

┌──────────────────────┬──────────────────────┐
│ Nhiệm vụ chờ xử lý   │ Nhiệm vụ hoàn thành │
│ ⚠️ 2 lưu ý          │ ✓ 12 hoàn thành     │
└──────────────────────┴──────────────────────┘

┌─────────────────────────────────────────────────┐
│ Chi tiết Nhiệm vụ                               │
│                                                 │
│ ☐ 🎁 Issue Macbook Pro 15"                    │
│   Phụ trách: IT Support    Hạn: 10/24/2023    │
│   [Mở rộng ▼]                                  │
│                                                 │
│ ✓ ⚙️ Provision Slack & Github Access          │
│   Phụ trách: DevOps Team   Hạn: 10/25/2023   │
│   [Mở rộng ▼]                                  │
│                                                 │
│ ☐ 📄 Sign NDA & Code of Conduct              │
│   ...                                           │
└─────────────────────────────────────────────────┘
```

**Người dùng sẽ**:
1. **Xem tiến độ**: Thanh progress hiển thị phần trăm
2. **Đánh dấu hoàn thành**: Nhấp checkbox bên trái nhiệm vụ
3. **Xem chi tiết**: Nhấp mũi tên ▼ để mở rộng:
   - Trạng thái hiện tại
   - Ghi chú HR
   - Mã tài sản (nếu asset)
   - Khu vực tải lên bằng chứng
4. **Cập nhật ghi chú**: Thêm comments
5. **Tải lên tệp**: Kéo & thả hoặc nhấp để tải lên

**Điều kiện để hoàn thành**:
- Tất cả nhiệm vụ bắt buộc phải hoàn thành
- Nút "Xác nhận hoàn thành" sẽ bật (từ disabled → enabled)

---

### STEP 4: Đánh giá Cuối cùng
**URL**: `/onboarding/[id]/review`

**Giao diện chính**:
```
┌──────────────────────────────────────────────────┐
│ 👤 John Doe                                      │
│ Senior Product Designer • HRMN-12345             │
│                       TIẾN độ ONBOARDING         │
│                              65%                 │
│ [Thanh tiến độ: =========→     ]                │
└──────────────────────────────────────────────────┘

┌──────────────────┬──────────────────┐
│ Sẵn sàng         │ Hành động bắt     │
│ Onboarding       │ buộc             │
│ ⏱️ 9/14 (65%)    │ ⚠️ Hoàn thành 2  │
│ Bắt đầu: Oct 12  │ nhiệm vụ còn lại │
│ Dự kiến: Hôm nay│ để kích hoạt     │
└──────────────────┴──────────────────┘

┌──────────────────────────────────────────────────┐
│ Nhiệm vụ chờ xử lý (2)                           │
│ • 📄 Sign NDA & Code of Conduct                 │
│ • 🎁 Issue Macbook Pro 15"                      │
└──────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────┐
│ Nhiệm vụ hoàn thành (12)                         │
│ ✓ ⚙️ Provision Slack & Github Access           │
│ ✓ 📚 Complete Security Awareness                │
│ ✓ ...                                            │
└──────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────┐
│ Chi tiết theo danh mục                           │
│                                                  │
│ 🎁 Asset/Thiết bị (2/3) ▼                      │
│ ⚙️ Hệ thống truy cập (5/5) ▼                   │
│ 📄 Tài liệu (2/2) ▼                             │
│ 📚 Đào tạo (2/2) ▼                              │
│ 📌 Khác (0/0)                                   │
└──────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────┐
│ Xác nhận cuối cùng (Blue box)                    │
│                                                  │
│ ☐ Xác nhận rằng tất cả tác vụ bắt buộc        │
│   đã được hoàn thành                            │
│                                                  │
│ [Ghi chú cập nhật] [Cài đặt hồ sơ]            │
│                    [Xác nhận hoàn thành →]     │
└──────────────────────────────────────────────────┘

Cập nhật cuối: Admin · Hôm nay lúc 22:45 PM
```

**Người dùng sẽ**:
1. **Xem tổng quan**: Tiến độ, số nhiệm vụ chờ/hoàn
2. **Xem nhiệm vụ chờ**: Danh sách còn lại cần làm
3. **Xem hoàn thành**: Danh sách đã hoàn thành
4. **Mở rộng danh mục**: Xem chi tiết theo loại
5. **Xác nhận hoàn thành**: 
   - Nhấp checkbox xác nhận
   - Nhấp "Xác nhận hoàn thành"
   - Xác nhận lại trong popup
6. **Kích hoạt hồ sơ**: Sau khi xác nhận, nhân viên chuyển sang "Active"

---

## 🎨 Trạng thái & Màu sắc

### Trạng thái Nhiệm vụ
```
☐ PENDING (chờ xử lý)
   Checkbox rỗng
   Màu text: Slate (xám)
   
✓ COMPLETED (hoàn thành)  
   Checkbox tick xanh
   Màu text: Slate (line-through)
```

### Loại Nhiệm vụ
```
🎁 ASSET (Orange)
   Màu: bg-orange-100 text-orange-800

⚙️ SYSTEM (Blue)
   Màu: bg-blue-100 text-blue-800

📄 DOCUMENT (Purple)
   Màu: bg-purple-100 text-purple-800

📚 TRAINING (Green)
   Màu: bg-green-100 text-green-800

📌 OTHER (Gray)
   Màu: bg-slate-100 text-slate-800
```

### Trạng thái Kế hoạch
```
CHƯA BẮT ĐẦU (Gray)
   badge: bg-slate-200 text-slate-800
   progress: 0%

ĐANG TIẾN HÀNH (Blue)
   badge: bg-blue-200 text-blue-800
   progress: 1-99%

HOÀN THÀNH (Green)
   badge: bg-green-200 text-green-800
   progress: 100%
```

---

## ⌨️ Phím tắt

| Phím | Chức năng |
|------|----------|
| `Esc` | Đóng modal |
| `Enter` | Submit form |
| `Tab` | Chuyển field tiếp theo |

---

## 📱 Mobile Experience

### Responsive breakpoints
```
Mobile (320px - 767px)
├── Stack layout (1 cột)
├── Bảng cuộn ngang
├── Menu thu gọn
└── Nút full width

Tablet (768px - 1023px)
├── 2 cột layout
├── Bảng normal
└── Menu sidebar mở

Desktop (1024px+)
├── 3+ cột layout
├── Tất cả feature
└── Menu sidebar cố định
```

---

## 🔄 Luồng dữ liệu

```
┌────────────┐
│   USER     │
└────────┬───┘
         │
         ├─► [/onboarding] ◄─── GET /plans
         │                       ┌─ Stats
         │                       └─ Data
         │
         ├─► [/onboarding/create] ◄─── POST /plans
         │                             (create plan)
         │
         ├─► [/onboarding/[id]/checklist] ◄─ GET /plans/[id]/checklist
         │                                    PUT /tasks/[id]/status
         │                                    (update tasks)
         │
         └─► [/onboarding/[id]/review] ◄─── GET /plans/[id]/checklist
                                             POST /plans/[id]/complete
                                             (complete plan)
```

---

## ✅ Danh sách kiểm tra người dùng

### Khi bắt đầu
- [ ] Tìm menu "Onboarding" ở sidebar
- [ ] Nhấp "Tạo kế hoạch"
- [ ] Chọn nhân viên mới
- [ ] Thêm nhiệm vụ onboarding

### Khi theo dõi
- [ ] Vào danh sách kế hoạch
- [ ] Xem tiến độ nhân viên
- [ ] Nhấp "Xem danh sách" cho chi tiết
- [ ] Đánh dấu hoàn thành từng nhiệm vụ

### Khi hoàn thành
- [ ] Xem trang đánh giá cuối cùng
- [ ] Kiểm tra tất cả nhiệm vụ
- [ ] Xác nhận hoàn thành
- [ ] Kích hoạt hồ sơ nhân viên

---

## 🚨 Các trường hợp đặc biệt

### Khi chưa có nhiệm vụ nào
- Hiển thị: "Bạn chưa thêm nhiệm vụ nào"
- Nút: "Thêm nhiệm vụ đầu tiên"

### Khi tất cả hoàn thành
- Nút "Xác nhận hoàn thành" bật (enabled)
- Thẻ "Hành động bắt buộc" biến mất
- Thông báo success

### Khi có lỗi
- Toast notification đỏ
- Thông báo lỗi rõ ràng
- Cho phép retry

---

## 📞 Liên hệ hỗ trợ

Nếu có bất kỳ câu hỏi nào:
1. Kiểm tra tài liệu: `ONBOARDING_FEATURE.md`
2. Xem API guide: `ONBOARDING_API_GUIDE.md`
3. Liên hệ: support@smarthr.local

---

**Created**: 2024-02-10
**Last Updated**: 2024-02-10
**Version**: 1.0
