import React from 'react';
import { useTranslation } from '../../lib/translations';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '../ui/dialog';
import { Calendar, Clock, MapPin, Search, Star, User, BookOpen, ArrowLeft } from 'lucide-react';
import { RescheduleDialog } from '../RescheduleDialog';
import { CancelAppointmentDialog } from '../CancelAppointmentDialog';
import { mockTutors, mockTimeSlots, mockAppointments, Tutor, TimeSlot, Appointment } from '../../lib/mock-data';
import { format } from 'date-fns';
import { vi, enUS } from 'date-fns/locale';
import { toast } from 'sonner@2.0.3';

interface StudentBookingPageProps {
  language: 'vi' | 'en';
}

export function StudentBookingPage({ language }: StudentBookingPageProps) {
  const { t } = useTranslation(language);
  const studentId = '1'; // Mock current student ID
  const studentName = 'Nguyễn Văn An';
  
  const [tutors] = React.useState<Tutor[]>(mockTutors);
  const [timeSlots, setTimeSlots] = React.useState<TimeSlot[]>(mockTimeSlots);
  const [appointments, setAppointments] = React.useState<Appointment[]>(
    mockAppointments.filter(apt => apt.studentId === studentId)
  );
  
  const [searchQuery, setSearchQuery] = React.useState('');
  const [filterFaculty, setFilterFaculty] = React.useState('all');
  const [filterRating, setFilterRating] = React.useState('all');
  const [selectedTutor, setSelectedTutor] = React.useState<Tutor | null>(null);
  const [selectedSlot, setSelectedSlot] = React.useState<TimeSlot | null>(null);
  const [showBookingDialog, setShowBookingDialog] = React.useState(false);
  const [showRescheduleDialog, setShowRescheduleDialog] = React.useState(false);
  const [showCancelDialog, setShowCancelDialog] = React.useState(false);
  const [selectedAppointment, setSelectedAppointment] = React.useState<Appointment | null>(null);
  
  const [bookingSubject, setBookingSubject] = React.useState('');
  const [bookingContent, setBookingContent] = React.useState('');

  // Filter tutors
  const filteredTutors = tutors.filter(tutor => {
    const matchSearch = searchQuery === '' || 
      tutor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tutor.expertise.some(exp => exp.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchFaculty = filterFaculty === 'all' || tutor.faculty === filterFaculty;
    const matchRating = filterRating === 'all' || 
      (filterRating === '4+' && tutor.rating >= 4.0) ||
      (filterRating === '4.5+' && tutor.rating >= 4.5);
    
    return matchSearch && matchFaculty && matchRating;
  });

  // Get available slots for selected tutor
  const getAvailableSlotsForTutor = (tutorId: string) => {
    return timeSlots.filter(slot => 
      slot.tutorId === tutorId && 
      !slot.isBooked && 
      new Date(slot.date) >= new Date()
    );
  };

  // Get unique faculties
  const faculties = Array.from(new Set(tutors.map(t => t.faculty)));

  const handleSelectTutor = (tutor: Tutor) => {
    setSelectedTutor(tutor);
  };

  const handleSelectSlot = (slot: TimeSlot) => {
    setSelectedSlot(slot);
    setShowBookingDialog(true);
  };

  const handleConfirmBooking = () => {
    if (!selectedTutor || !selectedSlot) return;
    
    if (!bookingSubject.trim() || !bookingContent.trim()) {
      toast.error(language === 'vi' ? 'Vui lòng điền đầy đủ thông tin' : 'Please fill in all fields');
      return;
    }

    const newAppointment: Appointment = {
      id: `apt-${Date.now()}`,
      tutorId: selectedTutor.id,
      tutorName: selectedTutor.name,
      studentId,
      studentName,
      slotId: selectedSlot.id,
      subject: bookingSubject,
      content: bookingContent,
      date: selectedSlot.date,
      startTime: selectedSlot.startTime,
      endTime: selectedSlot.endTime,
      location: selectedSlot.location,
      status: 'Mới',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Update slot as booked
    const updatedSlots = timeSlots.map(slot => 
      slot.id === selectedSlot.id ? { ...slot, isBooked: true } : slot
    );

    setAppointments([...appointments, newAppointment]);
    setTimeSlots(updatedSlots);
    setShowBookingDialog(false);
    setBookingSubject('');
    setBookingContent('');
    setSelectedSlot(null);
    setSelectedTutor(null);
    
    toast.success(t('booking.bookingSuccess'));
  };

  const handleRescheduleAppointment = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setShowRescheduleDialog(true);
  };

  const confirmReschedule = (newSlotId: string, reason: string) => {
    if (!selectedAppointment) return;

    const newSlot = timeSlots.find(slot => slot.id === newSlotId);
    if (!newSlot) return;

    // Update appointment
    const updatedAppointments = appointments.map(apt => {
      if (apt.id === selectedAppointment.id) {
        const history = apt.rescheduleHistory || [];
        return {
          ...apt,
          slotId: newSlotId,
          date: newSlot.date,
          startTime: newSlot.startTime,
          endTime: newSlot.endTime,
          location: newSlot.location,
          status: 'Đã dời' as const,
          updatedAt: new Date().toISOString(),
          rescheduleHistory: [
            ...history,
            {
              oldDate: apt.date,
              oldTime: `${apt.startTime} - ${apt.endTime}`,
              newDate: newSlot.date,
              newTime: `${newSlot.startTime} - ${newSlot.endTime}`,
              reason,
              timestamp: new Date().toISOString(),
            }
          ],
        };
      }
      return apt;
    });

    // Update slot booking status
    const updatedSlots = timeSlots.map(slot => {
      if (slot.id === selectedAppointment.slotId) {
        return { ...slot, isBooked: false };
      }
      if (slot.id === newSlotId) {
        return { ...slot, isBooked: true };
      }
      return slot;
    });

    setAppointments(updatedAppointments);
    setTimeSlots(updatedSlots);
    toast.success(t('booking.rescheduleSuccess'));
    setSelectedAppointment(null);
  };

  const handleCancelAppointment = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setShowCancelDialog(true);
  };

  const confirmCancel = (reason: string) => {
    if (!selectedAppointment) return;

    // Update appointment
    const updatedAppointments = appointments.map(apt => {
      if (apt.id === selectedAppointment.id) {
        return {
          ...apt,
          status: 'Đã hủy' as const,
          cancelReason: reason,
          updatedAt: new Date().toISOString(),
        };
      }
      return apt;
    });

    // Update slot booking status
    const updatedSlots = timeSlots.map(slot => {
      if (slot.id === selectedAppointment.slotId) {
        return { ...slot, isBooked: false };
      }
      return slot;
    });

    setAppointments(updatedAppointments);
    setTimeSlots(updatedSlots);
    toast.success(t('booking.cancelSuccess'));
    setSelectedAppointment(null);
  };

  const getStatusBadgeVariant = (status: Appointment['status']) => {
    switch (status) {
      case 'Mới':
        return 'default';
      case 'Xác nhận':
        return 'default';
      case 'Đã dời':
        return 'secondary';
      case 'Đã hủy':
        return 'destructive';
      case 'Hoàn thành':
        return 'outline';
      default:
        return 'default';
    }
  };

  const getStatusText = (status: Appointment['status']) => {
    const statusMap: Record<string, string> = {
      'Mới': language === 'vi' ? 'Mới' : 'New',
      'Xác nhận': language === 'vi' ? 'Xác nhận' : 'Confirmed',
      'Đã dời': language === 'vi' ? 'Đã dời' : 'Rescheduled',
      'Đã hủy': language === 'vi' ? 'Đã hủy' : 'Cancelled',
      'Hoàn thành': language === 'vi' ? 'Hoàn thành' : 'Completed',
    };
    return statusMap[status] || status;
  };

  const availableSlotsForReschedule = selectedAppointment 
    ? getAvailableSlotsForTutor(selectedAppointment.tutorId)
    : [];

  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-neutral-900 dark:text-neutral-50 mb-2">
          {t('booking.title')}
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400">
          {language === 'vi' 
            ? 'Tìm kiếm và đặt lịch hẹn với tutor' 
            : 'Find and book appointments with tutors'}
        </p>
      </div>

      {selectedTutor ? (
        /* Tutor Detail View */
        <div className="space-y-6">
          <Button variant="ghost" onClick={() => setSelectedTutor(null)}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('actions.back')}
          </Button>

          {/* Tutor Info Card */}
          <Card className="p-6">
            <div className="flex items-start gap-6">
              <div className="w-20 h-20 rounded-full bg-[#0d47a1] flex items-center justify-center">
                <User className="w-10 h-10 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-neutral-900 dark:text-neutral-50 mb-2">{selectedTutor.name}</h2>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-neutral-500 dark:text-neutral-400">
                      {language === 'vi' ? 'Khoa' : 'Faculty'}:
                    </span>
                    <span className="ml-2 text-neutral-900 dark:text-neutral-50">{selectedTutor.faculty}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 dark:text-neutral-400">
                      {language === 'vi' ? 'Đánh giá' : 'Rating'}:
                    </span>
                    <span className="ml-2 text-neutral-900 dark:text-neutral-50 inline-flex items-center gap-1">
                      <Star className="w-4 h-4 fill-[#fbbf24] text-[#fbbf24]" />
                      {selectedTutor.rating.toFixed(1)}
                    </span>
                  </div>
                  <div>
                    <span className="text-neutral-500 dark:text-neutral-400">Email:</span>
                    <span className="ml-2 text-neutral-900 dark:text-neutral-50">{selectedTutor.email}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 dark:text-neutral-400">
                      {language === 'vi' ? 'Số buổi dạy' : 'Sessions'}:
                    </span>
                    <span className="ml-2 text-neutral-900 dark:text-neutral-50">{selectedTutor.totalSessions}</span>
                  </div>
                </div>
                <div className="mt-4">
                  <span className="text-neutral-500 dark:text-neutral-400 text-sm">
                    {language === 'vi' ? 'Chuyên môn' : 'Expertise'}:
                  </span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedTutor.expertise.map((exp, i) => (
                      <Badge key={i} variant="secondary">{exp}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Available Slots */}
          <div>
            <h3 className="text-neutral-900 dark:text-neutral-50 mb-4">{t('booking.availableSlots')}</h3>
            {getAvailableSlotsForTutor(selectedTutor.id).length === 0 ? (
              <Card className="p-8 text-center text-neutral-500 dark:text-neutral-400">
                {t('booking.noSlots')}
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {getAvailableSlotsForTutor(selectedTutor.id).map((slot) => (
                  <Card 
                    key={slot.id} 
                    className="p-4 hover:border-[#0d47a1] transition-colors cursor-pointer"
                    onClick={() => handleSelectSlot(slot)}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-neutral-400" />
                        <span className="text-neutral-900 dark:text-neutral-50">
                          {format(new Date(slot.date), 'PPP', { locale: language === 'vi' ? vi : enUS })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4 text-neutral-400" />
                        <span className="text-neutral-900 dark:text-neutral-50">
                          {slot.startTime} - {slot.endTime}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-neutral-400" />
                        <span className="text-neutral-600 dark:text-neutral-400">{slot.location}</span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Tabs View */
        <Tabs defaultValue="find" className="space-y-6">
          <TabsList>
            <TabsTrigger value="find">
              <Search className="w-4 h-4 mr-2" />
              {t('booking.findTutor')}
            </TabsTrigger>
            <TabsTrigger value="bookings">
              <BookOpen className="w-4 h-4 mr-2" />
              {t('booking.myBookings')}
            </TabsTrigger>
          </TabsList>

          {/* Tab 1: Find Tutor */}
          <TabsContent value="find" className="space-y-6">
            {/* Filters */}
            <Card className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>{t('actions.search')}</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                    <Input
                      placeholder={language === 'vi' ? 'Tìm theo tên, môn...' : 'Search by name, subject...'}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>{t('booking.filterByFaculty')}</Label>
                  <Select value={filterFaculty} onValueChange={setFilterFaculty}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{language === 'vi' ? 'Tất cả' : 'All'}</SelectItem>
                      {faculties.map((faculty) => (
                        <SelectItem key={faculty} value={faculty}>{faculty}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>{t('booking.filterByRating')}</Label>
                  <Select value={filterRating} onValueChange={setFilterRating}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{language === 'vi' ? 'Tất cả' : 'All'}</SelectItem>
                      <SelectItem value="4+">4.0+</SelectItem>
                      <SelectItem value="4.5+">4.5+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>

            {/* Tutor List */}
            {filteredTutors.length === 0 ? (
              <Card className="p-8 text-center text-neutral-500 dark:text-neutral-400">
                {t('booking.noTutors')}
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredTutors.map((tutor) => (
                  <Card key={tutor.id} className="p-6 hover:border-[#0d47a1] transition-colors">
                    <div className="flex gap-4">
                      <div className="w-16 h-16 rounded-full bg-[#0d47a1] flex items-center justify-center flex-shrink-0">
                        <User className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-neutral-900 dark:text-neutral-50 mb-1">{tutor.name}</h3>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-2">{tutor.faculty}</p>
                        <div className="flex items-center gap-4 text-sm mb-3">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-[#fbbf24] text-[#fbbf24]" />
                            <span>{tutor.rating.toFixed(1)}</span>
                          </div>
                          <div className="text-neutral-500 dark:text-neutral-400">
                            {tutor.totalSessions} {language === 'vi' ? 'buổi' : 'sessions'}
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1 mb-3">
                          {tutor.expertise.slice(0, 3).map((exp, i) => (
                            <Badge key={i} variant="secondary" className="text-xs">{exp}</Badge>
                          ))}
                        </div>
                        <Button 
                          size="sm" 
                          onClick={() => handleSelectTutor(tutor)}
                          className="w-full bg-[#0d47a1] hover:bg-[#0d47a1]/90"
                        >
                          {t('booking.selectTutor')}
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Tab 2: My Bookings */}
          <TabsContent value="bookings" className="space-y-6">
            <Card>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{t('schedule.tutor')}</TableHead>
                      <TableHead>{t('schedule.subject')}</TableHead>
                      <TableHead>{t('schedule.date')}</TableHead>
                      <TableHead>{t('schedule.time')}</TableHead>
                      <TableHead>{t('schedule.location')}</TableHead>
                      <TableHead>{t('schedule.status')}</TableHead>
                      <TableHead className="text-right">{t('schedule.actions')}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {appointments.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8 text-neutral-500 dark:text-neutral-400">
                          {language === 'vi' ? 'Chưa có lịch hẹn nào' : 'No appointments yet'}
                        </TableCell>
                      </TableRow>
                    ) : (
                      appointments.map((apt) => (
                        <TableRow key={apt.id}>
                          <TableCell>{apt.tutorName}</TableCell>
                          <TableCell>
                            <div>
                              <div className="text-neutral-900 dark:text-neutral-50">{apt.subject}</div>
                              <div className="text-sm text-neutral-500 dark:text-neutral-400 line-clamp-1">{apt.content}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            {format(new Date(apt.date), 'PP', { locale: language === 'vi' ? vi : enUS })}
                          </TableCell>
                          <TableCell>{apt.startTime} - {apt.endTime}</TableCell>
                          <TableCell>{apt.location}</TableCell>
                          <TableCell>
                            <Badge variant={getStatusBadgeVariant(apt.status)}>
                              {getStatusText(apt.status)}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            {(apt.status === 'Mới' || apt.status === 'Xác nhận') && (
                              <div className="flex justify-end gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleRescheduleAppointment(apt)}
                                >
                                  {t('schedule.reschedule')}
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleCancelAppointment(apt)}
                                  className="text-red-600 hover:text-red-700"
                                >
                                  {t('schedule.cancelAppointment')}
                                </Button>
                              </div>
                            )}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      )}

      {/* Booking Confirmation Dialog */}
      <Dialog open={showBookingDialog} onOpenChange={setShowBookingDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{t('booking.confirmBooking')}</DialogTitle>
            <DialogDescription>
              {language === 'vi' 
                ? 'Điền thông tin cho lịch hẹn của bạn' 
                : 'Fill in details for your appointment'}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            {selectedSlot && (
              <Card className="p-4 bg-neutral-50 dark:bg-neutral-800">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-neutral-400" />
                    <span>{format(new Date(selectedSlot.date), 'PPP', { locale: language === 'vi' ? vi : enUS })}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-neutral-400" />
                    <span>{selectedSlot.startTime} - {selectedSlot.endTime}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-neutral-400" />
                    <span>{selectedSlot.location}</span>
                  </div>
                </div>
              </Card>
            )}

            <div className="space-y-2">
              <Label htmlFor="subject">{t('schedule.subject')}</Label>
              <Input
                id="subject"
                placeholder={language === 'vi' ? 'Ví dụ: Cấu trúc dữ liệu' : 'e.g., Data Structures'}
                value={bookingSubject}
                onChange={(e) => setBookingSubject(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">{t('schedule.content')}</Label>
              <Textarea
                id="content"
                placeholder={language === 'vi' ? 'Mô tả nội dung cần học...' : 'Describe what you want to learn...'}
                value={bookingContent}
                onChange={(e) => setBookingContent(e.target.value)}
                rows={3}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowBookingDialog(false)}>
              {t('actions.cancel')}
            </Button>
            <Button onClick={handleConfirmBooking} className="bg-[#0d47a1] hover:bg-[#0d47a1]/90">
              {t('actions.confirm')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reschedule Dialog */}
      <RescheduleDialog
        open={showRescheduleDialog}
        onOpenChange={setShowRescheduleDialog}
        onConfirm={confirmReschedule}
        availableSlots={availableSlotsForReschedule}
        language={language}
      />

      {/* Cancel Dialog */}
      <CancelAppointmentDialog
        open={showCancelDialog}
        onOpenChange={setShowCancelDialog}
        onConfirm={confirmCancel}
        language={language}
      />
    </div>
  );
}
