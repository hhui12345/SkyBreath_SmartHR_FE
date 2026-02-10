# Onboarding Form UI & Flow Guide

## Visual Structure

### Main Layout
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  ← Back  |  Dashboard                                  ☰   │  ← Header
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  📋 Quy trình Onboarding nhân viên                         │
│  Hoàn tất các bước dưới đây để hoàn thành quá trình       │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐  │
│  │ Bước 1 của 6                              16%        │  │ ← Progress Bar
│  │ ████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌──────────────────┐  ┌─────────────────────────────────┐ │
│  │  Left Sidebar    │  │  Main Form Content              │ │
│  │  (Desktop Only)  │  │  (Step Component)               │ │
│  │                  │  │                                 │ │
│  │ ① Thông tin...  │  │ ┌─────────────────────────────┐ │ │
│  │    Nhập thô...  │  │ │ Thông tin cá nhân           │ │ │
│  │    ✓            │  │ │ Cung cấp thông tin cơ bản   │ │ │
│  │                  │  │ ├─────────────────────────────┤ │ │
│  │ ② Thông tin...  │  │ │ [Họ]      [Tên]           │ │ │
│  │    Chi tiết...   │  │ │ [Email]                     │ │ │
│  │                  │  │ │ [Số điện thoại] [Ngày sinh] │ │ │
│  │ ③ Ngân hàng...   │  │ │ [Địa chỉ]                  │ │ │
│  │    Thông tin...   │  │ │ [Thành phố]    [Giới tính] │ │ │
│  │                  │  │ └─────────────────────────────┘ │ │
│  │ ④ Liên hệ...     │  │                                 │ │
│  │    Người thân...  │  │ ┌─────────────────────────────┐ │ │
│  │                  │  │ │ [← Quay lại]  [Tiếp theo →] │ │ │
│  │ ⑤ Tài liệu...    │  │ └─────────────────────────────┘ │ │
│  │    Tải lên...    │  │                                 │ │
│  │                  │  │                                 │ │
│  │ ⑥ Phân công...   │  │                                 │ │
│  │    Gán vào...    │  │                                 │ │
│  └──────────────────┘  └─────────────────────────────────┘ │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Mobile Layout (< 640px)
```
┌──────────────────────┐
│ ← Dashboard      ☰   │ ← Header
├──────────────────────┤
│ 📋 Onboarding       │
│ Hoàn tất các bước   │
│                      │
│ ┌──────────────────┐ │
│ │ Bước 1 / 6       │ │ ← Simple title on mobile
│ │ ████░░░░░░░░░░░░ │ │
│ └──────────────────┘ │
│                      │
│ ┌──────────────────┐ │
│ │ Thông tin cá... │ │
│ │ Nhập thông tin  │ │
│ ├──────────────────┤ │
│ │ [Họ]            │ │
│ │ [Tên]           │ │
│ │ [Email]         │ │
│ │ [Số điện thoại] │ │
│ │ [Ngày sinh]     │ │
│ │ [Địa chỉ]      │ │
│ │ [Thành phố]     │ │
│ │ [Giới tính]     │ │
│ └──────────────────┘ │
│                      │
│ ┌──────────────────┐ │
│ │ [← Quay lại]    │ │
│ └──────────────────┘ │
│ ┌──────────────────┐ │
│ │ [Tiếp theo →]   │ │
│ └──────────────────┘ │
│                      │
└──────────────────────┘
```

## Component Hierarchy

```
OnboardingPage (Main Page)
├── Header (Dashboard layout)
├── ProgressBar
│   ├── Current step / Total steps display
│   └── Visual progress bar
├── StepIndicator (Desktop only)
│   ├── Step 1 (Active/Completed)
│   │   ├── Step number circle
│   │   ├── Title
│   │   ├── Description
│   │   └── Connector line
│   ├── Step 2
│   ├── Step 3
│   ├── Step 4
│   ├── Step 5
│   └── Step 6
├── Active Step Component (One of these renders)
│   ├── PersonalInfoStep
│   │   ├── Card (wrapper)
│   │   ├── CardHeader
│   │   ├── CardContent
│   │   │   ├── Grid layout
│   │   │   ├── Input fields
│   │   │   ├── Label + Input pairs
│   │   │   └── Error messages
│   │   └── CardFooter (implicit)
│   ├── JobInfoStep (similar structure)
│   ├── BankTaxStep (similar structure)
│   ├── EmergencyContactStep (similar structure)
│   ├── DocumentsStep
│   │   ├── Upload zones
│   │   ├── File previews
│   │   └── Remove buttons
│   └── TeamAssignmentStep
│       ├── Form fields
│       ├── Skills checkboxes
│       └── Notes textarea
├── Navigation Buttons
│   ├── Previous button (disabled on step 1)
│   ├── Next button (steps 1-5)
│   └── Submit button (step 6)
└── Summary Box (only on step 6)
    └── Checklist of completed steps
```

## State Management

```
State Variables in OnboardingPage:

┌─────────────────────────────────────────┐
│ currentStep: 1-6                        │ ← Which step to show
├─────────────────────────────────────────┤
│ formData: {                             │ ← All user inputs
│   firstName: string,                    │
│   lastName: string,                     │
│   email: string,                        │
│   ... (all 60+ fields)                  │
│   documents: { idCard: File, ... }      │
│   skills: [string]                      │
│ }                                       │
├─────────────────────────────────────────┤
│ errors: {                               │ ← Validation errors
│   fieldName: "error message",           │
│   anotherField: null                    │
│ }                                       │
├─────────────────────────────────────────┤
│ loading: boolean                        │ ← Submit button state
└─────────────────────────────────────────┘
```

## Data Flow

```
User Input
    ↓
Component Event Handler (handleChange)
    ↓
Update formData State
    ↓
Component Re-renders with New Data
    ↓
Display in Form Fields
```

### Navigation Flow

```
Start → Step 1 → Step 2 → Step 3 → Step 4 → Step 5 → Step 6 → Submit → End
  ↑       ↓        ↓        ↓        ↓        ↓        ↓
  └─ Previous Button allows backward navigation ─────────────┘
  
At each step:
- Validate current step
- If valid → move forward
- If invalid → show errors → user fixes → retry
```

## Form Field Organization

### Step 1: Personal Information
```
Grid Layout:
[Họ              ] [Tên              ]
[Email (full width)]
[Số điện thoại   ] [Ngày sinh        ]
[Địa chỉ (full width)]
[Thành phố       ] [Giới tính        ]
```

### Step 2: Job Information
```
[Phòng ban       ] [Chức vụ          ]
[Loại việc làm   ] [Ngày bắt đầu     ]
[Mã nhân viên (full width)]
[Báo cáo cho (full width)]
[Địa điểm làm việc (full width)]
```

### Step 3: Bank & Tax
```
Banking Section:
[Tên ngân hàng   ]
[Số tài khoản    ] [Chủ tài khoản    ]
[Chi nhánh       ]

Tax Section:
[Mã số thuế      ] [Loại giấy tờ     ]
[Số giấy tờ      ] [Ngày cấp         ]
[Nơi cấp (full width)]

Insurance:
[Số BHXH (full width)]
```

### Step 4: Emergency Contact
```
Contact 1 (Required):
[Tên              ] [Mối quan hệ       ]
[Số điện thoại    ] [Email             ]
[Địa chỉ (full width)]

Contact 2 (Optional):
[Same layout as Contact 1]
```

### Step 5: Documents
```
For each document:
┌────────────────────────────────────┐
│ Document Title      [CCCD/CMND] *   │
│ Description         (required)      │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │  Upload zone or File preview    │ │
│ │  with [X] remove button         │ │
│ └─────────────────────────────────┘ │
│ Error message (if validation fails) │
└────────────────────────────────────┘
```

### Step 6: Team Assignment
```
[Nhóm công việc   ] [Quản lý trực tiếp ]
[Vị trí làm việc (full width)]

Skills Section:
[☐ React.js] [☐ Node.js]
[☐ Python ] [☐ Java    ]
[☐ SQL    ] [☐ Marketing]
[☐ Sales  ] [☐ Communication]

Additional:
[Tài sản được cấp (full width)]
[Cấp độ truy cập (full width)]
[Ghi chú (textarea full width)]
```

## Color & Status Indicators

### Progress States
```
○ Not Started    ← Gray circle with gray connector
● In Progress    ← Blue circle with gray connector  
✓ Completed      ← Green circle with green connector
```

### Input States
```
Normal State:
├─ Border: Light gray (slate-200)
├─ Background: White
└─ Focus: Blue ring (indigo-500)

Error State:
├─ Border: Red (red-500)
├─ Background: White
├─ Focus: Red ring (red-500)
└─ Error text: Red (red-500) below field

Disabled State:
├─ Border: Gray (slate-200)
├─ Background: Gray
├─ Opacity: 50%
└─ Cursor: Not-allowed
```

### Button States
```
Normal:
├─ Background: Indigo
├─ Text: White
└─ Hover: Darker indigo

Disabled:
├─ Background: Gray
├─ Text: Gray
├─ Opacity: 50%
└─ Cursor: Not-allowed

Loading:
├─ Spinner icon
└─ Button text hidden
```

## Responsive Breakpoints

### Desktop (lg, ≥ 1024px)
- 2-column grid for paired inputs
- Sidebar visible on left
- 4-column layout for main area (1 for sidebar, 3 for content)

### Tablet (md, 768px - 1023px)
- 2-column grid for paired inputs
- Sidebar hidden
- Full-width content

### Mobile (sm/default, < 768px)
- 1-column layout (single input per row)
- Sidebar hidden
- Simple step title instead of full indicator
- Full-width buttons

### Touch Targets
- Minimum 44x44px for buttons
- Minimum 44px height for inputs
- Adequate spacing between interactive elements

## Animation & Transitions

```
Progress Bar:
├─ Width transition: 300ms ease-in-out
└─ Color smooth transition

Step Indicator:
├─ Border color transition: 200ms
├─ Circle fill transition: 200ms
└─ Text color transition: 200ms

Form Steps:
└─ Fade in on mount (implicit with render)

Buttons:
├─ Background transition: 200ms
├─ Hover scale: slight expansion
└─ Loading spinner: continuous rotation

Inputs:
├─ Border color transition: 150ms
├─ Focus ring: appears on focus
└─ Error shake animation: none (just color change)
```

## Accessibility Features

```
Semantic HTML:
├─ <form> wrapper
├─ <label> for each input
├─ <input> with proper type and id
└─ <fieldset> for grouped inputs (if added)

ARIA Attributes:
├─ aria-label for icon buttons
├─ aria-current for active step
├─ aria-disabled for disabled buttons
└─ aria-invalid for error fields

Screen Reader Support:
├─ Label text read aloud
├─ Error messages announced
├─ Progress percentage announced
└─ Step titles readable

Focus Management:
├─ Tab order follows logical flow
├─ Focus visible on all interactive elements
├─ Skip to main content link (if needed)
└─ No focus traps
```

---

This guide provides a complete visual understanding of the onboarding form's structure, layout, and interaction patterns.
