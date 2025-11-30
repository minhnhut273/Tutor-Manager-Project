// import React from 'react';
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
// import { Button } from './ui/button';
// import { Input } from './ui/input';
// import { Label } from './ui/label';
// import { Calendar } from './ui/calendar';
// import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
// import { CalendarIcon } from 'lucide-react';
// import { format } from 'date-fns';
// import { vi, enUS } from 'date-fns/locale';
// import { useTranslation } from '../lib/translations';

// interface AddFreeSlotDialogProps {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
//   onConfirm: (data: {
//     date: Date;
//     startTime: string;
//     endTime: string;
//     location: string;
//   }) => void;
//   language: 'vi' | 'en';
// }

// export function AddFreeSlotDialog({ 
//   open, 
//   onOpenChange, 
//   onConfirm, 
//   language 
// }: AddFreeSlotDialogProps) {
//   const { t } = useTranslation(language);
//   const [date, setDate] = React.useState<Date>();
//   const [month, setMonth] = React.useState<Date>(new Date());
//   const [startTime, setStartTime] = React.useState('');
//   const [endTime, setEndTime] = React.useState('');
//   const [location, setLocation] = React.useState('');
//   const [error, setError] = React.useState('');

//   // Preselect today when opening to avoid empty state clicks that feel broken
//   React.useEffect(() => {
//     if (open) {
//       setError('');
//       const today = new Date();
//       const initial = date ?? today;
//       setDate(initial);
//       setMonth(today);
//     }
//   }, [open, date]);

//   const handleSelectDate = (day?: Date) => {
//     if (!day) return;
//     setDate(day);
//     setMonth(day);
//   };

//   const handleSubmit = () => {
//     setError('');
    
//     // Validation
//     if (!date) {
//       setError(t('schedule.selectDate'));
//       return;
//     }
//     if (!startTime || !endTime) {
//       setError(t('schedule.selectTime'));
//       return;
//     }
//     if (!location.trim()) {
//       setError(t('schedule.location') + ' ' + t('actions.add').toLowerCase());
//       return;
//     }
    
//     // Check if end time is after start time
//     const [startHour, startMin] = startTime.split(':').map(Number);
//     const [endHour, endMin] = endTime.split(':').map(Number);
//     if (endHour < startHour || (endHour === startHour && endMin <= startMin)) {
//       setError(t('schedule.invalidTime'));
//       return;
//     }

//     onConfirm({ date, startTime, endTime, location });
    
//     // Reset form
//     setDate(undefined);
//     setStartTime('');
//     setEndTime('');
//     setLocation('');
//     setError('');
//     onOpenChange(false);
//   };

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent className="max-w-md">
//         <DialogHeader>
//           <DialogTitle>{t('schedule.addSlot')}</DialogTitle>
//         </DialogHeader>
        
//         <div className="space-y-4 py-4">
//           {/* Date Picker */}
//           <div className="space-y-2">
//             <Label>{t('schedule.selectDate')}</Label>
//             {/* <Popover> */}
//               {/* <PopoverTrigger asChild>
//                 <Button
//                   variant="outline"
//                   className="w-full justify-start text-left"
//                 >
//                   <CalendarIcon className="mr-2 h-4 w-4" />
//                   {date ? format(date, 'PPP', { locale: language === 'vi' ? vi : enUS }) : t('schedule.selectDate')}
//                 </Button>
//               </PopoverTrigger>

//               <PopoverContent 
//                 className="w-auto p-0" 
//                 align="start" 
//                 side="bottom"             // Thêm: Ép lịch hiện xuống dưới nút bấm
//                 avoidCollisions={false}   // Thêm: Tránh lịch tự nhảy linh tinh
//                 style={{ zIndex: 99999 }} // QUAN TRỌNG: Ép lịch nổi lên trên cùng của mọi lớp
//               >
//                 <Calendar
//                   mode="single"
//                   selected={date}
//                   month={month}
//                   onMonthChange={setMonth}
//                   onSelect={handleSelectDate}
//                   initialFocus
//                   locale={language === 'vi' ? vi : enUS}
//                 />
//               </PopoverContent>
//             </Popover> */}

//             <Popover modal={true}>
//               <PopoverTrigger asChild>
//                 <Button
//                   variant="outline"
//                   className="w-full justify-start text-left"
//                 >
//                   <CalendarIcon className="mr-2 h-4 w-4" />
//                   {date ? format(date, 'PPP', { locale: language === 'vi' ? vi : enUS }) : t('schedule.selectDate')}
//                 </Button>
//               </PopoverTrigger>
              
//               <PopoverContent className="w-auto p-0 z-[9999]" align="start">
//                 <Calendar
//                   mode="single"
//                   selected={date}
//                   month={month}
//                   onMonthChange={setMonth}
//                   onSelect={handleSelectDate}
//                   initialFocus
//                   locale={language === 'vi' ? vi : enUS}
//                 />
//               </PopoverContent>
//             </Popover>


//           </div>


//           {/* Start Time */}
//           <div className="space-y-2">
//             <Label htmlFor="startTime">{t('schedule.startTime')}</Label>
//             <Input
//               id="startTime"
//               type="time"
//               value={startTime}
//               onChange={(e) => setStartTime(e.target.value)}
//             />
//           </div>

//           {/* End Time */}
//           <div className="space-y-2">
//             <Label htmlFor="endTime">{t('schedule.endTime')}</Label>
//             <Input
//               id="endTime"
//               type="time"
//               value={endTime}
//               onChange={(e) => setEndTime(e.target.value)}
//             />
//           </div>

//           {/* Location */}
//           <div className="space-y-2">
//             <Label htmlFor="location">{t('schedule.location')}</Label>
//             <Input
//               id="location"
//               type="text"
//               placeholder="H1-201"
//               value={location}
//               onChange={(e) => setLocation(e.target.value)}
//             />
//           </div>

//           {error && (
//             <div className="text-sm text-red-600 dark:text-red-400">
//               {error}
//             </div>
//           )}
//         </div>

//         <DialogFooter>
//           <Button variant="outline" onClick={() => onOpenChange(false)}>
//             {t('actions.cancel')}
//           </Button>
//           <Button onClick={handleSubmit} className="bg-[#0d47a1] hover:bg-[#0d47a1]/90">
//             {t('actions.confirm')}
//           </Button>
//         </DialogFooter>
//       </DialogContent>
//     </Dialog>
//   );
// }
import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { useTranslation } from '../lib/translations';

interface AddFreeSlotDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (data: {
    date: Date;
    startTime: string;
    endTime: string;
    location: string;
  }) => void;
  language: 'vi' | 'en';
}

export function AddFreeSlotDialog({
  open,
  onOpenChange,
  onConfirm,
  language,
}: AddFreeSlotDialogProps) {
  const { t } = useTranslation(language);

  // dùng string cho input date, rồi convert sang Date khi submit
  const [dateStr, setDateStr] = React.useState('');
  const [startTime, setStartTime] = React.useState('');
  const [endTime, setEndTime] = React.useState('');
  const [location, setLocation] = React.useState('');
  const [error, setError] = React.useState('');

  // Reset form khi đóng dialog
  React.useEffect(() => {
    if (!open) {
      setDateStr('');
      setStartTime('');
      setEndTime('');
      setLocation('');
      setError('');
    } else {
      setError('');
    }
  }, [open]);

  const handleSubmit = () => {
    setError('');

    if (!dateStr) {
      setError(t('schedule.selectDate'));
      return;
    }
    if (!startTime || !endTime) {
      setError(t('schedule.selectTime'));
      return;
    }
    if (!location.trim()) {
      setError(
        t('schedule.location') + ' ' + t('actions.add').toLowerCase()
      );
      return;
    }

    // check giờ bắt đầu < giờ kết thúc
    const [startHour, startMin] = startTime.split(':').map(Number);
    const [endHour, endMin] = endTime.split(':').map(Number);
    if (
      endHour < startHour ||
      (endHour === startHour && endMin <= startMin)
    ) {
      setError(t('schedule.invalidTime'));
      return;
    }

    const date = new Date(dateStr);
    onConfirm({ date, startTime, endTime, location });

    setDateStr('');
    setStartTime('');
    setEndTime('');
    setLocation('');
    setError('');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{t('schedule.addSlot')}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Ngày */}
          <div className="space-y-2">
            <Label htmlFor="date">{t('schedule.selectDate')}</Label>
            <Input
              id="date"
              type="date"
              value={dateStr}
              onChange={(e) => setDateStr(e.target.value)}
            />
          </div>

          {/* Giờ bắt đầu */}
          <div className="space-y-2">
            <Label htmlFor="startTime">{t('schedule.startTime')}</Label>
            <Input
              id="startTime"
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
          </div>

          {/* Giờ kết thúc */}
          <div className="space-y-2">
            <Label htmlFor="endTime">{t('schedule.endTime')}</Label>
            <Input
              id="endTime"
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
            />
          </div>

          {/* Địa điểm */}
          <div className="space-y-2">
            <Label htmlFor="location">{t('schedule.location')}</Label>
            <Input
              id="location"
              type="text"
              placeholder="H1-201"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          {error && (
            <p className="text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {t('actions.cancel')}
          </Button>
          <Button
            onClick={handleSubmit}
            className="bg-[#0d47a1] hover:bg-[#0d47a1]/90"
          >
            {t('actions.confirm')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}


