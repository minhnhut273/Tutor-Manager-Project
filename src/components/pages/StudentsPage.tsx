import React from 'react';
import { Search, Filter, Download, Plus, X, ArrowUpDown, ArrowUp, ArrowDown, Edit, Award } from 'lucide-react';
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
import { mockStudents, Student } from '../../lib/mock-data';
import { Checkbox } from '../ui/checkbox';
import { BulkPairingDialog } from '../BulkPairingDialog';
import { BulkEditDRLDialog } from '../BulkEditDRLDialog';
import { ScholarshipReviewDialog } from '../ScholarshipReviewDialog';
import { AdvancedFilterBuilder, FilterGroup } from '../AdvancedFilterBuilder';
import { compareVietnameseNames } from '../../lib/vietnamese-utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';

interface StudentsPageProps {
  onNavigate: (page: string) => void;
}

type SortField = 'name' | 'gpa' | 'studentId' | 'drl' | null;
type SortDirection = 'asc' | 'desc';

export function StudentsPage({ onNavigate }: StudentsPageProps) {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [facultyFilter, setFacultyFilter] = React.useState<string>('all');
  const [riskFilter, setRiskFilter] = React.useState<string>('all');
  const [selectedStudent, setSelectedStudent] = React.useState<Student | null>(null);
  const [selectedRows, setSelectedRows] = React.useState<string[]>([]);
  const [sortField, setSortField] = React.useState<SortField>(null);
  const [sortDirection, setSortDirection] = React.useState<SortDirection>('asc');
  const [showPairingDialog, setShowPairingDialog] = React.useState(false);
  const [showEditDRLDialog, setShowEditDRLDialog] = React.useState(false);
  const [showScholarshipDialog, setShowScholarshipDialog] = React.useState(false);
  const [advancedFilter, setAdvancedFilter] = React.useState<FilterGroup | null>(null);
  const [students, setStudents] = React.useState<Student[]>(mockStudents);

  // Apply advanced filter conditions
  const applyAdvancedFilter = (student: Student, filter: FilterGroup): boolean => {
    if (!filter || filter.conditions.length === 0) return true;
    
    const results = filter.conditions.map(condition => {
      const fieldValue = student[condition.field as keyof Student];
      const conditionValue = condition.value;
      
      switch (condition.operator) {
        case '>':
          return Number(fieldValue) > Number(conditionValue);
        case '>=':
          return Number(fieldValue) >= Number(conditionValue);
        case '=':
          return fieldValue === conditionValue || Number(fieldValue) === Number(conditionValue);
        case '<':
          return Number(fieldValue) < Number(conditionValue);
        case '<=':
          return Number(fieldValue) <= Number(conditionValue);
        case '!=':
          return fieldValue !== conditionValue;
        default:
          return true;
      }
    });
    
    return filter.logic === 'AND' 
      ? results.every(r => r) 
      : results.some(r => r);
  };

  // Filter and sort students
  const filteredAndSortedStudents = React.useMemo(() => {
    let result = students.filter((student) => {
      const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.studentId.includes(searchQuery);
      const matchesFaculty = facultyFilter === 'all' || student.faculty === facultyFilter;
      const matchesRisk = riskFilter === 'all' || student.risk === riskFilter;
      const matchesAdvanced = advancedFilter ? applyAdvancedFilter(student, advancedFilter) : true;
      
      return matchesSearch && matchesFaculty && matchesRisk && matchesAdvanced;
    });

    // Apply sorting
    if (sortField) {
      result = [...result].sort((a, b) => {
        if (sortField === 'name') {
          return compareVietnameseNames(a.name, b.name, sortDirection === 'asc');
        } else if (sortField === 'gpa') {
          const comparison = a.gpa - b.gpa;
          return sortDirection === 'asc' ? comparison : -comparison;
        } else if (sortField === 'drl') {
          const comparison = a.drl - b.drl;
          return sortDirection === 'asc' ? comparison : -comparison;
        } else if (sortField === 'studentId') {
          const comparison = a.studentId.localeCompare(b.studentId);
          return sortDirection === 'asc' ? comparison : -comparison;
        }
        return 0;
      });
    }

    return result;
  }, [students, searchQuery, facultyFilter, riskFilter, advancedFilter, sortField, sortDirection]);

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

  const getScholarshipStatusColor = (status: Student['scholarshipStatus']) => {
    switch (status) {
      case 'Eligible':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'Approved':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'Rejected':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      case 'None':
        return 'bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-400';
      default:
        return 'bg-neutral-100 text-neutral-700';
    }
  };

  const getScholarshipStatusLabel = (status: Student['scholarshipStatus']) => {
    switch (status) {
      case 'Eligible': return 'Đủ điều kiện';
      case 'Pending': return 'Chờ duyệt';
      case 'Approved': return 'Đã duyệt';
      case 'Rejected': return 'Từ chối';
      case 'None': return 'Chưa xét';
      default: return status;
    }
  };

  const toggleRowSelection = (id: string) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
  };

  const toggleAllRows = () => {
    if (selectedRows.length === filteredAndSortedStudents.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(filteredAndSortedStudents.map((s) => s.id));
    }
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      // Toggle direction if same field
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      // New field, default to ascending
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-4 h-4 ml-1 opacity-50" />;
    }
    return sortDirection === 'asc' 
      ? <ArrowUp className="w-4 h-4 ml-1" />
      : <ArrowDown className="w-4 h-4 ml-1" />;
  };

  const selectedStudentsData = React.useMemo(() => {
    return filteredAndSortedStudents.filter(s => selectedRows.includes(s.id));
  }, [selectedRows, filteredAndSortedStudents]);

  const handlePairingComplete = () => {
    // Clear selections after successful pairing
    setSelectedRows([]);
  };

  const handleDRLEditComplete = (updatedStudents: Student[]) => {
    // Update the students list with DRL changes
    setStudents(prevStudents => 
      prevStudents.map(student => {
        const updated = updatedStudents.find(u => u.id === student.id);
        return updated || student;
      })
    );
    setSelectedRows([]);
  };

  const handleScholarshipComplete = (updatedStudents: Student[]) => {
    // Update the students list with scholarship status changes
    setStudents(prevStudents => 
      prevStudents.map(student => {
        const updated = updatedStudents.find(u => u.id === student.id);
        return updated || student;
      })
    );
    setSelectedRows([]);
  };

  const handleApplyAdvancedFilter = (filter: FilterGroup) => {
    setAdvancedFilter(filter);
  };

  const handleClearAdvancedFilter = () => {
    setAdvancedFilter(null);
  };

  const getFilterDescription = () => {
    if (!advancedFilter || advancedFilter.conditions.length === 0) return '';
    
    const descriptions = advancedFilter.conditions.map(c => {
      const fieldLabels: Record<string, string> = {
        gpa: 'GPA',
        drl: 'ĐRL',
        faculty: 'Khoa',
        program: 'Chương trình',
        scholarshipStatus: 'Trạng thái HB',
        credits: 'Tín chỉ'
      };
      return `${fieldLabels[c.field] || c.field} ${c.operator} ${c.value}`;
    });
    
    return descriptions.join(` ${advancedFilter.logic} `);
  };

  // Saved filters (mock data)
  const savedFilters = [
    {
      name: 'ĐRL > 90 AND GPA > 3.2',
      group: {
        id: 'saved-1',
        logic: 'AND' as const,
        conditions: [
          { id: 'c1', field: 'drl', operator: '>', value: 90 },
          { id: 'c2', field: 'gpa', operator: '>', value: 3.2 }
        ]
      }
    },
    {
      name: 'Học bổng đã duyệt',
      group: {
        id: 'saved-2',
        logic: 'AND' as const,
        conditions: [
          { id: 'c1', field: 'scholarshipStatus', operator: '=', value: 'Approved' }
        ]
      }
    }
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-neutral-900 dark:text-neutral-50 mb-2">Sinh viên</h1>
          <p className="text-neutral-500 dark:text-neutral-400">
            Quản lý danh sách sinh viên cần hỗ trợ
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Xuất dữ liệu
          </Button>
          <Button className="gap-2 bg-[#0d47a1] hover:bg-[#0b3d8f]">
            <Plus className="w-4 h-4" />
            Thêm sinh viên
          </Button>
        </div>
      </div>

      {/* Filters bar */}
      <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-4 mb-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <Input
              type="text"
              placeholder="Tìm kiếm theo tên hoặc MSSV..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={facultyFilter} onValueChange={setFacultyFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Khoa" />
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
          <Select value={riskFilter} onValueChange={setRiskFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Mức độ rủi ro" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả mức độ</SelectItem>
              <SelectItem value="Cao">Cao</SelectItem>
              <SelectItem value="Trung bình">Trung bình</SelectItem>
              <SelectItem value="Thấp">Thấp</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Advanced Filter Builder */}
        <AdvancedFilterBuilder
          onApplyFilter={handleApplyAdvancedFilter}
          onClearFilter={handleClearAdvancedFilter}
          savedFilters={savedFilters}
        />

        {/* Bulk Actions Bar */}
        {selectedRows.length > 0 && (
          <div className="mt-4 flex items-center gap-4 p-3 bg-[#e3f2fd] dark:bg-[#0d47a1]/20 rounded-lg">
            <span className="text-neutral-700 dark:text-neutral-300">
              Đã chọn {selectedRows.length} sinh viên
            </span>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowEditDRLDialog(true)}
                    disabled={selectedRows.length === 0}
                    className="gap-2"
                  >
                    <Edit className="w-4 h-4" />
                    Chỉnh sửa ĐRL
                  </Button>
                </TooltipTrigger>
                {selectedRows.length === 0 && (
                  <TooltipContent>
                    <p>Vui lòng chọn ít nhất một sinh viên</p>
                  </TooltipContent>
                )}
              </Tooltip>
            </TooltipProvider>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowScholarshipDialog(true)}
                    disabled={selectedRows.length === 0}
                    className="gap-2"
                  >
                    <Award className="w-4 h-4" />
                    Xét học bổng
                  </Button>
                </TooltipTrigger>
                {selectedRows.length === 0 && (
                  <TooltipContent>
                    <p>Vui lòng chọn ít nhất một sinh viên</p>
                  </TooltipContent>
                )}
              </Tooltip>
            </TooltipProvider>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowPairingDialog(true)}
                    disabled={selectedRows.length === 0}
                    className="gap-2"
                  >
                    Ghép cặp
                  </Button>
                </TooltipTrigger>
                {selectedRows.length === 0 && (
                  <TooltipContent>
                    <p>Vui lòng chọn ít nhất một sinh viên</p>
                  </TooltipContent>
                )}
              </Tooltip>
            </TooltipProvider>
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
                  checked={selectedRows.length === filteredAndSortedStudents.length && filteredAndSortedStudents.length > 0}
                  onCheckedChange={toggleAllRows}
                />
              </TableHead>
              <TableHead 
                className="cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                onClick={() => handleSort('studentId')}
              >
                <div className="flex items-center">
                  MSSV
                  {getSortIcon('studentId')}
                </div>
              </TableHead>
              <TableHead 
                className="cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                onClick={() => handleSort('name')}
              >
                <div className="flex items-center">
                  Họ và tên
                  {getSortIcon('name')}
                </div>
              </TableHead>
              <TableHead>Khoa</TableHead>
              <TableHead>Chương trình</TableHead>
              <TableHead 
                className="cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                onClick={() => handleSort('gpa')}
              >
                <div className="flex items-center">
                  GPA
                  {getSortIcon('gpa')}
                </div>
              </TableHead>
              <TableHead 
                className="cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                onClick={() => handleSort('drl')}
              >
                <div className="flex items-center">
                  ĐRL
                  {getSortIcon('drl')}
                </div>
              </TableHead>
              <TableHead>Trạng thái HB</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAndSortedStudents.map((student) => (
              <TableRow
                key={student.id}
                className="cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-700/50"
                onClick={() => setSelectedStudent(student)}
              >
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <Checkbox
                    checked={selectedRows.includes(student.id)}
                    onCheckedChange={() => toggleRowSelection(student.id)}
                  />
                </TableCell>
                <TableCell>{student.studentId}</TableCell>
                <TableCell>{student.name}</TableCell>
                <TableCell>{student.faculty}</TableCell>
                <TableCell>{student.program || '-'}</TableCell>
                <TableCell>{student.gpa}</TableCell>
                <TableCell>{student.drl}</TableCell>
                <TableCell>
                  <Badge className={getScholarshipStatusColor(student.scholarshipStatus)} variant="secondary">
                    {getScholarshipStatusLabel(student.scholarshipStatus)}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Details drawer */}
      <Sheet open={!!selectedStudent} onOpenChange={() => setSelectedStudent(null)}>
        <SheetContent className="w-[480px] bg-white dark:bg-neutral-800">
          {selectedStudent && (
            <>
              <SheetHeader>
                <SheetTitle>Thông tin sinh viên</SheetTitle>
                <SheetDescription>
                  Chi tiết thông tin và hoạt động của sinh viên
                </SheetDescription>
              </SheetHeader>
              <div className="mt-6 space-y-6">
                <div className="flex items-center gap-4 p-4 bg-neutral-50 dark:bg-neutral-900/50 rounded-xl">
                  <div className="w-16 h-16 bg-[#0d47a1] rounded-full flex items-center justify-center text-white">
                    {selectedStudent.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="text-neutral-900 dark:text-neutral-50">{selectedStudent.name}</h3>
                    <p className="text-neutral-500 dark:text-neutral-400">{selectedStudent.studentId}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-neutral-500 dark:text-neutral-400">Email</label>
                    <p className="text-neutral-900 dark:text-neutral-50">{selectedStudent.email}</p>
                  </div>
                  <div>
                    <label className="text-neutral-500 dark:text-neutral-400">Số điện thoại</label>
                    <p className="text-neutral-900 dark:text-neutral-50">{selectedStudent.phone}</p>
                  </div>
                  <div>
                    <label className="text-neutral-500 dark:text-neutral-400">Chuyên ngành</label>
                    <p className="text-neutral-900 dark:text-neutral-50">{selectedStudent.major}</p>
                  </div>
                  <div>
                    <label className="text-neutral-500 dark:text-neutral-400">Khoa</label>
                    <p className="text-neutral-900 dark:text-neutral-50">{selectedStudent.faculty}</p>
                  </div>
                  <div>
                    <label className="text-neutral-500 dark:text-neutral-400">GPA</label>
                    <p className="text-neutral-900 dark:text-neutral-50">{selectedStudent.gpa}</p>
                  </div>
                  <div>
                    <label className="text-neutral-500 dark:text-neutral-400">Mức độ rủi ro</label>
                    <Badge className={getRiskColor(selectedStudent.risk)} variant="secondary">
                      {selectedStudent.risk}
                    </Badge>
                  </div>
                  <div>
                    <label className="text-neutral-500 dark:text-neutral-400">Môn cần hỗ trợ</label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {selectedStudent.coursesNeedHelp.map((course) => (
                        <Badge key={course} variant="outline">{course}</Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-neutral-500 dark:text-neutral-400">Tutor được ghép</label>
                    <p className="text-neutral-900 dark:text-neutral-50">{selectedStudent.assignedTutor || 'Chưa có'}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button 
                    className="flex-1 bg-[#0d47a1] hover:bg-[#0b3d8f]"
                    onClick={() => onNavigate('sessions')}
                  >
                    Đặt lịch
                  </Button>
                  <Button variant="outline" className="flex-1">Gửi tin nhắn</Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      {/* Bulk Pairing Dialog */}
      <BulkPairingDialog
        open={showPairingDialog}
        onOpenChange={setShowPairingDialog}
        selectedStudents={selectedStudentsData}
        onComplete={handlePairingComplete}
      />

      {/* Bulk Edit DRL Dialog */}
      <BulkEditDRLDialog
        open={showEditDRLDialog}
        onOpenChange={setShowEditDRLDialog}
        selectedStudents={selectedStudentsData}
        onComplete={handleDRLEditComplete}
      />

      {/* Scholarship Review Dialog */}
      <ScholarshipReviewDialog
        open={showScholarshipDialog}
        onOpenChange={setShowScholarshipDialog}
        selectedStudents={selectedStudentsData}
        filterCriteria={getFilterDescription()}
        onComplete={handleScholarshipComplete}
      />
    </div>
  );
}
