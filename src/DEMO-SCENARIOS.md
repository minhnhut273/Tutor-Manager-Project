# Demo Scenarios - Student Appointment Management

## 🎬 Quick Demo Scenarios for Testing

### Scenario 1: Complete Booking Flow (Happy Path)
**Duration**: ~2 minutes  
**Goal**: Book an appointment from start to finish

**Steps**:
1. Login as **Student**
2. Click **"Tìm Tutor"** in left sidebar
3. Search for "Bình" or filter by "Khoa KHMT"
4. Click **"Đặt lịch"** on Trần Thị Bình's card
5. View tutor details and available slots
6. Click on **"Oct 30, 9-11am"** slot
7. Fill in:
   - Subject: "Cấu trúc dữ liệu"
   - Content: "Học về cây nhị phân và cây tìm kiếm"
8. Click **"Xác nhận"**
9. See success toast ✅
10. Navigate to **"Lịch hẹn"**
11. Verify new appointment appears with **"Mới"** status

**Expected Results**:
- ✅ Appointment created successfully
- ✅ Appears in My Appointments list
- ✅ Status is "Mới" (New)
- ✅ All details match input

---

### Scenario 2: Request Reschedule
**Duration**: ~90 seconds  
**Goal**: Request to reschedule a confirmed appointment

**Prerequisites**: Have a confirmed appointment (use existing mock data)

**Steps**:
1. Navigate to **"Lịch hẹn của tôi"**
2. Find appointment with **"Xác nhận"** status
3. Click **"Yêu cầu dời lịch"** button
4. Dialog opens with available slots
5. Select a different slot from dropdown
6. Enter reason: "Tôi có lịch thi vào thời gian này"
7. Click **"Xác nhận"**
8. See success toast: "Đã gửi yêu cầu dời lịch" ✅
9. Verify status changed to **"Yêu cầu dời"**
10. Click **"Xem chi tiết"**
11. See reschedule request details in drawer

**Expected Results**:
- ✅ Status updates to "Yêu cầu dời"
- ✅ Request details saved
- ✅ Visible in detail drawer
- ✅ Toast confirmation shown

---

### Scenario 3: Cancel Appointment
**Duration**: ~60 seconds  
**Goal**: Cancel a confirmed appointment

**Prerequisites**: Have a confirmed future appointment

**Steps**:
1. Navigate to **"Lịch hẹn của tôi"**
2. Find appointment with **"Xác nhận"** status
3. Click **"Hủy lịch hẹn"** button
4. Alert dialog appears with warning
5. Enter cancellation reason: "Tôi có việc gia đình đột xuất"
6. Click **"Xác nhận"** (red button)
7. See success toast: "Đã hủy lịch hẹn" ✅
8. Verify status changed to **"Đã hủy"**
9. Click **"Xem chi tiết"**
10. See cancellation reason in drawer

**Expected Results**:
- ✅ Status updates to "Đã hủy"
- ✅ Reason saved and visible
- ✅ Slot released (becomes available again)
- ✅ Toast confirmation shown

---

### Scenario 4: Search and Filter Tutors
**Duration**: ~90 seconds  
**Goal**: Demonstrate powerful search and filtering

**Steps**:
1. Navigate to **"Tìm Tutor"**
2. **Test Search**:
   - Type "Machine Learning" in search box
   - See results filter to show Hoàng Văn Em
   - Clear search
3. **Test Faculty Filter**:
   - Select "Khoa KHMT" from Faculty dropdown
   - See only CS tutors
   - Reset to "Tất cả"
4. **Test Rating Filter**:
   - Select "4.5+" from Rating dropdown
   - See only high-rated tutors
   - Reset to "Tất cả"
5. **Test Combined**:
   - Search "cơ sở dữ liệu"
   - Filter by "Khoa KHMT"
   - Should show Phạm Văn Cường

**Expected Results**:
- ✅ Search works in real-time
- ✅ Filters apply correctly
- ✅ Combined filters work together
- ✅ Results count updates
- ✅ Clear filters restores all results

---

### Scenario 5: Filter Appointments by Status
**Duration**: ~60 seconds  
**Goal**: Demonstrate appointment filtering

**Steps**:
1. Navigate to **"Lịch hẹn của tôi"**
2. Note total appointment count
3. **Filter by Status**:
   - Select "Xác nhận" from Status filter
   - See only confirmed appointments
   - Note reduced count
4. **Filter by Tutor**:
   - Reset status to "Tất cả"
   - Select "Trần Thị Bình" from Tutor filter
   - See only appointments with that tutor
5. **Search**:
   - Reset filters
   - Type "Cấu trúc" in search box
   - See appointments matching that subject

**Expected Results**:
- ✅ Status filter works correctly
- ✅ Tutor filter works correctly
- ✅ Search filter works correctly
- ✅ Filters can be combined
- ✅ Results update in real-time

---

### Scenario 6: View Appointment Details
**Duration**: ~45 seconds  
**Goal**: View complete appointment information

**Steps**:
1. Navigate to **"Lịch hẹn của tôi"**
2. Click **"Xem chi tiết"** on any appointment
3. Drawer slides in from right
4. Verify all information displayed:
   - Status badge (colored)
   - Subject and content
   - Tutor name
   - Date (formatted nicely)
   - Time range
   - Location
5. If appointment has reschedule request:
   - See amber-colored box with details
6. If appointment is cancelled:
   - See red-colored box with reason
7. Click outside drawer to close

**Expected Results**:
- ✅ Drawer opens smoothly
- ✅ All info displayed correctly
- ✅ Date formatted in current language
- ✅ Special sections show when applicable
- ✅ Close on outside click works

---

### Scenario 7: Language Switch
**Duration**: ~30 seconds  
**Goal**: Test bilingual support

**Steps**:
1. Note current language (Vietnamese or English)
2. Click **user avatar** in top-right
3. Hover over **language submenu**
4. Select opposite language
5. Observe entire app updates:
   - Navigation menu
   - Page titles
   - Button labels
   - Status badges
   - Placeholders
6. Navigate between pages
7. Verify all text is translated

**Expected Results**:
- ✅ Language changes instantly
- ✅ All UI text updates
- ✅ Navigation labels update
- ✅ Persists across page changes
- ✅ Dates format correctly for locale

---

### Scenario 8: Dark Mode Toggle
**Duration**: ~30 seconds  
**Goal**: Test theme switching

**Steps**:
1. Note current theme (Light or Dark)
2. Click **user avatar** in top-right
3. Select **Theme** submenu
4. Choose **opposite theme** (Light ↔ Dark)
5. Observe smooth transition
6. Check all elements:
   - Background colors
   - Text colors
   - Card borders
   - Table rows
   - Badges
   - Buttons
7. Navigate between pages
8. Verify theme persists

**Expected Results**:
- ✅ Theme changes smoothly
- ✅ All components adapt
- ✅ Proper contrast maintained
- ✅ No visual glitches
- ✅ Theme persists across navigation

---

### Scenario 9: Edge Case - No Available Slots
**Duration**: ~45 seconds  
**Goal**: Test empty state for reschedule

**Steps**:
1. Create a test scenario where tutor has no future slots
   (Or find an appointment where this occurs)
2. Navigate to **"Lịch hẹn của tôi"**
3. Select appointment to reschedule
4. Click **"Yêu cầu dời lịch"**
5. Dialog shows **empty state**:
   - ⚠️ Warning icon
   - "Không có slot trống" message
   - Helpful suggestion text
6. Verify **no dropdown** appears
7. Verify **Xác nhận button** is hidden
8. Only **Đóng** button available

**Expected Results**:
- ✅ Empty state displays correctly
- ✅ Helpful message shown
- ✅ No confusing empty dropdown
- ✅ User can only close dialog
- ✅ Clear next steps suggested

---

### Scenario 10: Validation Errors
**Duration**: ~60 seconds  
**Goal**: Test form validation

**Test 1 - Missing Subject**:
1. Try to book without subject
2. See error message
3. Cannot submit

**Test 2 - Missing Content**:
1. Try to book without content
2. See error message
3. Cannot submit

**Test 3 - Short Cancel Reason**:
1. Try to cancel with reason < 10 chars
2. Button disabled
3. Cannot submit

**Test 4 - Short Reschedule Reason**:
1. Try to reschedule with reason < 10 chars
2. Button disabled
3. Cannot submit

**Expected Results**:
- ✅ All validations work
- ✅ Clear error messages
- ✅ Submit blocked when invalid
- ✅ Submit enabled when valid

---

## 🎯 Performance Tests

### Test 1: Search Performance
1. Type quickly in search box
2. Results should filter smoothly
3. No lag or delay
4. Results update in real-time

### Test 2: Filter Performance
1. Rapidly change filters
2. Results should update immediately
3. No visual glitches
4. Smooth transitions

### Test 3: Navigation Performance
1. Quickly switch between pages
2. Pages load instantly
3. No flicker or flash
4. State preserved correctly

---

## 📊 Visual Inspection Checklist

### Layout
- [ ] All pages centered at 1440px max-width
- [ ] Consistent padding (32px page, 24px cards)
- [ ] Proper spacing between elements
- [ ] Grid layouts align properly

### Typography
- [ ] Headings use proper hierarchy
- [ ] Text readable in both themes
- [ ] No font size issues
- [ ] Proper line heights

### Colors
- [ ] Primary blue (#0d47a1) used correctly
- [ ] Yellow accent (#fbbf24) for ratings
- [ ] Status badges color-coded correctly
- [ ] Dark mode has proper contrast

### Components
- [ ] Cards have subtle shadows
- [ ] Buttons show hover states
- [ ] Badges display correctly
- [ ] Tables are responsive
- [ ] Dialogs center properly
- [ ] Drawers slide smoothly

### Responsive
- [ ] Tables scroll on smaller screens
- [ ] Cards stack properly
- [ ] Filters stack on mobile
- [ ] Text wraps correctly

---

## 🐛 Bug Testing Scenarios

### Test 1: Booking Same Slot Twice
1. Book a slot
2. Try to book same slot again
3. **Expected**: Slot no longer appears (already booked)

### Test 2: Cancel Same Appointment Twice
1. Cancel an appointment
2. Try to cancel it again
3. **Expected**: Cancel button no longer available

### Test 3: Reschedule with No Reason
1. Try to reschedule without reason
2. **Expected**: Confirm button disabled

### Test 4: Past Appointment Actions
1. Find a past appointment
2. **Expected**: No action buttons (view only)

### Test 5: Rapid Filter Changes
1. Rapidly change all filters
2. **Expected**: No crashes, smooth updates

---

## 🎭 Role-Based Testing

### As Student
- ✅ Can view all tutors
- ✅ Can book appointments
- ✅ Can view own appointments
- ✅ Can request reschedule
- ✅ Can cancel appointments
- ❌ Cannot see other students' appointments
- ❌ Cannot approve reschedule requests

---

## 📱 Accessibility Testing

### Keyboard Navigation
1. Tab through all interactive elements
2. All focusable elements should have focus ring
3. Modal traps focus correctly
4. Esc key closes dialogs

### Screen Reader
1. All images have alt text
2. Buttons have descriptive labels
3. Form inputs have labels
4. Status conveyed properly

---

## 🚀 Quick Smoke Test (5 minutes)

**Run this before any demo**:

1. ✅ Login as Student → Works
2. ✅ Navigate to Find Tutor → Loads
3. ✅ Search for tutor → Filters work
4. ✅ Click Book → Dialog opens
5. ✅ Submit booking → Success toast
6. ✅ Go to My Appointments → Shows appointments
7. ✅ Filter by status → Works
8. ✅ View details → Drawer opens
9. ✅ Request reschedule → Dialog works
10. ✅ Cancel appointment → Confirmation works
11. ✅ Switch language → Updates correctly
12. ✅ Toggle dark mode → Theme changes

If all pass ✅ → **READY FOR DEMO**

---

## 🎬 Full Demo Script (10 minutes)

**Introduction** (1 min):
- "Today I'll show you the complete student appointment management system"
- "Built for HCMUT with Vietnamese/English support and dark mode"

**Part 1: Finding Tutors** (2 min):
- Navigate to Find Tutor
- Show search: "Machine Learning"
- Demo filters: Faculty, Rating
- Show tutor card details
- Point out workload indicators

**Part 2: Booking** (2 min):
- Click "Book" on a tutor
- Show tutor details page
- Display available slots
- Click a slot
- Fill booking form
- Submit and show toast

**Part 3: Managing Appointments** (3 min):
- Navigate to My Appointments
- Show filter capabilities
- Demonstrate search
- Open detail drawer
- Show all information sections

**Part 4: Reschedule & Cancel** (2 min):
- Request reschedule on confirmed appointment
- Show slot selection
- Enter reason and submit
- Cancel different appointment
- Show cancellation flow

**Part 5: Polish** (1 min):
- Switch language
- Toggle dark mode
- Show responsive behavior
- Highlight design consistency

**Conclusion** (30 sec):
- Recap key features
- Mention technical implementation
- Q&A

---

**END OF DEMO SCENARIOS**
