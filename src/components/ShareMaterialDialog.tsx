import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Badge } from './ui/badge';
import { User, Calendar } from 'lucide-react';
import { useTranslation } from '../lib/translations';
import { Student, Material, mockMaterialShares } from '../lib/mock-data';
import { format, parseISO } from 'date-fns';
import { vi, enUS } from 'date-fns/locale';

interface ShareMaterialDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onShare: (data: {
    materialId: string;
    recipients: string[];
    note: string;
    accessLevel: 'view' | 'download';
  }) => void;
  material: Material | null;
  students: Student[];
  language: 'vi' | 'en';
}

export function ShareMaterialDialog({
  open,
  onOpenChange,
  onShare,
  material,
  students,
  language,
}: ShareMaterialDialogProps) {
  const { t } = useTranslation(language);
  
  const [selectedStudents, setSelectedStudents] = React.useState<string[]>([]);
  const [note, setNote] = React.useState('');
  const [accessLevel, setAccessLevel] = React.useState<'view' | 'download'>('view');

  const handleReset = () => {
    setSelectedStudents([]);
    setNote('');
    setAccessLevel('view');
  };

  const handleShare = () => {
    if (!material || selectedStudents.length === 0 || !note.trim()) {
      return;
    }

    onShare({
      materialId: material.id,
      recipients: selectedStudents,
      note,
      accessLevel,
    });

    handleReset();
    onOpenChange(false);
  };

  const toggleStudent = (studentId: string) => {
    if (selectedStudents.includes(studentId)) {
      setSelectedStudents(selectedStudents.filter(id => id !== studentId));
    } else {
      setSelectedStudents([...selectedStudents, studentId]);
    }
  };

  // Get share history for this material
  const shareHistory = material
    ? mockMaterialShares.filter(share => share.materialId === material.id)
    : [];

  const isValid = selectedStudents.length > 0 && note.trim();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t('shareMaterial.title')}</DialogTitle>
        </DialogHeader>

        {!material ? (
          <div className="py-8 text-center text-neutral-500 dark:text-neutral-400">
            {t('shareMaterial.selectMaterial')}
          </div>
        ) : (
          <div className="space-y-6 py-4">
            {/* Material Info */}
            <div className="p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">
                {language === 'vi' ? 'Tài liệu' : 'Material'}
              </p>
              <p className="text-neutral-900 dark:text-neutral-50 mb-1">{material.title}</p>
              <div className="flex items-center gap-2">
                <Badge variant="outline">{material.type}</Badge>
                <Badge variant="outline">{material.category}</Badge>
              </div>
            </div>

            {/* Select Recipients */}
            <div className="space-y-2">
              <Label className="flex items-center gap-1">
                {t('shareMaterial.selectRecipients')}
                <span className="text-red-500">*</span>
              </Label>
              <div className="max-h-48 overflow-y-auto border border-neutral-200 dark:border-neutral-700 rounded p-3 space-y-2">
                {students.map((student) => (
                  <div key={student.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={`student-${student.id}`}
                      checked={selectedStudents.includes(student.id)}
                      onCheckedChange={() => toggleStudent(student.id)}
                    />
                    <label
                      htmlFor={`student-${student.id}`}
                      className="flex-1 text-sm cursor-pointer"
                    >
                      <span className="text-neutral-900 dark:text-neutral-50">{student.name}</span>
                      <span className="text-neutral-500 dark:text-neutral-400 ml-2">
                        ({student.studentId})
                      </span>
                    </label>
                  </div>
                ))}
              </div>
              {selectedStudents.length > 0 && (
                <p className="text-sm text-neutral-500 dark:text-neutral-400">
                  {language === 'vi' ? 'Đã chọn' : 'Selected'}: {selectedStudents.length} {language === 'vi' ? 'sinh viên' : 'students'}
                </p>
              )}
            </div>

            {/* Access Level */}
            <div className="space-y-2">
              <Label>{t('shareMaterial.accessLevel')}</Label>
              <Select value={accessLevel} onValueChange={(value: any) => setAccessLevel(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="view">{t('shareMaterial.viewOnly')}</SelectItem>
                  <SelectItem value="download">{t('shareMaterial.download')}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Note */}
            <div className="space-y-2">
              <Label htmlFor="note" className="flex items-center gap-1">
                {t('shareMaterial.note')}
                <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={t('shareMaterial.notePlaceholder')}
                rows={3}
              />
            </div>

            {/* Share History */}
            {shareHistory.length > 0 && (
              <div className="space-y-2">
                <Label>{t('shareMaterial.shareHistory')}</Label>
                <div className="max-h-48 overflow-y-auto border border-neutral-200 dark:border-neutral-700 rounded">
                  {shareHistory.map((share) => (
                    <div
                      key={share.id}
                      className="p-3 border-b border-neutral-200 dark:border-neutral-700 last:border-b-0"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-neutral-400" />
                          <span className="text-sm text-neutral-900 dark:text-neutral-50">
                            {share.sharedToNames.join(', ')}
                          </span>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {share.accessLevel === 'view' ? t('shareMaterial.viewOnly') : t('shareMaterial.download')}
                        </Badge>
                      </div>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-2">
                        {share.note}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                        <Calendar className="w-3 h-3" />
                        {format(parseISO(share.sharedAt), 'PPp', { locale: language === 'vi' ? vi : enUS })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {t('actions.cancel')}
          </Button>
          <Button
            onClick={handleShare}
            disabled={!isValid || !material}
            className="bg-[#0d47a1] hover:bg-[#0d47a1]/90"
          >
            {t('actions.confirm')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
