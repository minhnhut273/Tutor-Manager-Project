import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { CheckCircle2 } from 'lucide-react';
import { useTranslation } from '../lib/translations';

interface AcceptRegistrationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  registration: {
    anonymousName: string;
    subject: string;
  } | null;
  language: 'vi' | 'en';
  onConfirm: (note: string) => void;
}

export function AcceptRegistrationDialog({
  open,
  onOpenChange,
  registration,
  language,
  onConfirm
}: AcceptRegistrationDialogProps) {
  const { t } = useTranslation(language);
  const [note, setNote] = React.useState('');

  const handleConfirm = () => {
    onConfirm(note);
    setNote(''); // Reset note sau khi confirm
  };

  const handleCancel = () => {
    setNote(''); // Reset note khi cancel
    onOpenChange(false);
  };

  if (!registration) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-green-600 dark:text-green-400">
            <CheckCircle2 className="w-5 h-5" />
            {t('tutorRegistrations.acceptTitle')}
          </DialogTitle>
          <DialogDescription>
            {t('tutorRegistrations.acceptMessage')}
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

          {/* Optional note field */}
          <div className="space-y-2">
            <Label htmlFor="accept-note">
              {t('tutorRegistrations.acceptNote')}
            </Label>
            <Textarea
              id="accept-note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t('tutorRegistrations.acceptNotePlaceholder')}
              rows={3}
              className="resize-none"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleCancel}>
            {t('actions.cancel')}
          </Button>
          <Button 
            onClick={handleConfirm}
            className="bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-800"
          >
            <CheckCircle2 className="w-4 h-4 mr-2" />
            {t('tutorRegistrations.accept')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
