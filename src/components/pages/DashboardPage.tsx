import React from 'react';
import { Search, Users, GraduationCap, Calendar, BookOpen, FileText, TrendingUp } from 'lucide-react';
import { Input } from '../ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { KPIStat } from '../KPIStat';

interface DashboardPageProps {
  onNavigate: (page: string) => void;
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const modules = [
    {
      id: 'students',
      title: 'Sinh viên',
      icon: Users,
      count: 12,
      color: 'bg-blue-500',
    },
    {
      id: 'tutors',
      title: 'Tutor',
      icon: GraduationCap,
      count: 10,
      color: 'bg-green-500',
    },
    {
      id: 'sessions',
      title: 'Buổi học',
      icon: Calendar,
      count: 20,
      color: 'bg-purple-500',
    },
    {
      id: 'materials',
      title: 'Tài liệu',
      icon: BookOpen,
      count: 24,
      color: 'bg-orange-500',
    },
    {
      id: 'reports',
      title: 'Báo cáo',
      icon: FileText,
      count: 8,
      color: 'bg-pink-500',
    },
  ];

  return (
    <div className="p-8">
      {/* Hero search */}
      <div className="bg-gradient-to-r from-[#0d47a1] to-[#42a5f5] rounded-2xl p-12 mb-8 shadow-lg">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-white mb-4">Chào mừng đến với HCMUT Tutor</h1>
          <p className="text-blue-100 mb-8">
            Tìm kiếm sinh viên, tutor, buổi học hoặc tài liệu
          </p>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <Input
              type="text"
              placeholder="Nhập từ khóa tìm kiếm..."
              className="pl-12 h-14 bg-white dark:bg-neutral-800 border-0 shadow-xl"
            />
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <KPIStat
          title="Tổng số cặp"
          value="156"
          icon={Users}
          trend={{ value: '+12%', positive: true }}
        />
        <KPIStat
          title="Buổi học tuần này"
          value="42"
          icon={Calendar}
          trend={{ value: '+8%', positive: true }}
        />
        <KPIStat
          title="Tỉ lệ hoàn thành"
          value="94.5%"
          icon={TrendingUp}
          trend={{ value: '+2.3%', positive: true }}
        />
        <KPIStat
          title="Mức hài lòng"
          value="4.7/5"
          icon={GraduationCap}
          trend={{ value: '+0.2', positive: true }}
        />
      </div>

      {/* Quick modules */}
      <div>
        <h2 className="text-neutral-900 dark:text-neutral-50 mb-6">Truy cập nhanh</h2>
        <div className="grid grid-cols-5 gap-6">
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <Card
                key={module.id}
                onClick={() => onNavigate(module.id)}
                className="cursor-pointer hover:shadow-lg transition-all group bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700"
              >
                <CardContent className="p-6">
                  <div className={`w-12 h-12 ${module.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-neutral-900 dark:text-neutral-50 mb-1">{module.title}</h4>
                  <p className="text-neutral-500 dark:text-neutral-400">{module.count} mục</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Recent activity */}
      <div className="mt-8">
        <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
          <CardHeader>
            <CardTitle>Hoạt động gần đây</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { action: 'Nguyễn Văn An đã đăng ký buổi học mới', time: '5 phút trước', type: 'session' },
                { action: 'Trần Thị Bình đã tải lên tài liệu mới', time: '1 giờ trước', type: 'material' },
                { action: 'Phạm Văn Cường đã hoàn thành buổi dạy', time: '2 giờ trước', type: 'complete' },
                { action: 'Võ Thị Dung đã cập nhật hồ sơ', time: '3 giờ trước', type: 'update' },
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between py-3 border-b border-neutral-100 dark:border-neutral-700 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#0d47a1] dark:bg-[#64b5f6] rounded-full"></div>
                    <p className="text-neutral-700 dark:text-neutral-300">{activity.action}</p>
                  </div>
                  <span className="text-neutral-500 dark:text-neutral-400">{activity.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
