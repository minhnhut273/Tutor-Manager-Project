import React from 'react';
import { useTranslation } from '../lib/translations';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Badge } from './ui/badge';
import { FileText, User, Calendar as CalendarIcon, Clock, MapPin, AlertCircle } from 'lucide-react';
import { Appointment } from '../lib/mock-data';
import { format, parseISO } from 'date-fns';
import { vi, enUS } from 'date-fns/locale';

interface AppointmentDetailDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  appointment: Appointment | null;
  language: 'vi' | 'en';
}

export function AppointmentDetailDrawer({ 
  open, 
  onOpenChange, 
  appointment,
  language 
}: AppointmentDetailDrawerProps) {
  const { t } = useTranslation(language);

  const getStatusBadgeVariant = (status: Appointment['status']) => {
    switch (status) {
      case 'Mới':
        return 'secondary';
      case 'Xác nhận':
        return 'default';
      case 'Yêu cầu dời':
        return 'outline';
      case 'Đã dời':
        return 'secondary';
      case 'Đã hủy':
        return 'destructive';
      case 'Hoàn thành':
        return 'outline';
      default:
        return 'outline';
    }
  };

  const getStatusText = (status: Appointment['status']) => {
    const statusMap: Record<string, string> = {
      'Mới': t('appointmentStatus.new'),
      'Xác nhận': t('appointmentStatus.confirmed'),
      'Yêu cầu dời': t('appointmentStatus.rescheduleRequest'),
      'Đã dời': t('appointmentStatus.rescheduled'),
      'Đã hủy': t('appointmentStatus.cancelled'),
      'Hoàn thành': t('appointmentStatus.completed'),
    };
    return statusMap[status] || status;
  };

  if (!appointment) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[500px] overflow-y-auto">
        <SheetHeader>
          <SheetTitle>{t('myAppointments.appointmentDetails')}</SheetTitle>
          <SheetDescription>
            {format(parseISO(appointment.date), 'PP', { locale: language === 'vi' ? vi : enUS })}
          </SheetDescription>
        </SheetHeader>
        
        <div className="mt-6 space-y-6">
          {/* Status */}
          <div>
            <Badge variant={getStatusBadgeVariant(appointment.status)} className="mb-4">
              {getStatusText(appointment.status)}
            </Badge>
          </div>

          {/* Subject & Content */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
              <FileText className="w-4 h-4" />
              <span>{t('schedule.subject')}</span>
            </div>
            <p className="text-neutral-900 dark:text-neutral-50">{appointment.subject}</p>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">{appointment.content}</p>
          </div>

          {/* Tutor */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
              <User className="w-4 h-4" />
              <span>{t('schedule.tutor')}</span>
            </div>
            <p className="text-neutral-900 dark:text-neutral-50">{appointment.tutorName}</p>
          </div>

          {/* Date & Time */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
              <CalendarIcon className="w-4 h-4" />
              <span>{t('schedule.date')}</span>
            </div>
            <p className="text-neutral-900 dark:text-neutral-50">
              {format(parseISO(appointment.date), 'PPPP', { locale: language === 'vi' ? vi : enUS })}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
              <Clock className="w-4 h-4" />
              <span>{t('schedule.time')}</span>
            </div>
            <p className="text-neutral-900 dark:text-neutral-50">
              {appointment.startTime} - {appointment.endTime}
            </p>
          </div>

          {/* Location */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
              <MapPin className="w-4 h-4" />
              <span>{t('schedule.location')}</span>
            </div>
            <p className="text-neutral-900 dark:text-neutral-50">{appointment.location}</p>
          </div>

          {/* Reschedule Request */}
          {appointment.rescheduleRequest && (
            <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg space-y-2">
              <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
                <AlertCircle className="w-4 h-4" />
                <span>{t('myAppointments.requestRescheduleTitle')}</span>
              </div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                {t('myAppointments.newSlot')}: {format(parseISO(appointment.rescheduleRequest.newDate), 'PP', { locale: language === 'vi' ? vi : enUS })} • {appointment.rescheduleRequest.newStartTime} - {appointment.rescheduleRequest.newEndTime}
              </p>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                {t('myAppointments.rescheduleReason')}: {appointment.rescheduleRequest.reason}
              </p>
            </div>
          )}

          {/* Cancel Reason */}
          {appointment.cancelReason && (
            <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg space-y-2">
              <p className="text-sm text-red-700 dark:text-red-400">
                {t('myAppointments.cancelReason')}
              </p>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                {appointment.cancelReason}
              </p>
            </div>
          )}

          {/* Reschedule History */}
          {appointment.rescheduleHistory && appointment.rescheduleHistory.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                {t('myAppointments.rescheduleHistory')}
              </p>
              <div className="space-y-2">
                {appointment.rescheduleHistory.map((history, index) => (
                  <div key={index} className="p-3 bg-neutral-100 dark:bg-neutral-800 rounded text-sm">
                    <p className="text-neutral-900 dark:text-neutral-50">
                      {history.oldDate} {history.oldTime} → {history.newDate} {history.newTime}
                    </p>
                    <p className="text-neutral-600 dark:text-neutral-400">{history.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
