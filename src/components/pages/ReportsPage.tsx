import React from 'react';
import { Users, Calendar, TrendingUp, TrendingDown, Star, Download, FileSpreadsheet } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { KPIStat } from '../KPIStat';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Progress } from '../ui/progress';

export function ReportsPage() {
  const [timeRange, setTimeRange] = React.useState('month');

  const exportReport = (format: 'csv' | 'pdf') => {
    // Mock export functionality
    alert(`Đang xuất báo cáo dạng ${format.toUpperCase()}...`);
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-neutral-900 dark:text-neutral-50 mb-2">Báo cáo</h1>
          <p className="text-neutral-500 dark:text-neutral-400">
            Thống kê và phân tích dữ liệu
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Tuần này</SelectItem>
              <SelectItem value="month">Tháng này</SelectItem>
              <SelectItem value="quarter">Quý này</SelectItem>
              <SelectItem value="year">Năm này</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="gap-2" onClick={() => exportReport('csv')}>
            <FileSpreadsheet className="w-4 h-4" />
            CSV
          </Button>
          <Button variant="outline" className="gap-2" onClick={() => exportReport('pdf')}>
            <Download className="w-4 h-4" />
            PDF
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <KPIStat
          title="Số cặp ghép mới"
          value="156"
          icon={Users}
          trend={{ value: '+12%', positive: true }}
          subtitle="So với tháng trước"
        />
        <KPIStat
          title="Tổng số buổi học"
          value="423"
          icon={Calendar}
          trend={{ value: '+8.5%', positive: true }}
          subtitle="Trong tháng này"
        />
        <KPIStat
          title="Tỉ lệ hủy/dời"
          value="5.2%"
          icon={TrendingDown}
          trend={{ value: '-1.3%', positive: true }}
          subtitle="Giảm so với trước"
        />
        <KPIStat
          title="Mức hài lòng TB"
          value="4.7/5"
          icon={Star}
          trend={{ value: '+0.2', positive: true }}
          subtitle="Đánh giá từ SV"
        />
      </div>

      {/* Charts section */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
          <CardHeader>
            <CardTitle>Buổi học theo tháng</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between gap-3">
              {[65, 78, 82, 95, 88, 92, 100, 85, 90, 98, 94, 87].map((value, index) => (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-[#e3f2fd] dark:bg-[#0d47a1]/20 rounded-t-lg relative" style={{ height: `${value}%` }}>
                    <div className="absolute inset-0 bg-[#0d47a1] dark:bg-[#64b5f6] rounded-t-lg" style={{ height: `${(index + 1) * 8}%` }}></div>
                  </div>
                  <span className="text-neutral-500 dark:text-neutral-400">T{index + 1}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
          <CardHeader>
            <CardTitle>Phân bố theo khoa</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: 'Khoa KHMT', value: 35, color: 'bg-blue-500' },
                { name: 'Khoa Điện-Điện tử', value: 22, color: 'bg-purple-500' },
                { name: 'Khoa Cơ khí', value: 18, color: 'bg-green-500' },
                { name: 'Khoa Hóa', value: 12, color: 'bg-yellow-500' },
                { name: 'Khoa Xây dựng', value: 8, color: 'bg-orange-500' },
                { name: 'Khác', value: 5, color: 'bg-neutral-400' },
              ].map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-neutral-700 dark:text-neutral-300">{item.name}</span>
                    <span className="text-neutral-500 dark:text-neutral-400">{item.value}%</span>
                  </div>
                  <Progress value={item.value} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance metrics */}
      <div className="grid grid-cols-3 gap-6">
        <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
          <CardHeader>
            <CardTitle>Top Tutor theo đánh giá</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: 'Võ Thị Dung', rating: 4.9, sessions: 98 },
                { name: 'Phan Văn Minh', rating: 4.9, sessions: 103 },
                { name: 'Trần Thị Bình', rating: 4.8, sessions: 156 },
                { name: 'Lý Văn Kha', rating: 4.8, sessions: 134 },
                { name: 'Hoàng Văn Em', rating: 4.7, sessions: 145 },
              ].map((tutor, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b border-neutral-100 dark:border-neutral-700 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#0d47a1] dark:bg-[#64b5f6] text-white flex items-center justify-center">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-neutral-900 dark:text-neutral-50">{tutor.name}</p>
                      <p className="text-neutral-500 dark:text-neutral-400">{tutor.sessions} buổi</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                    <span className="text-neutral-900 dark:text-neutral-50">{tutor.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
          <CardHeader>
            <CardTitle>Sinh viên cần chú ý</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: 'Nguyễn Văn An', risk: 'Cao', gpa: 2.1 },
                { name: 'Phạm Thị Dung', risk: 'Cao', gpa: 2.3 },
                { name: 'Đặng Văn Giang', risk: 'Cao', gpa: 2.2 },
                { name: 'Phan Thị Nga', risk: 'Cao', gpa: 2.4 },
                { name: 'Trần Thị Bình', risk: 'Trung bình', gpa: 2.8 },
              ].map((student, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b border-neutral-100 dark:border-neutral-700 last:border-0">
                  <div>
                    <p className="text-neutral-900 dark:text-neutral-50">{student.name}</p>
                    <p className="text-neutral-500 dark:text-neutral-400">GPA: {student.gpa}</p>
                  </div>
                  <span className={`px-2 py-1 rounded ${
                    student.risk === 'Cao' 
                      ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' 
                      : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                  }`}>
                    {student.risk}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
          <CardHeader>
            <CardTitle>Môn học phổ biến</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { subject: 'Cấu trúc dữ liệu', count: 45 },
                { subject: 'Machine Learning', count: 38 },
                { subject: 'Cơ sở dữ liệu', count: 32 },
                { subject: 'Sức bền vật liệu', count: 28 },
                { subject: 'Hóa đại cương', count: 24 },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b border-neutral-100 dark:border-neutral-700 last:border-0">
                  <div>
                    <p className="text-neutral-900 dark:text-neutral-50">{item.subject}</p>
                    <p className="text-neutral-500 dark:text-neutral-400">{item.count} buổi học</p>
                  </div>
                  <TrendingUp className="w-5 h-5 text-green-500" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
