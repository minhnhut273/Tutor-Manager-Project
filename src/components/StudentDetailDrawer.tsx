import React from 'react';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription } from './ui/drawer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Calendar, FileText, Star, TrendingUp, BookOpen, Clock, Award, AlertCircle, Link as LinkIcon } from 'lucide-react';
import { Student, ProgressLog, MaterialShare, mockProgressLogs, mockMaterialShares } from '../lib/mock-data';
import { useTranslation } from '../lib/translations';
import { format, parseISO } from 'date-fns';
import { vi, enUS } from 'date-fns/locale';

interface StudentDetailDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  student: Student | null;
  language: 'vi' | 'en';
  onLogProgress: (student: Student) => void;
  onShareMaterial: (student: Student) => void;
}

export function StudentDetailDrawer({
  open,
  onOpenChange,
  student,
  language,
  onLogProgress,
  onShareMaterial,
}: StudentDetailDrawerProps) {
  const { t } = useTranslation(language);

  if (!student) return null;

  // Get progress logs for this student
  const studentProgress = mockProgressLogs.filter(log => log.studentId === student.id);
  
  // Get shared materials for this student
  const sharedMaterials = mockMaterialShares.filter(share => 
    share.sharedTo.includes(student.id)
  );

  // Prepare chart data
  const progressChartData = studentProgress
    .filter(log => !log.isDraft)
    .sort((a, b) => new Date(a.sessionDate).getTime() - new Date(b.sessionDate).getTime())
    .map((log, index) => ({
      session: `${language === 'vi' ? 'Buổi' : 'Session'} ${index + 1}`,
      rating: log.rating,
      date: format(new Date(log.sessionDate), 'dd/MM', { locale: language === 'vi' ? vi : enUS })
    }));

  // Skills distribution
  const skillsData: Record<string, number> = {};
  studentProgress.forEach(log => {
    log.skills.forEach(skill => {
      skillsData[skill] = (skillsData[skill] || 0) + 1;
    });
  });

  const skillsChartData = Object.entries(skillsData).map(([skill, count]) => ({
    skill,
    count
  }));

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Cao':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      case 'Trung bình':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'Thấp':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      default:
        return 'bg-neutral-100 text-neutral-700';
    }
  };

  const getStatusColor = (status: ProgressLog['status']) => {
    switch (status) {
      case 'Đạt mốc':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'Đang học':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Cần hỗ trợ':
        return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
      default:
        return 'bg-neutral-100 text-neutral-700';
    }
  };

  const getStatusText = (status: ProgressLog['status']) => {
    if (language === 'en') {
      const map: Record<string, string> = {
        'Đạt mốc': 'Milestone',
        'Đang học': 'Learning',
        'Cần hỗ trợ': 'Need Help'
      };
      return map[status] || status;
    }
    return status;
  };

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-[90vh] max-w-4xl mx-auto">
        <DrawerHeader className="border-b border-neutral-200 dark:border-neutral-700">
          <div className="flex items-start justify-between">
            <div>
              <DrawerTitle className="text-2xl">{student.name}</DrawerTitle>
              <DrawerDescription className="mt-2">
                {student.studentId} • {student.major} • {student.faculty}
              </DrawerDescription>
            </div>
            <div className="flex gap-2">
              <Badge className={getRiskColor(student.risk)} variant="secondary">
                {language === 'vi' ? 'Rủi ro' : 'Risk'}: {student.risk}
              </Badge>
              <Badge variant="outline">
                GPA: {student.gpa}
              </Badge>
            </div>
          </div>
        </DrawerHeader>

        <Tabs defaultValue="progress" className="flex-1 flex flex-col">
          <TabsList className="mx-6 mt-4">
            <TabsTrigger value="progress">
              <TrendingUp className="w-4 h-4 mr-2" />
              {t('tutorStudents.progressTab')}
            </TabsTrigger>
            <TabsTrigger value="materials">
              <FileText className="w-4 h-4 mr-2" />
              {t('tutorStudents.materialsTab')}
            </TabsTrigger>
            <TabsTrigger value="details">
              <BookOpen className="w-4 h-4 mr-2" />
              {t('tutorStudents.detailsTab')}
            </TabsTrigger>
          </TabsList>

          <ScrollArea className="flex-1 px-6 pb-6">
            {/* Progress Tab */}
            <TabsContent value="progress" className="space-y-6 mt-6">
              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4">
                <Card className="p-4 bg-white dark:bg-neutral-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400">
                        {language === 'vi' ? 'Tổng buổi học' : 'Total Sessions'}
                      </p>
                      <p className="text-xl text-neutral-900 dark:text-neutral-50">{studentProgress.length}</p>
                    </div>
                  </div>
                </Card>
                <Card className="p-4 bg-white dark:bg-neutral-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
                      <Star className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400">
                        {language === 'vi' ? 'Đánh giá TB' : 'Avg Rating'}
                      </p>
                      <p className="text-xl text-neutral-900 dark:text-neutral-50">
                        {studentProgress.length > 0
                          ? (studentProgress.reduce((acc, log) => acc + log.rating, 0) / studentProgress.length).toFixed(1)
                          : 'N/A'}
                      </p>
                    </div>
                  </div>
                </Card>
                <Card className="p-4 bg-white dark:bg-neutral-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                      <Award className="w-5 h-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400">
                        {language === 'vi' ? 'Đạt mốc' : 'Milestones'}
                      </p>
                      <p className="text-xl text-neutral-900 dark:text-neutral-50">
                        {studentProgress.filter(log => log.status === 'Đạt mốc').length}
                      </p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Progress Chart */}
              {progressChartData.length > 0 && (
                <Card className="p-6 bg-white dark:bg-neutral-800">
                  <h3 className="mb-4 text-neutral-900 dark:text-neutral-50">
                    {t('progressLog.progressChart')}
                  </h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={progressChartData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-neutral-200 dark:stroke-neutral-700" />
                      <XAxis 
                        dataKey="date" 
                        className="text-neutral-600 dark:text-neutral-400"
                      />
                      <YAxis 
                        domain={[0, 5]}
                        className="text-neutral-600 dark:text-neutral-400"
                      />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: 'rgb(var(--background))',
                          border: '1px solid rgb(var(--border))',
                          borderRadius: '8px'
                        }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="rating" 
                        stroke="#0d47a1" 
                        strokeWidth={2}
                        dot={{ fill: '#0d47a1', r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </Card>
              )}

              {/* Skills Distribution */}
              {skillsChartData.length > 0 && (
                <Card className="p-6 bg-white dark:bg-neutral-800">
                  <h3 className="mb-4 text-neutral-900 dark:text-neutral-50">
                    {language === 'vi' ? 'Kỹ năng luyện tập' : 'Skills Practiced'}
                  </h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={skillsChartData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-neutral-200 dark:stroke-neutral-700" />
                      <XAxis 
                        dataKey="skill" 
                        angle={-45}
                        textAnchor="end"
                        height={80}
                        className="text-neutral-600 dark:text-neutral-400 text-xs"
                      />
                      <YAxis className="text-neutral-600 dark:text-neutral-400" />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: 'rgb(var(--background))',
                          border: '1px solid rgb(var(--border))',
                          borderRadius: '8px'
                        }}
                      />
                      <Bar dataKey="count" fill="#0d47a1" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </Card>
              )}

              {/* Session Logs */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-neutral-900 dark:text-neutral-50">
                    {t('progressLog.sessionLog')}
                  </h3>
                  <Button onClick={() => onLogProgress(student)} className="bg-[#0d47a1] hover:bg-[#0d47a1]/90">
                    <FileText className="w-4 h-4 mr-2" />
                    {t('tutorStudents.logProgress')}
                  </Button>
                </div>

                {studentProgress.length === 0 ? (
                  <Card className="p-12 text-center bg-white dark:bg-neutral-800">
                    <AlertCircle className="w-12 h-12 mx-auto mb-4 text-neutral-400" />
                    <p className="text-neutral-900 dark:text-neutral-50 mb-2">
                      {t('progressLog.noProgress')}
                    </p>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      {language === 'vi' 
                        ? 'Bắt đầu ghi nhận tiến độ học tập của sinh viên' 
                        : 'Start logging student progress'}
                    </p>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {studentProgress
                      .sort((a, b) => new Date(b.sessionDate).getTime() - new Date(a.sessionDate).getTime())
                      .map((log) => (
                        <Card key={log.id} className="p-6 bg-white dark:bg-neutral-800">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <div className="flex items-center gap-3 mb-2">
                                <Calendar className="w-4 h-4 text-neutral-400" />
                                <span className="text-neutral-900 dark:text-neutral-50">
                                  {format(new Date(log.sessionDate), 'PPP', { locale: language === 'vi' ? vi : enUS })}
                                </span>
                              </div>
                              <p className="text-neutral-600 dark:text-neutral-400">{log.objectives}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge className={getStatusColor(log.status)} variant="secondary">
                                {getStatusText(log.status)}
                              </Badge>
                              <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-4 h-4 ${
                                      i < log.rating
                                        ? 'fill-yellow-500 text-yellow-500'
                                        : 'text-neutral-300'
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            {log.achievements && (
                              <div>
                                <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">
                                  {t('progressLog.achievements')}
                                </p>
                                <p className="text-neutral-900 dark:text-neutral-50">{log.achievements}</p>
                              </div>
                            )}

                            {log.difficulties && (
                              <div>
                                <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">
                                  {t('progressLog.difficulties')}
                                </p>
                                <p className="text-neutral-900 dark:text-neutral-50">{log.difficulties}</p>
                              </div>
                            )}

                            {log.homework && (
                              <div>
                                <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">
                                  {t('progressLog.homework')}
                                </p>
                                <p className="text-neutral-900 dark:text-neutral-50">{log.homework}</p>
                              </div>
                            )}

                            {log.skills.length > 0 && (
                              <div className="flex flex-wrap gap-2">
                                {log.skills.map((skill) => (
                                  <Badge key={skill} variant="outline">
                                    {skill}
                                  </Badge>
                                ))}
                              </div>
                            )}

                            {log.attachments.length > 0 && (
                              <div className="flex flex-wrap gap-2 pt-2">
                                {log.attachments.map((attachment, index) => (
                                  <Badge key={index} variant="secondary" className="gap-1">
                                    {attachment.type === 'pdf' ? (
                                      <FileText className="w-3 h-3" />
                                    ) : (
                                      <LinkIcon className="w-3 h-3" />
                                    )}
                                    {attachment.name}
                                  </Badge>
                                ))}
                              </div>
                            )}
                          </div>
                        </Card>
                      ))}
                  </div>
                )}
              </div>
            </TabsContent>

            {/* Materials Tab */}
            <TabsContent value="materials" className="space-y-6 mt-6">
              <div className="flex items-center justify-between">
                <h3 className="text-neutral-900 dark:text-neutral-50">
                  {t('shareMaterial.sharedMaterials')}
                </h3>
                <Button onClick={() => onShareMaterial(student)} className="bg-[#0d47a1] hover:bg-[#0d47a1]/90">
                  <FileText className="w-4 h-4 mr-2" />
                  {t('tutorStudents.shareMaterials')}
                </Button>
              </div>

              {sharedMaterials.length === 0 ? (
                <Card className="p-12 text-center bg-white dark:bg-neutral-800">
                  <FileText className="w-12 h-12 mx-auto mb-4 text-neutral-400" />
                  <p className="text-neutral-900 dark:text-neutral-50 mb-2">
                    {t('shareMaterial.noSharedMaterials')}
                  </p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {language === 'vi' 
                      ? 'Chia sẻ tài liệu học tập với sinh viên' 
                      : 'Share learning materials with student'}
                  </p>
                </Card>
              ) : (
                <div className="space-y-4">
                  {sharedMaterials
                    .sort((a, b) => new Date(b.sharedAt).getTime() - new Date(a.sharedAt).getTime())
                    .map((share) => (
                      <Card key={share.id} className="p-6 bg-white dark:bg-neutral-800">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h4 className="text-neutral-900 dark:text-neutral-50 mb-2">
                              {share.materialTitle}
                            </h4>
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline">
                                {share.accessLevel === 'view' 
                                  ? t('shareMaterial.viewOnly') 
                                  : t('shareMaterial.download')}
                              </Badge>
                              <span className="text-sm text-neutral-500 dark:text-neutral-400">
                                {format(parseISO(share.sharedAt), 'PPp', { locale: language === 'vi' ? vi : enUS })}
                              </span>
                            </div>
                            <p className="text-neutral-600 dark:text-neutral-400">{share.note}</p>
                          </div>
                        </div>
                      </Card>
                    ))}
                </div>
              )}
            </TabsContent>

            {/* Details Tab */}
            <TabsContent value="details" className="space-y-6 mt-6">
              <Card className="p-6 bg-white dark:bg-neutral-800">
                <h3 className="mb-4 text-neutral-900 dark:text-neutral-50">
                  {language === 'vi' ? 'Thông tin sinh viên' : 'Student Information'}
                </h3>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">
                      {language === 'vi' ? 'Mã sinh viên' : 'Student ID'}
                    </p>
                    <p className="text-neutral-900 dark:text-neutral-50">{student.studentId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">Email</p>
                    <p className="text-neutral-900 dark:text-neutral-50">{student.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">
                      {language === 'vi' ? 'Số điện thoại' : 'Phone'}
                    </p>
                    <p className="text-neutral-900 dark:text-neutral-50">{student.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">GPA</p>
                    <p className="text-neutral-900 dark:text-neutral-50">{student.gpa}</p>
                  </div>
                  <div>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">
                      {language === 'vi' ? 'Khoa' : 'Faculty'}
                    </p>
                    <p className="text-neutral-900 dark:text-neutral-50">{student.faculty}</p>
                  </div>
                  <div>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">
                      {language === 'vi' ? 'Chuyên ngành' : 'Major'}
                    </p>
                    <p className="text-neutral-900 dark:text-neutral-50">{student.major}</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-white dark:bg-neutral-800">
                <h3 className="mb-4 text-neutral-900 dark:text-neutral-50">
                  {language === 'vi' ? 'Môn học cần hỗ trợ' : 'Courses Need Help'}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {student.coursesNeedHelp.map((course) => (
                    <Badge key={course} variant="secondary" className="px-3 py-1">
                      {course}
                    </Badge>
                  ))}
                </div>
              </Card>
            </TabsContent>
          </ScrollArea>
        </Tabs>
      </DrawerContent>
    </Drawer>
  );
}
