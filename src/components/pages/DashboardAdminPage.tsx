import React from 'react';
import { Users, Shield, Activity, FileText, AlertCircle, TrendingUp, Calendar, UserPlus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { KPIStat } from '../KPIStat';

interface DashboardAdminPageProps {
  onNavigate: (page: string) => void;
}

export function DashboardAdminPage({ onNavigate }: DashboardAdminPageProps) {
  const systemLogs = [
    { time: '10:32', user: 'Trần Thị Bình', action: 'Cập nhật lịch rảnh', type: 'update' },
    { time: '10:15', user: 'Nguyễn Văn An', action: 'Đặt lịch hẹn mới', type: 'create' },
    { time: '09:47', user: 'Admin User', action: 'Phân quyền cho user mới', type: 'permission' },
    { time: '09:23', user: 'Phạm Văn Cường', action: 'Tải lên tài liệu', type: 'upload' },
    { time: '08:54', user: 'Võ Thị Dung', action: 'Hoàn thành buổi dạy', type: 'complete' },
  ];

  const recentUsers = [
    { name: 'Lê Văn Minh', role: 'Sinh viên', status: 'pending', joinDate: '2025-10-28' },
    { name: 'Trần Thị Ngọc', role: 'Tutor', status: 'active', joinDate: '2025-10-27' },
    { name: 'Nguyễn Văn Phong', role: 'Sinh viên', status: 'pending', joinDate: '2025-10-26' },
  ];

  const systemAlerts = [
    { message: 'Có 3 yêu cầu đăng ký chờ duyệt', severity: 'warning', time: '5 phút trước' },
    { message: 'Hệ thống sao lưu thành công', severity: 'success', time: '1 giờ trước' },
    { message: 'Phiên SSO của 2 người dùng sắp hết hạn', severity: 'info', time: '2 giờ trước' },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'warning':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'success':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'info':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      default:
        return 'bg-neutral-100 text-neutral-700';
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-neutral-900 dark:text-neutral-50 mb-2">Quản trị hệ thống</h1>
        <p className="text-neutral-500 dark:text-neutral-400">
          Tổng quan về hoạt động và quản lý hệ thống
        </p>
      </div>

      {/* System KPIs */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <KPIStat
          title="Tổng người dùng"
          value="187"
          icon={Users}
          trend={{ value: '+12', positive: true }}
          subtitle="Tuần này"
        />
        <KPIStat
          title="Tutor đang hoạt động"
          value="45"
          icon={UserPlus}
          trend={{ value: '+5', positive: true }}
          subtitle="So với tháng trước"
        />
        <KPIStat
          title="Buổi học tháng này"
          value="423"
          icon={Calendar}
          trend={{ value: '+8.5%', positive: true }}
          subtitle="Tăng trưởng"
        />
        <KPIStat
          title="Uptime hệ thống"
          value="99.8%"
          icon={Activity}
          trend={{ value: '+0.2%', positive: true }}
          subtitle="30 ngày qua"
        />
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <Card 
          className="bg-gradient-to-br from-[#0d47a1] to-[#42a5f5] border-0 cursor-pointer hover:shadow-lg transition-all"
          onClick={() => onNavigate('admin')}
        >
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-white mb-1">Quản lý người dùng</h4>
                <p className="text-white/80">Phân quyền & vai trò</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* <Card 
          className="bg-gradient-to-br from-[#16a34a] to-[#22c55e] border-0 cursor-pointer hover:shadow-lg transition-all"
          onClick={() => onNavigate('reports')}
        >
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-white mb-1">Báo cáo hệ thống</h4>
                <p className="text-white/80">Thống kê & phân tích</p>
              </div>
            </div>
          </CardContent>
        </Card> */}

        {/* <Card 
          className="bg-gradient-to-br from-[#9333ea] to-[#a855f7] border-0 cursor-pointer hover:shadow-lg transition-all"
        >
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-white mb-1">Nhật ký hệ thống</h4>
                <p className="text-white/80">Theo dõi hoạt động</p>
              </div>
            </div>
          </CardContent>
        </Card> */}
      </div>

      {/* System alerts */}
      <Card className="mb-8 bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
        <CardHeader>
          <CardTitle>Cảnh báo hệ thống</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {systemAlerts.map((alert, index) => (
              <div key={index} className="flex items-start gap-4 p-4 border border-neutral-200 dark:border-neutral-700 rounded-lg">
                <AlertCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                  alert.severity === 'warning' ? 'text-yellow-600' :
                  alert.severity === 'success' ? 'text-green-600' :
                  'text-blue-600'
                }`} />
                <div className="flex-1">
                  <p className="text-neutral-900 dark:text-neutral-50">{alert.message}</p>
                  <p className="text-neutral-500 dark:text-neutral-400 mt-1">{alert.time}</p>
                </div>
                <Badge className={getSeverityColor(alert.severity)} variant="secondary">
                  {alert.severity === 'warning' ? 'Cảnh báo' : alert.severity === 'success' ? 'Thành công' : 'Thông tin'}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-6">
        {/* System logs */}
        <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
          <CardHeader>
            <CardTitle>Nhật ký hoạt động</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {systemLogs.map((log, index) => (
                <div key={index} className="flex items-center gap-4 pb-4 border-b border-neutral-100 dark:border-neutral-700 last:border-0">
                  <div className="w-16 text-center">
                    <p className="text-neutral-500 dark:text-neutral-400">{log.time}</p>
                  </div>
                  <div className="flex-1">
                    <p className="text-neutral-900 dark:text-neutral-50">{log.user}</p>
                    <p className="text-neutral-500 dark:text-neutral-400">{log.action}</p>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-[#0d47a1] dark:bg-[#64b5f6]"></div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent users */}
        <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
          <CardHeader>
            <CardTitle>Người dùng mới</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentUsers.map((user, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-neutral-200 dark:border-neutral-700 rounded-lg">
                  <div>
                    <p className="text-neutral-900 dark:text-neutral-50">{user.name}</p>
                    <p className="text-neutral-500 dark:text-neutral-400">{user.role} • {user.joinDate}</p>
                  </div>
                  <Badge className={
                    user.status === 'active' 
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                      : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                  } variant="secondary">
                    {user.status === 'active' ? 'Đã duyệt' : 'Chờ duyệt'}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System stats chart */}
      <Card className="mt-6 bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
        <CardHeader>
          <CardTitle>Hoạt động hệ thống 30 ngày qua</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-end justify-between gap-2">
            {[45, 62, 58, 73, 68, 82, 77, 91, 85, 95, 89, 98, 92, 87, 94, 88, 96, 90, 85, 93, 87, 95, 91, 97, 93, 89, 94, 90, 96, 92].map((value, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div 
                  className="w-full bg-[#0d47a1] dark:bg-[#64b5f6] rounded-t hover:opacity-80 transition-opacity cursor-pointer" 
                  style={{ height: `${value}%` }}
                  title={`Ngày ${index + 1}: ${value} hoạt động`}
                ></div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-700">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#0d47a1] dark:bg-[#64b5f6] rounded"></div>
              <span className="text-neutral-600 dark:text-neutral-400">Hoạt động người dùng</span>
            </div>
            <span className="text-neutral-500 dark:text-neutral-400">Trung bình: 88 hoạt động/ngày</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
