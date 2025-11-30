import React from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Checkbox } from '../ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { CheckCircle2, XCircle, Eye, MoreHorizontal, Search, Filter, UserX } from 'lucide-react';
import { useTranslation, formatDateTime } from '../../lib/translations';
import { mockStudentRegistrations, StudentRegistration } from '../../lib/mock-data';
import { AcceptRegistrationDialog } from '../AcceptRegistrationDialog';
import { RejectRegistrationDialog } from '../RejectRegistrationDialog';
import { RegistrationDetailDrawer } from '../RegistrationDetailDrawer';
import { EmptyState } from '../EmptyState';
import { toast } from 'sonner@2.0.3';

interface TutorRegistrationsPageProps {
  language: 'vi' | 'en';
}

export function TutorRegistrationsPage({ language }: TutorRegistrationsPageProps) {
  const { t } = useTranslation(language);
  const [registrations, setRegistrations] = React.useState<StudentRegistration[]>(mockStudentRegistrations);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [facultyFilter, setFacultyFilter] = React.useState<string>('all');
  const [subjectFilter, setSubjectFilter] = React.useState<string>('all');
  const [statusFilter, setStatusFilter] = React.useState<string>('all');
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);

  // Dialog & Drawer states
  const [acceptDialogOpen, setAcceptDialogOpen] = React.useState(false);
  const [rejectDialogOpen, setRejectDialogOpen] = React.useState(false);
  const [detailDrawerOpen, setDetailDrawerOpen] = React.useState(false);
  const [currentRegistration, setCurrentRegistration] = React.useState<StudentRegistration | null>(null);

  // Get unique values for filters
  const faculties = Array.from(new Set(mockStudentRegistrations.map(r => r.faculty)));
  const subjects = Array.from(new Set(mockStudentRegistrations.map(r => r.subject)));

  // Filter registrations
  const filteredRegistrations = registrations.filter(reg => {
    const matchesSearch = 
      reg.anonymousName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reg.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reg.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reg.major.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFaculty = facultyFilter === 'all' || reg.faculty === facultyFilter;
    const matchesSubject = subjectFilter === 'all' || reg.subject === subjectFilter;
    const matchesStatus = statusFilter === 'all' || reg.status === statusFilter;

    return matchesSearch && matchesFaculty && matchesSubject && matchesStatus;
  });

  // Sort by registration date (newest first)
  const sortedRegistrations = [...filteredRegistrations].sort((a, b) => 
    new Date(b.registeredDate).getTime() - new Date(a.registeredDate).getTime()
  );

  // Selection handlers
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(sortedRegistrations.filter(r => r.status === 'Pending').map(r => r.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectOne = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedIds([...selectedIds, id]);
    } else {
      setSelectedIds(selectedIds.filter(sid => sid !== id));
    }
  };

  // Accept handler
  const handleAccept = (registration: StudentRegistration) => {
    setCurrentRegistration(registration);
    setAcceptDialogOpen(true);
    setDetailDrawerOpen(false);
  };

  const handleConfirmAccept = (note: string) => {
    if (!currentRegistration) return;

    setRegistrations(prev => prev.map(reg => 
      reg.id === currentRegistration.id
        ? { ...reg, status: 'Accepted' as const, responseNote: note, processedAt: new Date().toISOString() }
        : reg
    ));

    toast.success(t('tutorRegistrations.acceptSuccess'));
    setAcceptDialogOpen(false);
    setCurrentRegistration(null);
    setSelectedIds(selectedIds.filter(id => id !== currentRegistration.id));
  };

  // Reject handler
  const handleReject = (registration: StudentRegistration) => {
    setCurrentRegistration(registration);
    setRejectDialogOpen(true);
    setDetailDrawerOpen(false);
  };

  const handleConfirmReject = (reason: string) => {
    if (!currentRegistration) return;

    setRegistrations(prev => prev.map(reg => 
      reg.id === currentRegistration.id
        ? { ...reg, status: 'Rejected' as const, rejectionReason: reason, processedAt: new Date().toISOString() }
        : reg
    ));

    toast.success(t('tutorRegistrations.rejectSuccess'));
    setRejectDialogOpen(false);
    setCurrentRegistration(null);
    setSelectedIds(selectedIds.filter(id => id !== currentRegistration.id));
  };

  // Bulk actions
  const handleBulkAccept = () => {
    if (selectedIds.length === 0) return;

    setRegistrations(prev => prev.map(reg =>
      selectedIds.includes(reg.id)
        ? { ...reg, status: 'Accepted' as const, processedAt: new Date().toISOString() }
        : reg
    ));

    toast.success(`${t('tutorRegistrations.acceptSuccess')} (${selectedIds.length})`);
    setSelectedIds([]);
  };

  const handleBulkReject = () => {
    if (selectedIds.length === 0) return;

    // In a real app, we'd need to collect reasons for each rejection
    // For now, we'll use a generic reason
    const genericReason = 'Bulk rejection';

    setRegistrations(prev => prev.map(reg =>
      selectedIds.includes(reg.id)
        ? { ...reg, status: 'Rejected' as const, rejectionReason: genericReason, processedAt: new Date().toISOString() }
        : reg
    ));

    toast.success(`${t('tutorRegistrations.rejectSuccess')} (${selectedIds.length})`);
    setSelectedIds([]);
  };

  // View detail
  const handleViewDetail = (registration: StudentRegistration) => {
    setCurrentRegistration(registration);
    setDetailDrawerOpen(true);
  };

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

  const pendingCount = registrations.filter(r => r.status === 'Pending').length;

  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-neutral-900 dark:text-neutral-50 mb-2">
          {t('tutorRegistrations.title')}
        </h1>
        <p className="text-neutral-500 dark:text-neutral-400">
          {t('tutorRegistrations.subtitle')}
        </p>
      </div>

      {/* Filters & Search */}
      <div className="mb-6 flex flex-wrap gap-4">
        {/* Search */}
        <div className="flex-1 min-w-[300px]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <Input
              type="text"
              placeholder={`${t('actions.search')}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Faculty Filter */}
        <Select value={facultyFilter} onValueChange={setFacultyFilter}>
          <SelectTrigger className="w-[200px]">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder={t('tutorRegistrations.filterByFaculty')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('tutorRegistrations.allFaculties')}</SelectItem>
            {faculties.map(faculty => (
              <SelectItem key={faculty} value={faculty}>{faculty}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Subject Filter */}
        <Select value={subjectFilter} onValueChange={setSubjectFilter}>
          <SelectTrigger className="w-[200px]">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder={t('tutorRegistrations.filterBySubject')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('tutorRegistrations.allSubjects')}</SelectItem>
            {subjects.map(subject => (
              <SelectItem key={subject} value={subject}>{subject}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Status Filter */}
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder={t('tutorRegistrations.filterByStatus')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('tutorRegistrations.allStatuses')}</SelectItem>
            <SelectItem value="Pending">{t('tutorRegistrations.statusPending')} ({pendingCount})</SelectItem>
            <SelectItem value="Accepted">{t('tutorRegistrations.statusAccepted')}</SelectItem>
            <SelectItem value="Rejected">{t('tutorRegistrations.statusRejected')}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Bulk Actions */}
      {selectedIds.length > 0 && (
        <div className="mb-4 flex items-center gap-3 p-3 bg-[#e3f2fd] dark:bg-[#0d47a1]/20 rounded-lg">
          <span className="text-neutral-700 dark:text-neutral-300">
            {selectedIds.length} {t('tutorRegistrations.selectedCount')}
          </span>
          <Button
            size="sm"
            variant="outline"
            className="border-green-500 text-green-600 hover:bg-green-50 dark:border-green-600 dark:text-green-400 dark:hover:bg-green-900/20"
            onClick={handleBulkAccept}
          >
            <CheckCircle2 className="w-4 h-4 mr-1" />
            {t('tutorRegistrations.bulkAccept')}
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="border-red-500 text-red-600 hover:bg-red-50 dark:border-red-600 dark:text-red-400 dark:hover:bg-red-900/20"
            onClick={handleBulkReject}
          >
            <XCircle className="w-4 h-4 mr-1" />
            {t('tutorRegistrations.bulkReject')}
          </Button>
        </div>
      )}

      {/* Table */}
      {sortedRegistrations.length === 0 ? (
        <EmptyState
          icon={UserX}
          title={t('tutorRegistrations.noRegistrations')}
          description=""
        />
      ) : (
        <div className="bg-white dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox
                    checked={selectedIds.length > 0 && selectedIds.length === sortedRegistrations.filter(r => r.status === 'Pending').length}
                    onCheckedChange={handleSelectAll}
                  />
                </TableHead>
                <TableHead>{t('tutorRegistrations.studentId')}</TableHead>
                <TableHead>{t('tutorRegistrations.studentName')}</TableHead>
                <TableHead>{t('tutorRegistrations.faculty')}</TableHead>
                <TableHead>{t('tutorRegistrations.subject')}</TableHead>
                <TableHead>{t('tutorRegistrations.registeredDate')}</TableHead>
                <TableHead>{t('tutorRegistrations.status')}</TableHead>
                <TableHead className="w-16"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedRegistrations.map((registration) => (
                <TableRow key={registration.id}>
                  <TableCell>
                    <Checkbox
                      checked={selectedIds.includes(registration.id)}
                      onCheckedChange={(checked) => handleSelectOne(registration.id, checked as boolean)}
                      disabled={registration.status !== 'Pending'}
                    />
                  </TableCell>
                  <TableCell className="text-neutral-500 dark:text-neutral-400">{registration.studentId}</TableCell>
                  <TableCell>{registration.anonymousName}</TableCell>
                  <TableCell className="text-neutral-600 dark:text-neutral-300">{registration.faculty}</TableCell>
                  <TableCell>
                    <span className="text-[#0d47a1] dark:text-[#64b5f6]">{registration.subject}</span>
                  </TableCell>
                  <TableCell className="text-neutral-600 dark:text-neutral-300">
                    {formatDateTime(registration.registeredDate, language)}
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(registration.status)}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleViewDetail(registration)}>
                          <Eye className="w-4 h-4 mr-2" />
                          {t('tutorRegistrations.viewDetail')}
                        </DropdownMenuItem>
                        {registration.status === 'Pending' && (
                          <>
                            <DropdownMenuItem onClick={() => handleAccept(registration)}>
                              <CheckCircle2 className="w-4 h-4 mr-2 text-green-600" />
                              {t('tutorRegistrations.accept')}
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleReject(registration)}>
                              <XCircle className="w-4 h-4 mr-2 text-red-600" />
                              {t('tutorRegistrations.reject')}
                            </DropdownMenuItem>
                          </>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Dialogs & Drawers */}
      <AcceptRegistrationDialog
        open={acceptDialogOpen}
        onOpenChange={setAcceptDialogOpen}
        registration={currentRegistration}
        language={language}
        onConfirm={handleConfirmAccept}
      />

      <RejectRegistrationDialog
        open={rejectDialogOpen}
        onOpenChange={setRejectDialogOpen}
        registration={currentRegistration}
        language={language}
        onConfirm={handleConfirmReject}
      />

      <RegistrationDetailDrawer
        open={detailDrawerOpen}
        onOpenChange={setDetailDrawerOpen}
        registration={currentRegistration}
        language={language}
        onAccept={handleAccept}
        onReject={handleReject}
      />
    </div>
  );
}
