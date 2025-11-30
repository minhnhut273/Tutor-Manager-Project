import React from 'react';
import { Home, Users, GraduationCap, Calendar, BookOpen, Search, FileText, Settings, Shield, Menu, Sun, Moon, Globe, Power, User, Monitor, Star, UserCheck } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from './ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useTranslation } from '../lib/translations';
import { ThemeMode } from '../lib/preferences';

interface AppLayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
  themeMode: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
  language: 'vi' | 'en';
  onLanguageChange: (lang: 'vi' | 'en') => void;
  userRole: 'tutor' | 'student' | 'manager' | 'admin';
  userName?: string;
  onSignOut: () => void;
}

const getNavigationItems = (role: 'tutor' | 'student' | 'manager' | 'admin', language: 'vi' | 'en') => {
  const t = (key: string) => {
    const translations: Record<string, Record<string, string>> = {
      vi: {
        home: 'Trang chủ',
        students: 'Sinh viên',
        tutors: 'Tutor',
        appointments: 'Lịch hẹn',
        availability: 'Lịch rảnh',
        progress: 'Tiến độ',
        studentProgress: 'Tiến độ SV',
        materials: 'Tài liệu',
        findTutor: 'Tìm Tutor',
        knowledge: 'Tra cứu',
        schedule: 'Lịch học',
        reports: 'Báo cáo',
        admin: 'Quản trị',
        settings: 'Cài đặt',
        reviews: 'Đánh giá',
        registrations: 'Đăng ký',
      },
      en: {
        home: 'Home',
        students: 'Students',
        tutors: 'Tutors',
        appointments: 'Appointments',
        availability: 'Availability',
        progress: 'Progress',
        studentProgress: 'Student Progress',
        materials: 'Materials',
        findTutor: 'Find Tutor',
        knowledge: 'Knowledge Base',
        schedule: 'Schedule',
        reports: 'Reports',
        admin: 'Admin',
        settings: 'Settings',
        reviews: 'Reviews',
        registrations: 'Registrations',
      },
    };
    return translations[language][key] || key;
  };

  const commonItems = [
    { id: 'dashboard', label: t('home'), icon: Home },
  ];

  const roleSpecificItems = {
    tutor: [
      { id: 'tutor-students', label: t('students'), icon: Users },
      { id: 'tutor-schedule', label: t('schedule'), icon: Calendar },
      { id: 'tutor-reviews', label: t('reviews'), icon: Star },
      { id: 'tutor-registrations', label: t('registrations'), icon: UserCheck },
      { id: 'tutor-materials', label: t('materials'), icon: BookOpen },
      { id: 'reports', label: t('reports'), icon: FileText },
    ],
    student: [
      { id: 'student-find-tutor', label: t('findTutor'), icon: Search },
      { id: 'student-appointments', label: t('appointments'), icon: Calendar },
      { id: 'student-progress', label: t('progress'), icon: FileText },
      { id: 'materials', label: t('materials'), icon: BookOpen },
      { id: 'knowledge', label: t('knowledge'), icon: Search },
    ],
    manager: [
      { id: 'students', label: t('students'), icon: Users },
      { id: 'tutors', label: t('tutors'), icon: GraduationCap },
      { id: 'sessions', label: t('schedule'), icon: Calendar },
      { id: 'materials', label: t('materials'), icon: BookOpen },
      { id: 'reports', label: t('reports'), icon: FileText },
    ],
    admin: [
      { id: 'admin', label: t('admin'), icon: Shield },
    ],
  };

  return [
    ...commonItems,
    ...roleSpecificItems[role],
    { id: 'settings', label: t('settings'), icon: Settings },
  ];
};

export function AppLayout({ 
  children, 
  currentPage, 
  onNavigate,
  themeMode,
  onThemeChange,
  language,
  onLanguageChange,
  userRole,
  userName = 'User',
  onSignOut
}: AppLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
  const { t } = useTranslation(language);
  const navigationItems = getNavigationItems(userRole, language);

  return (
    <div className="flex h-screen bg-neutral-50 dark:bg-neutral-900">
      {/* Sidebar */}
      <aside 
        className={`${
          sidebarCollapsed ? 'w-20' : 'w-64'
        } bg-white dark:bg-neutral-800 border-r border-neutral-200 dark:border-neutral-700 flex flex-col transition-all duration-300`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-neutral-200 dark:border-neutral-700">
          {!sidebarCollapsed && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#0d47a1] rounded-lg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="text-neutral-900 dark:text-neutral-50">
                {language === 'vi' ? 'HCMUT Tutor' : 'HCMUT Tutoring'}
              </span>
            </div>
          )}
          {sidebarCollapsed && (
            <div className="w-8 h-8 bg-[#0d47a1] rounded-lg flex items-center justify-center mx-auto">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-6 py-3 transition-colors ${
                  isActive
                    ? 'bg-[#e3f2fd] dark:bg-[#0d47a1]/20 text-[#0d47a1] dark:text-[#64b5f6] border-r-4 border-[#0d47a1] dark:border-[#64b5f6]'
                    : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!sidebarCollapsed && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Sign out button */}
        <button
          onClick={onSignOut}
          className="h-12 flex items-center gap-3 px-6 border-t border-neutral-200 dark:border-neutral-700 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 transition-colors"
          title={t('actions.signOut')}
        >
          <Power className="w-5 h-5 flex-shrink-0" />
          {!sidebarCollapsed && <span>{t('actions.signOut')}</span>}
        </button>

        {/* Collapse toggle */}
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="h-12 flex items-center justify-center border-t border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-700"
        >
          <Menu className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
        </button>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-16 bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 flex items-center justify-between px-8">
          {/* Global search */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <Input
                type="text"
                placeholder={t('actions.search') + '...'}
                className="pl-10 bg-neutral-50 dark:bg-neutral-700 border-neutral-200 dark:border-neutral-600"
              />
            </div>
          </div>

          {/* Right section */}
          <div className="flex items-center gap-4">
            {/* Language switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Globe className="w-5 h-5" />
                  <span className="sr-only">Language</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuRadioGroup value={language} onValueChange={(val) => onLanguageChange(val as 'vi' | 'en')}>
                  <DropdownMenuRadioItem value="vi">
                    🇻🇳 Tiếng Việt
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="en">
                    🇬🇧 English
                  </DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Theme toggle */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  {themeMode === 'dark' ? (
                    <Moon className="w-5 h-5" />
                  ) : themeMode === 'light' ? (
                    <Sun className="w-5 h-5" />
                  ) : (
                    <Monitor className="w-5 h-5" />
                  )}
                  <span className="sr-only">Theme</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuRadioGroup value={themeMode} onValueChange={(val) => onThemeChange(val as ThemeMode)}>
                  <DropdownMenuRadioItem value="light">
                    <Sun className="w-4 h-4 mr-2" />
                    {t('settings.themeLight')}
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="dark">
                    <Moon className="w-4 h-4 mr-2" />
                    {t('settings.themeDark')}
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="system">
                    <Monitor className="w-4 h-4 mr-2" />
                    {t('settings.themeSystem')}
                  </DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* User menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src="" alt={userName} />
                    <AvatarFallback className="bg-[#0d47a1] dark:bg-[#64b5f6] text-white dark:text-neutral-900">
                      {userName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div>
                    <p className="text-neutral-900 dark:text-neutral-50">{userName}</p>
                    <p className="text-neutral-500 dark:text-neutral-400">{t(`roles.${userRole}`)}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => onNavigate('settings')}>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>{t('nav.settings')}</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onSignOut} className="text-red-600 dark:text-red-400 focus:text-red-600 dark:focus:text-red-400">
                  <Power className="mr-2 h-4 w-4" />
                  <span>{t('actions.signOut')}</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}