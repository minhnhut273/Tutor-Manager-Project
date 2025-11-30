import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { XCircle, AlertCircle } from 'lucide-react';
import { useTranslation } from '../lib/translations';

interface RejectRegistrationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  registration: {
    anonymousName: string;
    subject: string;
  } | null;
  language: 'vi' | 'en';
  onConfirm: (reason: string) => void;
}

export function RejectRegistrationDialog({
  open,
  onOpenChange,
  registration,
  language,
  onConfirm
}: RejectRegistrationDialogProps) {
  const { t } = useTranslation(language);
  const [reason, setReason] = React.useState('');
  const [error, setError] = React.useState('');

  const handleConfirm = () => {
    // Validate reason
    if (!reason.trim()) {
      setError(t('tutorRegistrations.rejectReasonRequired'));
      return;
    }
    if (reason.trim().length < 5) {
      setError(t('tutorRegistrations.rejectReasonTooShort'));
      return;
    }

    onConfirm(reason);
    setReason(''); // Reset reason sau khi confirm
    setError(''); // Clear error
  };

  const handleCancel = () => {
    setReason(''); // Reset reason khi cancel
    setError(''); // Clear error
    onOpenChange(false);
  };

  const handleReasonChange = (value: string) => {
    setReason(value);
    if (error) {
      setError(''); // Clear error khi user nhập
    }
  };

  if (!registration) return null;

  return (
    <Dialog open={open} onOpenChange={(open) => {
      if (!open) handleCancel();
      else onOpenChange(open);
    }}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-red-600 dark:text-red-400">
            <XCircle className="w-5 h-5" />
            {t('tutorRegistrations.rejectTitle')}
          </DialogTitle>
          <DialogDescription>
            {t('tutorRegistrations.rejectMessage')}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Registration info */}
          <div className="space-y-2">
            <div className="flex justify-between text-neutral-700 dark:text-neutral-300">
              <span>{t('tutorRegistrations.studentName')}:</span>
              <span className="text-neutral-500 dark:text-neutral-400">{registration.anonymousName}</span>
            </div>
            <div className="flex justify-between text-neutral-700 dark:text-neutral-300">
              <span>{t('tutorRegistrations.subject')}:</span>
              <span className="text-[#0d47a1] dark:text-[#64b5f6]">{registration.subject}</span>
            </div>
          </div>

          {/* Required reason field */}
          <div className="space-y-2">
            <Label htmlFor="reject-reason" className="flex items-center gap-1">
              {t('tutorRegistrations.rejectReason')}
              <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="reject-reason"
              value={reason}
              onChange={(e) => handleReasonChange(e.target.value)}
              placeholder={t('tutorRegistrations.rejectReasonPlaceholder')}
              rows={4}
              className={`resize-none ${error ? 'border-red-500 dark:border-red-400' : ''}`}
            />
            {error && (
              <div className="flex items-center gap-1 text-red-600 dark:text-red-400">
                <AlertCircle className="w-4 h-4" />
                <span>{error}</span>
              </div>
            )}
            <p className="text-neutral-500 dark:text-neutral-400">
              {reason.length}/5 {t('tutorRegistrations.rejectReasonTooShort').includes('5') ? language === 'vi' ? 'ký tự tối thiểu' : 'min characters' : ''}
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleCancel}>
            {t('actions.cancel')}
          </Button>
          <Button 
            onClick={handleConfirm}
            variant="destructive"
          >
            <XCircle className="w-4 h-4 mr-2" />
            {t('tutorRegistrations.reject')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
