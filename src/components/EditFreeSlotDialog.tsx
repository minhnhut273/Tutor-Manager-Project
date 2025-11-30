// import React from 'react';
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from './ui/dialog';
// import { Button } from './ui/button';
// import { Label } from './ui/label';
// import { Input } from './ui/input';
// import { Calendar } from './ui/calendar';
// import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
// import { Calendar as CalendarIcon } from 'lucide-react';
// import { useTranslation } from '../lib/translations';
// import { format } from 'date-fns';
// import { vi, enUS } from 'date-fns/locale';
// import { TimeSlot } from '../lib/mock-data';

// interface EditFreeSlotDialogProps {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
//   onConfirm: (data: {
//     date: Date;
//     startTime: string;
//     endTime: string;
//     location: string;
//   }) => void;
//   slot: TimeSlot | null;
//   language: 'vi' | 'en';
// }

// export function EditFreeSlotDialog({
//   open,
//   onOpenChange,
//   onConfirm,
//   slot,
//   language,
// }: EditFreeSlotDialogProps) {
//   const { t } = useTranslation(language);
  
//   const [date, setDate] = React.useState<Date | undefined>(undefined);
//   const [startTime, setStartTime] = React.useState('09:00');
//   const [endTime, setEndTime] = React.useState('11:00');
//   const [location, setLocation] = React.useState('');

//   // Initialize form with slot data when slot changes
//   React.useEffect(() => {
//     if (slot) {
//       setDate(new Date(slot.date));
//       setStartTime(slot.startTime);
//       setEndTime(slot.endTime);
//       setLocation(slot.location);
//     } else {
//       setDate(undefined);
//       setStartTime('09:00');
//       setEndTime('11:00');
//       setLocation('');
//     }
//   }, [slot]);

//   const handleSubmit = () => {
//     if (!date) return;

//     if (startTime >= endTime) {
//       return;
//     }

//     onConfirm({
//       date,
//       startTime,
//       endTime,
//       location,
//     });

//     onOpenChange(false);
//   };

//   const isValid = date && startTime && endTime && location && startTime < endTime;

//   // Generate time options (30-minute intervals)
//   const timeOptions = [];
//   for (let hour = 7; hour <= 20; hour++) {
//     for (let minute of ['00', '30']) {
//       const time = `${hour.toString().padStart(2, '0')}:${minute}`;
//       timeOptions.push(time);
//     }
//   }

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent>
//         <DialogHeader>
//           <DialogTitle>
//             {slot ? t('freeSlots.editSlot') : t('freeSlots.addSlot')}
//           </DialogTitle>
//           <DialogDescription>
//             {slot && slot.isBooked 
//               ? (language === 'vi' 
//                   ? 'Lịch rảnh này đã có lịch hẹn. Không thể chỉnh sửa.' 
//                   : 'This slot has a booking. Cannot edit.')
//               : (language === 'vi'
//                   ? 'Chọn ngày, giờ và địa điểm cho lịch rảnh'
//                   : 'Select date, time and location for your free slot')}
//           </DialogDescription>
//         </DialogHeader>

//         {slot && slot.isBooked ? (
//           <div className="py-8 text-center">
//             <p className="text-neutral-600 dark:text-neutral-400">
//               {language === 'vi'
//                 ? 'Vui lòng hủy hoặc dời lịch hẹn trước khi chỉnh sửa lịch rảnh này.'
//                 : 'Please cancel or reschedule the appointment before editing this slot.'}
//             </p>
//           </div>
//         ) : (
//           <div className="space-y-4 py-4">
//             {/* Date */}
//             <div className="space-y-2">
//               <Label>{t('freeSlots.slotDate')}</Label>
//               <Popover>
//                 <PopoverTrigger asChild>
//                   <Button
//                     variant="outline"
//                     className="w-full justify-start text-left font-normal"
//                   >
//                     <CalendarIcon className="mr-2 h-4 w-4" />
//                     {date ? (
//                       format(date, 'PPP', { locale: language === 'vi' ? vi : enUS })
//                     ) : (
//                       <span>{t('freeSlots.selectDate')}</span>
//                     )}
//                   </Button>
//                 </PopoverTrigger>
//                 <PopoverContent className="w-auto p-0 z-[9999]" align="start">
//                   <Calendar
//                     mode="single"
//                     selected={date}
//                     // month={month}
//                     onSelect={setDate}
//                     disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
//                     initialFocus
//                   />
//                 </PopoverContent>
                
// {/* 
//                 <PopoverContent 
//                   className="w-auto p-0" 
//                   align="start" 
//                   style={{ zIndex: 9999 }} 
//                 >
//                   <Calendar
//                     mode="single"
//                     selected={date}
//                     month={month}
//                     onMonthChange={setMonth}
//                     onSelect={handleSelectDate}
//                     initialFocus
//                     locale={language === 'vi' ? vi : enUS}
//                   />
//                 </PopoverContent> */}

//               </Popover>
//             </div>

//             {/* Time */}
//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label>{t('freeSlots.selectStartTime')}</Label>
//                 <Select value={startTime} onValueChange={setStartTime}>
//                   <SelectTrigger>
//                     <SelectValue />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {timeOptions.map((time) => (
//                       <SelectItem key={time} value={time}>
//                         {time}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div className="space-y-2">
//                 <Label>{t('freeSlots.selectEndTime')}</Label>
//                 <Select value={endTime} onValueChange={setEndTime}>
//                   <SelectTrigger>
//                     <SelectValue />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {timeOptions.map((time) => (
//                       <SelectItem key={time} value={time}>
//                         {time}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>
//             </div>

//             {/* Location */}
//             <div className="space-y-2">
//               <Label>{t('freeSlots.slotLocation')}</Label>
//               <Input
//                 type="text"
//                 placeholder={t('freeSlots.locationPlaceholder')}
//                 value={location}
//                 onChange={(e) => setLocation(e.target.value)}
//               />
//             </div>
//           </div>
//         )}

//         <DialogFooter>
//           <Button variant="outline" onClick={() => onOpenChange(false)}>
//             {t('actions.cancel')}
//           </Button>
//           {(!slot || !slot.isBooked) && (
//             <Button
//               onClick={handleSubmit}
//               disabled={!isValid}
//               className="bg-[#0d47a1] hover:bg-[#0d47a1]/90"
//             >
//               {t('actions.confirm')}
//             </Button>
//           )}
//         </DialogFooter>
//       </DialogContent>
//     </Dialog>
//   );
// }


import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { useTranslation } from "../lib/translations";
import { TimeSlot } from "../lib/mock-data";

interface EditFreeSlotDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (data: {
    date: Date;
    startTime: string;
    endTime: string;
    location: string;
  }) => void;
  slot: TimeSlot | null;
  language: "vi" | "en";
}

export function EditFreeSlotDialog({
  open,
  onOpenChange,
  onConfirm,
  slot,
  language,
}: EditFreeSlotDialogProps) {
  const { t } = useTranslation(language);

  // dùng string cho input date
  const [dateStr, setDateStr] = React.useState("");
  const [startTime, setStartTime] = React.useState("09:00");
  const [endTime, setEndTime] = React.useState("11:00");
  const [location, setLocation] = React.useState("");

  // Load data khi mở dialog
  React.useEffect(() => {
    if (slot) {
      const d = new Date(slot.date);
      const formatted = `${d.getFullYear()}-${String(
        d.getMonth() + 1
      ).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

      setDateStr(formatted);
      setStartTime(slot.startTime);
      setEndTime(slot.endTime);
      setLocation(slot.location);
    } else {
      setDateStr("");
      setStartTime("09:00");
      setEndTime("11:00");
      setLocation("");
    }
  }, [slot]);

  const handleSubmit = () => {
    if (!dateStr) return;
    if (startTime >= endTime) return;
    if (!location.trim()) return;

    const date = new Date(dateStr);

    onConfirm({
      date,
      startTime,
      endTime,
      location,
    });

    onOpenChange(false);
  };

  // time options 30 phút
  const timeOptions = [];
  for (let hour = 7; hour <= 20; hour++) {
    for (let minute of ["00", "30"]) {
      const time = `${hour.toString().padStart(2, "0")}:${minute}`;
      timeOptions.push(time);
    }
  }

  const isValid =
    dateStr && startTime && endTime && location && startTime < endTime;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("freeSlots.editSlot")}</DialogTitle>
          <DialogDescription>
            {t("freeSlots.editDescription")}
          </DialogDescription>
        </DialogHeader>

        {/* Nếu slot có appointment → không thể chỉnh sửa */}
        {slot && slot.isBooked ? (
          <div className="py-8 text-center">
            <p className="text-neutral-600 dark:text-neutral-400">
              {language === "vi"
                ? "Lịch rảnh này đã có lịch hẹn. Không thể chỉnh sửa."
                : "This slot has a booking. Cannot edit."}
            </p>
          </div>
        ) : (
          <div className="space-y-4 py-4">
            {/* Ngày */}
            <div className="space-y-2">
              <Label>{t("freeSlots.slotDate")}</Label>
              <Input
                type="date"
                value={dateStr}
                onChange={(e) => setDateStr(e.target.value)}
              />
            </div>

            {/* Giờ bắt đầu & kết thúc */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>{t("freeSlots.selectStartTime")}</Label>
                <Select value={startTime} onValueChange={setStartTime}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {timeOptions.map((time) => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>{t("freeSlots.selectEndTime")}</Label>
                <Select value={endTime} onValueChange={setEndTime}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {timeOptions.map((time) => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Địa điểm */}
            <div className="space-y-2">
              <Label>{t("freeSlots.slotLocation")}</Label>
              <Input
                type="text"
                placeholder="H1-201"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
          </div>
        )}

        {/* Footer */}
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {t("actions.cancel")}
          </Button>

          {!slot?.isBooked && (
            <Button
              onClick={handleSubmit}
              disabled={!isValid}
              className="bg-[#0d47a1] hover:bg-[#0d47a1]/90"
            >
              {t("actions.confirm")}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
