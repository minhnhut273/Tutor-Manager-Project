import React from 'react';
import { Calendar, Users, Clock, FileText, TrendingUp, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';

interface DashboardTutorPageProps {
  onNavigate: (page: string) => void;
}

export function DashboardTutorPage({ onNavigate }: DashboardTutorPageProps) {
  const todayAppointments = [
    { time: '09:00', student: 'Nguyễn Văn An', subject: 'Cấu trúc dữ liệu', location: 'H1-201', status: 'confirmed' },
    { time: '14:00', student: 'Trần Thị Bình', subject: 'Toán rời rạc', location: 'H1-201', status: 'confirmed' },
    { time: '16:00', student: 'Lê Văn Cường', subject: 'Giải thuật', location: 'Online', status: 'pending' },
  ];

  const myStudents = [
    { name: 'Nguyễn Văn An', major: 'KHMT', risk: 'Cao', sessions: 12, nextSession: '2025-10-30 09:00' },
    { name: 'Trần Thị Bình', major: 'KHMT', risk: 'Trung bình', sessions: 8, nextSession: '2025-10-30 14:00' },
    { name: 'Lê Văn Cường', major: 'KHMT', risk: 'Thấp', sessions: 15, nextSession: '2025-10-30 16:00' },
    { name: 'Phạm Thị Dung', major: 'KHMT', risk: 'Cao', sessions: 6, nextSession: '2025-10-31 10:00' },
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Cao':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      case 'Trung bình':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'Thấp':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      default:
        return 'bg-neutral-100 text-neutral-700';
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-neutral-900 dark:text-neutral-50 mb-2">Chào mừng, Tutor!</h1>
        <p className="text-neutral-500 dark:text-neutral-400">
          Hôm nay là {new Date().toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-neutral-500 dark:text-neutral-400 mb-1">Buổi hôm nay</p>
                <h3 className="text-neutral-900 dark:text-neutral-50">3 buổi</h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-neutral-500 dark:text-neutral-400 mb-1">SV phụ trách</p>
                <h3 className="text-neutral-900 dark:text-neutral-50">12 sinh viên</h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <Users className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-neutral-500 dark:text-neutral-400 mb-1">Giờ dạy tuần này</p>
                <h3 className="text-neutral-900 dark:text-neutral-50">24 giờ</h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <Clock className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-neutral-500 dark:text-neutral-400 mb-1">Đánh giá TB</p>
                <h3 className="text-neutral-900 dark:text-neutral-50">4.8/5</h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <Card 
          className="bg-gradient-to-br from-[#0d47a1] to-[#42a5f5] border-0 cursor-pointer hover:shadow-lg transition-all"
          onClick={() => onNavigate('tutor-schedule')}
        >
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                <Plus className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-white mb-1">Thêm lịch rảnh</h4>
                <p className="text-white/80">Cập nhật khả dụng</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card 
          className="bg-gradient-to-br from-[#16a34a] to-[#22c55e] border-0 cursor-pointer hover:shadow-lg transition-all"
          onClick={() => onNavigate('tutor-students')}
        >
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-white mb-1">Ghi tiến độ</h4>
                <p className="text-white/80">Theo dõi học tập</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card 
          className="bg-gradient-to-br from-[#9333ea] to-[#a855f7] border-0 cursor-pointer hover:shadow-lg transition-all"
          onClick={() => onNavigate('tutor-materials')}
        >
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-white mb-1">Chia sẻ tài liệu</h4>
                <p className="text-white/80">Gửi tài liệu học tập</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Today's appointments */}
        <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Lịch hẹn hôm nay</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => onNavigate('tutor-sessions')}>
                Xem tất cả
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {todayAppointments.map((apt, index) => (
                <div key={index} className="flex items-center gap-4 p-4 border border-neutral-200 dark:border-neutral-700 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-700/50 cursor-pointer">
                  <div className="w-16 text-center">
                    <p className="text-neutral-900 dark:text-neutral-50">{apt.time}</p>
                  </div>
                  <div className="flex-1">
                    <p className="text-neutral-900 dark:text-neutral-50">{apt.student}</p>
                    <p className="text-neutral-500 dark:text-neutral-400">{apt.subject}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-neutral-500 dark:text-neutral-400">{apt.location}</p>
                    <Badge className={apt.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'} variant="secondary">
                      {apt.status === 'confirmed' ? 'Đã xác nhận' : 'Chờ xác nhận'}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* My students */}
        <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Sinh viên phụ trách</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => onNavigate('tutor-students')}>
                Xem tất cả
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {myStudents.map((student, index) => (
                <div key={index} className="flex items-center gap-4 p-4 border border-neutral-200 dark:border-neutral-700 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-700/50 cursor-pointer">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-[#0d47a1] text-white">
                      {student.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-neutral-900 dark:text-neutral-50">{student.name}</p>
                    <p className="text-neutral-500 dark:text-neutral-400">{student.major} • {student.sessions} buổi</p>
                  </div>
                  <Badge className={getRiskColor(student.risk)} variant="secondary">
                    {student.risk}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
