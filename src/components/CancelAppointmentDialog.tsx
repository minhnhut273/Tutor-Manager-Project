import React from 'react';
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from './ui/alert-dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { useTranslation } from '../lib/translations';

interface CancelAppointmentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (reason: string) => void;
  language: 'vi' | 'en';
}

export function CancelAppointmentDialog({ 
  open, 
  onOpenChange, 
  onConfirm, 
  language 
}: CancelAppointmentDialogProps) {
  const { t } = useTranslation(language);
  const [reason, setReason] = React.useState('');

  const handleConfirm = () => {
    onConfirm(reason);
    setReason('');
    onOpenChange(false);
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t('schedule.confirmCancel')}</AlertDialogTitle>
          <AlertDialogDescription>
            {language === 'vi' 
              ? 'Bạn có chắc muốn hủy lịch hẹn này? Hành động này không thể hoàn tác.' 
              : 'Are you sure you want to cancel this appointment? This action cannot be undone.'}
          </AlertDialogDescription>
        </AlertDialogHeader>
        
        <div className="space-y-2 py-4">
          <Label htmlFor="cancelReason">{t('schedule.cancelReason')}</Label>
          <Textarea
            id="cancelReason"
            placeholder={language === 'vi' ? 'Nhập lý do hủy...' : 'Enter cancellation reason...'}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={3}
          />
        </div>

        <AlertDialogFooter>
          <AlertDialogCancel onClick={() => setReason('')}>
            {t('actions.cancel')}
          </AlertDialogCancel>
          <AlertDialogAction 
            onClick={handleConfirm}
            className="bg-red-600 hover:bg-red-700"
          >
            {t('schedule.confirmCancel')}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
