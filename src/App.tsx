// import React from "react";
// import { AppLayout } from "./components/AppLayout";
// import { LoginPage } from "./components/pages/LoginPage";
// import { DashboardPage } from "./components/pages/DashboardPage";
// import { DashboardTutorPage } from "./components/pages/DashboardTutorPage";
// import { DashboardStudentPage } from "./components/pages/DashboardStudentPage";
// import { DashboardManagerPage } from "./components/pages/DashboardManagerPage";
// import { DashboardAdminPage } from "./components/pages/DashboardAdminPage";
// import { AdminManagementPage } from "./components/pages/AdminManagementPage";
// import { StudentsPage } from "./components/pages/StudentsPage";
// import { TutorsPage } from "./components/pages/TutorsPage";
// import { SessionsPage } from "./components/pages/SessionsPage";
// import { MaterialsPage } from "./components/pages/MaterialsPage";
// import { KnowledgeBasePage } from "./components/pages/KnowledgeBasePage";
// import { ReportsPage } from "./components/pages/ReportsPage";
// import { SettingsPage } from "./components/pages/SettingsPage";
// import { AdminPage } from "./components/pages/AdminPage";
// import { StudentFindTutorPage } from "./components/pages/StudentFindTutorPage";
// import { StudentRegisterPage } from "./components/pages/StudentRegisterPage";
// import { TutorSchedulePage } from "./components/pages/TutorSchedulePage";
// import { StudentBookingPage } from "./components/pages/StudentBookingPage";
// import { MyAppointmentsPage } from "./components/pages/MyAppointmentsPage";
// import { TutorStudentsPage } from "./components/pages/TutorStudentsPage";
// import { TutorRegistrationsPage } from "./components/pages/TutorRegistrationsPage";
// import { TutorReviewsPage } from "./components/pages/TutorReviewsPage";
// import { SignOutDialog } from "./components/SignOutDialog";
// import { Toaster } from "./components/ui/sonner";
// import { toast } from "sonner@2.0.3";
// import {
//   loadPreferences,
//   savePreferences,
//   getEffectiveTheme,
//   applyDocumentTheme,
//   ThemeMode,
// } from "./lib/preferences";
// import { Language, useTranslation } from "./lib/translations";
// import { AuthenticatedUser } from "./lib/mock-data";

// export default function App() {
//   const initialPreferences = React.useMemo(() => loadPreferences(), []);
//   const [isLoggedIn, setIsLoggedIn] = React.useState(false);
//   const [userRole, setUserRole] = React.useState<
//     "tutor" | "student" | "manager" | "admin"
//   >("student");
//   const [userName, setUserName] = React.useState("User");
//   const [currentPage, setCurrentPage] =
//     React.useState("dashboard");
//   const [showSignOutDialog, setShowSignOutDialog] =
//     React.useState(false);

//   // Load preferences from localStorage
//   const [themeMode, setThemeMode] = React.useState<ThemeMode>(
//     () => {
//       return initialPreferences.theme;
//     },
//   );
//   const [resolvedTheme, setResolvedTheme] = React.useState<"light" | "dark">(
//     () => getEffectiveTheme(initialPreferences.theme),
//   );
//   const [language, setLanguage] = React.useState<Language>(
//     () => {
//       return initialPreferences.language;
//     },
//   );

//   const { t } = useTranslation(language);

//   // Apply theme to document based on mode
//   React.useEffect(() => {
//     const effectiveTheme = applyDocumentTheme(themeMode);
//     setResolvedTheme(effectiveTheme);
//   }, [themeMode]);

//   // Listen to system theme changes when in system mode
//   React.useEffect(() => {
//     if (themeMode !== "system") return;

//     const mediaQuery = window.matchMedia(
//       "(prefers-color-scheme: dark)",
//     );
//     const handleChange = () => {
//       const effectiveTheme = applyDocumentTheme("system");
//       setResolvedTheme(effectiveTheme);
//     };

//     mediaQuery.addEventListener("change", handleChange);
//     return () =>
//       mediaQuery.removeEventListener("change", handleChange);
//   }, [themeMode]);

//   // Save preferences when they change
//   React.useEffect(() => {
//     savePreferences({ theme: themeMode, language });
//   }, [themeMode, language]);

//   const handleLogin = (user: AuthenticatedUser) => {
//     setUserRole(
//       user.role,
//     );
//     setUserName(user.name);
//     setIsLoggedIn(true);
//     setCurrentPage("dashboard");
//   };

//   const handleSignOut = () => {
//     setShowSignOutDialog(true);
//   };

//   const handleSignOutConfirm = () => {
//     setShowSignOutDialog(false);
//     setIsLoggedIn(false);
//     setCurrentPage("dashboard");
//     toast.success(t("toast.signedOut"));
//   };

//   const handleThemeChange = (mode: ThemeMode) => {
//     setThemeMode(mode);
//   };

//   const handleLanguageChange = (lang: Language) => {
//     setLanguage(lang);
//   };

//   // Simulate session expiry (for demo purposes)
//   React.useEffect(() => {
//     if (!isLoggedIn) return;

//     // Simulate session expiry after 30 minutes (commented out for demo)
//     // const timer = setTimeout(() => {
//     //   setIsLoggedIn(false);
//     //   setCurrentPage("dashboard");
//     //   toast.error(t('toast.sessionExpired'), {
//     //     description: language === 'vi'
//     //       ? 'Vui lòng đăng nhập lại để tiếp tục.'
//     //       : 'Please sign in again to continue.',
//     //   });
//     // }, 30 * 60 * 1000);

//     // return () => clearTimeout(timer);
//   }, [isLoggedIn, t, language]);

//   const renderPage = () => {
//     // Dashboard based on role
//     if (currentPage === "dashboard") {
//       switch (userRole) {
//         case "tutor":
//           return (
//             <DashboardTutorPage onNavigate={setCurrentPage} />
//           );
//         case "student":
//           return (
//             <DashboardStudentPage onNavigate={setCurrentPage} />
//           );
//         case "manager":
//           return (
//             <DashboardManagerPage onNavigate={setCurrentPage} />
//           );
//         case "admin":
//           return (
//             <DashboardAdminPage onNavigate={setCurrentPage} />
//           );
//         default:
//           return <DashboardPage onNavigate={setCurrentPage} />;
//       }
//     }

//     // Other pages
//     switch (currentPage) {
//       case "students":
//         return <StudentsPage onNavigate={setCurrentPage} />;
//       case "tutors":
//         return <TutorsPage onNavigate={setCurrentPage} />;
//       case "sessions":
//       case "tutor-sessions":
//       case "student-appointments":
//         return <SessionsPage />;
//       case "materials":
//       case "tutor-materials":
//         return (
//           <MaterialsPage
//             language={language}
//             userRole={userRole}
//           />
//         );
//       case "knowledge":
//         return <KnowledgeBasePage />;
//       case "reports":
//         return <ReportsPage />;
//       case "settings":
//         return (
//           <SettingsPage
//             themeMode={themeMode}
//             onThemeChange={handleThemeChange}
//             language={language}
//             onLanguageChange={handleLanguageChange}
//           />
//         );
//       case "admin":
//         return <AdminManagementPage language={language} />;
//       // Tutor-specific pages
//       case "tutor-schedule":
//       case "tutor-availability":
//         return <TutorSchedulePage language={language} />;
//       case "tutor-students":
//         return <TutorStudentsPage language={language} />;
//       case "tutor-progress":
//         return (
//           <DashboardTutorPage onNavigate={setCurrentPage} />
//         );
//       case "tutor-registrations":
//         return <TutorRegistrationsPage language={language} />;
//       case "tutor-reviews":
//         return <TutorReviewsPage language={language} />;
//       // Student-specific pages
//       case "student-find-tutor":
//         return (
//           <StudentFindTutorPage
//             language={language}
//             onNavigate={setCurrentPage}
//           />
//         );
//       case "student-appointments":
//         return (
//           <MyAppointmentsPage
//             language={language}
//             currentStudentId="1"
//           />
//         );
//       case "student-booking":
//       case "student-book":
//         return <StudentBookingPage language={language} />;
//       case "student-register":
//         return (
//           <StudentRegisterPage onNavigate={setCurrentPage} />
//         );
//       case "student-progress":
//         return (
//           <DashboardStudentPage onNavigate={setCurrentPage} />
//         );
//       default:
//         return <DashboardPage onNavigate={setCurrentPage} />;
//     }
//   };

//   const effectiveTheme = resolvedTheme;

//   if (!isLoggedIn) {
//     return (
//       <>
//         <LoginPage onLogin={handleLogin} />
//         <Toaster theme={effectiveTheme} />
//       </>
//     );
//   }

//   return (
//     <>
//       <AppLayout
//         currentPage={currentPage}
//         onNavigate={setCurrentPage}
//         themeMode={themeMode}
//         onThemeChange={handleThemeChange}
//         language={language}
//         onLanguageChange={handleLanguageChange}
//         userRole={userRole}
//         userName={userName}
//         onSignOut={handleSignOut}
//       >
//         {renderPage()}
//       </AppLayout>
//       <SignOutDialog
//         open={showSignOutDialog}
//         onOpenChange={setShowSignOutDialog}
//         onConfirm={handleSignOutConfirm}
//         language={language}
//       />
//       <Toaster theme={effectiveTheme} />
//     </>
//   );
// }


import React from 'react';
import { Toaster } from './components/ui/sonner';
import { AppLayout } from './components/AppLayout';
import { LoginPage } from './components/pages/LoginPage';
import { DashboardPage } from './components/pages/DashboardPage';
import { DashboardAdminPage } from './components/pages/DashboardAdminPage';
import { DashboardManagerPage } from './components/pages/DashboardManagerPage';
import { DashboardTutorPage } from './components/pages/DashboardTutorPage';
import { DashboardStudentPage } from './components/pages/DashboardStudentPage';
import { AdminManagementPage } from './components/pages/AdminManagementPage';
import { StudentsPage } from './components/pages/StudentsPage';
import { TutorsPage } from './components/pages/TutorsPage';
import { TutorSchedulePage } from './components/pages/TutorSchedulePage';
import { TutorStudentsPage } from './components/pages/TutorStudentsPage';
import { TutorRegistrationsPage } from './components/pages/TutorRegistrationsPage';
import { TutorReviewsPage } from './components/pages/TutorReviewsPage';
import { SessionsPage } from './components/pages/SessionsPage';
import { MaterialsPage } from './components/pages/MaterialsPage';
import { ReportsPage } from './components/pages/ReportsPage';
import { SettingsPage } from './components/pages/SettingsPage';
import { StudentFindTutorPage } from './components/pages/StudentFindTutorPage';
import { StudentBookingPage } from './components/pages/StudentBookingPage';
import { MyAppointmentsPage } from './components/pages/MyAppointmentsPage';
import { StudentRegisterPage } from './components/pages/StudentRegisterPage';
import { KnowledgeBasePage } from './components/pages/KnowledgeBasePage';
import { SignOutDialog } from './components/SignOutDialog';
import { AuthenticatedUser } from './lib/mock-data';
import { loadPreferences, savePreferences, applyDocumentTheme } from './lib/preferences';

function App() {
  const [user, setUser] = React.useState<AuthenticatedUser | null>(null);
  const [currentPage, setCurrentPage] = React.useState('dashboard');
  const [preferences, setPreferences] = React.useState(loadPreferences());
  const [showSignOutDialog, setShowSignOutDialog] = React.useState(false);

  React.useEffect(() => {
    applyDocumentTheme(preferences.theme);
  }, [preferences.theme]);

  const handleLogin = (loggedInUser: AuthenticatedUser) => {
    setUser(loggedInUser);
    setCurrentPage('dashboard');
  };

  const renderContent = () => {
    if (!user) {
      return currentPage === 'student-register' 
        ? <StudentRegisterPage onNavigate={setCurrentPage} /> 
        : <LoginPage onLogin={handleLogin} />;
    }

    const props = { language: preferences.language, onNavigate: setCurrentPage };

    switch (currentPage) {
      case 'dashboard':
        // Phân luồng Dashboard theo Role
        if (user.role === 'admin') return <DashboardAdminPage {...props} />;
        if (user.role === 'manager') return <DashboardManagerPage {...props} />;
        if (user.role === 'tutor') return <DashboardTutorPage {...props} />;
        return <DashboardStudentPage {...props} />;

      case 'admin': // Trang Quản trị riêng biệt
        return <AdminManagementPage language={preferences.language} />;

      case 'tutor-schedule': return <TutorSchedulePage language={preferences.language} />;
      case 'students': return <StudentsPage {...props} />;
      case 'tutor-students': return <TutorStudentsPage language={preferences.language} />;
      case 'tutors': return <TutorsPage {...props} />;
      case 'sessions': return <SessionsPage />;
      case 'tutor-registrations': return <TutorRegistrationsPage language={preferences.language} />;
      case 'tutor-materials': return <MaterialsPage language={preferences.language} userRole="tutor" />;
      case 'materials': return <MaterialsPage language={preferences.language} userRole={user.role} />;
      case 'tutor-reviews': return <TutorReviewsPage language={preferences.language} />;
      case 'student-find-tutor': return <StudentFindTutorPage {...props} />;
      case 'student-book': return <StudentBookingPage language={preferences.language} />;
      case 'student-appointments': return <MyAppointmentsPage language={preferences.language} currentStudentId={user.id} />;
      case 'reports': return <ReportsPage />;
      case 'knowledge': return <KnowledgeBasePage />;
      case 'settings': 
        return <SettingsPage 
          themeMode={preferences.theme}
          onThemeChange={(m) => { const p = {...preferences, theme: m}; setPreferences(p); savePreferences(p); }}
          language={preferences.language}
          onLanguageChange={(l) => { const p = {...preferences, language: l}; setPreferences(p); savePreferences(p); }}
        />;
      default: return <div className="p-8">Trang chưa được cài đặt</div>;
    }
  };

  return (
    <>
      {!user && currentPage !== 'student-register' ? (
        <LoginPage onLogin={handleLogin} />
      ) : currentPage === 'student-register' ? (
        <StudentRegisterPage onNavigate={setCurrentPage} />
      ) : (
        <AppLayout
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          themeMode={preferences.theme}
          onThemeChange={(m) => { const p = {...preferences, theme: m}; setPreferences(p); savePreferences(p); }}
          language={preferences.language}
          onLanguageChange={(l) => { const p = {...preferences, language: l}; setPreferences(p); savePreferences(p); }}
          userRole={user!.role}
          userName={user!.name}
          onSignOut={() => setShowSignOutDialog(true)}
        >
          {renderContent()}
        </AppLayout>
      )}
      <SignOutDialog 
        open={showSignOutDialog} 
        onOpenChange={setShowSignOutDialog} 
        onConfirm={() => { setUser(null); setShowSignOutDialog(false); }} 
        language={preferences.language} 
      />
      <Toaster />
    </>
  );
}

export default App;