import React from 'react';
import { GraduationCap, Users, Shield, Briefcase, Building2, Globe, Eye, EyeOff, AlertCircle, Loader2, Check } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import { loadPreferences, savePreferences } from '../../lib/preferences';
import { Language, useTranslation } from '../../lib/translations';
import { toast } from 'sonner@2.0.3';
import { AuthenticatedUser, mockSystemUsers, mockUserAccounts } from '../../lib/mock-data';

interface LoginPageProps {
  onLogin: (user: AuthenticatedUser) => void;
}

type AuthMethod = 'sso' | 'google';

export function LoginPage({ onLogin }: LoginPageProps) {
  const [step, setStep] = React.useState<1 | 2 | 3>(1);
  const [selectedRole, setSelectedRole] = React.useState<string | null>(null);
  const [selectedMethod, setSelectedMethod] = React.useState<AuthMethod | null>(null);
  const [language, setLanguage] = React.useState<Language>(() => {
    const prefs = loadPreferences();
    return prefs.language;
  });
  
  // Form state
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [rememberMe, setRememberMe] = React.useState(false);
  const [capsLockOn, setCapsLockOn] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [errors, setErrors] = React.useState<{ username?: string; password?: string }>({});
  const [failedAttempts, setFailedAttempts] = React.useState(0);
  const [lockoutTime, setLockoutTime] = React.useState<number | null>(null);

  const { t } = useTranslation(language);

  const handleLanguageToggle = () => {
    const newLang: Language = language === 'vi' ? 'en' : 'vi';
    setLanguage(newLang);
    const prefs = loadPreferences();
    savePreferences({ ...prefs, language: newLang });
  };

  const roles = [
    {
      id: 'student',
      icon: Users,
      title: t('login.roleStudent'),
      subtitle: t('login.roleStudentDesc'),
    },
    {
      id: 'tutor',
      icon: GraduationCap,
      title: t('login.roleTutor'),
      subtitle: t('login.roleTutorDesc'),
    },
    {
      id: 'manager',
      icon: Briefcase,
      title: t('login.roleManager'),
      subtitle: t('login.roleManagerDesc'),
    },
    {
      id: 'admin',
      icon: Shield,
      title: t('login.roleAdmin'),
      subtitle: t('login.roleAdminDesc'),
    },
  ];

  const authMethods = [
    {
      id: 'sso' as AuthMethod,
      icon: Building2,
      title: t('login.methodSSO'),
      description: t('login.methodSSODesc'),
    },
    {
      id: 'google' as AuthMethod,
      icon: (props: any) => (
        <svg {...props} viewBox="0 0 24 24">
          <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
          <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
      ),
      title: t('login.methodGoogle'),
      description: t('login.methodGoogleDesc'),
    },
  ];

  const handleNext = () => {
    if (step === 1 && selectedRole) {
      setStep(2);
    } else if (step === 2 && selectedMethod) {
      setStep(3);
    }
  };

  const handleBack = () => {
    if (step === 2) {
      setStep(1);
    } else if (step === 3) {
      setStep(2);
      setErrors({});
      setPassword('');
    }
  };

  const validateForm = (): boolean => {
    const newErrors: { username?: string; password?: string } = {};

    // Validate username
    const trimmedUsername = username.trim();
    if (!trimmedUsername) {
      newErrors.username = t('login.usernameRequired');
    } else if (trimmedUsername.length < 3 || trimmedUsername.length > 32) {
      newErrors.username = t('login.usernameInvalid');
    }

    // Validate password
    if (!password) {
      newErrors.password = t('login.passwordRequired');
    } else if (password.length < 8) {
      newErrors.password = t('login.passwordTooShort');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAuthFailure = (message: string) => {
    const newAttempts = failedAttempts + 1;
    setFailedAttempts(newAttempts);

    if (newAttempts >= 5) {
      const lockTime = Date.now() + 15 * 60 * 1000;
      setLockoutTime(lockTime);
      toast.error(t('login.tooManyAttempts'), {
        description: t('login.accountLockedMessage').replace('{time}', '15 phút'),
      });
    } else {
      toast.error(t('login.tryAgain'), {
        description: message,
      });
    }
    setPassword('');
  };

  const handleLogin = async () => {
    if (!selectedRole || !selectedMethod) {
      toast.error(t('login.tryAgain'), {
        description: !selectedRole ? t('login.selectRole') : t('login.selectMethod'),
      });
      return;
    }

    // Check if account is locked
    if (lockoutTime && Date.now() < lockoutTime) {
      const remainingMinutes = Math.ceil((lockoutTime - Date.now()) / 60000);
      toast.error(t('login.accountLocked'), {
        description: t('login.accountLockedMessage').replace('{time}', `${remainingMinutes} phút`),
      });
      return;
    }

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 800));

      const trimmedUsername = username.trim().toLowerCase();
      const account = mockUserAccounts.find(
        (acc) => acc.username.toLowerCase() === trimmedUsername,
      );

      if (!account || account.password !== password) {
        handleAuthFailure(t('login.invalidCredentials'));
        return;
      }

      if (account.role !== selectedRole) {
        handleAuthFailure(t('login.roleNotAllowed'));
        return;
      }

      const matchedUser = mockSystemUsers.find(
        (user) => user.id === account.userId && user.role === account.role,
      );

      const authenticatedUser: AuthenticatedUser = matchedUser
        ? {
            id: matchedUser.id,
            name: matchedUser.name,
            email: matchedUser.email,
            role: matchedUser.role,
            department: matchedUser.department,
            faculty: matchedUser.faculty,
          }
        : {
            id: account.userId,
            name: account.username,
            email: `${account.username}@example.com`,
            role: account.role,
          };

      // Show additional verification message
      toast.info(t('login.additionalVerification'), {
        description: t('login.redirectingToProvider').replace('{provider}', selectedMethod === 'sso' ? 'HCMUT SSO' : 'Google'),
      });

      // Simulate provider redirect and callback
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Success
      toast.success(t('login.success'));
      
      // Reset attempts on success
      setFailedAttempts(0);
      setLockoutTime(null);

      // Navigate to dashboard
      setTimeout(() => {
        onLogin(authenticatedUser);
      }, 500);
    } catch (error) {
      toast.error(t('toast.error'), {
        description: t('login.tryAgain'),
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordKeyDown = (e: React.KeyboardEvent) => {
    setCapsLockOn(e.getModifierState('CapsLock'));
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0d47a1] to-[#42a5f5] flex md:items-center justify-center py-10 px-4 sm:px-6 lg:px-8 overflow-y-auto">
      <div className="w-full max-w-5xl">
        {/* Language toggle */}
        <div className="flex justify-end mb-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLanguageToggle}
            className="text-white hover:bg-white/10 gap-2"
          >
            <Globe className="w-4 h-4" />
            {language === 'vi' ? '🇻🇳 Tiếng Việt' : '🇬🇧 English'}
          </Button>
        </div>

        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-2xl mb-6 shadow-lg">
            <Building2 className="w-12 h-12 text-[#0d47a1]" />
          </div>
          <h1 className="text-white mb-3">{t('login.title')}</h1>
          <p className="text-blue-100">{t('login.subtitle')}</p>
        </div>

        {/* Stepper */}
        <div className="flex flex-wrap items-center justify-center mb-8 sm:mb-12 gap-2 sm:gap-3">
          {[1, 2, 3].map((num, idx) => (
            <React.Fragment key={num}>
              <div className="flex flex-col items-center gap-2">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    step === num
                      ? 'bg-[#fbbf24] text-[#0d47a1] ring-4 ring-white/50'
                      : step > num
                      ? 'bg-white text-[#0d47a1]'
                      : 'bg-white/20 text-white'
                  }`}
                >
                  {step > num ? <Check className="w-5 h-5" /> : num}
                </div>
                <span
                  className={`text-xs ${
                    step >= num ? 'text-white' : 'text-white/60'
                  }`}
                >
                  {num === 1 ? t('login.stepRole') : num === 2 ? t('login.stepMethod') : t('login.stepCredentials')}
                </span>
              </div>
              {idx < 2 && (
                <div
                  className={`w-12 sm:w-16 h-1 mb-6 transition-all ${
                    step > num ? 'bg-white' : 'bg-white/20'
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Step 1: Role Selection */}
        {step === 1 && (
          <div className="mb-8">
            <h2 className="text-white text-center mb-6">{t('login.selectRole')}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {roles.map((role) => {
                const Icon = role.icon;
                const isSelected = selectedRole === role.id;
                return (
                  <Card
                    key={role.id}
                    onClick={() => setSelectedRole(role.id)}
                    className={`border-0 cursor-pointer transition-all hover:scale-105 hover:shadow-2xl group ${
                      isSelected
                        ? 'bg-gradient-to-br from-[#fbbf24] to-[#f59e0b] ring-4 ring-white'
                        : 'bg-white/10 backdrop-blur-lg'
                    }`}
                  >
                    <CardContent className="p-8 flex flex-col items-center text-center">
                      <div
                        className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-4 transition-colors ${
                          isSelected
                            ? 'bg-white/20 backdrop-blur'
                            : 'bg-white/10 group-hover:bg-white/20'
                        }`}
                      >
                        <Icon className="w-10 h-10 text-white" />
                      </div>
                      <h3 className="text-white mb-2">{role.title}</h3>
                      <p className={`${isSelected ? 'text-white/90' : 'text-white/70'}`}>
                        {role.subtitle}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
            <div className="flex justify-center">
              <Button
                onClick={handleNext}
                disabled={!selectedRole}
                className="bg-[#fbbf24] text-[#0d47a1] hover:bg-[#f59e0b] h-12 px-8"
              >
                {t('actions.next')}
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Auth Method Selection */}
        {step === 2 && (
          <div className="max-w-2xl mx-auto mb-8">
            <h2 className="text-white text-center mb-6">{t('login.selectMethod')}</h2>
            <div className="space-y-4 mb-8">
              {authMethods.map((method) => {
                const Icon = method.icon;
                const isSelected = selectedMethod === method.id;
                return (
                  <Card
                    key={method.id}
                    onClick={() => setSelectedMethod(method.id)}
                    className={`border-0 cursor-pointer transition-all hover:shadow-xl ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] ring-4 ring-white'
                        : 'bg-white/10 backdrop-blur-lg hover:bg-white/15'
                    }`}
                  >
                    <CardContent className="p-6 flex items-center gap-4">
                      <div
                        className={`w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 ${
                          isSelected ? 'bg-white/20' : 'bg-white/10'
                        }`}
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white mb-1">{method.title}</h4>
                        <p className={`${isSelected ? 'text-white/90' : 'text-white/70'}`}>
                          {method.description}
                        </p>
                      </div>
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          isSelected
                            ? 'border-white bg-white'
                            : 'border-white/40'
                        }`}
                      >
                        {isSelected && <div className="w-3 h-3 rounded-full bg-[#0d47a1]" />}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
            <div className="flex justify-center gap-4">
              <Button
                onClick={handleBack}
                variant="outline"
                className="bg-white/10 backdrop-blur border-white/30 text-white hover:bg-white/20 h-12 px-8"
              >
                {t('actions.back')}
              </Button>
              <Button
                onClick={handleNext}
                disabled={!selectedMethod}
                className="bg-[#fbbf24] text-[#0d47a1] hover:bg-[#f59e0b] h-12 px-8"
              >
                {t('actions.next')}
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Credentials Form */}
        {step === 3 && (
          <div className="max-w-md mx-auto">
            <Card className="border-0 bg-white/95 backdrop-blur">
              <CardContent className="p-8">
                <h2 className="text-center mb-6 text-[#0d47a1]">{t('login.enterCredentials')}</h2>

                {/* Username Field */}
                <div className="mb-4">
                  <Label htmlFor="username" className="text-[#0d47a1] mb-2 block">
                    {t('login.username')}
                  </Label>
                  <Input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      if (errors.username) {
                        setErrors({ ...errors, username: undefined });
                      }
                    }}
                    placeholder={t('login.usernamePlaceholder')}
                    className={errors.username ? 'border-red-500' : ''}
                    disabled={isLoading}
                  />
                  {errors.username && (
                    <div className="flex items-center gap-1 mt-1 text-red-600">
                      <AlertCircle className="w-4 h-4" />
                      <span className="text-xs">{errors.username}</span>
                    </div>
                  )}
                </div>

                {/* Password Field */}
                <div className="mb-4">
                  <Label htmlFor="password" className="text-[#0d47a1] mb-2 block">
                    {t('login.password')}
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errors.password) {
                          setErrors({ ...errors, password: undefined });
                        }
                      }}
                      onKeyDown={handlePasswordKeyDown}
                      placeholder={t('login.passwordPlaceholder')}
                      className={errors.password ? 'border-red-500 pr-10' : 'pr-10'}
                      disabled={isLoading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-700"
                      disabled={isLoading}
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <div className="flex items-center gap-1 mt-1 text-red-600">
                      <AlertCircle className="w-4 h-4" />
                      <span className="text-xs">{errors.password}</span>
                    </div>
                  )}
                  {capsLockOn && !errors.password && (
                    <div className="flex items-center gap-1 mt-1 text-amber-600">
                      <AlertCircle className="w-4 h-4" />
                      <span className="text-xs">{t('login.capsLockOn')}</span>
                    </div>
                  )}
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="remember"
                      checked={rememberMe}
                      onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                      disabled={isLoading}
                    />
                    <Label htmlFor="remember" className="text-neutral-700 cursor-pointer">
                      {t('login.rememberMe')}
                    </Label>
                  </div>
                  <button
                    type="button"
                    className="text-[#0d47a1] hover:underline"
                    disabled={isLoading}
                  >
                    {t('login.forgotPassword')}
                  </button>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <Button
                    onClick={handleLogin}
                    disabled={isLoading}
                    className="w-full bg-[#0d47a1] hover:bg-[#0b3d8f] text-white h-12"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        {t('login.signingIn')}
                      </>
                    ) : (
                      t('login.signIn')
                    )}
                  </Button>
                  <Button
                    onClick={handleBack}
                    variant="outline"
                    disabled={isLoading}
                    className="w-full"
                  >
                    {t('actions.back')}
                  </Button>
                </div>

                {/* Method Badge */}
                <div className="mt-6 pt-6 border-t text-center">
                  <span className="text-neutral-500">
                    {selectedMethod === 'sso' ? t('login.methodSSO') : t('login.methodGoogle')}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-blue-100">
            {t('login.needHelp')}{' '}
            <button className="text-white underline hover:no-underline">
              {t('login.contactUs')}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
