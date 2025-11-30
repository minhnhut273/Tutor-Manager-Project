import React from 'react';
import { useTranslation } from '../../lib/translations';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '../ui/sheet';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '../ui/dialog';
import { Textarea } from '../ui/textarea';
import { Search, Calendar as CalendarIcon, Clock, MapPin, User, FileText, X, AlertCircle } from 'lucide-react';
import { mockAppointments, Appointment, mockTimeSlots, TimeSlot } from '../../lib/mock-data';
import { format, parseISO, isFuture, isAfter } from 'date-fns';
import { vi, enUS } from 'date-fns/locale';
import { toast } from 'sonner@2.0.3';

interface MyAppointmentsPageProps {
  language: 'vi' | 'en';
  currentStudentId?: string;
}

export function MyAppointmentsPage({ language, currentStudentId = '1' }: MyAppointmentsPageProps) {
  const { t } = useTranslation(language);
  
  const [appointments, setAppointments] = React.useState<Appointment[]>(
    mockAppointments.filter(apt => apt.studentId === currentStudentId)
  );
  const [searchQuery, setSearchQuery] = React.useState('');
  const [filterStatus, setFilterStatus] = React.useState('all');
  const [filterTutor, setFilterTutor] = React.useState('all');
  
  // Detail drawer
  const [selectedAppointment, setSelectedAppointment] = React.useState<Appointment | null>(null);
  const [showDetailDrawer, setShowDetailDrawer] = React.useState(false);
  
  // Cancel dialog
  const [showCancelDialog, setShowCancelDialog] = React.useState(false);
  const [cancelReason, setCancelReason] = React.useState('');
  
  // Reschedule dialog
  const [showRescheduleDialog, setShowRescheduleDialog] = React.useState(false);
  const [selectedNewSlot, setSelectedNewSlot] = React.useState<TimeSlot | null>(null);
  const [rescheduleReason, setRescheduleReason] = React.useState('');
  const [availableSlots, setAvailableSlots] = React.useState<TimeSlot[]>([]);

  // Get unique tutors
  const uniqueTutors = Array.from(new Set(appointments.map(apt => apt.tutorName)));

  // Filter appointments
  const filteredAppointments = appointments.filter(apt => {
    const matchSearch = searchQuery === '' || 
      apt.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.tutorName.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchStatus = filterStatus === 'all' || 
      (filterStatus === 'rescheduleRequest' ? apt.status === 'Yêu cầu dời' : apt.status === filterStatus);
    
    const matchTutor = filterTutor === 'all' || apt.tutorName === filterTutor;
    
    return matchSearch && matchStatus && matchTutor;
  });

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

  const handleViewDetails = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setShowDetailDrawer(true);
  };

  const handleCancelClick = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setCancelReason('');
    setShowCancelDialog(true);
  };

  const handleCancelConfirm = () => {
    if (!selectedAppointment || !cancelReason.trim()) {
      return;
    }

    const updatedAppointments = appointments.map(apt => 
      apt.id === selectedAppointment.id
        ? { ...apt, status: 'Đã hủy' as const, cancelReason, updatedAt: new Date().toISOString() }
        : apt
    );

    setAppointments(updatedAppointments);
    toast.success(t('myAppointments.appointmentCancelled'));
    setShowCancelDialog(false);
    setSelectedAppointment(null);
    setCancelReason('');
  };

  const handleRescheduleClick = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setRescheduleReason('');
    setSelectedNewSlot(null);
    
    // Get available slots for this tutor (future slots that are not booked)
    const tutorSlots = mockTimeSlots.filter(slot => 
      slot.tutorId === appointment.tutorId &&
      !slot.isBooked &&
      isFuture(parseISO(`${slot.date}T${slot.startTime}`))
    );
    
    setAvailableSlots(tutorSlots);
    setShowRescheduleDialog(true);
  };

  const handleRescheduleConfirm = () => {
    if (!selectedAppointment || !selectedNewSlot || !rescheduleReason.trim()) {
      return;
    }

    const updatedAppointments = appointments.map(apt => 
      apt.id === selectedAppointment.id
        ? { 
            ...apt, 
            status: 'Yêu cầu dời' as const,
            rescheduleRequest: {
              newSlotId: selectedNewSlot.id,
              newDate: selectedNewSlot.date,
              newStartTime: selectedNewSlot.startTime,
              newEndTime: selectedNewSlot.endTime,
              reason: rescheduleReason,
              requestedAt: new Date().toISOString(),
            },
            updatedAt: new Date().toISOString(),
          }
        : apt
    );

    setAppointments(updatedAppointments);
    toast.success(t('myAppointments.requestSentSuccess'));
    setShowRescheduleDialog(false);
    setSelectedAppointment(null);
    setSelectedNewSlot(null);
    setRescheduleReason('');
  };

  const canCancelOrReschedule = (appointment: Appointment) => {
    return appointment.status === 'Xác nhận' && isFuture(parseISO(`${appointment.date}T${appointment.startTime}`));
  };

  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-neutral-900 dark:text-neutral-50 mb-2">
          {t('myAppointments.title')}
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400">
          {t('myAppointments.subtitle')}
        </p>
      </div>

      {/* Filters */}
      <Card className="p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label>{t('actions.search')}</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <Input
                placeholder={language === 'vi' ? 'Tìm theo môn học, tutor...' : 'Search by subject, tutor...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label>{t('myAppointments.filterByStatus')}</Label>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('myAppointments.allStatuses')}</SelectItem>
                <SelectItem value="Mới">{t('appointmentStatus.new')}</SelectItem>
                <SelectItem value="Xác nhận">{t('appointmentStatus.confirmed')}</SelectItem>
                <SelectItem value="rescheduleRequest">{t('appointmentStatus.rescheduleRequest')}</SelectItem>
                <SelectItem value="Đã dời">{t('appointmentStatus.rescheduled')}</SelectItem>
                <SelectItem value="Đã hủy">{t('appointmentStatus.cancelled')}</SelectItem>
                <SelectItem value="Hoàn thành">{t('appointmentStatus.completed')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>{t('myAppointments.filterByTutor')}</Label>
            <Select value={filterTutor} onValueChange={setFilterTutor}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('myAppointments.allTutors')}</SelectItem>
                {uniqueTutors.map((tutor) => (
                  <SelectItem key={tutor} value={tutor}>{tutor}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Appointments Table */}
      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('schedule.subject')}</TableHead>
                <TableHead>{t('tutors')}</TableHead>
                <TableHead>{t('schedule.date')}</TableHead>
                <TableHead>{t('schedule.time')}</TableHead>
                <TableHead>{t('schedule.location')}</TableHead>
                <TableHead>{t('schedule.status')}</TableHead>
                <TableHead className="text-right">{t('schedule.actions')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAppointments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-neutral-500 dark:text-neutral-400">
                    {t('myAppointments.noAppointments')}
                  </TableCell>
                </TableRow>
              ) : (
                filteredAppointments.map((appointment) => (
                  <TableRow key={appointment.id}>
                    <TableCell className="text-neutral-900 dark:text-neutral-50">{appointment.subject}</TableCell>
                    <TableCell className="text-neutral-600 dark:text-neutral-400">{appointment.tutorName}</TableCell>
                    <TableCell className="text-sm text-neutral-600 dark:text-neutral-400">
                      {format(parseISO(appointment.date), 'PP', { locale: language === 'vi' ? vi : enUS })}
                    </TableCell>
                    <TableCell className="text-sm text-neutral-600 dark:text-neutral-400">
                      {appointment.startTime} - {appointment.endTime}
                    </TableCell>
                    <TableCell className="text-sm text-neutral-600 dark:text-neutral-400">
                      {appointment.location}
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(appointment.status)}>
                        {getStatusText(appointment.status)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewDetails(appointment)}
                        >
                          {t('myAppointments.viewDetails')}
                        </Button>
                        {canCancelOrReschedule(appointment) && (
                          <>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRescheduleClick(appointment)}
                            >
                              {t('myAppointments.requestReschedule')}
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleCancelClick(appointment)}
                              className="text-red-600 hover:text-red-700"
                            >
                              {t('myAppointments.cancelAppointment')}
                            </Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Detail Drawer */}
      <Sheet open={showDetailDrawer} onOpenChange={setShowDetailDrawer}>
        <SheetContent className="w-[500px] overflow-y-auto">
          <SheetHeader>
            <SheetTitle>{t('myAppointments.appointmentDetails')}</SheetTitle>
            <SheetDescription>
              {selectedAppointment && format(parseISO(selectedAppointment.date), 'PP', { locale: language === 'vi' ? vi : enUS })}
            </SheetDescription>
          </SheetHeader>
          
          {selectedAppointment && (
            <div className="mt-6 space-y-6">
              {/* Status */}
              <div>
                <Badge variant={getStatusBadgeVariant(selectedAppointment.status)} className="mb-4">
                  {getStatusText(selectedAppointment.status)}
                </Badge>
              </div>

              {/* Subject & Content */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
                  <FileText className="w-4 h-4" />
                  <span>{t('schedule.subject')}</span>
                </div>
                <p className="text-neutral-900 dark:text-neutral-50">{selectedAppointment.subject}</p>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">{selectedAppointment.content}</p>
              </div>

              {/* Tutor */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
                  <User className="w-4 h-4" />
                  <span>{t('tutors')}</span>
                </div>
                <p className="text-neutral-900 dark:text-neutral-50">{selectedAppointment.tutorName}</p>
              </div>

              {/* Date & Time */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
                  <CalendarIcon className="w-4 h-4" />
                  <span>{t('schedule.date')}</span>
                </div>
                <p className="text-neutral-900 dark:text-neutral-50">
                  {format(parseISO(selectedAppointment.date), 'PPPP', { locale: language === 'vi' ? vi : enUS })}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
                  <Clock className="w-4 h-4" />
                  <span>{t('schedule.time')}</span>
                </div>
                <p className="text-neutral-900 dark:text-neutral-50">
                  {selectedAppointment.startTime} - {selectedAppointment.endTime}
                </p>
              </div>

              {/* Location */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
                  <MapPin className="w-4 h-4" />
                  <span>{t('schedule.location')}</span>
                </div>
                <p className="text-neutral-900 dark:text-neutral-50">{selectedAppointment.location}</p>
              </div>

              {/* Reschedule Request */}
              {selectedAppointment.rescheduleRequest && (
                <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg space-y-2">
                  <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
                    <AlertCircle className="w-4 h-4" />
                    <span className="font-medium">{t('myAppointments.requestRescheduleTitle')}</span>
                  </div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {t('myAppointments.newSlot')}: {format(parseISO(selectedAppointment.rescheduleRequest.newDate), 'PP', { locale: language === 'vi' ? vi : enUS })} • {selectedAppointment.rescheduleRequest.newStartTime} - {selectedAppointment.rescheduleRequest.newEndTime}
                  </p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {t('myAppointments.rescheduleReason')}: {selectedAppointment.rescheduleRequest.reason}
                  </p>
                </div>
              )}

              {/* Cancel Reason */}
              {selectedAppointment.cancelReason && (
                <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg space-y-2">
                  <p className="text-sm text-red-700 dark:text-red-400 font-medium">
                    {t('myAppointments.cancelReason')}
                  </p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {selectedAppointment.cancelReason}
                  </p>
                </div>
              )}

              {/* Reschedule History */}
              {selectedAppointment.rescheduleHistory && selectedAppointment.rescheduleHistory.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    {t('myAppointments.rescheduleHistory')}
                  </p>
                  <div className="space-y-2">
                    {selectedAppointment.rescheduleHistory.map((history, index) => (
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
          )}
        </SheetContent>
      </Sheet>

      {/* Cancel Dialog */}
      <AlertDialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('myAppointments.cancelConfirmTitle')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('myAppointments.cancelConfirmMessage')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          
          <div className="py-4">
            <Label htmlFor="cancel-reason">{t('myAppointments.cancelReason')}</Label>
            <Textarea
              id="cancel-reason"
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              placeholder={t('myAppointments.cancelReasonPlaceholder')}
              className="mt-2"
              rows={3}
            />
          </div>

          <AlertDialogFooter>
            <AlertDialogCancel>{t('actions.cancel')}</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleCancelConfirm}
              disabled={!cancelReason.trim()}
              className="bg-red-600 hover:bg-red-700"
            >
              {t('actions.confirm')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Reschedule Dialog */}
      <Dialog open={showRescheduleDialog} onOpenChange={setShowRescheduleDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{t('myAppointments.requestRescheduleTitle')}</DialogTitle>
            <DialogDescription>{t('myAppointments.requestRescheduleMessage')}</DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            {availableSlots.length === 0 ? (
              <div className="text-center py-8">
                <AlertCircle className="w-12 h-12 mx-auto mb-4 text-neutral-400" />
                <p className="text-neutral-900 dark:text-neutral-50 mb-2">
                  {t('myAppointments.noAvailableSlots')}
                </p>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {t('myAppointments.noAvailableSlotsMessage')}
                </p>
              </div>
            ) : (
              <>
                <div className="space-y-2">
                  <Label>{t('myAppointments.selectNewSlot')}</Label>
                  <Select 
                    value={selectedNewSlot?.id || ''} 
                    onValueChange={(value) => {
                      const slot = availableSlots.find(s => s.id === value);
                      setSelectedNewSlot(slot || null);
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={language === 'vi' ? 'Chọn slot...' : 'Select slot...'} />
                    </SelectTrigger>
                    <SelectContent>
                      {availableSlots.map((slot) => (
                        <SelectItem key={slot.id} value={slot.id}>
                          {format(parseISO(slot.date), 'PP', { locale: language === 'vi' ? vi : enUS })} • {slot.startTime} - {slot.endTime} • {slot.location}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reschedule-reason">{t('myAppointments.rescheduleReason')}</Label>
                  <Textarea
                    id="reschedule-reason"
                    value={rescheduleReason}
                    onChange={(e) => setRescheduleReason(e.target.value)}
                    placeholder={t('myAppointments.rescheduleReasonPlaceholder')}
                    rows={3}
                  />
                </div>
              </>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRescheduleDialog(false)}>
              {t('actions.cancel')}
            </Button>
            {availableSlots.length > 0 && (
              <Button 
                onClick={handleRescheduleConfirm}
                disabled={!selectedNewSlot || !rescheduleReason.trim()}
                className="bg-[#0d47a1] hover:bg-[#0d47a1]/90"
              >
                {t('actions.confirm')}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
