# Onboarding API - Developer Guide

## Base URL
```
http://localhost:3000/api/v1
```

## Authentication
Tất cả các request cần gửi JWT token trong header:
```
Authorization: Bearer {token}
```

---

## Endpoints

### 1. Lấy danh sách kế hoạch Onboarding

**GET** `/onboarding/plans`

**Query Parameters**:
```javascript
{
  page: number,          // Trang (bắt đầu từ 1)
  limit: number,         // Số bản ghi trên trang
  search?: string,       // Tìm kiếm theo tên nhân viên
  status?: string        // Lọc theo trạng thái (not-started, in-progress, completed)
}
```

**Response**:
```javascript
{
  data: [
    {
      id: number,
      employeeId: number,
      employeeName: string,
      jobRole: string,
      startDate: "2024-01-15",
      status: "in-progress",
      progress: 65,
      expectedCompletionDate: "2024-01-30"
    }
  ],
  meta: {
    total: number,
    totalPages: number,
    currentPage: number,
    pageSize: number
  },
  stats: {
    totalNewHires: number,
    inProgress: number,
    completed: number
  }
}
```

---

### 2. Lấy chi tiết kế hoạch

**GET** `/onboarding/plans/{id}`

**Response**:
```javascript
{
  data: {
    id: number,
    employeeId: number,
    employeeName: string,
    jobRole: string,
    startDate: "2024-01-15",
    status: "in-progress",
    progress: 65,
    expectedCompletionDate: "2024-01-30",
    tasks: [
      {
        id: number,
        type: "asset",
        description: "Issue Macbook Pro 15\"",
        responsible: "IT Support Dept",
        dueDate: "2024-01-20",
        required: true,
        status: "completed"
      }
    ]
  }
}
```

---

### 3. Lấy danh sách (để dropdown)

**GET** `/onboarding/plans/list`

**Response**:
```javascript
{
  data: [
    {
      id: number,
      employeeName: string,
      jobRole: string
    }
  ]
}
```

---

### 4. Tạo kế hoạch Onboarding

**POST** `/onboarding/plans`

**Request Body**:
```javascript
{
  employeeId: number,
  startDate: "2024-01-15",
  tasks: [
    {
      type: "asset",                    // asset, system, document, training, other
      description: "Issue Macbook Pro",
      responsible: "IT Support Dept",
      dueDate: "2024-01-20",
      required: true
    },
    {
      type: "system",
      description: "Provision Slack & Github Access",
      responsible: "DevOps Team",
      dueDate: "2024-01-25",
      required: true
    }
  ]
}
```

**Response**:
```javascript
{
  message: "Kế hoạch onboarding đã được tạo thành công",
  data: {
    id: number,
    employeeId: number,
    startDate: "2024-01-15",
    status: "not-started",
    progress: 0,
    createdAt: "2024-01-15T10:00:00Z"
  }
}
```

---

### 5. Cập nhật kế hoạch

**PUT** `/onboarding/plans/{id}`

**Request Body**:
```javascript
{
  startDate?: "2024-01-15",
  tasks?: [
    // Danh sách nhiệm vụ mới/cập nhật
  ]
}
```

**Response**:
```javascript
{
  message: "Kế hoạch onboarding đã được cập nhật",
  data: { ... }
}
```

---

### 6. Xóa kế hoạch

**DELETE** `/onboarding/plans/{id}`

**Response**:
```javascript
{
  message: "Kế hoạch onboarding đã được xóa",
  success: true
}
```

---

### 7. Lấy danh sách kiểm tra

**GET** `/onboarding/plans/{id}/checklist`

**Response**:
```javascript
{
  data: {
    plan: {
      id: number,
      employeeName: string,
      jobRole: string,
      startDate: "2024-01-15",
      expectedCompletionDate: "2024-01-30"
    },
    tasks: [
      {
        id: number,
        type: "asset",
        description: "Issue Macbook Pro 15\"",
        responsible: "IT Support Dept",
        dueDate: "2024-01-20",
        required: true,
        status: "pending",
        comments: "Waiting for approval",
        assetCode: "MAC-2023-001",
        completedDate: null
      }
    ]
  }
}
```

---

### 8. Cập nhật trạng thái nhiệm vụ

**PUT** `/onboarding/plans/{planId}/tasks/{taskId}/status`

**Request Body**:
```javascript
{
  status: "completed"  // pending, completed
}
```

**Response**:
```javascript
{
  message: "Trạng thái nhiệm vụ đã được cập nhật",
  data: {
    taskId: number,
    status: "completed",
    completedDate: "2024-01-20T15:30:00Z"
  }
}
```

---

### 9. Hoàn thành kế hoạch

**POST** `/onboarding/plans/{id}/complete`

**Response**:
```javascript
{
  message: "Kế hoạch onboarding đã được hoàn thành",
  data: {
    id: number,
    status: "completed",
    completedDate: "2024-01-30T16:45:00Z"
  }
}
```

---

### 10. Xuất dữ liệu

**GET** `/onboarding/plans/export`

**Query Parameters**:
```javascript
{
  status?: string,      // Lọc theo trạng thái
  format?: "xlsx"       // Định dạng xuất (mặc định xlsx)
}
```

**Response**: File blob (Excel file)

---

## Error Handling

Tất cả các lỗi trả về format:
```javascript
{
  success: false,
  message: "Mô tả lỗi",
  errors: {
    field: "Thông báo lỗi chi tiết"
  }
}
```

### Mã lỗi phổ biến:

| HTTP Code | Ý nghĩa |
|-----------|---------|
| 400 | Bad Request - Dữ liệu không hợp lệ |
| 401 | Unauthorized - Cần xác thực |
| 403 | Forbidden - Không có quyền |
| 404 | Not Found - Tài nguyên không tìm thấy |
| 409 | Conflict - Dữ liệu xung đột |
| 500 | Server Error - Lỗi server |

---

## Validation Rules

### Khi tạo/cập nhật kế hoạch:
- `employeeId`: Bắt buộc, phải tồn tại
- `startDate`: Bắt buộc, format ISO (YYYY-MM-DD)
- `tasks`: Mảng, ít nhất 1 phần tử

### Mỗi nhiệm vụ cần:
- `type`: Bắt buộc, enum [asset, system, document, training, other]
- `description`: Bắt buộc, string (1-500 ký tự)
- `responsible`: Bắt buộc, string (1-100 ký tự)
- `dueDate`: Bắt buộc, format ISO (YYYY-MM-DD)
- `required`: Tùy chọn, boolean (mặc định false)

---

## Examples

### Ví dụ 1: Tạo kế hoạch onboarding

```javascript
const onboardingService = require('@/services/onboarding.service');

const newPlan = await onboardingService.create({
  employeeId: 5,
  startDate: "2024-02-01",
  tasks: [
    {
      type: "asset",
      description: "Issue Macbook Pro 15\" & Accessories",
      responsible: "IT Support Dept",
      dueDate: "2024-02-03",
      required: true
    },
    {
      type: "system",
      description: "Provision Slack & Github Access",
      responsible: "DevOps Team",
      dueDate: "2024-02-05",
      required: true
    },
    {
      type: "document",
      description: "Sign NDA & Code of Conduct",
      responsible: "HR Operations",
      dueDate: "2024-02-01",
      required: true
    },
    {
      type: "training",
      description: "Complete Security Awareness Briefing",
      responsible: "Security Training",
      dueDate: "2024-02-10",
      required: true
    }
  ]
});

console.log(newPlan);
```

---

### Ví dụ 2: Theo dõi tiến độ

```javascript
// Lấy danh sách kiểm tra
const checklist = await onboardingService.getChecklist(1);

// Đánh dấu nhiệm vụ hoàn thành
await onboardingService.updateTaskStatus(1, 3, "completed");

// Hoàn thành kế hoạch (khi 100%)
const result = await onboardingService.completePlan(1);
```

---

### Ví dụ 3: Lọc và phân trang

```javascript
const plans = await onboardingService.getAll({
  page: 1,
  limit: 10,
  status: "in-progress",
  search: "John"
});

console.log(`Showing ${plans.data.length} of ${plans.meta.total} plans`);
console.log(`Page ${plans.meta.currentPage} of ${plans.meta.totalPages}`);
```

---

## Best Practices

1. **Luôn kiểm tra lỗi**: Bọc các API calls trong try-catch
2. **Xác thực dữ liệu client-side**: Trước khi gửi request
3. **Sử dụng caching**: Khi dữ liệu không thay đổi thường xuyên
4. **Paging là bắt buộc**: Cho danh sách lớn
5. **Error handling**: Hiển thị thông báo lỗi rõ ràng cho user

---

## Rate Limiting

API giới hạn:
- 100 requests/minute cho mỗi user
- 1000 requests/hour cho mỗi IP

Nếu vượt quá, server trả về HTTP 429 (Too Many Requests)

---

## Support

Để báo cáo lỗi hoặc đề xuất tính năng, liên hệ: support@smarthr.local
