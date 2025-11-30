import React from 'react';
import { User, Bell, Globe, Shield, Calendar, Palette, Sun, Moon, Monitor } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Switch } from '../ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { useTranslation } from '../../lib/translations';
import { ThemeMode } from '../../lib/preferences';
import { toast } from 'sonner@2.0.3';

interface SettingsPageProps {
  themeMode?: ThemeMode;
  onThemeChange?: (mode: ThemeMode) => void;
  language?: 'vi' | 'en';
  onLanguageChange?: (lang: 'vi' | 'en') => void;
}

export function SettingsPage({ 
  themeMode = 'system', 
  onThemeChange, 
  language = 'vi', 
  onLanguageChange 
}: SettingsPageProps) {
  const { t } = useTranslation(language);
  const [notifications, setNotifications] = React.useState({
    email: true,
    push: true,
    sms: false,
    sessions: true,
    materials: true,
    reports: false,
  });

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-neutral-900 dark:text-neutral-50 mb-2">{t('settings.title')}</h1>
        <p className="text-neutral-500 dark:text-neutral-400">
          {language === 'vi' 
            ? 'Quản lý tài khoản và tùy chỉnh hệ thống'
            : 'Manage your account and customize the system'}
        </p>
      </div>

      <Tabs defaultValue="appearance" className="space-y-6">
        <TabsList className="bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
          <TabsTrigger value="appearance" className="gap-2">
            <Palette className="w-4 h-4" />
            {t('settings.appearance')}
          </TabsTrigger>
          <TabsTrigger value="profile" className="gap-2">
            <User className="w-4 h-4" />
            {language === 'vi' ? 'Hồ sơ' : 'Profile'}
          </TabsTrigger>
          <TabsTrigger value="availability" className="gap-2">
            <Calendar className="w-4 h-4" />
            {language === 'vi' ? 'Lịch khả dụng' : 'Availability'}
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2">
            <Bell className="w-4 h-4" />
            {t('settings.notifications')}
          </TabsTrigger>
          <TabsTrigger value="security" className="gap-2">
            <Shield className="w-4 h-4" />
            {t('settings.privacy')}
          </TabsTrigger>
        </TabsList>

        {/* Appearance Tab */}
        <TabsContent value="appearance">
          <div className="grid grid-cols-2 gap-6">
            {/* Theme settings */}
            <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
              <CardHeader>
                <CardTitle>{t('settings.theme')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <RadioGroup value={themeMode} onValueChange={(val) => {
                  onThemeChange?.(val as ThemeMode);
                  toast.success(t('toast.settingsSaved'));
                }}>
                  <div className="flex items-center justify-between p-4 border border-neutral-200 dark:border-neutral-700 rounded-lg cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-700/50">
                    <div className="flex items-center gap-3">
                      <Sun className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
                      <div>
                        <p className="text-neutral-900 dark:text-neutral-50">{t('settings.themeLight')}</p>
                        <p className="text-neutral-500 dark:text-neutral-400">{language === 'vi' ? 'Giao diện sáng' : 'Light mode'}</p>
                      </div>
                    </div>
                    <RadioGroupItem value="light" />
                  </div>
                  <div className="flex items-center justify-between p-4 border border-neutral-200 dark:border-neutral-700 rounded-lg cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-700/50">
                    <div className="flex items-center gap-3">
                      <Moon className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
                      <div>
                        <p className="text-neutral-900 dark:text-neutral-50">{t('settings.themeDark')}</p>
                        <p className="text-neutral-500 dark:text-neutral-400">{language === 'vi' ? 'Giao diện tối' : 'Dark mode'}</p>
                      </div>
                    </div>
                    <RadioGroupItem value="dark" />
                  </div>
                  <div className="flex items-center justify-between p-4 border border-neutral-200 dark:border-neutral-700 rounded-lg cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-700/50">
                    <div className="flex items-center gap-3">
                      <Monitor className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
                      <div>
                        <p className="text-neutral-900 dark:text-neutral-50">{t('settings.themeSystem')}</p>
                        <p className="text-neutral-500 dark:text-neutral-400">{language === 'vi' ? 'Theo hệ thống' : 'Follow system'}</p>
                      </div>
                    </div>
                    <RadioGroupItem value="system" />
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Language settings */}
            <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
              <CardHeader>
                <CardTitle>{t('settings.language')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <RadioGroup value={language} onValueChange={(val) => {
                  onLanguageChange?.(val as 'vi' | 'en');
                  toast.success(language === 'vi' ? 'Đã lưu cài đặt' : 'Settings saved');
                }}>
                  <div className="flex items-center justify-between p-4 border border-neutral-200 dark:border-neutral-700 rounded-lg cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-700/50">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">🇻🇳</span>
                      <div>
                        <p className="text-neutral-900 dark:text-neutral-50">{t('settings.languageVi')}</p>
                        <p className="text-neutral-500 dark:text-neutral-400">{language === 'vi' ? 'Tiếng Việt' : 'Vietnamese'}</p>
                      </div>
                    </div>
                    <RadioGroupItem value="vi" />
                  </div>
                  <div className="flex items-center justify-between p-4 border border-neutral-200 dark:border-neutral-700 rounded-lg cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-700/50">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">🇬🇧</span>
                      <div>
                        <p className="text-neutral-900 dark:text-neutral-50">{t('settings.languageEn')}</p>
                        <p className="text-neutral-500 dark:text-neutral-400">{language === 'vi' ? 'Tiếng Anh' : 'English'}</p>
                      </div>
                    </div>
                    <RadioGroupItem value="en" />
                  </div>
                </RadioGroup>

                <div className="space-y-2 pt-4 border-t border-neutral-200 dark:border-neutral-700">
                  <Label>{language === 'vi' ? 'Múi giờ' : 'Time zone'}</Label>
                  <Select defaultValue="vn">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vn">(GMT+7) {language === 'vi' ? 'Giờ Việt Nam' : 'Vietnam Time'}</SelectItem>
                      <SelectItem value="utc">(GMT+0) UTC</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>{language === 'vi' ? 'Định dạng ngày' : 'Date format'}</Label>
                  <Select defaultValue="dmy">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dmy">DD/MM/YYYY</SelectItem>
                      <SelectItem value="mdy">MM/DD/YYYY</SelectItem>
                      <SelectItem value="ymd">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Profile Tab */}
        <TabsContent value="profile">
          <div className="grid grid-cols-3 gap-6">
            <Card className="col-span-1 bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
              <CardContent className="p-6">
                <div className="flex flex-col items-center text-center">
                  <Avatar className="w-32 h-32 mb-4">
                    <AvatarImage src="" alt="User" />
                    <AvatarFallback className="bg-[#0d47a1] text-white">AD</AvatarFallback>
                  </Avatar>
                  <h3 className="text-neutral-900 dark:text-neutral-50 mb-1">Admin User</h3>
                  <p className="text-neutral-500 dark:text-neutral-400 mb-4">Quản trị viên</p>
                  <Button variant="outline" className="w-full">Thay đổi ảnh</Button>
                </div>
              </CardContent>
            </Card>

            <Card className="col-span-2 bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
              <CardHeader>
                <CardTitle>Thông tin cá nhân</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Họ</Label>
                    <Input placeholder="Nguyễn" />
                  </div>
                  <div className="space-y-2">
                    <Label>Tên</Label>
                    <Input placeholder="Văn A" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input type="email" placeholder="admin@hcmut.edu.vn" />
                </div>
                <div className="space-y-2">
                  <Label>Số điện thoại</Label>
                  <Input type="tel" placeholder="0901234567" />
                </div>
                <div className="space-y-2">
                  <Label>Khoa/Bộ môn</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn khoa" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="khmt">Khoa KHMT</SelectItem>
                      <SelectItem value="dien">Khoa Điện-Điện tử</SelectItem>
                      <SelectItem value="cokhi">Khoa Cơ khí</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Bio</Label>
                  <textarea
                    className="w-full min-h-24 px-3 py-2 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-lg text-neutral-900 dark:text-neutral-50"
                    placeholder="Giới thiệu ngắn về bạn..."
                  ></textarea>
                </div>
                <Button className="bg-[#0d47a1] hover:bg-[#0b3d8f]">Lưu thay đổi</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Availability Tab */}
        <TabsContent value="availability">
          <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
            <CardHeader>
              <CardTitle>Lịch khả dụng</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'].map((day) => (
                  <div key={day} className="flex items-center justify-between p-4 border border-neutral-200 dark:border-neutral-700 rounded-lg">
                    <div className="flex items-center gap-4 flex-1">
                      <Switch />
                      <span className="text-neutral-900 dark:text-neutral-50 w-24">{day}</span>
                      <div className="flex items-center gap-4 flex-1">
                        <Input type="time" className="w-32" defaultValue="08:00" />
                        <span className="text-neutral-500">-</span>
                        <Input type="time" className="w-32" defaultValue="17:00" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button className="mt-6 bg-[#0d47a1] hover:bg-[#0b3d8f]">Lưu lịch</Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications">
          <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
            <CardHeader>
              <CardTitle>Tùy chọn thông báo</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="mb-4 text-neutral-900 dark:text-neutral-50">Phương thức nhận</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-neutral-900 dark:text-neutral-50">Email</p>
                      <p className="text-neutral-500 dark:text-neutral-400">Nhận thông báo qua email</p>
                    </div>
                    <Switch
                      checked={notifications.email}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, email: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-neutral-900 dark:text-neutral-50">Push notification</p>
                      <p className="text-neutral-500 dark:text-neutral-400">Nhận thông báo trên trình duyệt</p>
                    </div>
                    <Switch
                      checked={notifications.push}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, push: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-neutral-900 dark:text-neutral-50">SMS</p>
                      <p className="text-neutral-500 dark:text-neutral-400">Nhận thông báo qua tin nhắn</p>
                    </div>
                    <Switch
                      checked={notifications.sms}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, sms: checked })}
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-neutral-200 dark:border-neutral-700 pt-6">
                <h4 className="mb-4 text-neutral-900 dark:text-neutral-50">Loại thông báo</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-neutral-900 dark:text-neutral-50">Buổi học</p>
                      <p className="text-neutral-500 dark:text-neutral-400">Nhắc nhở về lịch học sắp tới</p>
                    </div>
                    <Switch
                      checked={notifications.sessions}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, sessions: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-neutral-900 dark:text-neutral-50">Tài liệu mới</p>
                      <p className="text-neutral-500 dark:text-neutral-400">Thông báo khi có tài liệu mới</p>
                    </div>
                    <Switch
                      checked={notifications.materials}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, materials: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-neutral-900 dark:text-neutral-50">Báo cáo</p>
                      <p className="text-neutral-500 dark:text-neutral-400">Báo cáo định kỳ về hoạt động</p>
                    </div>
                    <Switch
                      checked={notifications.reports}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, reports: checked })}
                    />
                  </div>
                </div>
              </div>

              <Button className="bg-[#0d47a1] hover:bg-[#0b3d8f]">Lưu tùy chọn</Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Language Tab */}
        <TabsContent value="language">
          <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
            <CardHeader>
              <CardTitle>Ngôn ngữ và khu vực</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Ngôn ngữ hiển thị</Label>
                <Select defaultValue="vi">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vi">🇻🇳 Tiếng Việt</SelectItem>
                    <SelectItem value="en">🇬🇧 English</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Múi giờ</Label>
                <Select defaultValue="vn">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vn">(GMT+7) Giờ Việt Nam</SelectItem>
                    <SelectItem value="utc">(GMT+0) UTC</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Định dạng ngày</Label>
                <Select defaultValue="dmy">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dmy">DD/MM/YYYY</SelectItem>
                    <SelectItem value="mdy">MM/DD/YYYY</SelectItem>
                    <SelectItem value="ymd">YYYY-MM-DD</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="bg-[#0d47a1] hover:bg-[#0b3d8f]">Lưu cài đặt</Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security">
          <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
            <CardHeader>
              <CardTitle>Bảo mật tài khoản</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="text-neutral-900 dark:text-neutral-50">Đổi mật khẩu</h4>
                <div className="space-y-2">
                  <Label>Mật khẩu hiện tại</Label>
                  <Input type="password" />
                </div>
                <div className="space-y-2">
                  <Label>Mật khẩu mới</Label>
                  <Input type="password" />
                </div>
                <div className="space-y-2">
                  <Label>Xác nhận mật khẩu mới</Label>
                  <Input type="password" />
                </div>
                <Button className="bg-[#0d47a1] hover:bg-[#0b3d8f]">Cập nhật mật khẩu</Button>
              </div>

              <div className="border-t border-neutral-200 dark:border-neutral-700 pt-6 space-y-4">
                <h4 className="text-neutral-900 dark:text-neutral-50">Xác thực hai yếu tố</h4>
                <div className="flex items-center justify-between p-4 bg-neutral-50 dark:bg-neutral-900/50 rounded-lg">
                  <div>
                    <p className="text-neutral-900 dark:text-neutral-50">Trạng thái</p>
                    <p className="text-neutral-500 dark:text-neutral-400">Chưa kích hoạt</p>
                  </div>
                  <Button variant="outline">Kích hoạt</Button>
                </div>
              </div>

              <div className="border-t border-neutral-200 dark:border-neutral-700 pt-6 space-y-4">
                <h4 className="text-neutral-900 dark:text-neutral-50">Phiên đăng nhập</h4>
                <div className="space-y-3">
                  {[
                    { device: 'Chrome on Windows', location: 'TP.HCM, Việt Nam', time: 'Hiện tại' },
                    { device: 'Safari on iPhone', location: 'TP.HCM, Việt Nam', time: '2 giờ trước' },
                  ].map((session, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-neutral-200 dark:border-neutral-700 rounded-lg">
                      <div>
                        <p className="text-neutral-900 dark:text-neutral-50">{session.device}</p>
                        <p className="text-neutral-500 dark:text-neutral-400">
                          {session.location} • {session.time}
                        </p>
                      </div>
                      <Button variant="outline" size="sm">Đăng xuất</Button>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
