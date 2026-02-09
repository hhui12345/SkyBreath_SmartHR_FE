# Onboarding Management Feature

## Giới thiệu

Hệ thống Onboarding Management là một module hoàn chỉnh trong SmartHR, được thiết kế để quản lý toàn bộ quy trình onboarding của nhân viên mới. Hệ thống cung cấp các công cụ để tạo, theo dõi và hoàn thành các kế hoạch onboarding.

## Các trang chính

### 1. Danh sách kế hoạch Onboarding (`/onboarding`)
**Mục đích**: Hiển thị tổng quan về tất cả các kế hoạch onboarding

**Tính năng chính**:
- Thống kê với 3 chỉ số chính:
  - Tổng nhân viên mới
  - Đang tiến hành
  - Hoàn thành
- Các tab lọc:
  - Tất cả kế hoạch
  - Chưa bắt đầu
  - Đang tiến hành
  - Hoàn thành
- Bảng hiển thị danh sách nhân viên với:
  - Tên nhân viên + Vị trí công việc
  - Ngày bắt đầu
  - Trạng thái (badge có màu)
  - Thanh tiến độ
  - Hành động (Xem danh sách, Xóa)
- Phân trang
- Các nút Bộ lọc, Xuất

**API Endpoints**:
- `GET /onboarding/plans` - Lấy danh sách kế hoạch
- `DELETE /onboarding/plans/{id}` - Xóa kế hoạch

---

### 2. Tạo kế hoạch Onboarding (`/onboarding/create`)
**Mục đích**: Cho phép tạo một kế hoạch onboarding mới cho nhân viên

**Tính năng chính**:
- **Phần thông tin nhân viên**:
  - Chọn nhân viên từ dropdown
  - Nhập vị trí công việc
  - Chọn ngày bắt đầu
  - Hiển thị hình ảnh minh họa

- **Phần nhiệm vụ Onboarding**:
  - Danh sách các nhiệm vụ có thể thêm/xóa
  - Mỗi nhiệm vụ bao gồm:
    - **Loại**: Asset, System, Document, Training, Other (mỗi loại có màu riêng)
    - **Mô tả**: Text mô tả nhiệm vụ
    - **Phụ trách**: Phòng ban/người chịu trách nhiệm
    - **Ngày hạn**: Ngày dự kiến hoàn thành
    - **Bắt buộc**: Checkbox đánh dấu nhiệm vụ bắt buộc

- **Phần xác nhận**: 
  - Thông báo "Sẵn sàng phát hành kế hoạch này?"
  - Giải thích về quá trình phát hành

**API Endpoints**:
- `GET /employees/list` - Lấy danh sách nhân viên
- `POST /onboarding/plans` - Tạo kế hoạch mới

---

### 3. Danh sách kiểm tra Onboarding (`/onboarding/[id]/checklist`)
**Mục đích**: Theo dõi chi tiết tiến độ onboarding của một nhân viên cụ thể

**Tính năng chính**:
- **Header với thông tin nhân viên**:
  - Avatar
  - Tên, vị trí, ngày bắt đầu
  - Thanh tiến độ toàn cục
  - Hiển thị số nhiệm vụ hoàn thành/tổng số

- **Thẻ "Sẵn sàng Onboarding"**:
  - Thông tin về tiến độ
  - Nút xác nhận hoàn thành (nếu 100%)

- **Hai thẻ thống kê**:
  - Nhiệm vụ chờ xử lý (với biểu tượng cảnh báo)
  - Nhiệm vụ hoàn thành (với biểu tượng tick)

- **Phần chi tiết nhiệm vụ**:
  - Mỗi nhiệm vụ là một hàng có thể mở rộng
  - Checkbox để đánh dấu hoàn thành
  - Badge loại nhiệm vụ
  - Khi mở rộng hiển thị:
    - Trạng thái hiện tại
    - Ghi chú nội bộ HR
    - Mã tài sản (nếu loại asset)
    - Khu vực tải lên bằng chứng/biên lai
  - Các nút bộ lọc và sắp xếp

**API Endpoints**:
- `GET /onboarding/plans/{id}/checklist` - Lấy danh sách kiểm tra
- `PUT /onboarding/plans/{id}/tasks/{taskId}/status` - Cập nhật trạng thái nhiệm vụ
- `POST /onboarding/plans/{id}/complete` - Hoàn thành kế hoạch

---

### 4. Đánh giá cuối cùng (`/onboarding/[id]/review`)
**Mục đích**: Xem xét toàn diện và hoàn thành chính thức quá trình onboarding

**Tính năng chính**:
- **Header toàn diện**:
  - Avatar + Thông tin nhân viên
  - Phần trăm tiến độ lớn bên phải
  - Thanh tiến độ chi tiết

- **Hai thẻ**:
  - "Sẵn sàng Onboarding": Hiển thị ngày bắt đầu, dự kiến hoàn thành
  - "Hành động bắt buộc": Cảnh báo nếu chưa hoàn thành toàn bộ

- **Phần nhiệm vụ chờ xử lý**: (nếu có)
  - Danh sách các nhiệm vụ chưa hoàn thành

- **Phần nhiệm vụ hoàn thành**:
  - Danh sách các nhiệm vụ đã hoàn thành

- **Chi tiết nhiệm vụ theo danh mục**:
  - Nhóm theo loại (Asset, System, Document, Training, Other)
  - Mỗi nhóm có thể mở rộng
  - Hiển thị tiến độ của từng danh mục

- **Phần xác nhận cuối cùng**:
  - Checkbox xác nhận
  - Các nút hành động: "Ghi chú cập nhật", "Cài đặt hồ sơ"
  - Nút "Xác nhận hoàn thành"

- **Timestamp cuối cùng**: Hiển thị ai cập nhật lần cuối

**API Endpoints**:
- `GET /onboarding/plans/{id}/checklist` - Lấy dữ liệu review
- `POST /onboarding/plans/{id}/complete` - Hoàn thành kế hoạch

---

## Cấu trúc dữ liệu

### Onboarding Plan
```javascript
{
  id: number,
  employeeId: number,
  employeeName: string,
  jobRole: string,
  startDate: string (ISO date),
  status: "not-started" | "in-progress" | "completed",
  progress: number (0-100),
  expectedCompletionDate: string,
  createdAt: string,
  updatedAt: string
}
```

### Onboarding Task
```javascript
{
  id: number,
  planId: number,
  type: "asset" | "system" | "document" | "training" | "other",
  description: string,
  responsible: string,
  dueDate: string (ISO date),
  required: boolean,
  status: "pending" | "completed",
  comments: string,
  assetCode: string,
  completedDate: string,
  attachments: Array<string>
}
```

---

## Quy trình Onboarding

1. **Tạo kế hoạch** (`/onboarding/create`)
   - Chọn nhân viên
   - Thêm các nhiệm vụ
   - Lưu và phát hành

2. **Theo dõi tiến độ** (`/onboarding/[id]/checklist`)
   - Xem danh sách nhiệm vụ
   - Đánh dấu hoàn thành
   - Thêm ghi chú và bằng chứng

3. **Đánh giá cuối cùng** (`/onboarding/[id]/review`)
   - Xem xét tất cả nhiệm vụ
   - Xác nhận hoàn thành
   - Kích hoạt hồ sơ nhân viên

---

## Màu sắc theo loại nhiệm vụ

| Loại | Màu nền | Nhãn tiếng Việt |
|------|---------|-----------------|
| asset | Orange | Asset/Thiết bị |
| system | Blue | Hệ thống truy cập |
| document | Purple | Tài liệu |
| training | Green | Đào tạo |
| other | Gray | Khác |

---

## Trạng thái Onboarding

| Trạng thái | Nhãn | Màu |
|-----------|------|-----|
| not-started | Chưa bắt đầu | Gray |
| in-progress | Đang tiến hành | Blue |
| completed | Hoàn thành | Green |

---

## Các biến môi trường cần thiết

```
NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1
```

---

## Đặc tính chính

✅ Giao diện toàn bộ bằng Tiếng Việt
✅ Hỗ trợ responsive design
✅ Tính năng lọc và sắp xếp
✅ Thanh tiến độ trực quan
✅ Tính năng mở rộng chi tiết từng nhiệm vụ
✅ Hỗ trợ tải lên tệp bằng chứng
✅ Thống kê toàn cục
✅ Phân trang dữ liệu
