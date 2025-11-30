# HCMUT Student Appointment Features - User Guide

## Tổng quan / Overview

Hệ thống quản lý lịch hẹn cho sinh viên HCMUT với đầy đủ tính năng tìm kiếm tutor, đặt lịch, dời lịch và hủy lịch. Hỗ trợ song ngữ Việt/Anh và giao diện tối/sáng.

Complete appointment management system for HCMUT students with tutor finding, booking, rescheduling, and cancellation features. Bilingual support (Vietnamese/English) with light/dark themes.

---

## 🎯 Các tính năng chính / Main Features

### 1. Tìm Tutor (Find Tutor)
**Navigation**: Trang chủ → Tìm Tutor

#### Chức năng / Features:
- ✅ Tìm kiếm theo tên tutor hoặc môn học
- ✅ Lọc theo khoa (Faculty filter)
- ✅ Lọc theo đánh giá 4.0+, 4.5+
- ✅ Hiển thị thông tin chi tiết tutor:
  - Chuyên môn
  - Lịch rảnh
  - Đánh giá & số buổi dạy
  - Tải công việc hiện tại
- ✅ Nút "Đặt lịch" trực tiếp

#### Luồng sử dụng / User Flow:
```
Trang chủ 
  → Tìm Tutor 
  → Tìm kiếm/Lọc 
  → Chọn tutor 
  → Đặt lịch
```

---

### 2. Lịch hẹn của tôi (My Appointments)
**Navigation**: Trang chủ → Lịch hẹn

#### Chức năng / Features:
- ✅ **Bảng lịch hẹn đầy đủ** với các cột:
  - Môn học
  - Tutor
  - Ngày
  - Giờ
  - Địa điểm
  - Trạng thái
  - Thao tác

- ✅ **Bộ lọc mạnh mẽ**:
  - Tìm kiếm theo môn/tutor
  - Lọc theo trạng thái:
    - Mới (New)
    - Xác nhận (Confirmed)
    - Yêu cầu dời (Reschedule Request)
    - Đã dời (Rescheduled)
    - Đã hủy (Cancelled)
    - Hoàn thành (Completed)
  - Lọc theo tutor

- ✅ **Thao tác trên lịch hẹn**:
  - **Xem chi tiết**: Drawer bên phải hiển thị đầy đủ thông tin
  - **Yêu cầu dời lịch**: Chỉ với lịch "Đã xác nhận"
  - **Hủy lịch**: Chỉ với lịch "Đã xác nhận"

#### Trạng thái lịch hẹn / Appointment Statuses:

| Trạng thái | Màu Badge | Mô tả | Hành động |
|------------|-----------|-------|-----------|
| **Mới** | Blue (Secondary) | Vừa tạo, chờ xác nhận | Xem chi tiết |
| **Xác nhận** | Blue (Default) | Tutor đã xác nhận | Xem / Dời / Hủy |
| **Yêu cầu dời** | Gray (Outline) | Đang chờ duyệt dời lịch | Xem chi tiết |
| **Đã dời** | Blue (Secondary) | Đã dời thành công | Xem chi tiết |
| **Đã hủy** | Red (Destructive) | Đã hủy | Xem chi tiết |
| **Hoàn thành** | Gray (Outline) | Đã hoàn thành | Xem chi tiết |

---

### 3. Đặt lịch hẹn mới (Book New Appointment)
**Navigation**: Tìm Tutor → Chọn tutor → Đặt lịch

#### Luồng đặt lịch / Booking Flow:

```
1. Tìm và chọn tutor
   ↓
2. Xem thông tin chi tiết tutor
   - Khoa, chuyên môn
   - Đánh giá và số buổi
   ↓
3. Xem lịch rảnh (Available Slots)
   - Hiển thị theo thẻ (card)
   - Ngày, giờ, địa điểm
   ↓
4. Click chọn slot → Mở dialog xác nhận
   ↓
5. Điền thông tin:
   - Môn học (required)
   - Nội dung/mục tiêu (required)
   ↓
6. Xác nhận → Toast thành công
   ↓
7. Lịch hẹn xuất hiện trong "Lịch hẹn của tôi"
```

#### Validation:
- ⚠️ Môn học bắt buộc
- ⚠️ Nội dung bắt buộc
- ⚠️ Chỉ hiển thị slot tương lai, chưa được đặt
- ⚠️ Không cho phép đặt trùng giờ

---

### 4. Yêu cầu dời lịch (Request Reschedule)
**Truy cập**: Lịch hẹn của tôi → Chọn lịch "Xác nhận" → Yêu cầu dời

#### Điều kiện / Conditions:
- ✅ Lịch hẹn phải ở trạng thái "Xác nhận"
- ✅ Lịch hẹn phải trong tương lai

#### Luồng thực hiện / Flow:

```
1. Click "Yêu cầu dời lịch"
   ↓
2. Dialog hiển thị:
   - Danh sách slot rảnh của cùng tutor
   - Chỉ hiển thị slot tương lai
   ↓
3. Chọn slot mới
   ↓
4. Nhập lý do (required, min 10 ký tự)
   ↓
5. Xác nhận
   ↓
6. Trạng thái → "Yêu cầu dời"
   ↓
7. Chờ tutor phê duyệt
```

#### Empty State:
- Nếu tutor không có slot rảnh → Hiển thị thông báo
- Gợi ý: Thử lại sau hoặc liên hệ trực tiếp tutor

#### Rules:
- 🔒 Chỉ chọn slot của cùng tutor
- 🔒 Slot phải trong tương lai
- 🔒 Không trùng lịch sinh viên
- 🔒 Lý do bắt buộc ≥ 10 ký tự

---

### 5. Hủy lịch (Cancel Appointment)
**Truy cập**: Lịch hẹn của tôi → Chọn lịch "Xác nhận" → Hủy lịch

#### Điều kiện / Conditions:
- ✅ Lịch hẹn phải ở trạng thái "Xác nhận"
- ✅ Lịch hẹn phải trong tương lai

#### Luồng thực hiện / Flow:

```
1. Click "Hủy lịch hẹn"
   ↓
2. Alert Dialog hiển thị:
   - Cảnh báo xác nhận
   - Yêu cầu nhập lý do
   ↓
3. Nhập lý do hủy (required, min 10 ký tự)
   ↓
4. Click "Xác nhận"
   ↓
5. Trạng thái → "Đã hủy"
   ↓
6. Slot được giải phóng
   ↓
7. Gửi thông báo cho tutor (mock)
   ↓
8. Toast xác nhận thành công
```

#### Rules:
- 🔒 Chỉ hủy lịch tương lai
- 🔒 Chỉ hủy lịch "Đã xác nhận"
- 🔒 Lý do bắt buộc ≥ 10 ký tự
- 🔒 Không thể hoàn tác

---

## 📱 Chi tiết màn hình / Screen Details

### A. Trang Tìm Tutor / Find Tutor Page

**Layout**:
```
┌─────────────────────────────────────────────┐
│ Header: Tìm kiếm Tutor                      │
│ Subtitle: Tìm tutor phù hợp...             │
├─────────────────────────────────────────────┤
│ ┌─────────┐ ┌─────────┐ ┌─────────┐       │
│ │ Search  │ │ Faculty │ │ Rating  │       │
│ │ Box     │ │ Filter  │ │ Filter  │       │
│ └─────────┘ └─────────┘ └─────────┘       │
├─────────────────────────────────────────────┤
│ Tìm thấy 10 tutor                          │
├─────────────────────────────────────────────┤
│ ┌──────────┐ ┌──────────┐ ┌──────────┐   │
│ │ Tutor    │ │ Tutor    │ │ Tutor    │   │
│ │ Card 1   │ │ Card 2   │ │ Card 3   │   │
│ │          │ │          │ │          │   │
│ │ [Đặt    ]│ │ [Đặt    ]│ │ [Đặt    ]│   │
│ │  lịch   ]│ │  lịch   ]│ │  lịch   ]│   │
│ └──────────┘ └──────────┘ └──────────┘   │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐   │
│ │ Tutor    │ │ Tutor    │ │ Tutor    │   │
│ │ Card 4   │ │ Card 5   │ │ Card 6   │   │
│ └──────────┘ └──────────┘ └──────────┘   │
├─────────────────────────────────────────────┤
│         < 1  2  3 >  Pagination            │
└─────────────────────────────────────────────┘
```

**Tutor Card bao gồm**:
- Avatar với initials
- Tên tutor
- Khoa
- ⭐ Rating + số buổi dạy
- Chuyên môn (badges)
- Lịch rảnh (day badges)
- Tải công việc (Low/Medium/High)
- Nút "Đặt lịch" + "Nhắn tin"

---

### B. Trang Lịch hẹn của tôi / My Appointments Page

**Layout**:
```
┌─────────────────────────────────────────────┐
│ Header: Lịch hẹn của tôi                    │
│ Subtitle: Quản lý và theo dõi...           │
├─────────────────────────────────────────────┤
│ Filters Card                                │
│ ┌─────────┐ ┌─────────┐ ┌─────────┐       │
│ │ Search  │ │ Status  │ │ Tutor   │       │
│ └─────────┘ └─────────┘ └─────────┘       │
├─────────────────────────────────────────────┤
│ Appointments Table                          │
│ ┌────┬────┬────┬────┬────┬────┬─────────┐ │
│ │Môn │Tutor│Date│Time│Loc │Stat│Actions │ │
│ ├────┼────┼────┼────┼────┼────┼─────────┤ │
│ │CTDL│Bình│Oct │2-4p│H1  │Xác │[Chi tiết│ │
│ │    │    │29  │    │201 │nhận│ Dời Hủy]│ │
│ ├────┼────┼────┼────┼────┼────┼─────────┤ │
│ │CSDL│Cường Oct │8-10│H2  │Mới │[Chi tiết│ │
│ │    │    │31  │    │305 │    │        ]│ │
│ └────┴────┴────┴────┴────┴────┴─────────┘ │
└─────────────────────────────────────────────┘
                                    ┌──────────┐
                                    │ Detail   │
                                    │ Drawer   │
                                    │          │
                                    │ [Info]   │
                                    │          │
                                    └──────────┘
```

**Table Columns**:
1. Môn học (Subject)
2. Tutor
3. Ngày (Date)
4. Giờ (Time)
5. Địa điểm (Location)
6. Trạng thái (Status - với badge màu)
7. Thao tác (Actions - buttons contextual)

---

### C. Detail Drawer (Chi tiết lịch hẹn)

**Layout**:
```
┌────────────────────────────┐
│ Chi tiết lịch hẹn     [X] │
│ October 29, 2025          │
├────────────────────────────┤
│ [Status Badge]            │
│                           │
│ 📄 Môn học                │
│ Cấu trúc dữ liệu         │
│ Ôn tập về cây nhị phân... │
│                           │
│ 👤 Tutor                  │
│ Trần Thị Bình            │
│                           │
│ 📅 Ngày                   │
│ Thứ Ba, 29 tháng 10, 2025│
│                           │
│ 🕐 Giờ                    │
│ 14:00 - 16:00            │
│                           │
│ 📍 Địa điểm               │
│ H1-201                    │
│                           │
│ [Reschedule Request Box] │
│ ⚠️ Yêu cầu dời lịch      │
│ Slot mới: Oct 30...      │
│ Lý do: Có lịch thi...    │
│                           │
│ [History Section]         │
│ Lịch sử thay đổi         │
│ Oct 27 → Oct 30...       │
└────────────────────────────┘
```

---

### D. Dialog: Yêu cầu dời lịch / Request Reschedule

**Layout**:
```
┌─────────────────────────────────┐
│ Yêu cầu dời lịch           [X] │
│ Chọn slot mới cho lịch hẹn    │
├─────────────────────────────────┤
│                                 │
│ Chọn slot mới *                │
│ ┌─────────────────────────────┐│
│ │▼ Oct 30, 9-11am • H1-202   ││
│ └─────────────────────────────┘│
│ Options:                        │
│ • Oct 30, 9-11am • H1-202      │
│ • Oct 31, 1-3pm • H1-201       │
│ • Nov 1, 10-12pm • H1-203      │
│                                 │
│ Lý do dời lịch *               │
│ ┌─────────────────────────────┐│
│ │ Có lịch thi vào thời gian  ││
│ │ ban đầu...                  ││
│ │                             ││
│ └─────────────────────────────┘│
│                                 │
│        [Hủy]  [Xác nhận]       │
└─────────────────────────────────┘
```

**Empty State** (No slots):
```
┌─────────────────────────────────┐
│ Yêu cầu dời lịch           [X] │
├─────────────────────────────────┤
│         ⚠️                      │
│    Không có slot trống          │
│                                 │
│ Tutor chưa có slot trống trong │
│ thời gian tới. Vui lòng thử    │
│ lại sau hoặc liên hệ trực tiếp│
│ với tutor.                      │
│                                 │
│            [Đóng]               │
└─────────────────────────────────┘
```

---

### E. Dialog: Hủy lịch / Cancel Appointment

**Layout**:
```
┌─────────────────────────────────┐
│ ⚠️ Xác nhận hủy lịch            │
├─────────────────────────────────┤
│                                 │
│ Bạn có chắc muốn hủy lịch hẹn  │
│ này?                            │
│                                 │
│ Lý do hủy *                    │
│ ┌─────────────────────────────┐│
│ │ Nhập lý do hủy lịch...      ││
│ │                             ││
│ │                             ││
│ └─────────────────────────────┘│
│                                 │
│        [Hủy]  [Xác nhận]       │
└─────────────────────────────────┘
```

---

## 🎨 Design Tokens

### Colors (HCMUT Brand)
```css
--color-primary: #0d47a1 (BK Blue)
--color-accent: #fbbf24 (Warm Yellow)

/* Status Colors */
--color-success: green
--color-warning: yellow
--color-error: red
--color-info: blue
--color-neutral: gray
```

### Spacing
```css
--gutter: 24px
--padding-card: 1.5rem (24px)
--padding-page: 2rem (32px)
```

### Border Radius
```css
--radius-sm: 0.375rem
--radius-md: 0.5rem
--radius-lg: 0.75rem
--radius-xl: 1rem
```

---

## 🔔 Toast Notifications

### Success Messages:
- ✅ "Đặt lịch thành công" (Booking successful)
- ✅ "Đã gửi yêu cầu dời lịch" (Reschedule request sent)
- ✅ "Đã hủy lịch hẹn" (Appointment cancelled)

### Error Messages:
- ❌ "Vui lòng điền đầy đủ thông tin" (Please fill all fields)
- ❌ "Lý do phải có ít nhất 10 ký tự" (Reason must be at least 10 characters)

---

## 🌍 Bilingual Support

### Language Toggle:
- User menu → Settings → Language
- Options: Tiếng Việt / English
- Persists in localStorage
- Applies to entire app instantly

### Translation Coverage:
- ✅ All UI labels
- ✅ All button text
- ✅ All placeholders
- ✅ All status labels
- ✅ All messages
- ✅ All validation errors

---

## 🌙 Dark Mode Support

### Toggle Location:
- User menu → Theme
- Options: System / Light / Dark
- Smooth transition
- Persists in localStorage

### Coverage:
- ✅ All pages
- ✅ All components
- ✅ All dialogs
- ✅ All badges
- ✅ All tables
- ✅ Proper contrast ratios

---

## 📊 Mock Data

### Included Test Data:
- **10 Tutors**: Various faculties, expertise, ratings
- **18+ Time Slots**: Different dates, times, locations
- **Multiple Appointments**: All status types covered
- **Student Profile**: Mock current student (ID: 1)

### Status Distribution:
- New: 1 appointment
- Confirmed: 2 appointments
- Reschedule Request: 1 appointment
- Rescheduled: 0 appointments
- Cancelled: 1 appointment
- Completed: 1 appointment

---

## 🚀 Quick Start

### As a Student:

1. **Login** with student role
2. **Find Tutor**: Click "Tìm Tutor" in sidebar
3. **Search/Filter**: Use search bar or filters
4. **Select Tutor**: Click "Đặt lịch" on a tutor card
5. **Choose Slot**: Click on an available time slot
6. **Fill Details**: Enter subject and objectives
7. **Confirm**: Click "Xác nhận" to book
8. **View Appointments**: Navigate to "Lịch hẹn của tôi"

### Manage Appointments:

1. Go to **"Lịch hẹn của tôi"**
2. Use **filters** to find appointments
3. Click **"Xem chi tiết"** for full info
4. Click **"Yêu cầu dời"** to reschedule (if confirmed)
5. Click **"Hủy lịch"** to cancel (if confirmed)

---

## 📝 Validation Rules Summary

| Field | Rule |
|-------|------|
| Subject | Required, non-empty |
| Content | Required, non-empty |
| Reschedule Reason | Required, min 10 chars |
| Cancel Reason | Required, min 10 chars |
| Time Slot | Must be future, not booked |
| Reschedule Slot | Same tutor, future, no conflict |

---

## 🎯 User Permissions

### Student Can:
- ✅ Search and view all tutors
- ✅ View tutor availability
- ✅ Book new appointments
- ✅ View all their appointments
- ✅ Request reschedule (confirmed only)
- ✅ Cancel appointments (confirmed only)
- ✅ View appointment details
- ✅ View reschedule history

### Student Cannot:
- ❌ Approve reschedule requests (tutor only)
- ❌ Modify other students' appointments
- ❌ Delete appointments (only cancel)
- ❌ Reschedule past appointments
- ❌ Cancel past appointments

---

## 📞 Support

For issues or questions:
- **Email**: support@hcmut.edu.vn
- **Phone**: (028) xxxx-xxxx
- **Office Hours**: Mon-Fri, 8:00-17:00

---

**Version**: 1.0.0  
**Last Updated**: October 29, 2025  
**Platform**: Web Application (Desktop)  
**Browser Support**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
