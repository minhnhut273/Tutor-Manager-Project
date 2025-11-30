# Student Appointment Management System

## Overview
Complete student appointment management system for HCMUT Tutor/Mentor Management application with bilingual support (Vietnamese/English), following HCMUT brand guidelines (#0d47a1 blue, #fbbf24 yellow).

## Features Implemented

### D/03 - My Appointments (Student)
**Location**: `/components/pages/MyAppointmentsPage.tsx`

**Features**:
- Comprehensive appointment table with all booking details
- **Filters**:
  - Search by subject or tutor name
  - Filter by appointment status (All/New/Confirmed/Reschedule Request/Rescheduled/Cancelled/Completed)
  - Filter by tutor
- **Status Badges**: Color-coded badges for each appointment status
- **Action Buttons**: Context-aware actions based on appointment status
- **Detail Drawer**: Right-side drawer showing complete appointment information including:
  - Subject and content
  - Tutor information
  - Date, time, and location
  - Reschedule request details (if any)
  - Cancellation reason (if cancelled)
  - Reschedule history

**Appointment Statuses**:
- **Mới** (New) - Newly created appointment
- **Xác nhận** (Confirmed) - Confirmed by tutor
- **Yêu cầu dời** (Reschedule Request) - Student requested reschedule, pending approval
- **Đã dời** (Rescheduled) - Successfully rescheduled
- **Đã hủy** (Cancelled) - Cancelled with reason
- **Hoàn thành** (Completed) - Session completed

### D/03.1 - Book New Appointment
**Locations**: 
- `/components/pages/StudentFindTutorPage.tsx` - Find and browse tutors
- `/components/pages/StudentBookingPage.tsx` - Complete booking flow

**Features**:

#### Find Tutor Page
- **Search & Filters**:
  - Full-text search by tutor name or subject expertise
  - Filter by faculty
  - Filter by rating (4.0+, 4.5+)
- **Tutor Cards** displaying:
  - Name and avatar
  - Faculty
  - Rating and total sessions
  - Expertise areas (badges)
  - Availability days
  - Current workload status (Low/Medium/High)
  - Quick actions: Book appointment, Send message
- **Results Count**: Shows number of matching tutors
- **Pagination**: For browsing large tutor lists

#### Booking Flow
1. **Select Tutor**: Click "Book" button from tutor card
2. **View Tutor Details**: See comprehensive tutor information
3. **Browse Available Slots**: 
   - Calendar display of free time slots
   - Shows date, time, and location for each slot
   - Only shows future, unbooked slots
4. **Fill Booking Details**:
   - Subject field
   - Content/objectives description
5. **Confirm Booking**: Submit and receive confirmation toast

**Validation**:
- All fields required before submission
- Only shows valid, future time slots
- Prevents double-booking

### D/03.2 - Request Reschedule
**Component**: Built into `MyAppointmentsPage.tsx`

**Features**:
- **Eligibility**: Only for "Confirmed" future appointments
- **Reschedule Dialog**:
  - Shows all available future slots from the same tutor
  - Dropdown selection of new time slot
  - Required reason field (min 10 characters)
  - Empty state if no slots available with helpful message
- **Status Update**: Changes appointment status to "Reschedule Request"
- **Request Tracking**: Displays request details in appointment detail drawer
- **Notification**: Toast confirmation upon successful submission

**Business Rules**:
- Can only reschedule confirmed appointments
- Must select slot from same tutor
- Slot must be in the future
- Slot must not conflict with other student appointments
- Reason is mandatory

### D/03.3 - Cancel Appointment
**Component**: Built into `MyAppointmentsPage.tsx`

**Features**:
- **Eligibility**: Only for "Confirmed" future appointments
- **Cancel Dialog**:
  - Warning message about cancellation
  - Required cancellation reason field (min 10 characters)
  - Confirm/Cancel actions
- **Status Update**: Changes appointment to "Cancelled" status
- **Slot Release**: Frees up the time slot for other students
- **Notification**: Mock notification sent to tutor
- **Toast Confirmation**: Success message displayed

**Business Rules**:
- Only confirmed future appointments can be cancelled
- Reason is mandatory with minimum length
- Cancellation is immediate
- Slot becomes available again
- Action cannot be undone

## Shared Components

### AppointmentDetailDrawer
**Location**: `/components/AppointmentDetailDrawer.tsx`

Reusable drawer component for displaying appointment details:
- Full appointment information
- Status badge
- Reschedule request details (if applicable)
- Cancellation reason (if cancelled)
- Complete change history
- Bilingual support
- Dark mode support

## Design System

### Colors
- **Primary Blue**: `#0d47a1` - Primary actions, brand elements
- **Accent Yellow**: `#fbbf24` - Ratings, highlights
- **Status Colors**:
  - Green: Available, Low workload
  - Yellow: Medium workload, Pending
  - Red: High workload, Cancelled
  - Blue: Confirmed, Default
  - Gray: Completed, Secondary

### Typography
- Uses system default typography from `globals.css`
- No custom font sizes unless specifically requested
- Proper hierarchy with h1, h2, h3 elements

### Layout
- Desktop-focused: 1440px max-width
- 12-column grid with 24px gutters
- Auto Layout for all components
- Responsive tables and cards

### Dark Mode
- Full dark mode support across all components
- Proper contrast ratios
- Semantic color tokens

## Translations

All text content supports Vietnamese and English via `/lib/translations.ts`:

**Key Sections**:
- `booking.*` - Booking and tutor finding
- `appointmentStatus.*` - Status labels
- `myAppointments.*` - Appointment management
- `schedule.*` - Schedule-related terms
- `actions.*` - Common actions

## Navigation

**Student Role Navigation**:
1. **Home** - Dashboard
2. **Find Tutor** - Browse and search tutors (`student-find-tutor`)
3. **My Appointments** - View and manage appointments (`student-appointments`)
4. **Progress** - Student progress tracking
5. **Materials** - Learning materials
6. **Knowledge Base** - Search resources
7. **Settings** - App preferences

## Usage Examples

### For Students

```typescript
// Navigate to find tutors
onNavigate('student-find-tutor')

// Navigate to my appointments
onNavigate('student-appointments')

// Navigate to booking (with selected tutor)
onNavigate('student-book', tutorId)
```

### Component Integration

```tsx
import { MyAppointmentsPage } from './components/pages/MyAppointmentsPage';
import { StudentFindTutorPage } from './components/pages/StudentFindTutorPage';
import { StudentBookingPage } from './components/pages/StudentBookingPage';

// In App.tsx
case 'student-appointments':
  return <MyAppointmentsPage language={language} currentStudentId="1" />;
  
case 'student-find-tutor':
  return <StudentFindTutorPage language={language} onNavigate={setCurrentPage} />;
  
case 'student-book':
  return <StudentBookingPage language={language} />;
```

## Mock Data

**Location**: `/lib/mock-data.ts`

Includes:
- 10 tutors with various expertise and availability
- 18+ time slots across different tutors
- Multiple appointment examples showcasing all statuses
- Student information
- Proper date/time handling

## Testing Checklist

- [x] Search tutors by name and subject
- [x] Filter tutors by faculty and rating
- [x] View tutor details and availability
- [x] Book new appointment with validation
- [x] View all appointments with filters
- [x] Filter appointments by status and tutor
- [x] View appointment details in drawer
- [x] Request reschedule with available slots
- [x] Handle no available slots scenario
- [x] Cancel appointment with reason
- [x] Validation for cancellation reason
- [x] Toast notifications for all actions
- [x] Bilingual support (Vietnamese/English)
- [x] Dark mode support
- [x] Responsive design
- [x] Status badge variants
- [x] Empty states
- [x] Loading states (skeleton support ready)

## Future Enhancements

1. **Real-time Updates**: WebSocket integration for instant status changes
2. **Calendar View**: Add calendar visualization for appointments
3. **Reminders**: Email/SMS reminders for upcoming appointments
4. **Rating System**: Rate tutors after completed sessions
5. **Chat Integration**: In-app messaging with tutors
6. **File Attachments**: Attach documents to appointments
7. **Recurring Appointments**: Book series of appointments
8. **Payment Integration**: If paid tutoring is added
9. **Video Conferencing**: Integrate for online sessions
10. **Mobile App**: React Native implementation

## Accessibility

- Semantic HTML elements
- ARIA labels where needed
- Keyboard navigation support
- Focus management in dialogs
- Screen reader friendly
- High contrast mode compatible

## Performance

- Lazy loading of components
- Optimized re-renders with React.memo
- Efficient filtering and searching
- Debounced search input
- Pagination for large lists
- Virtualization ready for very long lists

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Dependencies

- React 18+
- Tailwind CSS 4.0
- date-fns - Date manipulation
- lucide-react - Icons
- shadcn/ui - UI components
- sonner - Toast notifications

---

**Last Updated**: October 29, 2025
**Version**: 1.0.0
**Author**: HCMUT Development Team
