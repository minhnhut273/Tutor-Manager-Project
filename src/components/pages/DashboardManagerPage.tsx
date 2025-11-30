import React from 'react';
import { Users, Activity, FileText, TrendingUp, Calendar, BookOpen } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { KPIStat } from '../KPIStat';

interface DashboardManagerPageProps {
  onNavigate: (page: string) => void;
}

export function DashboardManagerPage({ onNavigate }: DashboardManagerPageProps) {
  const recentActivities = [
    { time: '10:32', user: 'Trần Thị Bình', action: 'Cập nhật lịch rảnh', type: 'update' },
    { time: '10:15', user: 'Nguyễn Văn An', action: 'Đặt lịch hẹn mới', type: 'create' },
    { time: '09:47', user: 'Lê Văn Cường', action: 'Hoàn thành buổi học', type: 'complete' },
    { time: '09:23', user: 'Phạm Văn Cường', action: 'Tải lên tài liệu', type: 'upload' },
    { time: '08:54', user: 'Võ Thị Dung', action: 'Hoàn thành buổi dạy', type: 'complete' },
  ];

  const pendingAssignments = [
    { student: 'Lê Văn Minh', subject: 'Cấu trúc dữ liệu', status: 'pending', date: '2025-10-28' },
    { student: 'Trần Thị Ngọc', subject: 'Cơ sở dữ liệu', status: 'pending', date: '2025-10-27' },
    { student: 'Nguyễn Văn Phong', subject: 'Machine Learning', status: 'pending', date: '2025-10-26' },
  ];

  const upcomingSessions = [
    { tutor: 'Trần Thị Bình', student: 'Nguyễn Văn An', subject: 'CTDL', time: '14:00', date: '2025-10-30' },
    { tutor: 'Phạm Văn Cường', student: 'Trần Thị Bình', subject: 'CSDL', time: '10:00', date: '2025-10-29' },
    { tutor: 'Hoàng Văn Em', student: 'Phạm Thị Dung', subject: 'ML', time: '09:00', date: '2025-10-30' },
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-neutral-900 dark:text-neutral-50 mb-2">Tổng quan quản lý</h1>
        <p className="text-neutral-600 dark:text-neutral-400">
          Theo dõi và quản lý hoạt động tutor & sinh viên
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KPIStat
          title="Tổng sinh viên"
          value="142"
          change="+12"
          trend="up"
          icon={Users}
        />
        <KPIStat
          title="Tổng tutor"
          value="38"
          change="+3"
          trend="up"
          icon={Users}
        />
        <KPIStat
          title="Buổi học tuần này"
          value="64"
          change="+8"
          trend="up"
          icon={Calendar}
        />
        <KPIStat
          title="Tài liệu mới"
          value="127"
          change="+15"
          trend="up"
          icon={BookOpen}
        />
      </div>

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Assignments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Phân công chờ xử lý</span>
              <Button variant="ghost" size="sm" onClick={() => onNavigate('students')}>
                Xem tất cả
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingAssignments.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                  <div className="flex-1">
                    <p className="text-neutral-900 dark:text-neutral-50">{item.student}</p>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">{item.subject}</p>
                  </div>
                  <div className="text-right">
                    <Badge variant="secondary">{item.status === 'pending' ? 'Chờ xử lý' : item.status}</Badge>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">{item.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Sessions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Buổi học sắp tới</span>
              <Button variant="ghost" size="sm" onClick={() => onNavigate('sessions')}>
                Xem tất cả
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingSessions.map((session, index) => (
                <div key={index} className="flex items-start justify-between p-3 border border-neutral-200 dark:border-neutral-700 rounded-lg">
                  <div className="flex-1">
                    <p className="text-sm text-neutral-900 dark:text-neutral-50">
                      <span className="font-medium">{session.tutor}</span> → {session.student}
                    </p>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">{session.subject}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-neutral-900 dark:text-neutral-50">{session.time}</p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">{session.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Hoạt động gần đây</span>
              <Activity className="w-5 h-5 text-neutral-400" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivities.map((log, index) => (
                <div key={index} className="flex items-start gap-3 pb-3 border-b border-neutral-200 dark:border-neutral-700 last:border-0">
                  <div className="w-12 text-xs text-neutral-500 dark:text-neutral-400 pt-0.5">
                    {log.time}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-neutral-900 dark:text-neutral-50">{log.user}</p>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">{log.action}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Thao tác nhanh</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button
                variant="outline"
                className="w-full justify-start gap-3"
                onClick={() => onNavigate('students')}
              >
                <Users className="w-4 h-4" />
                Quản lý sinh viên
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start gap-3"
                onClick={() => onNavigate('tutors')}
              >
                <Users className="w-4 h-4" />
                Quản lý tutor
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start gap-3"
                onClick={() => onNavigate('sessions')}
              >
                <Calendar className="w-4 h-4" />
                Xem lịch học
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start gap-3"
                onClick={() => onNavigate('reports')}
              >
                <FileText className="w-4 h-4" />
                Xem báo cáo
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
