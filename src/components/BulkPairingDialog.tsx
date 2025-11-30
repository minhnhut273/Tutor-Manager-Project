import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card } from './ui/card';
import { Calendar } from './ui/calendar';
import { toast } from 'sonner@2.0.3';
import { 
  ChevronLeft, 
  ChevronRight, 
  Check, 
  Star, 
  Search, 
  Filter,
  AlertCircle,
  CheckCircle,
  XCircle,
  Clock,
  Users,
  Calendar as CalendarIcon
} from 'lucide-react';
import { Student, Tutor, mockTutors, TimeSlot } from '../lib/mock-data';
import { Alert, AlertDescription } from './ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface BulkPairingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedStudents: Student[];
  onComplete: () => void;
}

interface AssignmentResult {
  studentId: string;
  studentName: string;
  status: 'assigned' | 'conflict' | 'skipped';
  slot?: {
    date: string;
    time: string;
  };
  reason?: string;
}

// Mock time slots for the selected tutor
const generateMockSlots = (tutorId: string, date: Date): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  const dateStr = date.toISOString().split('T')[0];
  
  const times = [
    { start: '08:00', end: '09:30' },
    { start: '09:30', end: '11:00' },
    { start: '13:00', end: '14:30' },
    { start: '14:30', end: '16:00' },
    { start: '16:00', end: '17:30' },
  ];
  
  times.forEach((time, idx) => {
    slots.push({
      id: `slot-${tutorId}-${dateStr}-${idx}`,
      tutorId,
      tutorName: mockTutors.find(t => t.id === tutorId)?.name || '',
      date: dateStr,
      startTime: time.start,
      endTime: time.end,
      isBooked: Math.random() > 0.7, // 30% chance of being booked
      location: 'Phòng H1-301'
    });
  });
  
  return slots;
};

export function BulkPairingDialog({ 
  open, 
  onOpenChange, 
  selectedStudents,
  onComplete 
}: BulkPairingDialogProps) {
  const [currentStep, setCurrentStep] = React.useState(1);
  const [selectedTutor, setSelectedTutor] = React.useState<Tutor | null>(null);
  const [selectedSlot, setSelectedSlot] = React.useState<TimeSlot | null>(null);
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(new Date());
  const [autoAssign, setAutoAssign] = React.useState(false);
  const [assignmentResults, setAssignmentResults] = React.useState<AssignmentResult[]>([]);
  const [isProcessing, setIsProcessing] = React.useState(false);
  
  // Step 1 filters
  const [tutorSearch, setTutorSearch] = React.useState('');
  const [tutorFacultyFilter, setTutorFacultyFilter] = React.useState('all');
  const [tutorWorkloadFilter, setTutorWorkloadFilter] = React.useState('all');
  
  // Available slots for selected tutor and date
  const availableSlots = React.useMemo(() => {
    if (!selectedTutor || !selectedDate) return [];
    return generateMockSlots(selectedTutor.id, selectedDate).filter(slot => !slot.isBooked);
  }, [selectedTutor, selectedDate]);
  
  // Filtered tutors
  const filteredTutors = React.useMemo(() => {
    return mockTutors.filter(tutor => {
      const matchesSearch = tutor.name.toLowerCase().includes(tutorSearch.toLowerCase());
      const matchesFaculty = tutorFacultyFilter === 'all' || tutor.faculty === tutorFacultyFilter;
      const matchesWorkload = tutorWorkloadFilter === 'all' || tutor.workload === tutorWorkloadFilter;
      return matchesSearch && matchesFaculty && matchesWorkload;
    });
  }, [tutorSearch, tutorFacultyFilter, tutorWorkloadFilter]);
  
  const handleClose = () => {
    setCurrentStep(1);
    setSelectedTutor(null);
    setSelectedSlot(null);
    setAutoAssign(false);
    setAssignmentResults([]);
    setTutorSearch('');
    setTutorFacultyFilter('all');
    setTutorWorkloadFilter('all');
    onOpenChange(false);
  };
  
  const handleNextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };
  
  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };
  
  const handleConfirmAssignment = async () => {
    if (!selectedTutor) return;
    
    setIsProcessing(true);
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const results: AssignmentResult[] = [];
    
    if (autoAssign) {
      // Auto-assign: distribute students across available slots
      selectedStudents.forEach((student, index) => {
        if (index < availableSlots.length) {
          const slot = availableSlots[index];
          results.push({
            studentId: student.id,
            studentName: student.name,
            status: 'assigned',
            slot: {
              date: slot.date,
              time: `${slot.startTime} - ${slot.endTime}`
            }
          });
        } else {
          results.push({
            studentId: student.id,
            studentName: student.name,
            status: 'skipped',
            reason: 'Không đủ slot trống'
          });
        }
      });
    } else {
      // Manual assign: all students to the same slot
      selectedStudents.forEach((student, index) => {
        if (selectedSlot) {
          // Simulate some conflicts (10% chance)
          if (Math.random() > 0.9) {
            results.push({
              studentId: student.id,
              studentName: student.name,
              status: 'conflict',
              reason: 'Trùng lịch với buổi học khác'
            });
          } else {
            results.push({
              studentId: student.id,
              studentName: student.name,
              status: 'assigned',
              slot: {
                date: selectedSlot.date,
                time: `${selectedSlot.startTime} - ${selectedSlot.endTime}`
              }
            });
          }
        }
      });
    }
    
    setAssignmentResults(results);
    setIsProcessing(false);
    
    // Show toast notification
    const assignedCount = results.filter(r => r.status === 'assigned').length;
    const conflictCount = results.filter(r => r.status === 'conflict').length;
    const skippedCount = results.filter(r => r.status === 'skipped').length;
    
    toast.success(
      `Đã phân công ${assignedCount}/${selectedStudents.length} sinh viên thành công` +
      (conflictCount > 0 ? `. ${conflictCount} xung đột` : '') +
      (skippedCount > 0 ? `. ${skippedCount} bị bỏ qua` : ''),
      {
        duration: 5000,
        action: {
          label: 'Hoàn tác',
          onClick: () => {
            toast.info('Đã hoàn tác phân công');
          }
        }
      }
    );
  };
  
  const handleComplete = () => {
    onComplete();
    handleClose();
  };
  
  const getWorkloadColor = (workload: string) => {
    switch (workload) {
      case 'Cao': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      case 'Trung bình': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'Thấp': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      default: return 'bg-neutral-100 text-neutral-700';
    }
  };
  
  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Ghép cặp sinh viên - Tutor</DialogTitle>
          <DialogDescription>
            Phân công {selectedStudents.length} sinh viên cho tutor
          </DialogDescription>
        </DialogHeader>
        
        {/* Stepper */}
        <div className="flex items-center justify-center gap-4 py-6">
          {[1, 2, 3].map((step) => (
            <React.Fragment key={step}>
              <div className="flex items-center gap-2">
                <div className={`
                  w-10 h-10 rounded-full flex items-center justify-center
                  ${currentStep >= step 
                    ? 'bg-[#0d47a1] text-white' 
                    : 'bg-neutral-200 text-neutral-500 dark:bg-neutral-700 dark:text-neutral-400'
                  }
                `}>
                  {step}
                </div>
                <span className={`
                  ${currentStep >= step 
                    ? 'text-neutral-900 dark:text-neutral-50' 
                    : 'text-neutral-500 dark:text-neutral-400'
                  }
                `}>
                  {step === 1 && 'Chọn Tutor'}
                  {step === 2 && 'Chọn lịch'}
                  {step === 3 && 'Xác nhận'}
                </span>
              </div>
              {step < 3 && (
                <ChevronRight className={`
                  w-5 h-5
                  ${currentStep > step 
                    ? 'text-[#0d47a1]' 
                    : 'text-neutral-300 dark:text-neutral-600'
                  }
                `} />
              )}
            </React.Fragment>
          ))}
        </div>
        
        {/* Step 1: Select Tutor */}
        {currentStep === 1 && (
          <div className="space-y-4">
            {/* Filters */}
            <div className="flex items-center gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <Input
                  placeholder="Tìm kiếm tutor..."
                  value={tutorSearch}
                  onChange={(e) => setTutorSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={tutorFacultyFilter} onValueChange={setTutorFacultyFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Khoa" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả khoa</SelectItem>
                  <SelectItem value="Khoa KHMT">Khoa KHMT</SelectItem>
                  <SelectItem value="Khoa Điện-Điện tử">Khoa Điện-Điện tử</SelectItem>
                  <SelectItem value="Khoa Cơ khí">Khoa Cơ khí</SelectItem>
                </SelectContent>
              </Select>
              <Select value={tutorWorkloadFilter} onValueChange={setTutorWorkloadFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Tải công việc" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả</SelectItem>
                  <SelectItem value="Thấp">Thấp</SelectItem>
                  <SelectItem value="Trung bình">Trung bình</SelectItem>
                  <SelectItem value="Cao">Cao</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {/* Tutor List */}
            <div className="grid grid-cols-1 gap-3 max-h-[400px] overflow-y-auto pr-2">
              {filteredTutors.map((tutor) => (
                <Card
                  key={tutor.id}
                  className={`
                    p-4 cursor-pointer transition-all hover:shadow-md
                    ${selectedTutor?.id === tutor.id 
                      ? 'border-[#0d47a1] bg-[#e3f2fd] dark:bg-[#0d47a1]/20' 
                      : 'border-neutral-200 dark:border-neutral-700'
                    }
                  `}
                  onClick={() => setSelectedTutor(tutor)}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#0d47a1] flex items-center justify-center text-white flex-shrink-0">
                      {tutor.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="text-neutral-900 dark:text-neutral-50">{tutor.name}</h4>
                          <p className="text-neutral-500 dark:text-neutral-400">{tutor.department}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                          <span className="text-neutral-700 dark:text-neutral-300">{tutor.rating}</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        <Badge variant="outline" className="gap-1">
                          <Users className="w-3 h-3" />
                          {tutor.totalSessions} buổi
                        </Badge>
                        <Badge className={getWorkloadColor(tutor.workload)} variant="secondary">
                          {tutor.workload}
                        </Badge>
                        {tutor.expertise.slice(0, 2).map(exp => (
                          <Badge key={exp} variant="outline">{exp}</Badge>
                        ))}
                      </div>
                    </div>
                    {selectedTutor?.id === tutor.id && (
                      <Check className="w-5 h-5 text-[#0d47a1] flex-shrink-0" />
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
        
        {/* Step 2: Select Date/Time */}
        {currentStep === 2 && selectedTutor && (
          <div className="space-y-4">
            <Alert>
              <Users className="h-4 w-4" />
              <AlertDescription>
                Đã chọn tutor: <strong>{selectedTutor.name}</strong> cho {selectedStudents.length} sinh viên
              </AlertDescription>
            </Alert>
            
            <Tabs defaultValue="manual" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="manual" onClick={() => setAutoAssign(false)}>
                  Chọn thủ công
                </TabsTrigger>
                <TabsTrigger value="auto" onClick={() => setAutoAssign(true)}>
                  Phân bổ tự động
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="manual" className="space-y-4">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="mb-3 text-neutral-700 dark:text-neutral-300">Chọn ngày</h4>
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={(date) => date < new Date()}
                      className="rounded-md border"
                    />
                  </div>
                  
                  <div>
                    <h4 className="mb-3 text-neutral-700 dark:text-neutral-300">
                      Slot trống ({availableSlots.length})
                    </h4>
                    <div className="space-y-2 max-h-[320px] overflow-y-auto pr-2">
                      {availableSlots.length === 0 ? (
                        <Alert>
                          <AlertCircle className="h-4 w-4" />
                          <AlertDescription>
                            Không có slot trống trong ngày này
                          </AlertDescription>
                        </Alert>
                      ) : (
                        availableSlots.map((slot) => (
                          <Card
                            key={slot.id}
                            className={`
                              p-3 cursor-pointer transition-all
                              ${selectedSlot?.id === slot.id
                                ? 'border-[#0d47a1] bg-[#e3f2fd] dark:bg-[#0d47a1]/20'
                                : 'border-neutral-200 dark:border-neutral-700 hover:border-[#0d47a1]/50'
                              }
                            `}
                            onClick={() => setSelectedSlot(slot)}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-neutral-500" />
                                <span className="text-neutral-900 dark:text-neutral-50">
                                  {slot.startTime} - {slot.endTime}
                                </span>
                              </div>
                              {selectedSlot?.id === slot.id && (
                                <Check className="w-4 h-4 text-[#0d47a1]" />
                              )}
                            </div>
                            <p className="text-neutral-500 dark:text-neutral-400 mt-1">
                              {slot.location}
                            </p>
                          </Card>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="auto" className="space-y-4">
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Hệ thống sẽ tự động phân bổ {selectedStudents.length} sinh viên vào các slot trống 
                    có sẵn của tutor theo thứ tự thời gian. Các sinh viên vượt quá số slot sẽ được 
                    đánh dấu là "Bị bỏ qua".
                  </AlertDescription>
                </Alert>
                
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="mb-3 text-neutral-700 dark:text-neutral-300">Chọn ngày bắt đầu</h4>
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={(date) => date < new Date()}
                      className="rounded-md border"
                    />
                  </div>
                  
                  <div>
                    <h4 className="mb-3 text-neutral-700 dark:text-neutral-300">
                      Thông tin phân bổ
                    </h4>
                    <Card className="p-4 space-y-3">
                      <div className="flex justify-between">
                        <span className="text-neutral-500 dark:text-neutral-400">Sinh viên cần phân công:</span>
                        <span className="text-neutral-900 dark:text-neutral-50">{selectedStudents.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-500 dark:text-neutral-400">Slot trống khả dụng:</span>
                        <span className="text-neutral-900 dark:text-neutral-50">{availableSlots.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-500 dark:text-neutral-400">Sẽ được phân công:</span>
                        <span className="text-green-600 dark:text-green-400">
                          {Math.min(selectedStudents.length, availableSlots.length)}
                        </span>
                      </div>
                      {selectedStudents.length > availableSlots.length && (
                        <div className="flex justify-between">
                          <span className="text-neutral-500 dark:text-neutral-400">Sẽ bị bỏ qua:</span>
                          <span className="text-orange-600 dark:text-orange-400">
                            {selectedStudents.length - availableSlots.length}
                          </span>
                        </div>
                      )}
                    </Card>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        )}
        
        {/* Step 3: Review and Confirm */}
        {currentStep === 3 && (
          <div className="space-y-4">
            {assignmentResults.length === 0 ? (
              // Before confirmation
              <div className="space-y-4">
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Vui lòng kiểm tra thông tin trước khi xác nhận phân công
                  </AlertDescription>
                </Alert>
                
                <Card className="p-4 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-neutral-500 dark:text-neutral-400">Tutor</label>
                      <p className="text-neutral-900 dark:text-neutral-50">{selectedTutor?.name}</p>
                    </div>
                    <div>
                      <label className="text-neutral-500 dark:text-neutral-400">Số sinh viên</label>
                      <p className="text-neutral-900 dark:text-neutral-50">{selectedStudents.length}</p>
                    </div>
                    <div>
                      <label className="text-neutral-500 dark:text-neutral-400">Chiến lược</label>
                      <p className="text-neutral-900 dark:text-neutral-50">
                        {autoAssign ? 'Phân bổ tự động' : 'Chọn thủ công'}
                      </p>
                    </div>
                    <div>
                      <label className="text-neutral-500 dark:text-neutral-400">Lịch</label>
                      <p className="text-neutral-900 dark:text-neutral-50">
                        {autoAssign 
                          ? `Từ ${selectedDate?.toLocaleDateString('vi-VN')}`
                          : `${selectedDate?.toLocaleDateString('vi-VN')} - ${selectedSlot?.startTime}`
                        }
                      </p>
                    </div>
                  </div>
                </Card>
                
                <div>
                  <h4 className="mb-3 text-neutral-700 dark:text-neutral-300">
                    Danh sách sinh viên ({selectedStudents.length})
                  </h4>
                  <div className="border border-neutral-200 dark:border-neutral-700 rounded-lg max-h-[200px] overflow-y-auto">
                    {selectedStudents.map((student) => (
                      <div 
                        key={student.id}
                        className="flex items-center justify-between p-3 border-b border-neutral-200 dark:border-neutral-700 last:border-0"
                      >
                        <div>
                          <p className="text-neutral-900 dark:text-neutral-50">{student.name}</p>
                          <p className="text-neutral-500 dark:text-neutral-400">{student.studentId}</p>
                        </div>
                        <Badge variant="outline">{student.major}</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              // After confirmation - show results
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <Card className="p-4 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
                      <div>
                        <p className="text-green-900 dark:text-green-300">Thành công</p>
                        <p className="text-green-700 dark:text-green-400">
                          {assignmentResults.filter(r => r.status === 'assigned').length}
                        </p>
                      </div>
                    </div>
                  </Card>
                  
                  <Card className="p-4 bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800">
                    <div className="flex items-center gap-3">
                      <AlertCircle className="w-8 h-8 text-orange-600 dark:text-orange-400" />
                      <div>
                        <p className="text-orange-900 dark:text-orange-300">Xung đột</p>
                        <p className="text-orange-700 dark:text-orange-400">
                          {assignmentResults.filter(r => r.status === 'conflict').length}
                        </p>
                      </div>
                    </div>
                  </Card>
                  
                  <Card className="p-4 bg-neutral-50 dark:bg-neutral-900/50 border-neutral-200 dark:border-neutral-700">
                    <div className="flex items-center gap-3">
                      <XCircle className="w-8 h-8 text-neutral-600 dark:text-neutral-400" />
                      <div>
                        <p className="text-neutral-900 dark:text-neutral-300">Bỏ qua</p>
                        <p className="text-neutral-700 dark:text-neutral-400">
                          {assignmentResults.filter(r => r.status === 'skipped').length}
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>
                
                <div>
                  <h4 className="mb-3 text-neutral-700 dark:text-neutral-300">Chi tiết kết quả</h4>
                  <div className="border border-neutral-200 dark:border-neutral-700 rounded-lg max-h-[300px] overflow-y-auto">
                    {assignmentResults.map((result) => (
                      <div
                        key={result.studentId}
                        className="flex items-start justify-between p-3 border-b border-neutral-200 dark:border-neutral-700 last:border-0"
                      >
                        <div className="flex items-start gap-3 flex-1">
                          {result.status === 'assigned' && <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />}
                          {result.status === 'conflict' && <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />}
                          {result.status === 'skipped' && <XCircle className="w-5 h-5 text-neutral-600 mt-0.5" />}
                          
                          <div className="flex-1">
                            <p className="text-neutral-900 dark:text-neutral-50">{result.studentName}</p>
                            {result.slot && (
                              <p className="text-neutral-500 dark:text-neutral-400">
                                {result.slot.date} - {result.slot.time}
                              </p>
                            )}
                            {result.reason && (
                              <p className="text-orange-600 dark:text-orange-400">
                                {result.reason}
                              </p>
                            )}
                          </div>
                        </div>
                        
                        <Badge 
                          variant={result.status === 'assigned' ? 'default' : 'outline'}
                          className={
                            result.status === 'assigned' 
                              ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                              : result.status === 'conflict'
                              ? 'border-orange-600 text-orange-600'
                              : ''
                          }
                        >
                          {result.status === 'assigned' && 'Đã phân công'}
                          {result.status === 'conflict' && 'Xung đột'}
                          {result.status === 'skipped' && 'Bỏ qua'}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        
        <DialogFooter className="flex items-center justify-between sm:justify-between">
          <div>
            {currentStep > 1 && assignmentResults.length === 0 && (
              <Button variant="outline" onClick={handlePreviousStep}>
                <ChevronLeft className="w-4 h-4 mr-1" />
                Quay lại
              </Button>
            )}
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleClose}>
              {assignmentResults.length > 0 ? 'Đóng' : 'Hủy'}
            </Button>
            
            {currentStep === 1 && (
              <Button 
                onClick={handleNextStep}
                disabled={!selectedTutor}
                className="bg-[#0d47a1] hover:bg-[#0b3d8f]"
              >
                Tiếp theo
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            )}
            
            {currentStep === 2 && (
              <Button 
                onClick={handleNextStep}
                disabled={!autoAssign && !selectedSlot}
                className="bg-[#0d47a1] hover:bg-[#0b3d8f]"
              >
                Tiếp theo
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            )}
            
            {currentStep === 3 && assignmentResults.length === 0 && (
              <Button 
                onClick={handleConfirmAssignment}
                disabled={isProcessing}
                className="bg-[#0d47a1] hover:bg-[#0b3d8f]"
              >
                {isProcessing ? 'Đang xử lý...' : 'Xác nhận phân công'}
              </Button>
            )}
            
            {currentStep === 3 && assignmentResults.length > 0 && (
              <Button 
                onClick={handleComplete}
                className="bg-[#0d47a1] hover:bg-[#0b3d8f]"
              >
                Hoàn tất
              </Button>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
