import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { toast } from 'sonner@2.0.3';
import { 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Users,
  FileText,
  Download
} from 'lucide-react';
import { Student } from '../lib/mock-data';
import { Card } from './ui/card';
import { Checkbox } from './ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface ScholarshipReviewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedStudents: Student[];
  filterCriteria?: string; // Description of applied filters
  onComplete: (updatedStudents: Student[]) => void;
}

interface ScholarshipCriteria {
  minGPA: number;
  minDRL: number;
  minCredits: number;
  priorityFaculties: string[];
  priorityPrograms: string[];
  requiresDocuments: boolean;
  managerNotes: string;
}

interface StudentEligibility {
  student: Student;
  status: 'Eligible' | 'Borderline' | 'Ineligible';
  reasons: string[];
  decision?: 'Approved' | 'Rejected';
  decisionNotes?: string;
}

export function ScholarshipReviewDialog({
  open,
  onOpenChange,
  selectedStudents,
  filterCriteria,
  onComplete
}: ScholarshipReviewDialogProps) {
  const [currentStep, setCurrentStep] = React.useState(1);
  const [criteria, setCriteria] = React.useState<ScholarshipCriteria>({
    minGPA: 3.2,
    minDRL: 90,
    minCredits: 100,
    priorityFaculties: [],
    priorityPrograms: [],
    requiresDocuments: true,
    managerNotes: ''
  });
  const [eligibilityResults, setEligibilityResults] = React.useState<StudentEligibility[]>([]);
  const [finalResults, setFinalResults] = React.useState<StudentEligibility[]>([]);
  const [isProcessing, setIsProcessing] = React.useState(false);
  
  const handleClose = () => {
    setCurrentStep(1);
    setCriteria({
      minGPA: 3.2,
      minDRL: 90,
      minCredits: 100,
      priorityFaculties: [],
      priorityPrograms: [],
      requiresDocuments: true,
      managerNotes: ''
    });
    setEligibilityResults([]);
    setFinalResults([]);
    onOpenChange(false);
  };
  
  const evaluateEligibility = (student: Student): { status: StudentEligibility['status']; reasons: string[] } => {
    const reasons: string[] = [];
    let eligibleCount = 0;
    let totalChecks = 3;
    
    // Check GPA
    if (student.gpa >= criteria.minGPA) {
      eligibleCount++;
    } else {
      reasons.push(`GPA (${student.gpa}) < ${criteria.minGPA}`);
    }
    
    // Check DRL
    if (student.drl >= criteria.minDRL) {
      eligibleCount++;
    } else {
      reasons.push(`ĐRL (${student.drl}) < ${criteria.minDRL}`);
    }
    
    // Check Credits
    const studentCredits = student.credits || 0;
    if (studentCredits >= criteria.minCredits) {
      eligibleCount++;
    } else {
      reasons.push(`Tín chỉ (${studentCredits}) < ${criteria.minCredits}`);
    }
    
    // Priority checks (positive factors)
    if (criteria.priorityFaculties.length > 0 && criteria.priorityFaculties.includes(student.faculty)) {
      reasons.push(`✓ Khoa ưu tiên: ${student.faculty}`);
    }
    
    if (criteria.priorityPrograms.length > 0 && criteria.priorityPrograms.includes(student.program || '')) {
      reasons.push(`✓ Chương trình ưu tiên: ${student.program}`);
    }
    
    // Determine status
    if (eligibleCount === totalChecks) {
      return { status: 'Eligible', reasons: reasons.length > 0 ? reasons : ['Đáp ứng đầy đủ tiêu chí'] };
    } else if (eligibleCount >= totalChecks - 1) {
      return { status: 'Borderline', reasons };
    } else {
      return { status: 'Ineligible', reasons };
    }
  };
  
  const handleNextStep = () => {
    if (currentStep === 1) {
      // Move to step 2
      setCurrentStep(2);
    } else if (currentStep === 2) {
      // Evaluate eligibility and move to step 3
      const results: StudentEligibility[] = selectedStudents.map(student => {
        const { status, reasons } = evaluateEligibility(student);
        return {
          student,
          status,
          reasons,
          decision: status === 'Eligible' ? 'Approved' : undefined
        };
      });
      setEligibilityResults(results);
      setCurrentStep(3);
    }
  };
  
  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };
  
  const updateDecision = (studentId: string, decision: 'Approved' | 'Rejected', notes?: string) => {
    setEligibilityResults(prev =>
      prev.map(result =>
        result.student.id === studentId
          ? { ...result, decision, decisionNotes: notes }
          : result
      )
    );
  };
  
  const handleBulkApprove = () => {
    setEligibilityResults(prev =>
      prev.map(result =>
        result.status === 'Eligible'
          ? { ...result, decision: 'Approved' }
          : result
      )
    );
    toast.success('Đã duyệt tất cả sinh viên đủ điều kiện');
  };
  
  const handleBulkReject = () => {
    setEligibilityResults(prev =>
      prev.map(result =>
        !result.decision
          ? { ...result, decision: 'Rejected', decisionNotes: 'Không đáp ứng tiêu chí' }
          : result
      )
    );
    toast.info('Đã từ chối các sinh viên chưa xét');
  };
  
  const handleConfirmReview = async () => {
    // Validate that all students have decisions
    const undecided = eligibilityResults.filter(r => !r.decision);
    if (undecided.length > 0) {
      toast.error(`Còn ${undecided.length} sinh viên chưa được xét duyệt`);
      return;
    }
    
    // Validate rejection reasons
    const rejectedWithoutNotes = eligibilityResults.filter(
      r => r.decision === 'Rejected' && (!r.decisionNotes || r.decisionNotes.length < 5)
    );
    if (rejectedWithoutNotes.length > 0) {
      toast.error('Vui lòng nhập ghi chú (≥5 ký tự) cho tất cả sinh viên bị từ chối');
      return;
    }
    
    setIsProcessing(true);
    
    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Update students with scholarship status
    const updatedStudents = selectedStudents.map(student => {
      const result = eligibilityResults.find(r => r.student.id === student.id);
      if (!result) return student;
      
      const newStatus = result.decision === 'Approved' ? 'Approved' : 
                       result.decision === 'Rejected' ? 'Rejected' : 
                       student.scholarshipStatus;
      
      return {
        ...student,
        scholarshipStatus: newStatus as Student['scholarshipStatus']
      };
    });
    
    setFinalResults(eligibilityResults);
    setIsProcessing(false);
    
    // Show toast
    const approvedCount = eligibilityResults.filter(r => r.decision === 'Approved').length;
    const rejectedCount = eligibilityResults.filter(r => r.decision === 'Rejected').length;
    
    toast.success(
      `Đã xét học bổng: ${approvedCount} duyệt, ${rejectedCount} từ chối`,
      {
        duration: 5000,
        action: {
          label: 'Xuất báo cáo',
          onClick: () => {
            toast.info('Đang chuẩn bị file xuất...');
          }
        }
      }
    );
    
    onComplete(updatedStudents);
  };
  
  const getStatusColor = (status: StudentEligibility['status']) => {
    switch (status) {
      case 'Eligible':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'Borderline':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'Ineligible':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
    }
  };
  
  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Xét học bổng</DialogTitle>
          <DialogDescription>
            Quy trình xét duyệt học bổng cho {selectedStudents.length} sinh viên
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
                  {step === 1 && 'Chọn đối tượng'}
                  {step === 2 && 'Tiêu chí'}
                  {step === 3 && 'Duyệt'}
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
        
        {/* Step 1: Select Students */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <Alert>
              <Users className="h-4 w-4" />
              <AlertDescription>
                {filterCriteria 
                  ? `Đã chọn ${selectedStudents.length} sinh viên từ bộ lọc: ${filterCriteria}`
                  : `Đã chọn ${selectedStudents.length} sinh viên`
                }
              </AlertDescription>
            </Alert>
            
            <div className="border border-neutral-200 dark:border-neutral-700 rounded-lg max-h-96 overflow-y-auto">
              <table className="w-full">
                <thead className="bg-neutral-50 dark:bg-neutral-900/50 sticky top-0">
                  <tr>
                    <th className="p-3 text-left">MSSV</th>
                    <th className="p-3 text-left">Họ tên</th>
                    <th className="p-3 text-left">Khoa</th>
                    <th className="p-3 text-left">GPA</th>
                    <th className="p-3 text-left">ĐRL</th>
                    <th className="p-3 text-left">Tín chỉ</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedStudents.map(student => (
                    <tr 
                      key={student.id}
                      className="border-b border-neutral-200 dark:border-neutral-700 last:border-0"
                    >
                      <td className="p-3">{student.studentId}</td>
                      <td className="p-3">{student.name}</td>
                      <td className="p-3">{student.faculty}</td>
                      <td className="p-3">{student.gpa}</td>
                      <td className="p-3">{student.drl}</td>
                      <td className="p-3">{student.credits || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        
        {/* Step 2: Criteria & Documents */}
        {currentStep === 2 && (
          <div className="space-y-4">
            <Card className="p-4 space-y-4">
              <h4 className="text-neutral-900 dark:text-neutral-50">Tiêu chí học bổng</h4>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="minGPA">GPA tối thiểu</Label>
                  <Input
                    id="minGPA"
                    type="number"
                    step="0.1"
                    min="0"
                    max="4"
                    value={criteria.minGPA}
                    onChange={(e) => setCriteria(prev => ({ ...prev, minGPA: parseFloat(e.target.value) || 0 }))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="minDRL">ĐRL tối thiểu</Label>
                  <Input
                    id="minDRL"
                    type="number"
                    min="0"
                    max="100"
                    value={criteria.minDRL}
                    onChange={(e) => setCriteria(prev => ({ ...prev, minDRL: parseInt(e.target.value) || 0 }))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="minCredits">Tín chỉ tối thiểu</Label>
                  <Input
                    id="minCredits"
                    type="number"
                    min="0"
                    value={criteria.minCredits}
                    onChange={(e) => setCriteria(prev => ({ ...prev, minCredits: parseInt(e.target.value) || 0 }))}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Khoa ưu tiên (tùy chọn)</Label>
                <div className="flex flex-wrap gap-2">
                  {['Khoa KHMT', 'Khoa Điện-Điện tử', 'Khoa Cơ khí', 'Khoa Hóa'].map(faculty => (
                    <label key={faculty} className="flex items-center gap-2 cursor-pointer">
                      <Checkbox
                        checked={criteria.priorityFaculties.includes(faculty)}
                        onCheckedChange={(checked) => {
                          setCriteria(prev => ({
                            ...prev,
                            priorityFaculties: checked
                              ? [...prev.priorityFaculties, faculty]
                              : prev.priorityFaculties.filter(f => f !== faculty)
                          }));
                        }}
                      />
                      <span className="text-neutral-700 dark:text-neutral-300">{faculty}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Chương trình ưu tiên (tùy chọn)</Label>
                <div className="flex gap-2">
                  {['Chính quy', 'Chất lượng cao'].map(program => (
                    <label key={program} className="flex items-center gap-2 cursor-pointer">
                      <Checkbox
                        checked={criteria.priorityPrograms.includes(program)}
                        onCheckedChange={(checked) => {
                          setCriteria(prev => ({
                            ...prev,
                            priorityPrograms: checked
                              ? [...prev.priorityPrograms, program]
                              : prev.priorityPrograms.filter(p => p !== program)
                          }));
                        }}
                      />
                      <span className="text-neutral-700 dark:text-neutral-300">{program}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="managerNotes">Ghi chú của quản lý</Label>
                <Textarea
                  id="managerNotes"
                  value={criteria.managerNotes}
                  onChange={(e) => setCriteria(prev => ({ ...prev, managerNotes: e.target.value }))}
                  placeholder="Ghi chú thêm về đợt xét học bổng này..."
                  rows={3}
                />
              </div>
              
              <div className="flex items-center gap-2">
                <Checkbox
                  id="requiresDocuments"
                  checked={criteria.requiresDocuments}
                  onCheckedChange={(checked) => 
                    setCriteria(prev => ({ ...prev, requiresDocuments: checked as boolean }))
                  }
                />
                <Label htmlFor="requiresDocuments" className="cursor-pointer">
                  Yêu cầu minh chứng hồ sơ (mock)
                </Label>
              </div>
            </Card>
            
            <Alert>
              <FileText className="h-4 w-4" />
              <AlertDescription>
                Tiêu chí sẽ được áp dụng để đánh giá tự động tính đủ điều kiện của sinh viên ở bước tiếp theo
              </AlertDescription>
            </Alert>
          </div>
        )}
        
        {/* Step 3: Review & Approve */}
        {currentStep === 3 && finalResults.length === 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Badge variant="secondary" className={getStatusColor('Eligible')}>
                  Đủ điều kiện: {eligibilityResults.filter(r => r.status === 'Eligible').length}
                </Badge>
                <Badge variant="secondary" className={getStatusColor('Borderline')}>
                  Biên giới: {eligibilityResults.filter(r => r.status === 'Borderline').length}
                </Badge>
                <Badge variant="secondary" className={getStatusColor('Ineligible')}>
                  Không đủ: {eligibilityResults.filter(r => r.status === 'Ineligible').length}
                </Badge>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleBulkApprove}>
                  Duyệt tất cả đủ điều kiện
                </Button>
                <Button variant="outline" size="sm" onClick={handleBulkReject}>
                  Từ chối phần còn lại
                </Button>
              </div>
            </div>
            
            <div className="border border-neutral-200 dark:border-neutral-700 rounded-lg max-h-96 overflow-y-auto">
              {eligibilityResults.map((result) => (
                <div
                  key={result.student.id}
                  className="p-4 border-b border-neutral-200 dark:border-neutral-700 last:border-0"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-neutral-900 dark:text-neutral-50">{result.student.name}</h4>
                        <Badge variant="secondary" className={getStatusColor(result.status)}>
                          {result.status === 'Eligible' && 'Đủ điều kiện'}
                          {result.status === 'Borderline' && 'Biên giới'}
                          {result.status === 'Ineligible' && 'Không đủ'}
                        </Badge>
                        {result.decision && (
                          <Badge 
                            variant={result.decision === 'Approved' ? 'default' : 'destructive'}
                            className={
                              result.decision === 'Approved'
                                ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                : ''
                            }
                          >
                            {result.decision === 'Approved' ? 'Đã duyệt' : 'Từ chối'}
                          </Badge>
                        )}
                      </div>
                      <p className="text-neutral-500 dark:text-neutral-400 mb-2">
                        {result.student.studentId} • {result.student.faculty}
                      </p>
                      <div className="flex gap-2 mb-2">
                        <Badge variant="outline">GPA: {result.student.gpa}</Badge>
                        <Badge variant="outline">ĐRL: {result.student.drl}</Badge>
                        <Badge variant="outline">TC: {result.student.credits}</Badge>
                      </div>
                      <ul className="list-disc list-inside text-neutral-600 dark:text-neutral-400 space-y-1">
                        {result.reasons.map((reason, idx) => (
                          <li key={idx} className={reason.startsWith('✓') ? 'text-green-600 dark:text-green-400' : ''}>
                            {reason}
                          </li>
                        ))}
                      </ul>
                      {result.decisionNotes && (
                        <p className="mt-2 text-neutral-600 dark:text-neutral-400 italic">
                          Ghi chú: {result.decisionNotes}
                        </p>
                      )}
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      <Button
                        size="sm"
                        variant={result.decision === 'Approved' ? 'default' : 'outline'}
                        onClick={() => updateDecision(result.student.id, 'Approved')}
                        className={
                          result.decision === 'Approved'
                            ? 'bg-green-600 hover:bg-green-700'
                            : ''
                        }
                      >
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Duyệt
                      </Button>
                      <Button
                        size="sm"
                        variant={result.decision === 'Rejected' ? 'destructive' : 'outline'}
                        onClick={() => {
                          const notes = prompt('Nhập lý do từ chối (≥5 ký tự):');
                          if (notes && notes.length >= 5) {
                            updateDecision(result.student.id, 'Rejected', notes);
                          } else if (notes !== null) {
                            toast.error('Lý do phải có ít nhất 5 ký tự');
                          }
                        }}
                      >
                        <XCircle className="w-4 h-4 mr-1" />
                        Từ chối
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Final Results */}
        {finalResults.length > 0 && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Card className="p-4 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
                  <div>
                    <p className="text-green-900 dark:text-green-300">Đã duyệt</p>
                    <p className="text-green-700 dark:text-green-400">
                      {finalResults.filter(r => r.decision === 'Approved').length}
                    </p>
                  </div>
                </div>
              </Card>
              
              <Card className="p-4 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
                <div className="flex items-center gap-3">
                  <XCircle className="w-8 h-8 text-red-600 dark:text-red-400" />
                  <div>
                    <p className="text-red-900 dark:text-red-300">Từ chối</p>
                    <p className="text-red-700 dark:text-red-400">
                      {finalResults.filter(r => r.decision === 'Rejected').length}
                    </p>
                  </div>
                </div>
              </Card>
            </div>
            
            <Alert className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
              <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
              <AlertDescription className="text-green-900 dark:text-green-300">
                Đã hoàn tất xét học bổng. Trạng thái đã được cập nhật cho tất cả sinh viên.
              </AlertDescription>
            </Alert>
            
            <div className="flex gap-2">
              <Button variant="outline" className="gap-2">
                <Download className="w-4 h-4" />
                Xuất CSV
              </Button>
              <Button variant="outline" className="gap-2">
                <Download className="w-4 h-4" />
                Xuất PDF
              </Button>
            </div>
          </div>
        )}
        
        <DialogFooter className="flex items-center justify-between sm:justify-between">
          <div>
            {currentStep > 1 && finalResults.length === 0 && (
              <Button variant="outline" onClick={handlePreviousStep}>
                <ChevronLeft className="w-4 h-4 mr-1" />
                Quay lại
              </Button>
            )}
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleClose}>
              {finalResults.length > 0 ? 'Đóng' : 'Hủy'}
            </Button>
            
            {currentStep < 3 && (
              <Button
                onClick={handleNextStep}
                className="bg-[#0d47a1] hover:bg-[#0b3d8f]"
              >
                Tiếp theo
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            )}
            
            {currentStep === 3 && finalResults.length === 0 && (
              <Button
                onClick={handleConfirmReview}
                disabled={isProcessing}
                className="bg-[#0d47a1] hover:bg-[#0b3d8f]"
              >
                {isProcessing ? 'Đang xử lý...' : 'Xác nhận xét học bổng'}
              </Button>
            )}
            
            {finalResults.length > 0 && (
              <Button
                onClick={handleClose}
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
