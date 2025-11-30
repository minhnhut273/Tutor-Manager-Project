import React from 'react';
import { Shield, Users, Lock, Eye, Edit, Trash2, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import { Badge } from '../ui/badge';
import { Checkbox } from '../ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';

export function AdminPage() {
  const [isCreateRoleOpen, setIsCreateRoleOpen] = React.useState(false);

  const roles = [
    {
      id: '1',
      name: 'Quản trị viên',
      users: 3,
      color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    },
    {
      id: '2',
      name: 'Tutor',
      users: 10,
      color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    },
    {
      id: '3',
      name: 'Sinh viên',
      users: 12,
      color: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    },
    {
      id: '4',
      name: 'Giám sát',
      users: 5,
      color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    },
  ];

  const permissions = [
    { module: 'Sinh viên', view: true, create: true, edit: true, delete: true },
    { module: 'Tutor', view: true, create: true, edit: true, delete: false },
    { module: 'Lịch học', view: true, create: true, edit: true, delete: true },
    { module: 'Tài liệu', view: true, create: true, edit: false, delete: false },
    { module: 'Báo cáo', view: true, create: false, edit: false, delete: false },
    { module: 'Cài đặt', view: true, create: false, edit: true, delete: false },
  ];

  const users = [
    {
      id: '1',
      name: 'Admin User',
      email: 'admin@hcmut.edu.vn',
      role: 'Quản trị viên',
      status: 'active',
      lastLogin: '2025-10-28',
    },
    {
      id: '2',
      name: 'Trần Thị Bình',
      email: 'binh.tran@hcmut.edu.vn',
      role: 'Tutor',
      status: 'active',
      lastLogin: '2025-10-27',
    },
    {
      id: '3',
      name: 'Nguyễn Văn An',
      email: 'an.nguyen@hcmut.edu.vn',
      role: 'Sinh viên',
      status: 'active',
      lastLogin: '2025-10-28',
    },
    {
      id: '4',
      name: 'Phạm Văn Cường',
      email: 'cuong.pham@hcmut.edu.vn',
      role: 'Tutor',
      status: 'inactive',
      lastLogin: '2025-10-20',
    },
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-neutral-900 dark:text-neutral-50 mb-2">Quản trị hệ thống</h1>
          <p className="text-neutral-500 dark:text-neutral-400">
            Quản lý vai trò và quyền truy cập
          </p>
        </div>
      </div>

      {/* Role cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        {roles.map((role) => (
          <Card
            key={role.id}
            className="cursor-pointer hover:shadow-lg transition-all bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700"
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-[#e3f2fd] dark:bg-[#0d47a1]/20 rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-[#0d47a1] dark:text-[#64b5f6]" />
                </div>
                <Button variant="ghost" size="icon">
                  <Edit className="w-4 h-4" />
                </Button>
              </div>
              <h4 className="text-neutral-900 dark:text-neutral-50 mb-1">{role.name}</h4>
              <p className="text-neutral-500 dark:text-neutral-400">{role.users} người dùng</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Permissions matrix */}
      <Card className="mb-8 bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Ma trận phân quyền - Quản trị viên</CardTitle>
            <Dialog open={isCreateRoleOpen} onOpenChange={setIsCreateRoleOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 bg-[#0d47a1] hover:bg-[#0b3d8f]">
                  <Plus className="w-4 h-4" />
                  Tạo vai trò mới
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-white dark:bg-neutral-800">
                <DialogHeader>
                  <DialogTitle>Tạo vai trò mới</DialogTitle>
                  <DialogDescription>
                    Nhập thông tin và phân quyền cho vai trò mới
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>Tên vai trò</Label>
                    <Input placeholder="Nhập tên vai trò" />
                  </div>
                  <div className="space-y-2">
                    <Label>Mô tả</Label>
                    <Input placeholder="Mô tả ngắn về vai trò" />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsCreateRoleOpen(false)}>
                    Hủy
                  </Button>
                  <Button className="bg-[#0d47a1] hover:bg-[#0b3d8f]" onClick={() => setIsCreateRoleOpen(false)}>
                    Tạo vai trò
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="bg-neutral-50 dark:bg-neutral-900/50">
                <TableHead>Chức năng</TableHead>
                <TableHead className="text-center">
                  <div className="flex flex-col items-center gap-1">
                    <Eye className="w-4 h-4" />
                    <span>Xem</span>
                  </div>
                </TableHead>
                <TableHead className="text-center">
                  <div className="flex flex-col items-center gap-1">
                    <Plus className="w-4 h-4" />
                    <span>Tạo</span>
                  </div>
                </TableHead>
                <TableHead className="text-center">
                  <div className="flex flex-col items-center gap-1">
                    <Edit className="w-4 h-4" />
                    <span>Sửa</span>
                  </div>
                </TableHead>
                <TableHead className="text-center">
                  <div className="flex flex-col items-center gap-1">
                    <Trash2 className="w-4 h-4" />
                    <span>Xóa</span>
                  </div>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {permissions.map((permission, index) => (
                <TableRow key={index}>
                  <TableCell>{permission.module}</TableCell>
                  <TableCell className="text-center">
                    <div className="flex justify-center">
                      <Checkbox checked={permission.view} />
                    </div>
                  </TableCell>
                  <TableCell className="text-center">
                    <div className="flex justify-center">
                      <Checkbox checked={permission.create} />
                    </div>
                  </TableCell>
                  <TableCell className="text-center">
                    <div className="flex justify-center">
                      <Checkbox checked={permission.edit} />
                    </div>
                  </TableCell>
                  <TableCell className="text-center">
                    <div className="flex justify-center">
                      <Checkbox checked={permission.delete} />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Users list */}
      <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
        <CardHeader>
          <CardTitle>Người dùng</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="bg-neutral-50 dark:bg-neutral-900/50">
                <TableHead>Họ tên</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Vai trò</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead>Đăng nhập cuối</TableHead>
                <TableHead className="text-right">Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>{user.name}</TableCell>
                  <TableCell className="text-neutral-500 dark:text-neutral-400">{user.email}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{user.role}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={
                        user.status === 'active'
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                          : 'bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-400'
                      }
                      variant="secondary"
                    >
                      {user.status === 'active' ? 'Hoạt động' : 'Không hoạt động'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-neutral-500 dark:text-neutral-400">{user.lastLogin}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Lock className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
