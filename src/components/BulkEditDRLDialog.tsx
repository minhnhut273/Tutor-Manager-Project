import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { toast } from 'sonner@2.0.3';
import { AlertCircle, CheckCircle, XCircle, Eye } from 'lucide-react';
import { Student } from '../lib/mock-data';
import { Card } from './ui/card';

interface BulkEditDRLDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedStudents: Student[];
  onComplete: (updatedStudents: Student[]) => void;
}

interface EditResult {
  studentId: string;
  studentName: string;
  oldDRL: number;
  newDRL: number;
  status: 'updated' | 'out-of-range' | 'skipped';
  reason?: string;
}

export function BulkEditDRLDialog({
  open,
  onOpenChange,
  selectedStudents,
  onComplete
}: BulkEditDRLDialogProps) {
  const [editMode, setEditMode] = React.useState<'set' | 'add'>('set');
  const [drlValue, setDrlValue] = React.useState<string>('');
  const [reason, setReason] = React.useState('');
  const [showPreview, setShowPreview] = React.useState(false);
  const [previewResults, setPreviewResults] = React.useState<EditResult[]>([]);
  const [finalResults, setFinalResults] = React.useState<EditResult[]>([]);
  const [isProcessing, setIsProcessing] = React.useState(false);
  
  const handleClose = () => {
    setEditMode('set');
    setDrlValue('');
    setReason('');
    setShowPreview(false);
    setPreviewResults([]);
    setFinalResults([]);
    onOpenChange(false);
  };
  
  const calculateNewDRL = (currentDRL: number, mode: 'set' | 'add', value: number): number => {
    if (mode === 'set') {
      return value;
    } else {
      return currentDRL + value;
    }
  };
  
  const handlePreview = () => {
    const value = parseFloat(drlValue);
    
    if (isNaN(value)) {
      toast.error('Giá trị ĐRL không hợp lệ');
      return;
    }
    
    if (reason.trim().length < 10) {
      toast.error('Lý do phải có ít nhất 10 ký tự');
      return;
    }
    
    const results: EditResult[] = selectedStudents.map(student => {
      const newDRL = calculateNewDRL(student.drl, editMode, value);
      
      if (newDRL < 0 || newDRL > 100) {
        return {
          studentId: student.studentId,
          studentName: student.name,
          oldDRL: student.drl,
          newDRL: newDRL,
          status: 'out-of-range' as const,
          reason: `ĐRL mới (${newDRL}) vượt quá phạm vi 0-100`
        };
      }
      
      return {
        studentId: student.studentId,
        studentName: student.name,
        oldDRL: student.drl,
        newDRL: newDRL,
        status: 'updated' as const
      };
    });
    
    setPreviewResults(results);
    setShowPreview(true);
  };
  
  const handleConfirm = async () => {
    setIsProcessing(true);
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Filter out out-of-range results
    const validResults = previewResults.filter(r => r.status === 'updated');
    
    // Create updated students
    const updatedStudents = selectedStudents.map(student => {
      const result = validResults.find(r => r.studentId === student.studentId);
      if (!result) return student;
      
      const drlHistoryEntry = {
        previousValue: student.drl,
        newValue: result.newDRL,
        changeType: editMode,
        delta: editMode === 'add' ? parseFloat(drlValue) : undefined,
        reason: reason,
        changedBy: 'Quản lý',
        timestamp: new Date().toISOString()
      };
      
      return {
        ...student,
        drl: result.newDRL,
        drlHistory: [...(student.drlHistory || []), drlHistoryEntry]
      };
    });
    
    setFinalResults(previewResults);
    setIsProcessing(false);
    
    // Show toast
    const updatedCount = validResults.length;
    const outOfRangeCount = previewResults.filter(r => r.status === 'out-of-range').length;
    
    toast.success(
      `Đã cập nhật ĐRL cho ${updatedCount}/${selectedStudents.length} sinh viên` +
      (outOfRangeCount > 0 ? `. ${outOfRangeCount} ngoài phạm vi` : ''),
      {
        duration: 5000,
        action: {
          label: 'Xem lịch sử',
          onClick: () => {
            toast.info('Chức năng xem lịch sử đang được phát triển');
          }
        }
      }
    );
    
    onComplete(updatedStudents);
  };
  
  const handleCompleteAndClose = () => {
    handleClose();
  };
  
  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Chỉnh sửa Điểm Rèn Luyện hàng loạt</DialogTitle>
          <DialogDescription>
            Cập nhật ĐRL cho {selectedStudents.length} sinh viên đã chọn
          </DialogDescription>
        </DialogHeader>
        
        {finalResults.length === 0 ? (
          // Before confirmation
          <div className="space-y-4">
            {!showPreview ? (
              // Edit Form
              <>
                <div className="space-y-3">
                  <Label>Chế độ chỉnh sửa</Label>
                  <RadioGroup value={editMode} onValueChange={(v) => setEditMode(v as 'set' | 'add')}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="set" id="set" />
                      <Label htmlFor="set" className="cursor-pointer">Đặt ĐRL = (giá trị cụ thể)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="add" id="add" />
                      <Label htmlFor="add" className="cursor-pointer">Cộng/Trừ ΔĐRL = (thay đổi)</Label>
                    </div>
                  </RadioGroup>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="drlValue">
                    {editMode === 'set' ? 'Giá trị ĐRL mới (0-100)' : 'Giá trị thay đổi (+-)'} 
                    <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="drlValue"
                    type="number"
                    step="1"
                    min={editMode === 'set' ? 0 : -100}
                    max={editMode === 'set' ? 100 : 100}
                    value={drlValue}
                    onChange={(e) => setDrlValue(e.target.value)}
                    placeholder={editMode === 'set' ? 'Ví dụ: 85' : 'Ví dụ: +5 hoặc -10'}
                  />
                  {editMode === 'add' && (
                    <p className="text-neutral-500 dark:text-neutral-400">
                      Nhập số dương để cộng điểm, số âm để trừ điểm
                    </p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="reason">
                    Lý do chỉnh sửa (tối thiểu 10 ký tự) <span className="text-red-500">*</span>
                  </Label>
                  <Textarea
                    id="reason"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Ví dụ: Điều chỉnh theo kết quả hoạt động ngoại khóa học kỳ 1"
                    rows={3}
                    className="resize-none"
                  />
                  <p className="text-neutral-500 dark:text-neutral-400">
                    {reason.length}/10 ký tự
                  </p>
                </div>
                
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Lưu ý: Giá trị ĐRL sau khi cập nhật phải nằm trong khoảng 0-100. 
                    Các sinh viên có giá trị ngoài phạm vi sẽ bị bỏ qua.
                  </AlertDescription>
                </Alert>
                
                <div className="border border-neutral-200 dark:border-neutral-700 rounded-lg p-3">
                  <h4 className="mb-2 text-neutral-700 dark:text-neutral-300">
                    Sinh viên được chọn ({selectedStudents.length})
                  </h4>
                  <div className="max-h-32 overflow-y-auto space-y-1">
                    {selectedStudents.map(student => (
                      <div key={student.id} className="flex items-center justify-between text-neutral-600 dark:text-neutral-400">
                        <span>{student.name}</span>
                        <Badge variant="outline">ĐRL hiện tại: {student.drl}</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              // Preview Results
              <>
                <Alert>
                  <Eye className="h-4 w-4" />
                  <AlertDescription>
                    Xem trước kết quả trước khi xác nhận áp dụng
                  </AlertDescription>
                </Alert>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                      Cập nhật: {previewResults.filter(r => r.status === 'updated').length}
                    </Badge>
                    <Badge variant="secondary" className="bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400">
                      Ngoài phạm vi: {previewResults.filter(r => r.status === 'out-of-range').length}
                    </Badge>
                  </div>
                  
                  <div className="border border-neutral-200 dark:border-neutral-700 rounded-lg max-h-80 overflow-y-auto">
                    {previewResults.map((result) => (
                      <div
                        key={result.studentId}
                        className="flex items-start justify-between p-3 border-b border-neutral-200 dark:border-neutral-700 last:border-0"
                      >
                        <div className="flex items-start gap-3 flex-1">
                          {result.status === 'updated' && <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />}
                          {result.status === 'out-of-range' && <XCircle className="w-5 h-5 text-orange-600 mt-0.5" />}
                          
                          <div className="flex-1">
                            <p className="text-neutral-900 dark:text-neutral-50">{result.studentName}</p>
                            <p className="text-neutral-500 dark:text-neutral-400">
                              {result.studentId}
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="outline">{result.oldDRL}</Badge>
                              <span className="text-neutral-500">→</span>
                              <Badge 
                                variant="outline"
                                className={
                                  result.status === 'out-of-range'
                                    ? 'border-orange-500 text-orange-600'
                                    : ''
                                }
                              >
                                {result.newDRL}
                              </Badge>
                            </div>
                            {result.reason && (
                              <p className="text-orange-600 dark:text-orange-400 mt-1">
                                {result.reason}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <Card className="p-3 bg-neutral-50 dark:bg-neutral-900/50">
                  <p className="text-neutral-700 dark:text-neutral-300">
                    <strong>Lý do:</strong> {reason}
                  </p>
                </Card>
              </>
            )}
          </div>
        ) : (
          // After confirmation - Final Results
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Card className="p-4 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
                  <div>
                    <p className="text-green-900 dark:text-green-300">Đã cập nhật</p>
                    <p className="text-green-700 dark:text-green-400">
                      {finalResults.filter(r => r.status === 'updated').length}
                    </p>
                  </div>
                </div>
              </Card>
              
              <Card className="p-4 bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800">
                <div className="flex items-center gap-3">
                  <XCircle className="w-8 h-8 text-orange-600 dark:text-orange-400" />
                  <div>
                    <p className="text-orange-900 dark:text-orange-300">Ngoài phạm vi</p>
                    <p className="text-orange-700 dark:text-orange-400">
                      {finalResults.filter(r => r.status === 'out-of-range').length}
                    </p>
                  </div>
                </div>
              </Card>
            </div>
            
            <Alert className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
              <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
              <AlertDescription className="text-green-900 dark:text-green-300">
                Đã cập nhật ĐRL thành công. Thay đổi đã được ghi vào lịch sử.
              </AlertDescription>
            </Alert>
          </div>
        )}
        
        <DialogFooter className="flex items-center justify-between sm:justify-between">
          <div>
            {showPreview && finalResults.length === 0 && (
              <Button 
                variant="outline" 
                onClick={() => setShowPreview(false)}
              >
                Quay lại
              </Button>
            )}
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleClose}>
              {finalResults.length > 0 ? 'Đóng' : 'Hủy'}
            </Button>
            
            {!showPreview && finalResults.length === 0 && (
              <Button
                onClick={handlePreview}
                disabled={!drlValue || reason.length < 10}
                className="gap-2"
              >
                <Eye className="w-4 h-4" />
                Xem trước
              </Button>
            )}
            
            {showPreview && finalResults.length === 0 && (
              <Button
                onClick={handleConfirm}
                disabled={isProcessing || previewResults.every(r => r.status !== 'updated')}
                className="bg-[#0d47a1] hover:bg-[#0b3d8f]"
              >
                {isProcessing ? 'Đang xử lý...' : 'Xác nhận cập nhật'}
              </Button>
            )}
            
            {finalResults.length > 0 && (
              <Button
                onClick={handleCompleteAndClose}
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
