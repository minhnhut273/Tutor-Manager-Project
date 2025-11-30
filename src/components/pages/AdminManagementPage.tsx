import React from 'react';
import { useTranslation } from '../../lib/translations';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '../ui/dialog';
import { Search, Lock, Unlock, Trash2, RotateCcw, Shield, Users as UsersIcon, UserCheck, UserX, UserMinus } from 'lucide-react';
import { mockSystemUsers, SystemUser } from '../../lib/mock-data';
import { format } from 'date-fns';
import { vi, enUS } from 'date-fns/locale';
import { toast } from 'sonner@2.0.3';

interface AdminManagementPageProps {
  language: 'vi' | 'en';
}

type ActionType = 'lock' | 'unlock' | 'delete' | 'restore' | 'changeRole';

export function AdminManagementPage({ language }: AdminManagementPageProps) {
  const { t } = useTranslation(language);
  
  const [users, setUsers] = React.useState<SystemUser[]>(mockSystemUsers);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [filterRole, setFilterRole] = React.useState('all');
  const [filterStatus, setFilterStatus] = React.useState('all');
  const [showConfirmDialog, setShowConfirmDialog] = React.useState(false);
  const [showRoleDialog, setShowRoleDialog] = React.useState(false);
  const [selectedUser, setSelectedUser] = React.useState<SystemUser | null>(null);
  const [actionType, setActionType] = React.useState<ActionType>('lock');
  const [newRole, setNewRole] = React.useState<SystemUser['role']>('student');

  // Filter users
  const filteredUsers = users.filter(user => {
    const matchSearch = searchQuery === '' || 
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchRole = filterRole === 'all' || user.role === filterRole;
    const matchStatus = filterStatus === 'all' || user.status === filterStatus;
    
    return matchSearch && matchRole && matchStatus;
  });

  // Get stats
  const stats = {
    total: users.length,
    active: users.filter(u => u.status === 'active').length,
    locked: users.filter(u => u.status === 'locked').length,
    deleted: users.filter(u => u.status === 'deleted').length,
  };

  const handleAction = (user: SystemUser, action: ActionType) => {
    setSelectedUser(user);
    setActionType(action);
    if (action === 'changeRole') {
      setNewRole(user.role);
      setShowRoleDialog(true);
    } else {
      setShowConfirmDialog(true);
    }
  };

  const confirmAction = () => {
    if (!selectedUser) return;

    const updatedUsers = users.map(user => {
      if (user.id === selectedUser.id) {
        switch (actionType) {
          case 'lock':
            toast.success(t('admin.lockSuccess'));
            return { ...user, status: 'locked' as const };
          case 'unlock':
            toast.success(t('admin.unlockSuccess'));
            return { ...user, status: 'active' as const };
          case 'delete':
            toast.success(t('admin.deleteSuccess'));
            return { ...user, status: 'deleted' as const };
          case 'restore':
            toast.success(t('admin.restoreSuccess'));
            return { ...user, status: 'active' as const };
          default:
            return user;
        }
      }
      return user;
    });

    setUsers(updatedUsers);
    setShowConfirmDialog(false);
    setSelectedUser(null);
  };

  const confirmRoleChange = () => {
    if (!selectedUser) return;

    const updatedUsers = users.map(user => {
      if (user.id === selectedUser.id) {
        return { ...user, role: newRole };
      }
      return user;
    });

    setUsers(updatedUsers);
    toast.success(t('admin.roleChangeSuccess'));
    setShowRoleDialog(false);
    setSelectedUser(null);
  };

  const getRoleBadgeVariant = (role: SystemUser['role']) => {
    switch (role) {
      case 'admin':
        return 'default';
      case 'manager':
        return 'secondary';
      case 'tutor':
        return 'outline';
      case 'student':
        return 'outline';
      default:
        return 'outline';
    }
  };

  const getStatusBadgeVariant = (status: SystemUser['status']) => {
    switch (status) {
      case 'active':
        return 'default';
      case 'locked':
        return 'secondary';
      case 'deleted':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  const getRoleText = (role: SystemUser['role']) => {
    return t(`roles.${role}`);
  };

  const getStatusText = (status: SystemUser['status']) => {
    const statusMap: Record<string, string> = {
      'active': t('admin.statusActive'),
      'locked': t('admin.statusLocked'),
      'deleted': t('admin.statusDeleted'),
    };
    return statusMap[status] || status;
  };

  const getActionText = () => {
    switch (actionType) {
      case 'lock':
        return t('admin.confirmLock');
      case 'unlock':
        return t('admin.confirmUnlock');
      case 'delete':
        return t('admin.confirmDelete');
      case 'restore':
        return t('admin.confirmRestore');
      default:
        return '';
    }
  };

  const getActionMessage = () => {
    switch (actionType) {
      case 'lock':
        return t('admin.lockMessage');
      case 'unlock':
        return t('admin.unlockMessage');
      case 'delete':
        return t('admin.deleteMessage');
      case 'restore':
        return t('admin.restoreMessage');
      default:
        return '';
    }
  };

  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-neutral-900 dark:text-neutral-50 mb-2">
          {t('admin.title')}
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400">
          {language === 'vi' 
            ? 'Quản lý người dùng, phân quyền và cài đặt hệ thống' 
            : 'Manage users, permissions and system settings'}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-[#0d47a1]/10 flex items-center justify-center">
              <UsersIcon className="w-6 h-6 text-[#0d47a1]" />
            </div>
            <div>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">{t('admin.totalUsers')}</p>
              <p className="text-2xl text-neutral-900 dark:text-neutral-50">{stats.total}</p>
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
              <UserCheck className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">{t('admin.activeUsers')}</p>
              <p className="text-2xl text-neutral-900 dark:text-neutral-50">{stats.active}</p>
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-orange-100 dark:bg-orange-900/20 flex items-center justify-center">
              <UserX className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">{t('admin.lockedUsers')}</p>
              <p className="text-2xl text-neutral-900 dark:text-neutral-50">{stats.locked}</p>
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
              <UserMinus className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">{t('admin.deletedUsers')}</p>
              <p className="text-2xl text-neutral-900 dark:text-neutral-50">{stats.deleted}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="users" className="space-y-6">
        <TabsList>
          <TabsTrigger value="users">
            <UsersIcon className="w-4 h-4 mr-2" />
            {t('admin.userManagement')}
          </TabsTrigger>
          <TabsTrigger value="settings">
            <Shield className="w-4 h-4 mr-2" />
            {t('admin.systemSettings')}
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: User Management */}
        <TabsContent value="users" className="space-y-6">
          {/* Filters */}
          <Card className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>{t('actions.search')}</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <Input
                    placeholder={language === 'vi' ? 'Tìm theo tên, email...' : 'Search by name, email...'}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>{t('admin.filterByRole')}</Label>
                <Select value={filterRole} onValueChange={setFilterRole}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t('admin.allRoles')}</SelectItem>
                    <SelectItem value="admin">{t('roles.admin')}</SelectItem>
                    <SelectItem value="manager">{t('roles.manager')}</SelectItem>
                    <SelectItem value="tutor">{t('roles.tutor')}</SelectItem>
                    <SelectItem value="student">{t('roles.student')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>{t('admin.filterByStatus')}</Label>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t('admin.allStatuses')}</SelectItem>
                    <SelectItem value="active">{t('admin.statusActive')}</SelectItem>
                    <SelectItem value="locked">{t('admin.statusLocked')}</SelectItem>
                    <SelectItem value="deleted">{t('admin.statusDeleted')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          {/* Users Table */}
          <Card>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('admin.userName')}</TableHead>
                    <TableHead>{t('admin.userEmail')}</TableHead>
                    <TableHead>{t('admin.userRole')}</TableHead>
                    <TableHead>{t('admin.userStatus')}</TableHead>
                    <TableHead>{t('admin.userDepartment')}/{t('admin.userFaculty')}</TableHead>
                    <TableHead>{t('admin.lastLogin')}</TableHead>
                    <TableHead className="text-right">{t('schedule.actions')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8 text-neutral-500 dark:text-neutral-400">
                        {t('admin.noUsers')}
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="text-neutral-900 dark:text-neutral-50">{user.name}</TableCell>
                        <TableCell className="text-neutral-600 dark:text-neutral-400">{user.email}</TableCell>
                        <TableCell>
                          <Badge variant={getRoleBadgeVariant(user.role)}>
                            {getRoleText(user.role)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getStatusBadgeVariant(user.status)}>
                            {getStatusText(user.status)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-neutral-600 dark:text-neutral-400">
                          {user.department || user.faculty || '-'}
                        </TableCell>
                        <TableCell className="text-sm text-neutral-600 dark:text-neutral-400">
                          {user.lastLogin ? format(new Date(user.lastLogin), 'PP p', { locale: language === 'vi' ? vi : enUS }) : '-'}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            {user.status === 'active' && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleAction(user, 'lock')}
                                title={t('admin.lockUser')}
                              >
                                <Lock className="w-4 h-4" />
                              </Button>
                            )}
                            {user.status === 'locked' && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleAction(user, 'unlock')}
                                title={t('admin.unlockUser')}
                              >
                                <Unlock className="w-4 h-4" />
                              </Button>
                            )}
                            {user.status !== 'deleted' && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleAction(user, 'delete')}
                                title={t('admin.deleteUser')}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            )}
                            {user.status === 'deleted' && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleAction(user, 'restore')}
                                title={t('admin.restoreUser')}
                                className="text-green-600 hover:text-green-700"
                              >
                                <RotateCcw className="w-4 h-4" />
                              </Button>
                            )}
                            {user.status === 'active' && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleAction(user, 'changeRole')}
                                title={t('admin.changeRole')}
                              >
                                <Shield className="w-4 h-4" />
                              </Button>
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
        </TabsContent>

        {/* Tab 2: System Settings */}
        <TabsContent value="settings" className="space-y-6">
          <Card className="p-8 text-center">
            <Shield className="w-16 h-16 mx-auto mb-4 text-neutral-400" />
            <h3 className="text-neutral-900 dark:text-neutral-50 mb-2">
              {t('admin.systemSettings')}
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400">
              {language === 'vi' 
                ? 'Các cài đặt hệ thống sẽ được triển khai ở đây' 
                : 'System settings will be implemented here'}
            </p>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Confirm Action Dialog */}
      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{getActionText()}</AlertDialogTitle>
            <AlertDialogDescription>
              {selectedUser && (
                <div className="space-y-2">
                  <p>{getActionMessage()}</p>
                  <div className="mt-4 p-3 bg-neutral-100 dark:bg-neutral-800 rounded-lg">
                    <p className="text-sm text-neutral-900 dark:text-neutral-50">
                      <span className="font-medium">{t('admin.userName')}:</span> {selectedUser.name}
                    </p>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      <span className="font-medium">{t('admin.userEmail')}:</span> {selectedUser.email}
                    </p>
                  </div>
                </div>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('actions.cancel')}</AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmAction}
              className={actionType === 'delete' ? 'bg-red-600 hover:bg-red-700' : ''}
            >
              {t('actions.confirm')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Role Change Dialog */}
      <Dialog open={showRoleDialog} onOpenChange={setShowRoleDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{t('admin.confirmRoleChange')}</DialogTitle>
            <DialogDescription>{t('admin.roleChangeMessage')}</DialogDescription>
          </DialogHeader>
          
          {selectedUser && (
            <div className="space-y-4 py-4">
              <div className="p-3 bg-neutral-100 dark:bg-neutral-800 rounded-lg space-y-2">
                <p className="text-sm">
                  <span className="text-neutral-500 dark:text-neutral-400">{t('admin.userName')}:</span>
                  <span className="ml-2 text-neutral-900 dark:text-neutral-50">{selectedUser.name}</span>
                </p>
                <p className="text-sm">
                  <span className="text-neutral-500 dark:text-neutral-400">{t('admin.currentRole')}:</span>
                  <span className="ml-2">
                    <Badge variant={getRoleBadgeVariant(selectedUser.role)}>
                      {getRoleText(selectedUser.role)}
                    </Badge>
                  </span>
                </p>
              </div>

              <div className="space-y-2">
                <Label>{t('admin.selectNewRole')}</Label>
                <Select value={newRole} onValueChange={(value) => setNewRole(value as SystemUser['role'])}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">{t('roles.admin')}</SelectItem>
                    <SelectItem value="manager">{t('roles.manager')}</SelectItem>
                    <SelectItem value="tutor">{t('roles.tutor')}</SelectItem>
                    <SelectItem value="student">{t('roles.student')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRoleDialog(false)}>
              {t('actions.cancel')}
            </Button>
            <Button onClick={confirmRoleChange} className="bg-[#0d47a1] hover:bg-[#0d47a1]/90">
              {t('actions.confirm')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
