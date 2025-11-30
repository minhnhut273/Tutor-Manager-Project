// Mock data for the Tutor Management App

export interface Student {
  id: string;
  name: string;
  studentId: string;
  major: string;
  faculty: string;
  program?: string; // Chương trình đào tạo
  email: string;
  phone: string;
  risk: 'Cao' | 'Trung bình' | 'Thấp';
  nextSession?: string;
  gpa: number;
  drl: number; // Điểm Rèn Luyện (0-100)
  scholarshipStatus: 'Eligible' | 'Pending' | 'Approved' | 'Rejected' | 'None';
  coursesNeedHelp: string[];
  assignedTutor?: string;
  credits?: number; // Số tín chỉ đã tích lũy
  drlHistory?: {
    previousValue: number;
    newValue: number;
    changeType: 'set' | 'add';
    delta?: number;
    reason: string;
    changedBy: string;
    timestamp: string;
  }[];
}

export interface Tutor {
  id: string;
  name: string;
  faculty: string;
  department: string;
  email: string;
  phone: string;
  expertise: string[];
  rating: number;
  totalSessions: number;
  workload: 'Cao' | 'Trung bình' | 'Thấp';
  availability: string[];
}

export interface Session {
  id: string;
  type: 'Lịch dạy' | 'Nghỉ dạy' | 'Dạy bù' | 'Tính giờ' | 'Lịch thi';
  studentName: string;
  tutorName: string;
  subject: string;
  date: string;
  time: string;
  duration: number;
  location: string;
  status: 'Đã xác nhận' | 'Chờ xác nhận' | 'Đã hủy' | 'Hoàn thành';
}

export interface Material {
  id: string;
  title: string;
  type: 'PDF' | 'Video' | 'Slide' | 'Bài tập';
  category: string;
  author: string;
  uploadDate: string;
  downloads: number;
  size: string;
  thumbnail?: string;
}

export interface TimeSlot {
  id: string;
  tutorId: string;
  tutorName: string;
  date: string;
  startTime: string;
  endTime: string;
  isBooked: boolean;
  location: string;
}

export interface Appointment {
  id: string;
  tutorId: string;
  tutorName: string;
  studentId: string;
  studentName: string;
  slotId: string;
  subject: string;
  content: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  status: 'Mới' | 'Xác nhận' | 'Yêu cầu dời' | 'Đã dời' | 'Đã hủy' | 'Hoàn thành';
  createdAt: string;
  updatedAt: string;
  cancelReason?: string;
  rescheduleRequest?: {
    newSlotId: string;
    newDate: string;
    newStartTime: string;
    newEndTime: string;
    reason: string;
    requestedAt: string;
  };
  rescheduleHistory?: {
    oldDate: string;
    oldTime: string;
    newDate: string;
    newTime: string;
    reason: string;
    timestamp: string;
  }[];
}

export interface SystemUser {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'tutor' | 'student';
  status: 'active' | 'locked' | 'deleted';
  createdAt: string;
  lastLogin?: string;
  department?: string;
  faculty?: string;
}

export interface UserAccount {
  id: string;
  username: string;
  password: string;
  role: SystemUser['role'];
  userId: string;
}

export interface AuthenticatedUser {
  id: string;
  name: string;
  email: string;
  role: SystemUser['role'];
  department?: string;
  faculty?: string;
}

export const mockStudents: Student[] = [
  {
    id: '1',
    name: 'Nguyễn Văn An',
    studentId: '2011234',
    major: 'Khoa học Máy tính',
    faculty: 'Khoa KHMT',
    program: 'Chính quy',
    email: 'an.nguyen@hcmut.edu.vn',
    phone: '0901234567',
    risk: 'Cao',
    nextSession: '2025-10-30 14:00',
    gpa: 2.1,
    drl: 75,
    scholarshipStatus: 'None',
    credits: 90,
    coursesNeedHelp: ['Cấu trúc dữ liệu', 'Toán rời rạc'],
    assignedTutor: 'Trần Thị Bình',
    drlHistory: []
  },
  {
    id: '2',
    name: 'Trần Thị Bình',
    studentId: '2011456',
    major: 'Kỹ thuật Phần mềm',
    faculty: 'Khoa KHMT',
    program: 'Chính quy',
    email: 'binh.tran@hcmut.edu.vn',
    phone: '0901234568',
    risk: 'Trung bình',
    nextSession: '2025-10-29 10:00',
    gpa: 2.8,
    drl: 88,
    scholarshipStatus: 'Eligible',
    credits: 105,
    coursesNeedHelp: ['Cơ sở dữ liệu', 'Lập trình Web'],
    assignedTutor: 'Phạm Văn Cường',
    drlHistory: []
  },
  {
    id: '3',
    name: 'Lê Văn Cường',
    studentId: '2011789',
    major: 'Hệ thống Thông tin',
    faculty: 'Khoa KHMT',
    program: 'Chính quy',
    email: 'cuong.le@hcmut.edu.vn',
    phone: '0901234569',
    risk: 'Thấp',
    nextSession: '2025-11-01 15:00',
    gpa: 3.2,
    drl: 92,
    scholarshipStatus: 'Approved',
    credits: 115,
    coursesNeedHelp: ['Phân tích thiết kế hệ thống'],
    assignedTutor: 'Võ Thị Dung',
    drlHistory: []
  },
  {
    id: '4',
    name: 'Phạm Thị Dung',
    studentId: '2012001',
    major: 'Trí tuệ Nhân tạo',
    faculty: 'Khoa KHMT',
    program: 'Chất lượng cao',
    email: 'dung.pham@hcmut.edu.vn',
    phone: '0901234570',
    risk: 'Cao',
    nextSession: '2025-10-30 09:00',
    gpa: 2.3,
    drl: 68,
    scholarshipStatus: 'None',
    credits: 85,
    coursesNeedHelp: ['Machine Learning', 'Xác suất thống kê'],
    assignedTutor: 'Hoàng Văn Em',
    drlHistory: []
  },
  {
    id: '5',
    name: 'Võ Văn Em',
    studentId: '2012345',
    major: 'Kỹ thuật Điện tử',
    faculty: 'Khoa Điện-Điện tử',
    program: 'Chính quy',
    email: 'em.vo@hcmut.edu.vn',
    phone: '0901234571',
    risk: 'Trung bình',
    nextSession: '2025-10-31 13:00',
    gpa: 2.7,
    drl: 82,
    scholarshipStatus: 'Eligible',
    credits: 95,
    coursesNeedHelp: ['Vi xử lý', 'Mạch điện tử'],
    assignedTutor: 'Đặng Thị Phượng',
    drlHistory: []
  },
  {
    id: '6',
    name: 'Hoàng Thị Phượng',
    studentId: '2012678',
    major: 'Cơ khí Chế tạo',
    faculty: 'Khoa Cơ khí',
    program: 'Chính quy',
    email: 'phuong.hoang@hcmut.edu.vn',
    phone: '0901234572',
    risk: 'Thấp',
    nextSession: '2025-11-02 10:00',
    gpa: 3.1,
    drl: 91,
    scholarshipStatus: 'Pending',
    credits: 110,
    coursesNeedHelp: ['Vẽ kỹ thuật'],
    assignedTutor: 'Bùi Văn Giang',
    drlHistory: []
  },
  {
    id: '7',
    name: 'Đặng Văn Giang',
    studentId: '2012901',
    major: 'Kỹ thuật Hóa học',
    faculty: 'Khoa Hóa',
    program: 'Chính quy',
    email: 'giang.dang@hcmut.edu.vn',
    phone: '0901234573',
    risk: 'Cao',
    nextSession: '2025-10-29 16:00',
    gpa: 2.2,
    drl: 70,
    scholarshipStatus: 'Rejected',
    credits: 88,
    coursesNeedHelp: ['Hóa đại cương', 'Hóa phân tích'],
    assignedTutor: 'Ngô Thị Hà',
    drlHistory: []
  },
  {
    id: '8',
    name: 'Bùi Thị Hà',
    studentId: '2013234',
    major: 'Kỹ thuật Xây dựng',
    faculty: 'Khoa Xây dựng',
    program: 'Chính quy',
    email: 'ha.bui@hcmut.edu.vn',
    phone: '0901234574',
    risk: 'Trung bình',
    nextSession: '2025-10-30 11:00',
    gpa: 2.6,
    drl: 79,
    scholarshipStatus: 'None',
    credits: 92,
    coursesNeedHelp: ['Sức bền vật liệu'],
    assignedTutor: 'Lý Văn Kha',
    drlHistory: []
  },
  {
    id: '9',
    name: 'Ngô Văn Kha',
    studentId: '2013567',
    major: 'Kỹ thuật Môi trường',
    faculty: 'Khoa Môi trường',
    program: 'Chất lượng cao',
    email: 'kha.ngo@hcmut.edu.vn',
    phone: '0901234575',
    risk: 'Thấp',
    nextSession: '2025-11-03 14:00',
    gpa: 3.3,
    drl: 94,
    scholarshipStatus: 'Approved',
    credits: 120,
    coursesNeedHelp: ['Xử lý nước thải'],
    assignedTutor: 'Trịnh Thị Lan',
    drlHistory: []
  },
  {
    id: '10',
    name: 'Lý Thị Lan',
    studentId: '2013890',
    major: 'Kỹ thuật Y sinh',
    faculty: 'Khoa Y sinh',
    program: 'Chính quy',
    email: 'lan.ly@hcmut.edu.vn',
    phone: '0901234576',
    risk: 'Trung bình',
    nextSession: '2025-10-31 10:00',
    gpa: 2.9,
    drl: 85,
    scholarshipStatus: 'Eligible',
    credits: 100,
    coursesNeedHelp: ['Sinh học y tế'],
    assignedTutor: 'Phan Văn Minh',
    drlHistory: []
  },
  {
    id: '11',
    name: 'Trịnh Văn Minh',
    studentId: '2014123',
    major: 'Quản lý Công nghiệp',
    faculty: 'Khoa Quản lý CN',
    program: 'Chính quy',
    email: 'minh.trinh@hcmut.edu.vn',
    phone: '0901234577',
    risk: 'Thấp',
    nextSession: '2025-11-01 09:00',
    gpa: 3.4,
    drl: 96,
    scholarshipStatus: 'Approved',
    credits: 125,
    coursesNeedHelp: ['Quản trị sản xuất'],
    assignedTutor: 'Cao Thị Nga',
    drlHistory: []
  },
  {
    id: '12',
    name: 'Phan Thị Nga',
    studentId: '2014456',
    major: 'Kỹ thuật Điều khiển',
    faculty: 'Khoa Điện-Điện tử',
    program: 'Chính quy',
    email: 'nga.phan@hcmut.edu.vn',
    phone: '0901234578',
    risk: 'Cao',
    nextSession: '2025-10-29 15:00',
    gpa: 2.4,
    drl: 72,
    scholarshipStatus: 'None',
    credits: 87,
    coursesNeedHelp: ['Lý thuyết điều khiển', 'Tín hiệu hệ thống'],
    assignedTutor: 'Mai Văn Oanh',
    drlHistory: []
  }
];

export const mockTutors: Tutor[] = [
  {
    id: '1',
    name: 'Trần Thị Bình',
    faculty: 'Khoa KHMT',
    department: 'Bộ môn Khoa học Máy tính',
    email: 'binh.tran@hcmut.edu.vn',
    phone: '0902345678',
    expertise: ['Cấu trúc dữ liệu', 'Giải thuật', 'Toán rời rạc'],
    rating: 4.8,
    totalSessions: 156,
    workload: 'Cao',
    availability: ['Thứ 2', 'Thứ 4', 'Thứ 6']
  },
  {
    id: '2',
    name: 'Phạm Văn Cường',
    faculty: 'Khoa KHMT',
    department: 'Bộ môn Công nghệ Phần mềm',
    email: 'cuong.pham@hcmut.edu.vn',
    phone: '0902345679',
    expertise: ['Cơ sở dữ liệu', 'Lập trình Web', 'Java'],
    rating: 4.6,
    totalSessions: 132,
    workload: 'Trung bình',
    availability: ['Thứ 3', 'Thứ 5', 'Thứ 7']
  },
  {
    id: '3',
    name: 'Võ Thị Dung',
    faculty: 'Khoa KHMT',
    department: 'Bộ môn Hệ thống Thông tin',
    email: 'dung.vo@hcmut.edu.vn',
    phone: '0902345680',
    expertise: ['Phân tích thiết kế HT', 'UML', 'Agile'],
    rating: 4.9,
    totalSessions: 98,
    workload: 'Thấp',
    availability: ['Thứ 2', 'Thứ 3', 'Thứ 5']
  },
  {
    id: '4',
    name: 'Hoàng Văn Em',
    faculty: 'Khoa KHMT',
    department: 'Bộ môn Trí tuệ Nhân tạo',
    email: 'em.hoang@hcmut.edu.vn',
    phone: '0902345681',
    expertise: ['Machine Learning', 'Deep Learning', 'Python'],
    rating: 4.7,
    totalSessions: 145,
    workload: 'Cao',
    availability: ['Thứ 2', 'Thứ 4', 'Thứ 6', 'CN']
  },
  {
    id: '5',
    name: 'Đặng Thị Phượng',
    faculty: 'Khoa Điện-Điện tử',
    department: 'Bộ môn Điện tử',
    email: 'phuong.dang@hcmut.edu.vn',
    phone: '0902345682',
    expertise: ['Vi xử lý', 'Mạch điện tử', 'Arduino'],
    rating: 4.5,
    totalSessions: 87,
    workload: 'Trung bình',
    availability: ['Thứ 3', 'Thứ 4', 'Thứ 6']
  },
  {
    id: '6',
    name: 'Bùi Văn Giang',
    faculty: 'Khoa Cơ khí',
    department: 'Bộ môn Chế tạo Máy',
    email: 'giang.bui@hcmut.edu.vn',
    phone: '0902345683',
    expertise: ['Vẽ kỹ thuật', 'CAD', 'SolidWorks'],
    rating: 4.4,
    totalSessions: 76,
    workload: 'Thấp',
    availability: ['Thứ 2', 'Thứ 5']
  },
  {
    id: '7',
    name: 'Ngô Thị Hà',
    faculty: 'Khoa Hóa',
    department: 'Bộ môn Hóa Đại cương',
    email: 'ha.ngo@hcmut.edu.vn',
    phone: '0902345684',
    expertise: ['Hóa đại cương', 'Hóa phân tích', 'Hóa hữu cơ'],
    rating: 4.6,
    totalSessions: 112,
    workload: 'Trung bình',
    availability: ['Thứ 3', 'Thứ 5', 'Thứ 7']
  },
  {
    id: '8',
    name: 'Lý Văn Kha',
    faculty: 'Khoa Xây dựng',
    department: 'Bộ môn Kết cấu',
    email: 'kha.ly@hcmut.edu.vn',
    phone: '0902345685',
    expertise: ['Sức bền vật liệu', 'Kết cấu thép', 'Beton cốt thép'],
    rating: 4.8,
    totalSessions: 134,
    workload: 'Cao',
    availability: ['Thứ 2', 'Thứ 4', 'Thứ 6']
  },
  {
    id: '9',
    name: 'Trịnh Thị Lan',
    faculty: 'Khoa Môi trường',
    department: 'Bộ môn Xử lý Ô nhiễm',
    email: 'lan.trinh@hcmut.edu.vn',
    phone: '0902345686',
    expertise: ['Xử lý nước thải', 'Xử lý khí thải', 'Chất thải rắn'],
    rating: 4.7,
    totalSessions: 94,
    workload: 'Thấp',
    availability: ['Thứ 3', 'Thứ 5']
  },
  {
    id: '10',
    name: 'Phan Văn Minh',
    faculty: 'Khoa Y sinh',
    department: 'Bộ môn Y sinh',
    email: 'minh.phan@hcmut.edu.vn',
    phone: '0902345687',
    expertise: ['Sinh học y tế', 'Giải phẫu', 'Sinh lý'],
    rating: 4.9,
    totalSessions: 103,
    workload: 'Trung bình',
    availability: ['Thứ 2', 'Thứ 3', 'Thứ 4']
  }
];

export const mockSessions: Session[] = [
  {
    id: '1',
    type: 'Lịch dạy',
    studentName: 'Nguyễn Văn An',
    tutorName: 'Trần Thị Bình',
    subject: 'Cấu trúc dữ liệu',
    date: '2025-10-30',
    time: '14:00',
    duration: 120,
    location: 'H1-201',
    status: 'Đã xác nhận'
  },
  {
    id: '2',
    type: 'Lịch dạy',
    studentName: 'Trần Thị Bình',
    tutorName: 'Phạm Văn Cường',
    subject: 'Cơ sở dữ liệu',
    date: '2025-10-29',
    time: '10:00',
    duration: 90,
    location: 'H2-305',
    status: 'Đã xác nhận'
  },
  {
    id: '3',
    type: 'Lịch dạy',
    studentName: 'Lê Văn Cường',
    tutorName: 'Võ Thị Dung',
    subject: 'Phân tích thiết kế hệ thống',
    date: '2025-11-01',
    time: '15:00',
    duration: 120,
    location: 'H3-102',
    status: 'Chờ xác nhận'
  },
  {
    id: '4',
    type: 'Nghỉ dạy',
    studentName: 'Phạm Thị Dung',
    tutorName: 'Hoàng Văn Em',
    subject: 'Machine Learning',
    date: '2025-10-28',
    time: '09:00',
    duration: 120,
    location: 'H1-405',
    status: 'Đã hủy'
  },
  {
    id: '5',
    type: 'Dạy bù',
    studentName: 'Phạm Thị Dung',
    tutorName: 'Hoàng Văn Em',
    subject: 'Machine Learning',
    date: '2025-10-30',
    time: '09:00',
    duration: 120,
    location: 'H1-405',
    status: 'Đã xác nhận'
  },
  {
    id: '6',
    type: 'Lịch dạy',
    studentName: 'Võ Văn Em',
    tutorName: 'Đặng Thị Phượng',
    subject: 'Vi xử lý',
    date: '2025-10-31',
    time: '13:00',
    duration: 90,
    location: 'H2-201',
    status: 'Đã xác nhận'
  },
  {
    id: '7',
    type: 'Lịch dạy',
    studentName: 'Hoàng Thị Phượng',
    tutorName: 'Bùi Văn Giang',
    subject: 'Vẽ kỹ thuật',
    date: '2025-11-02',
    time: '10:00',
    duration: 120,
    location: 'H4-103',
    status: 'Chờ xác nhận'
  },
  {
    id: '8',
    type: 'Lịch dạy',
    studentName: 'Đặng Văn Giang',
    tutorName: 'Ngô Thị Hà',
    subject: 'Hóa đại cương',
    date: '2025-10-29',
    time: '16:00',
    duration: 90,
    location: 'H5-204',
    status: 'Đã xác nhận'
  },
  {
    id: '9',
    type: 'Lịch dạy',
    studentName: 'Bùi Thị Hà',
    tutorName: 'Lý Văn Kha',
    subject: 'Sức bền vật liệu',
    date: '2025-10-30',
    time: '11:00',
    duration: 120,
    location: 'H6-301',
    status: 'Đã xác nhận'
  },
  {
    id: '10',
    type: 'Lịch dạy',
    studentName: 'Ngô Văn Kha',
    tutorName: 'Trịnh Thị Lan',
    subject: 'Xử lý nước thải',
    date: '2025-11-03',
    time: '14:00',
    duration: 90,
    location: 'H7-105',
    status: 'Chờ xác nhận'
  },
  {
    id: '11',
    type: 'Lịch dạy',
    studentName: 'Lý Thị Lan',
    tutorName: 'Phan Văn Minh',
    subject: 'Sinh học y tế',
    date: '2025-10-31',
    time: '10:00',
    duration: 120,
    location: 'H8-202',
    status: 'Đã xác nhận'
  },
  {
    id: '12',
    type: 'Lịch thi',
    studentName: 'Trịnh Văn Minh',
    tutorName: 'Cao Thị Nga',
    subject: 'Quản trị sản xuất',
    date: '2025-11-05',
    time: '08:00',
    duration: 90,
    location: 'H1-Hall',
    status: 'Đã xác nhận'
  },
  {
    id: '13',
    type: 'Lịch dạy',
    studentName: 'Phan Thị Nga',
    tutorName: 'Mai Văn Oanh',
    subject: 'Lý thuyết điều khiển',
    date: '2025-10-29',
    time: '15:00',
    duration: 120,
    location: 'H2-403',
    status: 'Đã xác nhận'
  },
  {
    id: '14',
    type: 'Tính giờ',
    studentName: 'Nguyễn Văn An',
    tutorName: 'Trần Thị Bình',
    subject: 'Toán rời rạc',
    date: '2025-10-27',
    time: '14:00',
    duration: 90,
    location: 'H1-201',
    status: 'Hoàn thành'
  },
  {
    id: '15',
    type: 'Tính giờ',
    studentName: 'Trần Thị Bình',
    tutorName: 'Phạm Văn Cường',
    subject: 'Lập trình Web',
    date: '2025-10-26',
    time: '10:00',
    duration: 120,
    location: 'H2-305',
    status: 'Hoàn thành'
  },
  {
    id: '16',
    type: 'Lịch dạy',
    studentName: 'Lê Văn Cường',
    tutorName: 'Võ Thị Dung',
    subject: 'UML',
    date: '2025-11-04',
    time: '09:00',
    duration: 90,
    location: 'H3-102',
    status: 'Chờ xác nhận'
  },
  {
    id: '17',
    type: 'Lịch dạy',
    studentName: 'Võ Văn Em',
    tutorName: 'Đặng Thị Phượng',
    subject: 'Mạch điện tử',
    date: '2025-11-01',
    time: '14:00',
    duration: 120,
    location: 'H2-201',
    status: 'Chờ xác nhận'
  },
  {
    id: '18',
    type: 'Lịch dạy',
    studentName: 'Đặng Văn Giang',
    tutorName: 'Ngô Thị Hà',
    subject: 'Hóa phân tích',
    date: '2025-11-02',
    time: '13:00',
    duration: 90,
    location: 'H5-204',
    status: 'Chờ xác nhận'
  },
  {
    id: '19',
    type: 'Lịch dạy',
    studentName: 'Bùi Thị Hà',
    tutorName: 'Lý Văn Kha',
    subject: 'Beton cốt thép',
    date: '2025-11-03',
    time: '10:00',
    duration: 120,
    location: 'H6-301',
    status: 'Chờ xác nhận'
  },
  {
    id: '20',
    type: 'Lịch dạy',
    studentName: 'Phan Thị Nga',
    tutorName: 'Mai Văn Oanh',
    subject: 'Tín hiệu hệ thống',
    date: '2025-11-01',
    time: '11:00',
    duration: 90,
    location: 'H2-403',
    status: 'Chờ xác nhận'
  }
];

export const mockMaterials: Material[] = [
  {
    id: '1',
    title: 'Cấu trúc dữ liệu - Chương 1: Giới thiệu',
    type: 'PDF',
    category: 'Khoa học Máy tính',
    author: 'Trần Thị Bình',
    uploadDate: '2025-09-15',
    downloads: 234,
    size: '2.4 MB'
  },
  {
    id: '2',
    title: 'Video hướng dẫn Cơ sở dữ liệu SQL',
    type: 'Video',
    category: 'Khoa học Máy tính',
    author: 'Phạm Văn Cường',
    uploadDate: '2025-09-20',
    downloads: 187,
    size: '45.2 MB'
  },
  {
    id: '3',
    title: 'Slide bài giảng Phân tích thiết kế hệ thống',
    type: 'Slide',
    category: 'Khoa học Máy tính',
    author: 'Võ Thị Dung',
    uploadDate: '2025-09-18',
    downloads: 156,
    size: '8.7 MB'
  },
  {
    id: '4',
    title: 'Bài tập Machine Learning cơ bản',
    type: 'Bài tập',
    category: 'Trí tuệ Nhân tạo',
    author: 'Hoàng Văn Em',
    uploadDate: '2025-09-22',
    downloads: 203,
    size: '1.2 MB'
  },
  {
    id: '5',
    title: 'Tài liệu Vi xử lý 8051',
    type: 'PDF',
    category: 'Điện tử',
    author: 'Đặng Thị Phượng',
    uploadDate: '2025-09-12',
    downloads: 145,
    size: '5.6 MB'
  },
  {
    id: '6',
    title: 'Video hướng dẫn AutoCAD cơ bản',
    type: 'Video',
    category: 'Cơ khí',
    author: 'Bùi Văn Giang',
    uploadDate: '2025-09-25',
    downloads: 298,
    size: '67.8 MB'
  },
  {
    id: '7',
    title: 'Bài giảng Hóa đại cương',
    type: 'Slide',
    category: 'Hóa học',
    author: 'Ngô Thị Hà',
    uploadDate: '2025-09-10',
    downloads: 321,
    size: '12.3 MB'
  },
  {
    id: '8',
    title: 'Bài tập Sức bền vật liệu có lời giải',
    type: 'Bài tập',
    category: 'Xây dựng',
    author: 'Lý Văn Kha',
    uploadDate: '2025-09-17',
    downloads: 276,
    size: '3.4 MB'
  },
  {
    id: '9',
    title: 'Tài liệu Xử lý nước thải',
    type: 'PDF',
    category: 'Môi trường',
    author: 'Trịnh Thị Lan',
    uploadDate: '2025-09-14',
    downloads: 134,
    size: '4.8 MB'
  },
  {
    id: '10',
    title: 'Video Sinh học y tế',
    type: 'Video',
    category: 'Y sinh',
    author: 'Phan Văn Minh',
    uploadDate: '2025-09-21',
    downloads: 167,
    size: '52.3 MB'
  },
  {
    id: '11',
    title: 'Giải thuật - Chương 2: Đệ quy',
    type: 'PDF',
    category: 'Khoa học Máy tính',
    author: 'Trần Thị Bình',
    uploadDate: '2025-09-28',
    downloads: 189,
    size: '3.1 MB'
  },
  {
    id: '12',
    title: 'Bài tập Lập trình Web HTML/CSS',
    type: 'Bài tập',
    category: 'Khoa học Máy tính',
    author: 'Phạm Văn Cường',
    uploadDate: '2025-10-01',
    downloads: 241,
    size: '1.8 MB'
  },
  {
    id: '13',
    title: 'UML Diagrams - Tài liệu tham khảo',
    type: 'PDF',
    category: 'Khoa học Máy tính',
    author: 'Võ Thị Dung',
    uploadDate: '2025-09-30',
    downloads: 198,
    size: '6.2 MB'
  },
  {
    id: '14',
    title: 'Video Deep Learning với TensorFlow',
    type: 'Video',
    category: 'Trí tuệ Nhân tạo',
    author: 'Hoàng Văn Em',
    uploadDate: '2025-10-03',
    downloads: 312,
    size: '89.4 MB'
  },
  {
    id: '15',
    title: 'Slide Mạch điện tử tương tự',
    type: 'Slide',
    category: 'Điện tử',
    author: 'Đặng Thị Phượng',
    uploadDate: '2025-09-29',
    downloads: 178,
    size: '9.6 MB'
  },
  {
    id: '16',
    title: 'Bài tập SolidWorks nâng cao',
    type: 'Bài tập',
    category: 'Cơ khí',
    author: 'Bùi Văn Giang',
    uploadDate: '2025-10-02',
    downloads: 223,
    size: '2.7 MB'
  },
  {
    id: '17',
    title: 'Tài liệu Hóa hữu cơ',
    type: 'PDF',
    category: 'Hóa học',
    author: 'Ngô Thị Hà',
    uploadDate: '2025-09-26',
    downloads: 267,
    size: '7.3 MB'
  },
  {
    id: '18',
    title: 'Video Kết cấu thép',
    type: 'Video',
    category: 'Xây dựng',
    author: 'Lý Văn Kha',
    uploadDate: '2025-10-04',
    downloads: 194,
    size: '71.5 MB'
  },
  {
    id: '19',
    title: 'Slide Xử lý khí thải',
    type: 'Slide',
    category: 'Môi trường',
    author: 'Trịnh Thị Lan',
    uploadDate: '2025-09-27',
    downloads: 142,
    size: '11.2 MB'
  },
  {
    id: '20',
    title: 'Bài tập Giải phẫu có đáp án',
    type: 'Bài tập',
    category: 'Y sinh',
    author: 'Phan Văn Minh',
    uploadDate: '2025-10-05',
    downloads: 231,
    size: '4.1 MB'
  },
  {
    id: '21',
    title: 'Toán rời rạc - Lý thuyết đồ thị',
    type: 'PDF',
    category: 'Khoa học Máy tính',
    author: 'Trần Thị Bình',
    uploadDate: '2025-10-06',
    downloads: 287,
    size: '5.9 MB'
  },
  {
    id: '22',
    title: 'Video Node.js và Express',
    type: 'Video',
    category: 'Khoa học Máy tính',
    author: 'Phạm Văn Cường',
    uploadDate: '2025-10-08',
    downloads: 256,
    size: '78.6 MB'
  },
  {
    id: '23',
    title: 'Slide Agile và Scrum',
    type: 'Slide',
    category: 'Khoa học Máy tính',
    author: 'Võ Thị Dung',
    uploadDate: '2025-10-07',
    downloads: 209,
    size: '7.8 MB'
  },
  {
    id: '24',
    title: 'Bài tập Python cho Data Science',
    type: 'Bài tập',
    category: 'Trí tuệ Nhân tạo',
    author: 'Hoàng Văn Em',
    uploadDate: '2025-10-10',
    downloads: 342,
    size: '2.9 MB'
  }
];

// Mock time slots (tutor availability)
export const mockTimeSlots: TimeSlot[] = [
  // Trần Thị Bình (Tutor 1)
  { id: 'slot-1', tutorId: '1', tutorName: 'Trần Thị Bình', date: '2025-10-29', startTime: '08:00', endTime: '10:00', isBooked: false, location: 'H1-201' },
  { id: 'slot-2', tutorId: '1', tutorName: 'Trần Thị Bình', date: '2025-10-29', startTime: '14:00', endTime: '16:00', isBooked: true, location: 'H1-201' },
  { id: 'slot-3', tutorId: '1', tutorName: 'Trần Thị Bình', date: '2025-10-30', startTime: '09:00', endTime: '11:00', isBooked: false, location: 'H1-202' },
  { id: 'slot-4', tutorId: '1', tutorName: 'Trần Thị Bình', date: '2025-10-31', startTime: '13:00', endTime: '15:00', isBooked: false, location: 'H1-201' },
  { id: 'slot-5', tutorId: '1', tutorName: 'Trần Thị Bình', date: '2025-11-01', startTime: '10:00', endTime: '12:00', isBooked: false, location: 'H1-203' },
  
  // Phạm Văn Cường (Tutor 2)
  { id: 'slot-6', tutorId: '2', tutorName: 'Phạm Văn Cường', date: '2025-10-29', startTime: '09:00', endTime: '11:00', isBooked: false, location: 'H2-305' },
  { id: 'slot-7', tutorId: '2', tutorName: 'Phạm Văn Cường', date: '2025-10-30', startTime: '14:00', endTime: '16:00', isBooked: false, location: 'H2-306' },
  { id: 'slot-8', tutorId: '2', tutorName: 'Phạm Văn Cường', date: '2025-10-31', startTime: '08:00', endTime: '10:00', isBooked: true, location: 'H2-305' },
  { id: 'slot-9', tutorId: '2', tutorName: 'Phạm Văn Cường', date: '2025-11-01', startTime: '15:00', endTime: '17:00', isBooked: false, location: 'H2-305' },
  
  // Võ Thị Dung (Tutor 3)
  { id: 'slot-10', tutorId: '3', tutorName: 'Võ Thị Dung', date: '2025-10-29', startTime: '10:00', endTime: '12:00', isBooked: false, location: 'H3-102' },
  { id: 'slot-11', tutorId: '3', tutorName: 'Võ Thị Dung', date: '2025-10-30', startTime: '13:00', endTime: '15:00', isBooked: false, location: 'H3-103' },
  { id: 'slot-12', tutorId: '3', tutorName: 'Võ Thị Dung', date: '2025-10-31', startTime: '09:00', endTime: '11:00', isBooked: false, location: 'H3-102' },
  
  // Hoàng Văn Em (Tutor 4)
  { id: 'slot-13', tutorId: '4', tutorName: 'Hoàng Văn Em', date: '2025-10-29', startTime: '14:00', endTime: '16:00', isBooked: false, location: 'H1-405' },
  { id: 'slot-14', tutorId: '4', tutorName: 'Hoàng Văn Em', date: '2025-10-30', startTime: '10:00', endTime: '12:00', isBooked: true, location: 'H1-405' },
  { id: 'slot-15', tutorId: '4', tutorName: 'Hoàng Văn Em', date: '2025-11-01', startTime: '08:00', endTime: '10:00', isBooked: false, location: 'H1-406' },
  
  // Đặng Thị Phượng (Tutor 5)
  { id: 'slot-16', tutorId: '5', tutorName: 'Đặng Thị Phượng', date: '2025-10-29', startTime: '13:00', endTime: '15:00', isBooked: false, location: 'H2-201' },
  { id: 'slot-17', tutorId: '5', tutorName: 'Đặng Thị Phượng', date: '2025-10-30', startTime: '09:00', endTime: '11:00', isBooked: false, location: 'H2-202' },
  { id: 'slot-18', tutorId: '5', tutorName: 'Đặng Thị Phượng', date: '2025-10-31', startTime: '14:00', endTime: '16:00', isBooked: false, location: 'H2-201' },
];

// Mock appointments
export const mockAppointments: Appointment[] = [
  {
    id: 'apt-1',
    tutorId: '1',
    tutorName: 'Trần Thị Bình',
    studentId: '1',
    studentName: 'Nguyễn Văn An',
    slotId: 'slot-2',
    subject: 'Cấu trúc dữ liệu',
    content: 'Ôn tập về cây nhị phân, cây tìm kiếm',
    date: '2025-10-29',
    startTime: '14:00',
    endTime: '16:00',
    location: 'H1-201',
    status: 'Xác nhận',
    createdAt: '2025-10-26T10:30:00',
    updatedAt: '2025-10-26T14:20:00',
  },
  {
    id: 'apt-2',
    tutorId: '2',
    tutorName: 'Phạm Văn Cường',
    studentId: '1',
    studentName: 'Nguyễn Văn An',
    slotId: 'slot-8',
    subject: 'Cơ sở dữ liệu',
    content: 'Học về SQL và JOIN',
    date: '2025-10-31',
    startTime: '08:00',
    endTime: '10:00',
    location: 'H2-305',
    status: 'Mới',
    createdAt: '2025-10-27T09:15:00',
    updatedAt: '2025-10-27T09:15:00',
  },
  {
    id: 'apt-3',
    tutorId: '4',
    tutorName: 'Hoàng Văn Em',
    studentId: '1',
    studentName: 'Nguyễn Văn An',
    slotId: 'slot-14',
    subject: 'Machine Learning',
    content: 'Giải thích về Neural Networks',
    date: '2025-10-30',
    startTime: '10:00',
    endTime: '12:00',
    location: 'H1-405',
    status: 'Xác nhận',
    createdAt: '2025-10-25T15:45:00',
    updatedAt: '2025-10-26T08:30:00',
  },
  {
    id: 'apt-4',
    tutorId: '1',
    tutorName: 'Trần Thị Bình',
    studentId: '1',
    studentName: 'Nguyễn Văn An',
    slotId: 'slot-20',
    subject: 'Toán rời rạc',
    content: 'Bài tập về Lý thuyết đồ thị',
    date: '2025-10-28',
    startTime: '10:00',
    endTime: '12:00',
    location: 'H1-201',
    status: 'Hoàn thành',
    createdAt: '2025-10-24T11:20:00',
    updatedAt: '2025-10-28T12:00:00',
  },
  {
    id: 'apt-5',
    tutorId: '3',
    tutorName: 'Võ Thị Dung',
    studentId: '1',
    studentName: 'Nguyễn Văn An',
    slotId: 'slot-25',
    subject: 'Phân tích thiết kế hệ thống',
    content: 'Review Use Case và Class Diagram',
    date: '2025-10-27',
    startTime: '14:00',
    endTime: '16:00',
    location: 'H3-102',
    status: 'Đã hủy',
    createdAt: '2025-10-24T16:00:00',
    updatedAt: '2025-10-26T10:30:00',
    cancelReason: 'Sinh viên có việc đột xuất',
  },
  {
    id: 'apt-6',
    tutorId: '2',
    tutorName: 'Phạm Văn Cường',
    studentId: '1',
    studentName: 'Nguyễn Văn An',
    slotId: 'slot-9',
    subject: 'Lập trình Web',
    content: 'Học về React Hooks và State Management',
    date: '2025-11-02',
    startTime: '14:00',
    endTime: '16:00',
    location: 'H2-305',
    status: 'Yêu cầu dời',
    createdAt: '2025-10-26T13:00:00',
    updatedAt: '2025-10-28T09:30:00',
    rescheduleRequest: {
      newSlotId: 'slot-10',
      newDate: '2025-11-03',
      newStartTime: '10:00',
      newEndTime: '12:00',
      reason: 'Có lịch thi vào thời gian ban đầu',
      requestedAt: '2025-10-28T09:30:00',
    },
  },
  {
    id: 'apt-7',
    tutorId: '3',
    tutorName: 'Võ Thị Dung',
    studentId: '1',
    studentName: 'Nguyễn Văn An',
    slotId: 'slot-11',
    subject: 'UML',
    content: 'Thiết kế Class Diagram cho hệ thống',
    date: '2025-11-05',
    startTime: '09:00',
    endTime: '11:00',
    location: 'H3-102',
    status: 'Xác nhận',
    createdAt: '2025-10-27T14:00:00',
    updatedAt: '2025-10-27T14:00:00',
  },
  {
    id: 'apt-8',
    tutorId: '1',
    tutorName: 'Trần Thị Bình',
    studentId: '1',
    studentName: 'Nguyễn Văn An',
    slotId: 'slot-4',
    subject: 'Giải thuật',
    content: 'Dynamic Programming và Greedy',
    date: '2025-11-01',
    startTime: '08:00',
    endTime: '10:00',
    location: 'H1-201',
    status: 'Xác nhận',
    createdAt: '2025-10-27T16:00:00',
    updatedAt: '2025-10-27T16:00:00',
  },
];

// Mock system users for admin management
export const mockSystemUsers: SystemUser[] = [
  // Admins
  { id: 'u-admin-1', name: 'Nguyễn Văn Admin', email: 'admin@hcmut.edu.vn', role: 'admin', status: 'active', createdAt: '2024-01-15T08:00:00', lastLogin: '2025-10-28T08:30:00' },
  { id: 'u-admin-2', name: 'Trần Thị Hệ Thống', email: 'sysadmin@hcmut.edu.vn', role: 'admin', status: 'active', createdAt: '2024-02-01T09:00:00', lastLogin: '2025-10-27T14:20:00' },
  
  // Managers
  { id: 'u-manager-1', name: 'Lê Văn Quản Lý', email: 'manager1@hcmut.edu.vn', role: 'manager', status: 'active', createdAt: '2024-03-10T10:00:00', lastLogin: '2025-10-28T09:15:00', department: 'Phòng Đào tạo' },
  { id: 'u-manager-2', name: 'Phạm Thị Điều Phối', email: 'manager2@hcmut.edu.vn', role: 'manager', status: 'active', createdAt: '2024-03-15T11:00:00', lastLogin: '2025-10-27T16:45:00', department: 'Phòng Học vụ' },
  { id: 'u-manager-3', name: 'Hoàng Văn Giám Sát', email: 'manager3@hcmut.edu.vn', role: 'manager', status: 'locked', createdAt: '2024-04-20T08:30:00', lastLogin: '2025-10-20T10:00:00', department: 'Phòng Học vụ' },
  
  // Tutors
  { id: '1', name: 'Trần Thị Bình', email: 'binh.tran@hcmut.edu.vn', role: 'tutor', status: 'active', createdAt: '2024-05-01T09:00:00', lastLogin: '2025-10-28T07:30:00', faculty: 'Khoa KHMT' },
  { id: '2', name: 'Phạm Văn Cường', email: 'cuong.pham@hcmut.edu.vn', role: 'tutor', status: 'active', createdAt: '2024-05-05T10:00:00', lastLogin: '2025-10-28T08:00:00', faculty: 'Khoa KHMT' },
  { id: '3', name: 'Võ Thị Dung', email: 'dung.vo@hcmut.edu.vn', role: 'tutor', status: 'active', createdAt: '2024-05-10T11:00:00', lastLogin: '2025-10-27T15:20:00', faculty: 'Khoa KHMT' },
  { id: '4', name: 'Hoàng Văn Em', email: 'em.hoang@hcmut.edu.vn', role: 'tutor', status: 'active', createdAt: '2024-05-15T08:30:00', lastLogin: '2025-10-28T09:45:00', faculty: 'Khoa KHMT' },
  { id: '5', name: 'Đặng Thị Phượng', email: 'phuong.dang@hcmut.edu.vn', role: 'tutor', status: 'locked', createdAt: '2024-05-20T09:30:00', lastLogin: '2025-10-15T10:30:00', faculty: 'Khoa Điện-Điện tử' },
  
  // Students
  { id: '1', name: 'Nguyễn Văn An', email: 'an.nguyen@hcmut.edu.vn', role: 'student', status: 'active', createdAt: '2024-06-01T08:00:00', lastLogin: '2025-10-28T08:15:00', faculty: 'Khoa KHMT' },
  { id: '2', name: 'Trần Thị Bình', email: 'binh.student@hcmut.edu.vn', role: 'student', status: 'active', createdAt: '2024-06-05T09:00:00', lastLogin: '2025-10-28T07:50:00', faculty: 'Khoa KHMT' },
  { id: '3', name: 'Lê Văn Cường', email: 'cuong.le@hcmut.edu.vn', role: 'student', status: 'active', createdAt: '2024-06-10T10:00:00', lastLogin: '2025-10-27T16:30:00', faculty: 'Khoa KHMT' },
  { id: '4', name: 'Phạm Thị Dung', email: 'dung.pham@hcmut.edu.vn', role: 'student', status: 'active', createdAt: '2024-06-15T11:00:00', lastLogin: '2025-10-28T09:20:00', faculty: 'Khoa KHMT' },
  { id: '5', name: 'Võ Văn Em', email: 'em.vo@hcmut.edu.vn', role: 'student', status: 'active', createdAt: '2024-06-20T08:30:00', lastLogin: '2025-10-27T14:10:00', faculty: 'Khoa Điện-Điện tử' },
  { id: '6', name: 'Hoàng Thị Phượng', email: 'phuong.hoang@hcmut.edu.vn', role: 'student', status: 'deleted', createdAt: '2024-07-01T09:00:00', lastLogin: '2025-09-15T10:00:00', faculty: 'Khoa Cơ khí' },
];

// Mock login accounts
export const mockUserAccounts: UserAccount[] = [
  { id: 'acc-admin', username: 'admin01', password: 'Admin@123', role: 'admin', userId: 'u-admin-1' },
  { id: 'acc-manager', username: 'manager01', password: 'Manager@123', role: 'manager', userId: 'u-manager-1' },
  { id: 'acc-tutor', username: 'tutor01', password: 'Tutor@123', role: 'tutor', userId: '1' },
  { id: 'acc-student', username: '2011234', password: 'Student@123', role: 'student', userId: '1' },
];

// Progress logs
export interface ProgressLog {
  id: string;
  studentId: string;
  studentName: string;
  tutorId: string;
  tutorName: string;
  sessionDate: string;
  objectives: string;
  contentCovered: string;
  achievements: string;
  difficulties: string;
  homework: string;
  rating: number;
  skills: string[];
  status: 'Đang học' | 'Đạt mốc' | 'Cần hỗ trợ';
  attachments: {
    name: string;
    url: string;
    type: 'pdf' | 'link' | 'video';
  }[];
  createdAt: string;
  isDraft: boolean;
}

// Material shares
export interface MaterialShare {
  id: string;
  materialId: string;
  materialTitle: string;
  sharedBy: string;
  sharedTo: string[];
  sharedToNames: string[];
  accessLevel: 'view' | 'download';
  note: string;
  sharedAt: string;
}

export const mockProgressLogs: ProgressLog[] = [
  {
    id: 'prog-1',
    studentId: '1',
    studentName: 'Nguyễn Văn An',
    tutorId: '1',
    tutorName: 'Trần Thị Bình',
    sessionDate: '2025-10-27',
    objectives: 'Hiểu rõ cấu trúc cây nhị phân và cây tìm kiếm nhị phân',
    contentCovered: 'Cây nhị phân, BST, các phép duyệt cây (Inorder, Preorder, Postorder)',
    achievements: 'Sinh viên đã nắm vững khái niệm cây nhị phân và có thể cài đặt các phép duyệt cơ bản',
    difficulties: 'Còn khó khăn trong việc cài đặt cây AVL và cân bằng cây',
    homework: 'Làm bài tập về BST, thực hành cài đặt Insert và Delete',
    rating: 4,
    skills: ['Cấu trúc dữ liệu', 'Tư duy thuật toán', 'C++'],
    status: 'Đang học',
    attachments: [
      { name: 'Binary Tree Notes.pdf', url: '#', type: 'pdf' },
      { name: 'BST Practice Problems', url: '#', type: 'link' }
    ],
    createdAt: '2025-10-27T16:30:00',
    isDraft: false
  },
  {
    id: 'prog-2',
    studentId: '1',
    studentName: 'Nguyễn Văn An',
    tutorId: '1',
    tutorName: 'Trần Thị Bình',
    sessionDate: '2025-10-24',
    objectives: 'Ôn tập lý thuyết đồ thị và thuật toán BFS/DFS',
    contentCovered: 'Biểu diễn đồ thị, BFS, DFS, ứng dụng tìm đường đi',
    achievements: 'Hiểu rõ sự khác biệt giữa BFS và DFS, có thể áp dụng vào bài toán thực tế',
    difficulties: 'Cần thêm thời gian để luyện tập với đồ thị có trọng số',
    homework: 'Làm 5 bài tập về BFS/DFS trên LeetCode',
    rating: 5,
    skills: ['Đồ thị', 'BFS', 'DFS', 'Python'],
    status: 'Đạt mốc',
    attachments: [],
    createdAt: '2025-10-24T18:00:00',
    isDraft: false
  },
  {
    id: 'prog-3',
    studentId: '1',
    studentName: 'Nguyễn Văn An',
    tutorId: '1',
    tutorName: 'Trần Thị Bình',
    sessionDate: '2025-10-20',
    objectives: 'Giới thiệu về Quy hoạch động',
    contentCovered: 'Khái niệm DP, Fibonacci, Bài toán cái túi',
    achievements: 'Nắm được ý tưởng cơ bản của DP',
    difficulties: 'Khó khăn trong việc xác định công thức truy hồi',
    homework: 'Nghiên cứu thêm về bài toán Longest Common Subsequence',
    rating: 3,
    skills: ['Dynamic Programming', 'Problem Solving'],
    status: 'Cần hỗ trợ',
    attachments: [],
    createdAt: '2025-10-20T20:15:00',
    isDraft: false
  },
  {
    id: 'prog-4',
    studentId: '4',
    studentName: 'Phạm Thị Dung',
    tutorId: '4',
    tutorName: 'Hoàng Văn Em',
    sessionDate: '2025-10-26',
    objectives: 'Tìm hiểu về Neural Networks cơ bản',
    contentCovered: 'Perceptron, Activation functions, Backpropagation',
    achievements: 'Hiểu được cơ chế hoạt động của Neural Network đơn giản',
    difficulties: 'Cần làm rõ hơn về thuật toán Backpropagation',
    homework: 'Cài đặt MLP đơn giản với NumPy',
    rating: 4,
    skills: ['Machine Learning', 'Neural Networks', 'Python'],
    status: 'Đang học',
    attachments: [
      { name: 'Neural Networks Intro', url: '#', type: 'video' }
    ],
    createdAt: '2025-10-26T17:00:00',
    isDraft: false
  }
];

export const mockMaterialShares: MaterialShare[] = [
  {
    id: 'share-1',
    materialId: '1',
    materialTitle: 'Cấu trúc dữ liệu - Chương 1: Giới thiệu',
    sharedBy: 'Trần Thị Bình',
    sharedTo: ['1', '4'],
    sharedToNames: ['Nguyễn Văn An', 'Phạm Thị Dung'],
    accessLevel: 'download',
    note: 'Tài liệu cơ bản về CTDL, các em đọc trước buổi học tuần sau nhé',
    sharedAt: '2025-10-25T09:00:00'
  },
  {
    id: 'share-2',
    materialId: '11',
    materialTitle: 'Giải thuật - Chương 2: Đệ quy',
    sharedBy: 'Trần Thị Bình',
    sharedTo: ['1'],
    sharedToNames: ['Nguyễn Văn An'],
    accessLevel: 'view',
    note: 'Tài liệu về đệ quy, tập trung vào phần ví dụ',
    sharedAt: '2025-10-27T14:30:00'
  },
  {
    id: 'share-3',
    materialId: '4',
    materialTitle: 'Bài tập Machine Learning cơ bản',
    sharedBy: 'Hoàng Văn Em',
    sharedTo: ['4'],
    sharedToNames: ['Phạm Thị Dung'],
    accessLevel: 'download',
    note: 'Bài tập tuần này, deadline trước ngày 5/11',
    sharedAt: '2025-10-26T16:00:00'
  },
  {
    id: 'share-4',
    materialId: '21',
    materialTitle: 'Toán rời rạc - Lý thuyết đồ thị',
    sharedBy: 'Trần Thị Bình',
    sharedTo: ['1'],
    sharedToNames: ['Nguyễn Văn An'],
    accessLevel: 'download',
    note: 'Chuẩn bị cho bài kiểm tra giữa kỳ',
    sharedAt: '2025-10-28T10:00:00'
  }
];

// Student Registration for Tutor (D/03 - Đăng ký)
export interface StudentRegistration {
  id: string;
  studentId: string; // Masked MSSV (e.g., "****1234")
  studentRealId: string; // Real student ID (không hiển thị cho tutor)
  anonymousName: string; // "Anonymous #xxxx" hoặc "SV-****1234"
  faculty: string;
  major: string;
  subject: string; // Môn cần hỗ trợ
  notes: string; // Ghi chú của SV
  learningGoals: string; // Mục tiêu học tập
  studentContext: string; // Thông tin học phần
  preferredSchedule: string[]; // Lịch rảnh gợi ý
  registeredDate: string;
  status: 'Pending' | 'Accepted' | 'Rejected';
  tutorId: string;
  tutorName: string;
  responseNote?: string; // Ghi chú của tutor khi chấp nhận
  rejectionReason?: string; // Lý do từ chối
  processedAt?: string; // Thời gian xử lý
}

// Tutor Review from Student (D/04 - Đánh giá)
export interface TutorReview {
  id: string;
  tutorId: string;
  tutorName: string;
  anonymousId: string; // Mã ẩn danh (e.g., "Anon #2847")
  studentRealId: string; // Real student ID (không hiển thị cho tutor)
  rating: number; // 1-5 stars
  comment: string;
  subject: string; // Môn học
  sessionContext: string; // Bối cảnh buổi học
  submittedAt: string;
}

// Mock Student Registrations for Tutor
export const mockStudentRegistrations: StudentRegistration[] = [
  {
    id: 'reg-1',
    studentId: '****1234',
    studentRealId: '2011234',
    anonymousName: 'SV-****1234',
    faculty: 'Khoa KHMT',
    major: 'Khoa học Máy tính',
    subject: 'Cấu trúc dữ liệu',
    notes: 'Em cần hỗ trợ về cây nhị phân và đồ thị',
    learningGoals: 'Nắm vững CTDL cơ bản để làm đồ án cuối kỳ',
    studentContext: 'Học phần CS202 - Học kỳ 2 năm 2',
    preferredSchedule: ['Thứ 2: 14:00-16:00', 'Thứ 4: 09:00-11:00'],
    registeredDate: '2025-10-25T10:30:00',
    status: 'Pending',
    tutorId: '1',
    tutorName: 'Trần Thị Bình'
  },
  {
    id: 'reg-2',
    studentId: '****4567',
    studentRealId: '2014567',
    anonymousName: 'SV-****4567',
    faculty: 'Khoa KHMT',
    major: 'Kỹ thuật Phần mềm',
    subject: 'Toán rời rạc',
    notes: 'Cần ôn tập lý thuyết đồ thị cho kỳ thi',
    learningGoals: 'Đạt điểm tốt trong kỳ thi giữa kỳ',
    studentContext: 'Học phần MA201 - Chuẩn bị thi giữa kỳ',
    preferredSchedule: ['Thứ 3: 15:00-17:00', 'Thứ 6: 10:00-12:00'],
    registeredDate: '2025-10-26T14:20:00',
    status: 'Pending',
    tutorId: '1',
    tutorName: 'Trần Thị Bình'
  },
  {
    id: 'reg-3',
    studentId: '****7890',
    studentRealId: '2017890',
    anonymousName: 'SV-****7890',
    faculty: 'Khoa KHMT',
    major: 'Hệ thống Thông tin',
    subject: 'Giải thuật',
    notes: 'Em muốn học về Dynamic Programming và Greedy',
    learningGoals: 'Giải quyết được các bài toán khó trên LeetCode',
    studentContext: 'Tự học để chuẩn bị phỏng vấn thực tập',
    preferredSchedule: ['Thứ 5: 14:00-16:00', 'Thứ 7: 09:00-11:00'],
    registeredDate: '2025-10-27T09:15:00',
    status: 'Accepted',
    tutorId: '1',
    tutorName: 'Trần Thị Bình',
    responseNote: 'Chào em, anh rất vui được hỗ trợ em. Chúng ta sẽ bắt đầu từ DP cơ bản nhé!',
    processedAt: '2025-10-27T15:30:00'
  },
  {
    id: 'reg-4',
    studentId: '****2345',
    studentRealId: '2012345',
    anonymousName: 'SV-****2345',
    faculty: 'Khoa Điện-Điện tử',
    major: 'Kỹ thuật Điện tử',
    subject: 'Cơ sở dữ liệu',
    notes: 'Em muốn hiểu rõ hơn về SQL JOIN',
    learningGoals: 'Làm được project cuối kỳ về database',
    studentContext: 'Học phần IT102 - Đang làm project',
    preferredSchedule: ['Thứ 2: 10:00-12:00'],
    registeredDate: '2025-10-24T16:45:00',
    status: 'Rejected',
    tutorId: '1',
    tutorName: 'Trần Thị Bình',
    rejectionReason: 'Anh chuyên về Cấu trúc dữ liệu và Giải thuật, không phải Database. Em nên liên hệ thầy Phạm Văn Cường để được hỗ trợ tốt hơn.',
    processedAt: '2025-10-25T08:20:00'
  },
  {
    id: 'reg-5',
    studentId: '****5678',
    studentRealId: '2015678',
    anonymousName: 'SV-****5678',
    faculty: 'Khoa KHMT',
    major: 'Trí tuệ Nhân tạo',
    subject: 'Machine Learning',
    notes: 'Cần giải thích về Neural Networks',
    learningGoals: 'Hiểu được cơ chế hoạt động của NN để làm đồ án',
    studentContext: 'Học phần AI302 - Đồ án cuối kỳ',
    preferredSchedule: ['Thứ 4: 14:00-16:00', 'CN: 09:00-11:00'],
    registeredDate: '2025-10-28T11:00:00',
    status: 'Pending',
    tutorId: '4',
    tutorName: 'Hoàng Văn Em'
  },
  {
    id: 'reg-6',
    studentId: '****8901',
    studentRealId: '2018901',
    anonymousName: 'SV-****8901',
    faculty: 'Khoa KHMT',
    major: 'Khoa học Máy tính',
    subject: 'Cấu trúc dữ liệu',
    notes: 'Em cần học về Hash Table và Heap',
    learningGoals: 'Hoàn thiện kiến thức CTDL cho kỳ thi cuối kỳ',
    studentContext: 'Học phần CS202 - Chuẩn bị thi cuối kỳ',
    preferredSchedule: ['Thứ 3: 09:00-11:00', 'Thứ 5: 15:00-17:00'],
    registeredDate: '2025-10-28T13:45:00',
    status: 'Pending',
    tutorId: '1',
    tutorName: 'Trần Thị Bình'
  }
];

// Mock Tutor Reviews (Anonymous)
export const mockTutorReviews: TutorReview[] = [
  {
    id: 'review-1',
    tutorId: '1',
    tutorName: 'Trần Thị Bình',
    anonymousId: 'Anon #2847',
    studentRealId: '2011234',
    rating: 5,
    comment: 'Thầy giảng rất chi tiết và dễ hiểu. Em đã nắm vững được cấu trúc cây nhị phân sau buổi học. Thầy rất nhiệt tình và patient.',
    subject: 'Cấu trúc dữ liệu',
    sessionContext: 'Buổi học về cây nhị phân và BST',
    submittedAt: '2025-10-27T18:30:00'
  },
  {
    id: 'review-2',
    tutorId: '1',
    tutorName: 'Trần Thị Bình',
    anonymousId: 'Anon #4521',
    studentRealId: '2014567',
    rating: 4,
    comment: 'Bài giảng về đồ thị rất hay, thầy có nhiều ví dụ thực tế. Tuy nhiên em mong thầy có thể giảng chậm hơn một chút.',
    subject: 'Toán rời rạc',
    sessionContext: 'Ôn tập lý thuyết đồ thị cho kỳ thi',
    submittedAt: '2025-10-24T20:15:00'
  },
  {
    id: 'review-3',
    tutorId: '1',
    tutorName: 'Trần Thị Bình',
    anonymousId: 'Anon #7823',
    studentRealId: '2017890',
    rating: 5,
    comment: 'Thầy Bình là tutor tốt nhất em từng học! Giải thích DP rất dễ hiểu, có nhiều bài tập hay. Cảm ơn thầy rất nhiều!',
    subject: 'Giải thuật',
    sessionContext: 'Dynamic Programming và Greedy Algorithms',
    submittedAt: '2025-10-21T16:45:00'
  },
  {
    id: 'review-4',
    tutorId: '1',
    tutorName: 'Trần Thị Bình',
    anonymousId: 'Anon #1956',
    studentRealId: '2012001',
    rating: 3,
    comment: 'Thầy giảng ổn nhưng em thấy hơi khó hiểu ở phần Divide and Conquer. Có lẽ do em nền tảng yếu.',
    subject: 'Giải thuật',
    sessionContext: 'Thuật toán Divide and Conquer',
    submittedAt: '2025-10-18T19:00:00'
  },
  {
    id: 'review-5',
    tutorId: '1',
    tutorName: 'Trần Thị Bình',
    anonymousId: 'Anon #3742',
    studentRealId: '2018901',
    rating: 5,
    comment: 'Cảm ơn thầy đã giúp em hiểu rõ về Hash Table! Bài giảng rất logic và có hệ thống. Thầy cũng rất friendly.',
    subject: 'Cấu trúc dữ liệu',
    sessionContext: 'Hash Table và collision handling',
    submittedAt: '2025-10-15T17:20:00'
  },
  {
    id: 'review-6',
    tutorId: '1',
    tutorName: 'Trần Thị Bình',
    anonymousId: 'Anon #5294',
    studentRealId: '2013789',
    rating: 4,
    comment: 'Thầy giảng tốt, có nhiều trick hay. Tuy nhiên em hy vọng thầy có thể cho thêm bài tập về nhà.',
    subject: 'Toán rời rạc',
    sessionContext: 'Tổ hợp và xác suất',
    submittedAt: '2025-10-12T15:30:00'
  },
  {
    id: 'review-7',
    tutorId: '1',
    tutorName: 'Trần Thị Bình',
    anonymousId: 'Anon #6831',
    studentRealId: '2015432',
    rating: 5,
    comment: 'Xuất sắc! Thầy đã giúp em vượt qua kỳ thi cuối kỳ với điểm A. Phong cách giảng dạy rất rõ ràng và có tâm.',
    subject: 'Cấu trúc dữ liệu',
    sessionContext: 'Ôn tập tổng hợp cho kỳ thi cuối kỳ',
    submittedAt: '2025-10-08T21:00:00'
  },
  {
    id: 'review-8',
    tutorId: '1',
    tutorName: 'Trần Thị Bình',
    anonymousId: 'Anon #9217',
    studentRealId: '2016543',
    rating: 4,
    comment: 'Thầy giảng hay và nhiệt tình. Em học được nhiều kiến thức bổ ích. Recommend thầy Bình cho các bạn khác!',
    subject: 'Giải thuật',
    sessionContext: 'Graph Algorithms - Shortest Path',
    submittedAt: '2025-10-05T14:00:00'
  },
  {
    id: 'review-9',
    tutorId: '2',
    tutorName: 'Phạm Văn Cường',
    anonymousId: 'Anon #4183',
    studentRealId: '2016789',
    rating: 5,
    comment: 'Thầy Cường giảng về React rất dễ hiểu! Em đã làm được project web app sau 3 buổi học. Thầy rất tận tâm.',
    subject: 'Lập trình Web',
    sessionContext: 'React Hooks và State Management',
    submittedAt: '2025-10-26T19:00:00'
  },
  {
    id: 'review-10',
    tutorId: '4',
    tutorName: 'Hoàng Văn Em',
    anonymousId: 'Anon #5826',
    studentRealId: '2012001',
    rating: 5,
    comment: 'Thầy Em giải thích về Neural Networks rất xuất sắc! Từ phức tạp trở nên đơn giản. Em rất biết ơn thầy.',
    subject: 'Machine Learning',
    sessionContext: 'Neural Networks và Backpropagation',
    submittedAt: '2025-10-26T20:00:00'
  }
];

export interface KnowledgeBaseItem {
  id: string;
  title: string;
  category: string;
  views: number;
}

export const knowledgeBaseItems: KnowledgeBaseItem[] = [
  { id: '1', title: 'Hướng dẫn đăng ký tìm Tutor', category: 'Hướng dẫn', views: 1250 },
  { id: '2', title: 'Quy định về hủy lịch hẹn', category: 'Quy định', views: 980 },
  { id: '3', title: 'Làm sao để đánh giá Tutor?', category: 'Đánh giá', views: 850 },
  { id: '4', title: 'Chính sách bảo mật thông tin', category: 'Chính sách', views: 720 },
  { id: '5', title: 'Quy trình xét duyệt học bổng', category: 'Quy trình', views: 1500 },
  { id: '6', title: 'Khắc phục lỗi không đăng nhập được', category: 'Hỗ trợ', views: 600 },
  { id: '7', title: 'Thời gian phản hồi của Tutor', category: 'Hỏi đáp', views: 450 },
];