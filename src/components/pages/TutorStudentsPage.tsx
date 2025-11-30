import React from 'react';
import { Search, Users, FileText, TrendingUp, Calendar, Filter } from 'lucide-react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Student, mockStudents } from '../../lib/mock-data';
import { StudentDetailDrawer } from '../StudentDetailDrawer';
import { ProgressLogDialog } from '../ProgressLogDialog';
import { ShareMaterialDialog } from '../ShareMaterialDialog';
import { useTranslation } from '../../lib/translations';
import { toast } from 'sonner@2.0.3';
import { mockMaterials } from '../../lib/mock-data';

interface TutorStudentsPageProps {
  language: 'vi' | 'en';
}

export function TutorStudentsPage({ language }: TutorStudentsPageProps) {
  const { t } = useTranslation(language);
  const tutorId = '1'; // Mock current tutor ID

  // For this demo, we'll filter students assigned to this tutor
  const tutorStudents = mockStudents.filter(student => 
    student.assignedTutor === 'Trần Thị Bình'
  );

  const [searchQuery, setSearchQuery] = React.useState('');
  const [riskFilter, setRiskFilter] = React.useState<string>('all');
  const [selectedStudent, setSelectedStudent] = React.useState<Student | null>(null);
  const [showDetailDrawer, setShowDetailDrawer] = React.useState(false);
  const [showProgressDialog, setShowProgressDialog] = React.useState(false);
  const [showShareDialog, setShowShareDialog] = React.useState(false);
  const [studentForProgress, setStudentForProgress] = React.useState<Student | null>(null);
  const [studentForShare, setStudentForShare] = React.useState<Student | null>(null);

  const filteredStudents = tutorStudents.filter((student) => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         student.studentId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRisk = riskFilter === 'all' || student.risk === riskFilter;
    return matchesSearch && matchesRisk;
  });

  const handleViewDetails = (student: Student) => {
    setSelectedStudent(student);
    setShowDetailDrawer(true);
  };

  const handleLogProgress = (student: Student) => {
    setStudentForProgress(student);
    setShowProgressDialog(true);
    setShowDetailDrawer(false);
  };

  const handleShareMaterial = (student: Student) => {
    setStudentForShare(student);
    setShowShareDialog(true);
    setShowDetailDrawer(false);
  };

  const handleSaveProgress = (data: any) => {
    console.log('Saving progress:', data);
    toast.success(t('progressLog.saved'), {
      description: language === 'vi' 
        ? `Đã ghi nhận tiến độ cho ${studentForProgress?.name}` 
        : `Progress logged for ${studentForProgress?.name}`,
    });
  };

  const handleShareMaterialSubmit = (data: any) => {
    console.log('Sharing material:', data);
    toast.success(t('shareMaterial.shared'), {
      description: language === 'vi'
        ? `Đã chia sẻ tài liệu với ${data.recipients.length} sinh viên`
        : `Material shared with ${data.recipients.length} students`,
    });
  };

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

  const getRiskText = (risk: string) => {
    if (language === 'en') {
      const map: Record<string, string> = {
        'Cao': 'High',
        'Trung bình': 'Medium',
        'Thấp': 'Low'
      };
      return map[risk] || risk;
    }
    return risk;
  };

  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-neutral-900 dark:text-neutral-50 mb-2">
          {t('tutorStudents.title')}
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400">
          {t('tutorStudents.subtitle')}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <Card className="p-6 bg-white dark:bg-neutral-800">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-neutral-500 dark:text-neutral-400 mb-1">
                {language === 'vi' ? 'Tổng sinh viên' : 'Total Students'}
              </p>
              <h3 className="text-neutral-900 dark:text-neutral-50">{tutorStudents.length}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-white dark:bg-neutral-800">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-neutral-500 dark:text-neutral-400 mb-1">
                {language === 'vi' ? 'Rủi ro cao' : 'High Risk'}
              </p>
              <h3 className="text-neutral-900 dark:text-neutral-50">
                {tutorStudents.filter(s => s.risk === 'Cao').length}
              </h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-white dark:bg-neutral-800">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-neutral-500 dark:text-neutral-400 mb-1">
                {language === 'vi' ? 'Rủi ro trung bình' : 'Medium Risk'}
              </p>
              <h3 className="text-neutral-900 dark:text-neutral-50">
                {tutorStudents.filter(s => s.risk === 'Trung bình').length}
              </h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-white dark:bg-neutral-800">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-neutral-500 dark:text-neutral-400 mb-1">
                {language === 'vi' ? 'Rủi ro thấp' : 'Low Risk'}
              </p>
              <h3 className="text-neutral-900 dark:text-neutral-50">
                {tutorStudents.filter(s => s.risk === 'Thấp').length}
              </h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6 mb-6 bg-white dark:bg-neutral-800">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <Input
              type="text"
              placeholder={language === 'vi' ? 'Tìm kiếm sinh viên...' : 'Search students...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={riskFilter} onValueChange={setRiskFilter}>
            <SelectTrigger className="w-[200px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{language === 'vi' ? 'Tất cả mức rủi ro' : 'All Risk Levels'}</SelectItem>
              <SelectItem value="Cao">{language === 'vi' ? 'Cao' : 'High'}</SelectItem>
              <SelectItem value="Trung bình">{language === 'vi' ? 'Trung bình' : 'Medium'}</SelectItem>
              <SelectItem value="Thấp">{language === 'vi' ? 'Thấp' : 'Low'}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Students Table */}
      <Card className="bg-white dark:bg-neutral-800">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{language === 'vi' ? 'Sinh viên' : 'Student'}</TableHead>
                <TableHead>{language === 'vi' ? 'Chuyên ngành' : 'Major'}</TableHead>
                <TableHead>{t('tutorStudents.riskLevel')}</TableHead>
                <TableHead>GPA</TableHead>
                <TableHead>{language === 'vi' ? 'Môn học' : 'Courses'}</TableHead>
                <TableHead>{t('tutorStudents.nextSession')}</TableHead>
                <TableHead className="text-right">{language === 'vi' ? 'Thao tác' : 'Actions'}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStudents.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-neutral-500 dark:text-neutral-400">
                    {t('tutorStudents.noStudents')}
                  </TableCell>
                </TableRow>
              ) : (
                filteredStudents.map((student) => (
                  <TableRow key={student.id} className="cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-700/50">
                    <TableCell>
                      <div>
                        <div className="text-neutral-900 dark:text-neutral-50">{student.name}</div>
                        <div className="text-sm text-neutral-500 dark:text-neutral-400">{student.studentId}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-neutral-600 dark:text-neutral-400">{student.major}</TableCell>
                    <TableCell>
                      <Badge className={getRiskColor(student.risk)} variant="secondary">
                        {getRiskText(student.risk)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-neutral-900 dark:text-neutral-50">{student.gpa}</TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {student.coursesNeedHelp.slice(0, 2).map((course) => (
                          <Badge key={course} variant="outline" className="text-xs">
                            {course}
                          </Badge>
                        ))}
                        {student.coursesNeedHelp.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{student.coursesNeedHelp.length - 2}
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-neutral-600 dark:text-neutral-400">
                      {student.nextSession ? (
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-neutral-400" />
                          <span className="text-sm">
                            {new Date(student.nextSession).toLocaleDateString(language === 'vi' ? 'vi-VN' : 'en-US')}
                          </span>
                        </div>
                      ) : (
                        <span className="text-neutral-400">-</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleLogProgress(student)}
                        >
                          <FileText className="w-4 h-4 mr-1" />
                          {language === 'vi' ? 'Ghi tiến độ' : 'Log'}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleViewDetails(student)}
                        >
                          {t('tutorStudents.viewDetails')}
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

      {/* Student Detail Drawer */}
      <StudentDetailDrawer
        open={showDetailDrawer}
        onOpenChange={setShowDetailDrawer}
        student={selectedStudent}
        language={language}
        onLogProgress={handleLogProgress}
        onShareMaterial={handleShareMaterial}
      />

      {/* Progress Log Dialog */}
      {studentForProgress && (
        <ProgressLogDialog
          open={showProgressDialog}
          onOpenChange={setShowProgressDialog}
          onSave={handleSaveProgress}
          studentName={studentForProgress.name}
          language={language}
        />
      )}

      {/* Share Material Dialog */}
      {studentForShare && (
        <ShareMaterialDialog
          open={showShareDialog}
          onOpenChange={setShowShareDialog}
          onShare={handleShareMaterialSubmit}
          material={mockMaterials[0]} // For demo, use first material
          students={tutorStudents}
          language={language}
        />
      )}
    </div>
  );
}
