import React from 'react';
import { useTranslation } from '../../lib/translations';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Calendar, Clock, MapPin, Plus, Edit, Trash2, CalendarDays } from 'lucide-react';
import { AddFreeSlotDialog } from '../AddFreeSlotDialog';
import { EditFreeSlotDialog } from '../EditFreeSlotDialog';
import { RescheduleDialog } from '../RescheduleDialog';
import { CancelAppointmentDialog } from '../CancelAppointmentDialog';
import { mockTimeSlots, mockAppointments, TimeSlot, Appointment } from '../../lib/mock-data';
import { format } from 'date-fns';
import { vi, enUS } from 'date-fns/locale';
import { toast } from 'sonner@2.0.3';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog';

interface TutorSchedulePageProps {
  language: 'vi' | 'en';
}

export function TutorSchedulePage({ language }: TutorSchedulePageProps) {
  const { t } = useTranslation(language);
  const tutorId = '1'; // Mock current tutor ID
  
  const [timeSlots, setTimeSlots] = React.useState<TimeSlot[]>(
    mockTimeSlots.filter(slot => slot.tutorId === tutorId)
  );
  const [appointments, setAppointments] = React.useState<Appointment[]>(
    mockAppointments.filter(apt => apt.tutorId === tutorId)
  );
  
  const [showAddSlotDialog, setShowAddSlotDialog] = React.useState(false);
  const [showEditSlotDialog, setShowEditSlotDialog] = React.useState(false);
  const [showRescheduleDialog, setShowRescheduleDialog] = React.useState(false);
  const [showCancelDialog, setShowCancelDialog] = React.useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = React.useState(false);
  const [selectedAppointment, setSelectedAppointment] = React.useState<Appointment | null>(null);
  const [selectedSlot, setSelectedSlot] = React.useState<TimeSlot | null>(null);
  const [slotToEdit, setSlotToEdit] = React.useState<TimeSlot | null>(null);
  const [calendarView, setCalendarView] = React.useState<'month' | 'week' | 'day'>('week');

  const sortSlots = (slots: TimeSlot[]) =>
    [...slots].sort((a, b) => {
      const aTime = new Date(`${a.date}T${a.startTime}`);
      const bTime = new Date(`${b.date}T${b.startTime}`);
      return aTime.getTime() - bTime.getTime();
    });

  const handleAddSlot = (data: {
    date: Date;
    startTime: string;
    endTime: string;
    location: string;
  }) => {
    const dateStr = format(data.date, 'yyyy-MM-dd');
    
    // Check for conflicts
    const hasConflict = timeSlots.some(slot => 
      slot.date === dateStr &&
      ((data.startTime >= slot.startTime && data.startTime < slot.endTime) ||
       (data.endTime > slot.startTime && data.endTime <= slot.endTime) ||
       (data.startTime <= slot.startTime && data.endTime >= slot.endTime))
    );
    
    if (hasConflict) {
      toast.error(t('freeSlots.overlapError'), {
        description: t('freeSlots.overlapErrorMessage'),
      });
      return;
    }

    const newSlot: TimeSlot = {
      id: `slot-${Date.now()}`,
      tutorId,
      tutorName: 'Trần Thị Bình',
      date: dateStr,
      startTime: data.startTime,
      endTime: data.endTime,
      isBooked: false,
      location: data.location,
    };

    setTimeSlots((prev) => sortSlots([...prev, newSlot]));
    toast.success(t('freeSlots.slotAdded'));
    setShowAddSlotDialog(false);
  };

  const handleClickSlot = (slot: TimeSlot) => {
    setSlotToEdit(slot);
    setShowEditSlotDialog(true);
  };

  const handleEditSlot = (data: {
    date: Date;
    startTime: string;
    endTime: string;
    location: string;
  }) => {
    if (!slotToEdit) return;

    const dateStr = format(data.date, 'yyyy-MM-dd');
    
    // Check for conflicts with other slots (excluding current slot)
    const hasConflict = timeSlots.some(slot => 
      slot.id !== slotToEdit.id &&
      slot.date === dateStr &&
      ((data.startTime >= slot.startTime && data.startTime < slot.endTime) ||
       (data.endTime > slot.startTime && data.endTime <= slot.endTime) ||
       (data.startTime <= slot.startTime && data.endTime >= slot.endTime))
    );
    
    if (hasConflict) {
      toast.error(t('freeSlots.overlapError'), {
        description: t('freeSlots.overlapErrorMessage'),
      });
      return;
    }

    // Update the slot
    const updatedSlots = timeSlots.map(slot => {
      if (slot.id === slotToEdit.id) {
        return {
          ...slot,
          date: dateStr,
          startTime: data.startTime,
          endTime: data.endTime,
          location: data.location,
        };
      }
      return slot;
    });

    setTimeSlots(sortSlots(updatedSlots));
    toast.success(t('freeSlots.slotUpdated'));
    setSlotToEdit(null);
    setShowEditSlotDialog(false);
  };

  const handleDeleteSlot = (slot: TimeSlot) => {
    // Check if slot has appointment
    const hasAppointment = appointments.some(apt => apt.slotId === slot.id);
    
    if (hasAppointment) {
      toast.error(t('schedule.slotHasAppointment'), {
        description: language === 'vi' 
          ? 'Vui lòng hủy hoặc dời lịch hẹn trước khi xóa' 
          : 'Please cancel or reschedule the appointment first',
      });
      return;
    }

    setSelectedSlot(slot);
    setShowDeleteDialog(true);
  };

  const confirmDeleteSlot = () => {
    if (selectedSlot) {
      setTimeSlots(timeSlots.filter(slot => slot.id !== selectedSlot.id));
      toast.success(language === 'vi' ? 'Đã xóa lịch rảnh' : 'Slot deleted successfully');
      setSelectedSlot(null);
    }
    setShowDeleteDialog(false);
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
      'Yêu cầu dời': language === 'vi' ? 'Yêu cầu dời' : 'Reschedule Request',
      'Đã dời': language === 'vi' ? 'Đã dời' : 'Rescheduled',
      'Đã hủy': language === 'vi' ? 'Đã hủy' : 'Cancelled',
      'Hoàn thành': language === 'vi' ? 'Hoàn thành' : 'Completed',
    };
    return statusMap[status] || status;
  };

  const handleApproveReschedule = (appointment: Appointment) => {
    if (!appointment.rescheduleRequest) return;

    const newSlot = timeSlots.find(slot => slot.id === appointment.rescheduleRequest!.newSlotId);
    if (!newSlot) return;

    const updatedAppointments = appointments.map(apt => {
      if (apt.id === appointment.id) {
        const history = apt.rescheduleHistory || [];
        return {
          ...apt,
          slotId: appointment.rescheduleRequest!.newSlotId,
          date: appointment.rescheduleRequest!.newDate,
          startTime: appointment.rescheduleRequest!.newStartTime,
          endTime: appointment.rescheduleRequest!.newEndTime,
          status: 'Xác nhận' as const,
          updatedAt: new Date().toISOString(),
          rescheduleRequest: undefined,
          rescheduleHistory: [
            ...history,
            {
              oldDate: apt.date,
              oldTime: `${apt.startTime} - ${apt.endTime}`,
              newDate: appointment.rescheduleRequest!.newDate,
              newTime: `${appointment.rescheduleRequest!.newStartTime} - ${appointment.rescheduleRequest!.newEndTime}`,
              reason: appointment.rescheduleRequest!.reason,
              timestamp: new Date().toISOString(),
            }
          ],
        };
      }
      return apt;
    });

    // Update slot booking status
    const updatedSlots = timeSlots.map(slot => {
      if (slot.id === appointment.slotId) {
        return { ...slot, isBooked: false };
      }
      if (slot.id === appointment.rescheduleRequest!.newSlotId) {
        return { ...slot, isBooked: true };
      }
      return slot;
    });

    setAppointments(updatedAppointments);
    setTimeSlots(updatedSlots);
    toast.success(t('freeSlots.requestApproved'));
  };

  const handleRejectReschedule = (appointment: Appointment) => {
    const updatedAppointments = appointments.map(apt => {
      if (apt.id === appointment.id) {
        return {
          ...apt,
          status: 'Xác nhận' as const,
          rescheduleRequest: undefined,
          updatedAt: new Date().toISOString(),
        };
      }
      return apt;
    });

    setAppointments(updatedAppointments);
    toast.success(t('freeSlots.requestRejected'));
  };

  const pendingRescheduleRequests = appointments.filter(apt => apt.status === 'Yêu cầu dời');

  // Get available slots for rescheduling (not booked, future dates)
  const availableSlotsForReschedule = timeSlots.filter(slot => 
    !slot.isBooked && new Date(slot.date) >= new Date()
  );

  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-neutral-900 dark:text-neutral-50 mb-2">
          {t('schedule.title')}
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400">
          {language === 'vi' 
            ? 'Quản lý lịch rảnh và lịch hẹn với sinh viên' 
            : 'Manage your availability and appointments with students'}
        </p>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="availability" className="space-y-6">
        <TabsList>
          <TabsTrigger value="availability">
            <CalendarDays className="w-4 h-4 mr-2" />
            {t('schedule.myAvailability')}
          </TabsTrigger>
          <TabsTrigger value="appointments">
            <Calendar className="w-4 h-4 mr-2" />
            {t('schedule.myAppointments')}
          </TabsTrigger>
          <TabsTrigger value="requests">
            {t('freeSlots.pendingRequests')}
            {pendingRescheduleRequests.length > 0 && (
              <Badge variant="destructive" className="ml-2">{pendingRescheduleRequests.length}</Badge>
            )}
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: Availability Management */}
        <TabsContent value="availability" className="space-y-6">
          {/* Actions */}
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <Button
                variant={calendarView === 'month' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCalendarView('month')}
              >
                {t('schedule.viewMonth')}
              </Button>
              <Button
                variant={calendarView === 'week' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCalendarView('week')}
              >
                {t('schedule.viewWeek')}
              </Button>
              <Button
                variant={calendarView === 'day' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCalendarView('day')}
              >
                {t('schedule.viewDay')}
              </Button>
            </div>
            <Button onClick={() => setShowAddSlotDialog(true)} className="bg-[#0d47a1] hover:bg-[#0d47a1]/90">
              <Plus className="w-4 h-4 mr-2" />
              {t('schedule.addSlot')}
            </Button>
          </div>

          {/* Slots Table */}
          <Card>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('schedule.date')}</TableHead>
                    <TableHead>{t('schedule.time')}</TableHead>
                    <TableHead>{t('schedule.location')}</TableHead>
                    <TableHead>{t('schedule.status')}</TableHead>
                    <TableHead className="text-right">{t('schedule.actions')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {timeSlots.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8 text-neutral-500 dark:text-neutral-400">
                        {t('schedule.emptySlots')}
                      </TableCell>
                    </TableRow>
                  ) : (
                    timeSlots.map((slot) => (
                      <TableRow 
                        key={slot.id} 
                        className="cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-700/50"
                        onClick={() => handleClickSlot(slot)}
                      >
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-neutral-400" />
                            {format(new Date(slot.date), 'PP', { locale: language === 'vi' ? vi : enUS })}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-neutral-400" />
                            {slot.startTime} - {slot.endTime}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-neutral-400" />
                            {slot.location}
                          </div>
                        </TableCell>
                        <TableCell>
                          {slot.isBooked ? (
                            <Badge variant="secondary">{t('schedule.bookedSlots')}</Badge>
                          ) : (
                            <Badge variant="outline" className="text-green-600 border-green-600">
                              {language === 'vi' ? 'Còn trống' : 'Available'}
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleClickSlot(slot);
                              }}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteSlot(slot);
                              }}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>

        {/* Tab 2: Reschedule Requests */}
        <TabsContent value="requests" className="space-y-6">
          {pendingRescheduleRequests.length === 0 ? (
            <Card className="p-12 text-center">
              <CalendarDays className="w-12 h-12 mx-auto mb-4 text-neutral-400" />
              <p className="text-neutral-900 dark:text-neutral-50 mb-2">
                {t('freeSlots.noPendingRequests')}
              </p>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                {language === 'vi' 
                  ? 'Các yêu cầu dời lịch từ sinh viên sẽ hiển thị ở đây' 
                  : 'Reschedule requests from students will appear here'}
              </p>
            </Card>
          ) : (
            <div className="space-y-4">
              {pendingRescheduleRequests.map((apt) => (
                <Card key={apt.id} className="p-6">
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex-1 space-y-3">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-neutral-900 dark:text-neutral-50">{apt.subject}</h3>
                          <Badge variant="secondary">{t('appointmentStatus.rescheduleRequest')}</Badge>
                        </div>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">
                          {t('freeSlots.requestFrom')}: {apt.studentName}
                        </p>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                        <div>
                          <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-1">
                            {language === 'vi' ? 'Lịch hiện tại' : 'Current'}
                          </p>
                          <p className="text-sm text-neutral-900 dark:text-neutral-50">
                            {format(new Date(apt.date), 'PP', { locale: language === 'vi' ? vi : enUS })}
                          </p>
                          <p className="text-sm text-neutral-600 dark:text-neutral-400">
                            {apt.startTime} - {apt.endTime}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-1">
                            {language === 'vi' ? 'Lịch mới' : 'Requested'}
                          </p>
                          {apt.rescheduleRequest && (
                            <>
                              <p className="text-sm text-neutral-900 dark:text-neutral-50">
                                {format(new Date(apt.rescheduleRequest.newDate), 'PP', { locale: language === 'vi' ? vi : enUS })}
                              </p>
                              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                                {apt.rescheduleRequest.newStartTime} - {apt.rescheduleRequest.newEndTime}
                              </p>
                            </>
                          )}
                        </div>
                      </div>

                      {apt.rescheduleRequest && (
                        <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded">
                          <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-1">
                            {t('myAppointments.rescheduleReason')}
                          </p>
                          <p className="text-sm text-neutral-900 dark:text-neutral-50">
                            {apt.rescheduleRequest.reason}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleApproveReschedule(apt)}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        {t('freeSlots.approveRequest')}
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => handleRejectReschedule(apt)}
                      >
                        {t('freeSlots.rejectRequest')}
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Tab 3: Appointments */}
        <TabsContent value="appointments" className="space-y-6">
          <Card>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('schedule.student')}</TableHead>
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
                        <TableCell>{apt.studentName}</TableCell>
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

      {/* Dialogs */}
      <AddFreeSlotDialog
        open={showAddSlotDialog}
        onOpenChange={setShowAddSlotDialog}
        onConfirm={handleAddSlot}
        language={language}
      />

      <EditFreeSlotDialog
        open={showEditSlotDialog}
        onOpenChange={setShowEditSlotDialog}
        onConfirm={handleEditSlot}
        slot={slotToEdit}
        language={language}
      />

      <RescheduleDialog
        open={showRescheduleDialog}
        onOpenChange={setShowRescheduleDialog}
        onConfirm={confirmReschedule}
        availableSlots={availableSlotsForReschedule}
        language={language}
      />

      <CancelAppointmentDialog
        open={showCancelDialog}
        onOpenChange={setShowCancelDialog}
        onConfirm={confirmCancel}
        language={language}
      />

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('schedule.deleteSlot')}</AlertDialogTitle>
            <AlertDialogDescription>{t('schedule.deleteSlotWarning')}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('actions.cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDeleteSlot} className="bg-red-600 hover:bg-red-700">
              {t('actions.delete')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
