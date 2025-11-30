import React from 'react';
import { Search, Filter, Download, Plus, Star, X } from 'lucide-react';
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
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '../ui/sheet';
import { mockTutors, Tutor } from '../../lib/mock-data';
import { Checkbox } from '../ui/checkbox';

interface TutorsPageProps {
  onNavigate: (page: string) => void;
}

export function TutorsPage({ onNavigate }: TutorsPageProps) {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [facultyFilter, setFacultyFilter] = React.useState<string>('all');
  const [workloadFilter, setWorkloadFilter] = React.useState<string>('all');
  const [selectedTutor, setSelectedTutor] = React.useState<Tutor | null>(null);
  const [selectedRows, setSelectedRows] = React.useState<string[]>([]);

  const filteredTutors = mockTutors.filter((tutor) => {
    const matchesSearch = tutor.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFaculty = facultyFilter === 'all' || tutor.faculty === facultyFilter;
    const matchesWorkload = workloadFilter === 'all' || tutor.workload === workloadFilter;
    return matchesSearch && matchesFaculty && matchesWorkload;
  });

  const getWorkloadColor = (workload: string) => {
    switch (workload) {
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

  const toggleRowSelection = (id: string) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
  };

  const toggleAllRows = () => {
    if (selectedRows.length === filteredTutors.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(filteredTutors.map((t) => t.id));
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-neutral-900 dark:text-neutral-50 mb-2">Tutor</h1>
          <p className="text-neutral-500 dark:text-neutral-400">
            Quản lý danh sách tutor và gia sư
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Xuất dữ liệu
          </Button>
          <Button className="gap-2 bg-[#0d47a1] hover:bg-[#0b3d8f]">
            <Plus className="w-4 h-4" />
            Thêm tutor
          </Button>
        </div>
      </div>

      {/* Filters bar */}
      <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-4 mb-6">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <Input
              type="text"
              placeholder="Tìm kiếm theo tên tutor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={facultyFilter} onValueChange={setFacultyFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Khoa/Bộ môn" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả khoa</SelectItem>
              <SelectItem value="Khoa KHMT">Khoa KHMT</SelectItem>
              <SelectItem value="Khoa Điện-Điện tử">Khoa Điện-Điện tử</SelectItem>
              <SelectItem value="Khoa Cơ khí">Khoa Cơ khí</SelectItem>
              <SelectItem value="Khoa Hóa">Khoa Hóa</SelectItem>
              <SelectItem value="Khoa Xây dựng">Khoa Xây dựng</SelectItem>
            </SelectContent>
          </Select>
          <Select value={workloadFilter} onValueChange={setWorkloadFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Tải công việc" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả mức độ</SelectItem>
              <SelectItem value="Cao">Cao</SelectItem>
              <SelectItem value="Trung bình">Trung bình</SelectItem>
              <SelectItem value="Thấp">Thấp</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" />
            Lọc
          </Button>
        </div>
        {selectedRows.length > 0 && (
          <div className="mt-4 flex items-center gap-4 p-3 bg-[#e3f2fd] dark:bg-[#0d47a1]/20 rounded-lg">
            <span className="text-neutral-700 dark:text-neutral-300">
              Đã chọn {selectedRows.length} tutor
            </span>
            <Button variant="outline" size="sm">Gửi email</Button>
            <Button variant="outline" size="sm">Phân công</Button>
            <Button variant="outline" size="sm" className="ml-auto" onClick={() => setSelectedRows([])}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-neutral-50 dark:bg-neutral-900/50">
              <TableHead className="w-12">
                <Checkbox
                  checked={selectedRows.length === filteredTutors.length && filteredTutors.length > 0}
                  onCheckedChange={toggleAllRows}
                />
              </TableHead>
              <TableHead>Họ và tên</TableHead>
              <TableHead>Khoa/Bộ môn</TableHead>
              <TableHead>Chuyên môn</TableHead>
              <TableHead>Đánh giá</TableHead>
              <TableHead>Số buổi dạy</TableHead>
              <TableHead>Tải công việc</TableHead>
              <TableHead>Khả dụng</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTutors.map((tutor) => (
              <TableRow
                key={tutor.id}
                className="cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-700/50"
                onClick={() => setSelectedTutor(tutor)}
              >
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <Checkbox
                    checked={selectedRows.includes(tutor.id)}
                    onCheckedChange={() => toggleRowSelection(tutor.id)}
                  />
                </TableCell>
                <TableCell>{tutor.name}</TableCell>
                <TableCell>
                  <div>
                    <p className="text-neutral-900 dark:text-neutral-50">{tutor.faculty}</p>
                    <p className="text-neutral-500 dark:text-neutral-400">{tutor.department}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {tutor.expertise.slice(0, 2).map((exp) => (
                      <Badge key={exp} variant="outline">{exp}</Badge>
                    ))}
                    {tutor.expertise.length > 2 && (
                      <Badge variant="outline">+{tutor.expertise.length - 2}</Badge>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                    <span className="text-neutral-900 dark:text-neutral-50">{tutor.rating}</span>
                  </div>
                </TableCell>
                <TableCell>{tutor.totalSessions}</TableCell>
                <TableCell>
                  <Badge className={getWorkloadColor(tutor.workload)} variant="secondary">
                    {tutor.workload}
                  </Badge>
                </TableCell>
                <TableCell className="text-neutral-500 dark:text-neutral-400">
                  {tutor.availability.join(', ')}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Details drawer */}
      <Sheet open={!!selectedTutor} onOpenChange={() => setSelectedTutor(null)}>
        <SheetContent className="w-[480px] bg-white dark:bg-neutral-800">
          {selectedTutor && (
            <>
              <SheetHeader>
                <SheetTitle>Thông tin tutor</SheetTitle>
                <SheetDescription>
                  Chi tiết thông tin và hoạt động của tutor
                </SheetDescription>
              </SheetHeader>
              <div className="mt-6 space-y-6">
                <div className="flex items-center gap-4 p-4 bg-neutral-50 dark:bg-neutral-900/50 rounded-xl">
                  <div className="w-16 h-16 bg-[#0d47a1] rounded-full flex items-center justify-center text-white">
                    {selectedTutor.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-neutral-900 dark:text-neutral-50">{selectedTutor.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                      <span className="text-neutral-600 dark:text-neutral-400">{selectedTutor.rating}</span>
                      <span className="text-neutral-400 dark:text-neutral-500">•</span>
                      <span className="text-neutral-600 dark:text-neutral-400">{selectedTutor.totalSessions} buổi</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-neutral-500 dark:text-neutral-400">Email</label>
                    <p className="text-neutral-900 dark:text-neutral-50">{selectedTutor.email}</p>
                  </div>
                  <div>
                    <label className="text-neutral-500 dark:text-neutral-400">Số điện thoại</label>
                    <p className="text-neutral-900 dark:text-neutral-50">{selectedTutor.phone}</p>
                  </div>
                  <div>
                    <label className="text-neutral-500 dark:text-neutral-400">Khoa</label>
                    <p className="text-neutral-900 dark:text-neutral-50">{selectedTutor.faculty}</p>
                  </div>
                  <div>
                    <label className="text-neutral-500 dark:text-neutral-400">Bộ môn</label>
                    <p className="text-neutral-900 dark:text-neutral-50">{selectedTutor.department}</p>
                  </div>
                  <div>
                    <label className="text-neutral-500 dark:text-neutral-400">Chuyên môn</label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {selectedTutor.expertise.map((exp) => (
                        <Badge key={exp} variant="outline">{exp}</Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-neutral-500 dark:text-neutral-400">Tải công việc</label>
                    <Badge className={getWorkloadColor(selectedTutor.workload)} variant="secondary">
                      {selectedTutor.workload}
                    </Badge>
                  </div>
                  <div>
                    <label className="text-neutral-500 dark:text-neutral-400">Lịch khả dụng</label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {selectedTutor.availability.map((day) => (
                        <Badge key={day} variant="outline">{day}</Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button 
                    className="flex-1 bg-[#0d47a1] hover:bg-[#0b3d8f]"
                    onClick={() => onNavigate('sessions')}
                  >
                    Phân công
                  </Button>
                  <Button variant="outline" className="flex-1">Gửi tin nhắn</Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
