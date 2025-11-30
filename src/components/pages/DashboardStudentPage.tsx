import React from 'react';
import { Search, Calendar, TrendingUp, BookOpen, Star, Plus, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Progress } from '../ui/progress';

interface DashboardStudentPageProps {
  onNavigate: (page: string) => void;
}

export function DashboardStudentPage({ onNavigate }: DashboardStudentPageProps) {
  const [searchQuery, setSearchQuery] = React.useState('');

  const upcomingAppointments = [
    { date: '30/10', time: '14:00', tutor: 'Trần Thị Bình', subject: 'Cấu trúc dữ liệu', location: 'H1-201' },
    { date: '01/11', time: '15:00', tutor: 'Phạm Văn Cường', subject: 'Toán rời rạc', location: 'H2-305' },
    { date: '03/11', time: '10:00', tutor: 'Trần Thị Bình', subject: 'Giải thuật', location: 'Online' },
  ];

  const learningProgress = [
    { subject: 'Cấu trúc dữ liệu', progress: 75, status: 'Đang học', sessions: 12 },
    { subject: 'Toán rời rạc', progress: 45, status: 'Đang học', sessions: 8 },
    { subject: 'Giải thuật', progress: 30, status: 'Mới bắt đầu', sessions: 5 },
  ];

  const recommendedTutors = [
    { name: 'Võ Thị Dung', expertise: ['Phân tích thiết kế HT', 'UML'], rating: 4.9, sessions: 98 },
    { name: 'Hoàng Văn Em', expertise: ['Machine Learning', 'Python'], rating: 4.7, sessions: 145 },
    { name: 'Đặng Thị Phượng', expertise: ['Vi xử lý', 'Arduino'], rating: 4.5, sessions: 87 },
  ];

  return (
    <div className="p-8">
      {/* Hero search section */}
      <div className="bg-gradient-to-r from-[#0d47a1] to-[#42a5f5] rounded-2xl p-12 mb-8 shadow-lg">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-white mb-4">Tìm Tutor phù hợp với bạn</h1>
          <p className="text-blue-100 mb-8">
            Tìm kiếm tutor theo môn học, chuyên môn hoặc đánh giá
          </p>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <Input
              type="text"
              placeholder="Tìm kiếm tutor theo môn học, chuyên môn..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-14 bg-white dark:bg-neutral-800 border-0 shadow-xl"
            />
            <Button 
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#0d47a1] hover:bg-[#0b3d8f]"
              onClick={() => onNavigate('student-find-tutor')}
            >
              Tìm kiếm
            </Button>
          </div>
        </div>
      </div>

      {/* CTA Card */}
      <Card className="bg-gradient-to-br from-[#fbbf24] to-[#f59e0b] border-0 mb-8">
        <CardContent className="p-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-white mb-2">Chưa tham gia chương trình?</h2>
              <p className="text-white/90 mb-4">
                Đăng ký ngay để nhận hỗ trợ học tập từ các tutor giàu kinh nghiệm
              </p>
              <Button 
                size="lg"
                className="bg-white text-[#f59e0b] hover:bg-white/90 gap-2"
                onClick={() => onNavigate('student-register')}
              >
                Đăng ký tham gia
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
            <div className="w-32 h-32 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
              <BookOpen className="w-16 h-16 text-white" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-neutral-500 dark:text-neutral-400 mb-1">Buổi học tuần này</p>
                <h3 className="text-neutral-900 dark:text-neutral-50">5 buổi</h3>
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
                <p className="text-neutral-500 dark:text-neutral-400 mb-1">Môn đang học</p>
                <h3 className="text-neutral-900 dark:text-neutral-50">3 môn</h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-neutral-500 dark:text-neutral-400 mb-1">Tiến độ trung bình</p>
                <h3 className="text-neutral-900 dark:text-neutral-50">50%</h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-neutral-500 dark:text-neutral-400 mb-1">GPA hiện tại</p>
                <h3 className="text-neutral-900 dark:text-neutral-50">2.8</h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
                <Star className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Upcoming appointments */}
        <Card className="col-span-2 bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Lịch hẹn sắp tới</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => onNavigate('student-appointments')}>
                Xem tất cả
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingAppointments.map((apt, index) => (
                <div key={index} className="flex items-center gap-4 p-4 border border-neutral-200 dark:border-neutral-700 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-700/50 cursor-pointer">
                  <div className="text-center">
                    <p className="text-neutral-900 dark:text-neutral-50">{apt.date}</p>
                    <p className="text-neutral-500 dark:text-neutral-400">{apt.time}</p>
                  </div>
                  <div className="flex-1">
                    <p className="text-neutral-900 dark:text-neutral-50">{apt.subject}</p>
                    <p className="text-neutral-500 dark:text-neutral-400">Tutor: {apt.tutor}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-neutral-500 dark:text-neutral-400">{apt.location}</p>
                  </div>
                </div>
              ))}
              <Button 
                variant="outline" 
                className="w-full gap-2"
                onClick={() => onNavigate('student-book')}
              >
                <Plus className="w-4 h-4" />
                Đặt lịch hẹn mới
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recommended tutors */}
        <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
          <CardHeader>
            <CardTitle>Tutor được đề xuất</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recommendedTutors.map((tutor, index) => (
                <div key={index} className="p-4 border border-neutral-200 dark:border-neutral-700 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-700/50 cursor-pointer">
                  <div className="flex items-start gap-3 mb-3">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-[#0d47a1] text-white">
                        {tutor.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-neutral-900 dark:text-neutral-50">{tutor.name}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                        <span className="text-neutral-600 dark:text-neutral-400">{tutor.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-2">
                    {tutor.expertise.map((exp) => (
                      <Badge key={exp} variant="outline">{exp}</Badge>
                    ))}
                  </div>
                  <p className="text-neutral-500 dark:text-neutral-400">{tutor.sessions} buổi dạy</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Learning progress */}
      <Card className="mt-6 bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Tiến độ học tập</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => onNavigate('student-progress')}>
              Xem chi tiết
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {learningProgress.map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex-1">
                    <p className="text-neutral-900 dark:text-neutral-50">{item.subject}</p>
                    <p className="text-neutral-500 dark:text-neutral-400">{item.sessions} buổi học • {item.status}</p>
                  </div>
                  <span className="text-neutral-900 dark:text-neutral-50">{item.progress}%</span>
                </div>
                <Progress value={item.progress} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
