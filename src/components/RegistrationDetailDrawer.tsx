import React from 'react';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from './ui/sheet';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { CheckCircle2, XCircle, Calendar, BookOpen, Target, Clock, User2 } from 'lucide-react';
import { useTranslation, formatDateTime } from '../lib/translations';
import { StudentRegistration } from '../lib/mock-data';

interface RegistrationDetailDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  registration: StudentRegistration | null;
  language: 'vi' | 'en';
  onAccept: (registration: StudentRegistration) => void;
  onReject: (registration: StudentRegistration) => void;
}

export function RegistrationDetailDrawer({
  open,
  onOpenChange,
  registration,
  language,
  onAccept,
  onReject
}: RegistrationDetailDrawerProps) {
  const { t } = useTranslation(language);

  if (!registration) return null;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Pending':
        return <Badge variant="outline" className="border-yellow-500 text-yellow-700 dark:text-yellow-400">{t('tutorRegistrations.statusPending')}</Badge>;
      case 'Accepted':
        return <Badge variant="outline" className="border-green-500 text-green-700 dark:text-green-400">{t('tutorRegistrations.statusAccepted')}</Badge>;
      case 'Rejected':
        return <Badge variant="outline" className="border-red-500 text-red-700 dark:text-red-400">{t('tutorRegistrations.statusRejected')}</Badge>;
      default:
        return null;
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-xl overflow-y-auto">
        <SheetHeader>
          <SheetTitle>{t('tutorRegistrations.detailTitle')}</SheetTitle>
          <SheetDescription>
            {t('tutorRegistrations.anonymousId')}: {registration.anonymousName}
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Status */}
          <div>
            <h4 className="text-neutral-900 dark:text-neutral-50 mb-2">
              {t('tutorRegistrations.status')}
            </h4>
            {getStatusBadge(registration.status)}
          </div>

          {/* Basic Info */}
          <div className="space-y-3 p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
            <div className="flex items-start gap-3">
              <User2 className="w-5 h-5 text-neutral-500 dark:text-neutral-400 mt-0.5" />
              <div className="flex-1">
                <p className="text-neutral-500 dark:text-neutral-400">{t('tutorRegistrations.studentId')}</p>
                <p className="text-neutral-900 dark:text-neutral-50">{registration.studentId}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-neutral-500 dark:text-neutral-400 mt-0.5" />
              <div className="flex-1">
                <p className="text-neutral-500 dark:text-neutral-400">{t('tutorRegistrations.faculty')} / {t('tutorRegistrations.major')}</p>
                <p className="text-neutral-900 dark:text-neutral-50">{registration.faculty} - {registration.major}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-[#0d47a1] dark:text-[#64b5f6] mt-0.5" />
              <div className="flex-1">
                <p className="text-neutral-500 dark:text-neutral-400">{t('tutorRegistrations.subject')}</p>
                <p className="text-[#0d47a1] dark:text-[#64b5f6]">{registration.subject}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-neutral-500 dark:text-neutral-400 mt-0.5" />
              <div className="flex-1">
                <p className="text-neutral-500 dark:text-neutral-400">{t('tutorRegistrations.registeredDate')}</p>
                <p className="text-neutral-900 dark:text-neutral-50">{formatDateTime(registration.registeredDate, language)}</p>
              </div>
            </div>
          </div>

          {/* Student Context */}
          <div>
            <h4 className="text-neutral-900 dark:text-neutral-50 mb-2 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              {t('tutorRegistrations.studentContext')}
            </h4>
            <p className="text-neutral-700 dark:text-neutral-300 p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
              {registration.studentContext}
            </p>
          </div>

          {/* Learning Goals */}
          <div>
            <h4 className="text-neutral-900 dark:text-neutral-50 mb-2 flex items-center gap-2">
              <Target className="w-4 h-4" />
              {t('tutorRegistrations.learningGoals')}
            </h4>
            <p className="text-neutral-700 dark:text-neutral-300 p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
              {registration.learningGoals}
            </p>
          </div>

          {/* Notes */}
          {registration.notes && (
            <div>
              <h4 className="text-neutral-900 dark:text-neutral-50 mb-2">
                {t('tutorRegistrations.notes')}
              </h4>
              <p className="text-neutral-700 dark:text-neutral-300 p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                {registration.notes}
              </p>
            </div>
          )}

          {/* Preferred Schedule */}
          {registration.preferredSchedule && registration.preferredSchedule.length > 0 && (
            <div>
              <h4 className="text-neutral-900 dark:text-neutral-50 mb-2 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {t('tutorRegistrations.preferredSchedule')}
              </h4>
              <div className="space-y-2">
                {registration.preferredSchedule.map((schedule, index) => (
                  <div
                    key={index}
                    className="p-2 bg-neutral-50 dark:bg-neutral-800 rounded border-l-4 border-[#0d47a1] dark:border-[#64b5f6]"
                  >
                    <p className="text-neutral-700 dark:text-neutral-300">{schedule}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Response Note (if accepted) */}
          {registration.status === 'Accepted' && registration.responseNote && (
            <div>
              <h4 className="text-neutral-900 dark:text-neutral-50 mb-2 text-green-600 dark:text-green-400">
                {t('tutorRegistrations.acceptNote')}
              </h4>
              <p className="text-neutral-700 dark:text-neutral-300 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                {registration.responseNote}
              </p>
            </div>
          )}

          {/* Rejection Reason (if rejected) */}
          {registration.status === 'Rejected' && registration.rejectionReason && (
            <div>
              <h4 className="text-neutral-900 dark:text-neutral-50 mb-2 text-red-600 dark:text-red-400">
                {t('tutorRegistrations.rejectReason')}
              </h4>
              <p className="text-neutral-700 dark:text-neutral-300 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                {registration.rejectionReason}
              </p>
            </div>
          )}

          {/* Processed At */}
          {registration.processedAt && (
            <div>
              <p className="text-neutral-500 dark:text-neutral-400">
                {registration.status === 'Accepted' ? 'Chấp nhận lúc' : 'Từ chối lúc'}: {formatDateTime(registration.processedAt, language)}
              </p>
            </div>
          )}

          {/* Action Buttons (only for Pending) */}
          {registration.status === 'Pending' && (
            <div className="flex gap-3 pt-4 border-t border-neutral-200 dark:border-neutral-700">
              <Button
                variant="outline"
                className="flex-1 border-red-500 text-red-600 hover:bg-red-50 dark:border-red-600 dark:text-red-400 dark:hover:bg-red-900/20"
                onClick={() => onReject(registration)}
              >
                <XCircle className="w-4 h-4 mr-2" />
                {t('tutorRegistrations.reject')}
              </Button>
              <Button
                className="flex-1 bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-800"
                onClick={() => onAccept(registration)}
              >
                <CheckCircle2 className="w-4 h-4 mr-2" />
                {t('tutorRegistrations.accept')}
              </Button>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
