import React from 'react';
import { Power } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';
import { useTranslation } from '../lib/translations';

interface SignOutDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  language: 'vi' | 'en';
}

export function SignOutDialog({ open, onOpenChange, onConfirm, language }: SignOutDialogProps) {
  const { t } = useTranslation(language);

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center">
              <Power className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <AlertDialogTitle>{t('userMenu.signOut')}</AlertDialogTitle>
          </div>
          <AlertDialogDescription>
            {t('userMenu.signOutConfirm')}
            <br />
            {t('userMenu.signOutMessage')}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{t('actions.cancel')}</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-800"
          >
            <Power className="w-4 h-4 mr-2" />
            {t('actions.signOut')}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
