import React from 'react';
import { Search, Filter, Download, Plus, Calendar as CalendarIcon } from 'lucide-react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '../ui/dialog';
import { Label } from '../ui/label';
import { mockSessions, Session } from '../../lib/mock-data';

export function SessionsPage() {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<string>('all');
  const [activeTab, setActiveTab] = React.useState('Lịch dạy');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = React.useState(false);

  const filteredSessions = mockSessions.filter((session) => {
    const matchesSearch = 
      session.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      session.tutorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      session.subject.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || session.status === statusFilter;
    const matchesTab = activeTab === 'Tất cả' || session.type === activeTab;
    return matchesSearch && matchesStatus && matchesTab;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Đã xác nhận':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'Chờ xác nhận':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'Đã hủy':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      case 'Hoàn thành':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      default:
        return 'bg-neutral-100 text-neutral-700';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Lịch dạy':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Nghỉ dạy':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      case 'Dạy bù':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400';
      case 'Tính giờ':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'Lịch thi':
        return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
      default:
        return 'bg-neutral-100 text-neutral-700';
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-neutral-900 dark:text-neutral-50 mb-2">Lịch học</h1>
          <p className="text-neutral-500 dark:text-neutral-400">
            Quản lý lịch dạy và buổi học
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Xuất lịch
          </Button>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 bg-[#0d47a1] hover:bg-[#0b3d8f]">
                <Plus className="w-4 h-4" />
                Tạo buổi học
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-white dark:bg-neutral-800 max-w-2xl">
              <DialogHeader>
                <DialogTitle>Tạo buổi học mới</DialogTitle>
                <DialogDescription>
                  Nhập thông tin để tạo buổi học mới
                </DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4 py-4">
                <div className="space-y-2">
                  <Label>Loại buổi học</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn loại" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Lịch dạy">Lịch dạy</SelectItem>
                      <SelectItem value="Nghỉ dạy">Nghỉ dạy</SelectItem>
                      <SelectItem value="Dạy bù">Dạy bù</SelectItem>
                      <SelectItem value="Lịch thi">Lịch thi</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Sinh viên</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn sinh viên" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Nguyễn Văn An</SelectItem>
                      <SelectItem value="2">Trần Thị Bình</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Tutor</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn tutor" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Trần Thị Bình</SelectItem>
                      <SelectItem value="2">Phạm Văn Cường</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Môn học</Label>
                  <Input placeholder="Nhập tên môn học" />
                </div>
                <div className="space-y-2">
                  <Label>Ngày</Label>
                  <Input type="date" />
                </div>
                <div className="space-y-2">
                  <Label>Giờ</Label>
                  <Input type="time" />
                </div>
                <div className="space-y-2">
                  <Label>Thời lượng (phút)</Label>
                  <Input type="number" placeholder="90" />
                </div>
                <div className="space-y-2">
                  <Label>Địa điểm</Label>
                  <Input placeholder="H1-201" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Hủy
                </Button>
                <Button className="bg-[#0d47a1] hover:bg-[#0b3d8f]" onClick={() => setIsCreateDialogOpen(false)}>
                  Tạo buổi học
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
        <TabsList className="bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
          <TabsTrigger value="Tất cả">Tất cả</TabsTrigger>
          <TabsTrigger value="Lịch dạy">Lịch dạy</TabsTrigger>
          <TabsTrigger value="Nghỉ dạy">Nghỉ dạy</TabsTrigger>
          <TabsTrigger value="Dạy bù">Dạy bù</TabsTrigger>
          <TabsTrigger value="Tính giờ">Tính giờ</TabsTrigger>
          <TabsTrigger value="Lịch thi">Lịch thi</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Filters bar */}
      <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-4 mb-6">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <Input
              type="text"
              placeholder="Tìm kiếm theo sinh viên, tutor hoặc môn học..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Trạng thái" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả trạng thái</SelectItem>
              <SelectItem value="Đã xác nhận">Đã xác nhận</SelectItem>
              <SelectItem value="Chờ xác nhận">Chờ xác nhận</SelectItem>
              <SelectItem value="Đã hủy">Đã hủy</SelectItem>
              <SelectItem value="Hoàn thành">Hoàn thành</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="gap-2">
            <CalendarIcon className="w-4 h-4" />
            Xem lịch
          </Button>
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" />
            Lọc
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-neutral-50 dark:bg-neutral-900/50">
              <TableHead>Loại</TableHead>
              <TableHead>Sinh viên</TableHead>
              <TableHead>Tutor</TableHead>
              <TableHead>Môn học</TableHead>
              <TableHead>Ngày</TableHead>
              <TableHead>Giờ</TableHead>
              <TableHead>Thời lượng</TableHead>
              <TableHead>Địa điểm</TableHead>
              <TableHead>Trạng thái</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredSessions.map((session) => (
              <TableRow
                key={session.id}
                className="cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-700/50"
              >
                <TableCell>
                  <Badge className={getTypeColor(session.type)} variant="secondary">
                    {session.type}
                  </Badge>
                </TableCell>
                <TableCell>{session.studentName}</TableCell>
                <TableCell>{session.tutorName}</TableCell>
                <TableCell>{session.subject}</TableCell>
                <TableCell>{session.date}</TableCell>
                <TableCell>{session.time}</TableCell>
                <TableCell>{session.duration} phút</TableCell>
                <TableCell>{session.location}</TableCell>
                <TableCell>
                  <Badge className={getStatusColor(session.status)} variant="secondary">
                    {session.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-6">
        <p className="text-neutral-500 dark:text-neutral-400">
          Hiển thị 1-{filteredSessions.length} trong tổng số {mockSessions.length} buổi học
        </p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled>Trước</Button>
          <Button variant="outline" size="sm" className="bg-[#0d47a1] text-white hover:bg-[#0b3d8f]">1</Button>
          <Button variant="outline" size="sm">2</Button>
          <Button variant="outline" size="sm">3</Button>
          <Button variant="outline" size="sm">Sau</Button>
        </div>
      </div>
    </div>
  );
}
