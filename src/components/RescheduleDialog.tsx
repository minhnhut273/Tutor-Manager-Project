import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { useTranslation } from '../lib/translations';
import { TimeSlot } from '../lib/mock-data';
import { format } from 'date-fns';
import { vi, enUS } from 'date-fns/locale';
import { CalendarIcon, Clock } from 'lucide-react';

interface RescheduleDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (slotId: string, reason: string) => void;
  availableSlots: TimeSlot[];
  language: 'vi' | 'en';
}

export function RescheduleDialog({ 
  open, 
  onOpenChange, 
  onConfirm, 
  availableSlots,
  language 
}: RescheduleDialogProps) {
  const { t } = useTranslation(language);
  const [selectedSlotId, setSelectedSlotId] = React.useState('');
  const [reason, setReason] = React.useState('');
  const [error, setError] = React.useState('');

  const handleSubmit = () => {
    setError('');
    
    if (!selectedSlotId) {
      setError(t('schedule.selectTime'));
      return;
    }
    if (!reason.trim()) {
      setError(language === 'vi' ? 'Vui lòng nhập lý do dời lịch' : 'Please enter a reason');
      return;
    }

    onConfirm(selectedSlotId, reason);
    
    // Reset form
    setSelectedSlotId('');
    setReason('');
    setError('');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{t('schedule.reschedule')}</DialogTitle>
          <DialogDescription>
            {language === 'vi' 
              ? 'Chọn khung giờ mới cho lịch hẹn' 
              : 'Select a new time slot for this appointment'}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          {/* Available Slots */}
          <div className="space-y-2">
            <Label>{t('schedule.availableSlots')}</Label>
            {availableSlots.length === 0 ? (
              <div className="text-sm text-neutral-500 dark:text-neutral-400 p-4 border border-neutral-200 dark:border-neutral-700 rounded-lg">
                {t('booking.noSlots')}
              </div>
            ) : (
              <div className="grid gap-2 max-h-64 overflow-y-auto">
                {availableSlots.map((slot) => (
                  <button
                    key={slot.id}
                    onClick={() => setSelectedSlotId(slot.id)}
                    className={`p-3 border rounded-lg text-left transition-colors ${
                      selectedSlotId === slot.id
                        ? 'border-[#0d47a1] bg-[#e3f2fd] dark:bg-[#0d47a1]/20'
                        : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 text-sm text-neutral-900 dark:text-neutral-50 mb-1">
                          <CalendarIcon className="w-4 h-4" />
                          {format(new Date(slot.date), 'PPP', { locale: language === 'vi' ? vi : enUS })}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                          <Clock className="w-4 h-4" />
                          {slot.startTime} - {slot.endTime}
                        </div>
                        <div className="text-xs text-neutral-500 dark:text-neutral-500 mt-1">
                          {slot.location}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Reason */}
          <div className="space-y-2">
            <Label htmlFor="reason">
              {language === 'vi' ? 'Lý do dời lịch' : 'Reason for rescheduling'}
            </Label>
            <Textarea
              id="reason"
              placeholder={language === 'vi' ? 'Nhập lý do...' : 'Enter reason...'}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={3}
            />
          </div>

          {error && (
            <div className="text-sm text-red-600 dark:text-red-400">
              {error}
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {t('actions.cancel')}
          </Button>
          <Button onClick={handleSubmit} className="bg-[#0d47a1] hover:bg-[#0d47a1]/90">
            {t('actions.confirm')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
