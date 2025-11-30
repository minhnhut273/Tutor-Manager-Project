import React from 'react';
import { Search, Filter, Star, Calendar, MessageCircle, User } from 'lucide-react';
import { useTranslation } from '../../lib/translations';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent } from '../ui/card';
import { Label } from '../ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { mockTutors } from '../../lib/mock-data';

interface StudentFindTutorPageProps {
  language: 'vi' | 'en';
  onNavigate: (page: string, tutorId?: string) => void;
}

export function StudentFindTutorPage({ language, onNavigate }: StudentFindTutorPageProps) {
  const { t } = useTranslation(language);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [facultyFilter, setFacultyFilter] = React.useState<string>('all');
  const [ratingFilter, setRatingFilter] = React.useState<string>('all');

  const filteredTutors = mockTutors.filter((tutor) => {
    const matchesSearch = 
      tutor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tutor.expertise.some(exp => exp.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesFaculty = facultyFilter === 'all' || tutor.faculty === facultyFilter;
    const matchesRating = ratingFilter === 'all' || tutor.rating >= parseFloat(ratingFilter);
    return matchesSearch && matchesFaculty && matchesRating;
  });

  // Get unique faculties
  const faculties = Array.from(new Set(mockTutors.map(t => t.faculty)));

  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-neutral-900 dark:text-neutral-50 mb-2">{t('booking.findTutor')}</h1>
        <p className="text-neutral-500 dark:text-neutral-400">
          {language === 'vi' 
            ? 'Tìm tutor phù hợp với nhu cầu học tập của bạn' 
            : 'Find tutors that match your learning needs'}
        </p>
      </div>

      {/* Search & Filters */}
      <Card className="p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label>{t('actions.search')}</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <Input
                type="text"
                placeholder={language === 'vi' 
                  ? 'Tìm kiếm theo tên tutor hoặc môn học...' 
                  : 'Search by tutor name or subject...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label>{t('booking.filterByFaculty')}</Label>
            <Select value={facultyFilter} onValueChange={setFacultyFilter}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  {language === 'vi' ? 'Tất cả khoa' : 'All Faculties'}
                </SelectItem>
                {faculties.map((faculty) => (
                  <SelectItem key={faculty} value={faculty}>{faculty}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>{t('booking.filterByRating')}</Label>
            <Select value={ratingFilter} onValueChange={setRatingFilter}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  {language === 'vi' ? 'Tất cả đánh giá' : 'All Ratings'}
                </SelectItem>
                <SelectItem value="4.5">4.5+</SelectItem>
                <SelectItem value="4.0">4.0+</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Results count */}
      <div className="mb-6">
        <p className="text-neutral-600 dark:text-neutral-400">
          {language === 'vi' 
            ? `Tìm thấy ${filteredTutors.length} tutor` 
            : `Found ${filteredTutors.length} tutors`}
        </p>
      </div>

      {/* Tutors grid */}
      {filteredTutors.length === 0 ? (
        <Card className="p-8 text-center text-neutral-500 dark:text-neutral-400">
          {t('booking.noTutors')}
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTutors.map((tutor) => (
            <Card
              key={tutor.id}
              className="cursor-pointer hover:shadow-lg hover:border-[#0d47a1] transition-all bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700"
            >
              <CardContent className="p-6">
                {/* Tutor info */}
                <div className="flex items-start gap-4 mb-4">
                  <Avatar className="w-16 h-16">
                    <AvatarFallback className="bg-[#0d47a1] text-white">
                      {tutor.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-neutral-900 dark:text-neutral-50 mb-1 truncate">{tutor.name}</h3>
                    <p className="text-neutral-500 dark:text-neutral-400 text-sm truncate">{tutor.faculty}</p>
                    <div className="flex items-center gap-1 mt-2">
                      <Star className="w-4 h-4 fill-[#fbbf24] text-[#fbbf24]" />
                      <span className="text-neutral-900 dark:text-neutral-50">{tutor.rating.toFixed(1)}</span>
                      <span className="text-neutral-500 dark:text-neutral-400 text-sm">
                        ({tutor.totalSessions} {language === 'vi' ? 'buổi' : 'sessions'})
                      </span>
                    </div>
                  </div>
                </div>

                {/* Expertise */}
                <div className="mb-4">
                  <p className="text-neutral-500 dark:text-neutral-400 text-sm mb-2">
                    {language === 'vi' ? 'Chuyên môn:' : 'Expertise:'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {tutor.expertise.slice(0, 3).map((exp) => (
                      <Badge key={exp} variant="outline" className="text-xs">{exp}</Badge>
                    ))}
                    {tutor.expertise.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{tutor.expertise.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Availability */}
                <div className="mb-4">
                  <p className="text-neutral-500 dark:text-neutral-400 text-sm mb-2">
                    {language === 'vi' ? 'Lịch rảnh:' : 'Available:'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {tutor.availability.slice(0, 4).map((day) => (
                      <Badge 
                        key={day} 
                        className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs" 
                        variant="secondary"
                      >
                        {day}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Workload indicator */}
                <div className="mb-4 p-3 bg-neutral-50 dark:bg-neutral-900/50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400 text-sm">
                      {language === 'vi' ? 'Tải công việc:' : 'Workload:'}
                    </span>
                    <Badge className={
                      tutor.workload === 'Thấp' 
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                        : tutor.workload === 'Trung bình'
                        ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                        : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                    } variant="secondary">
                      {language === 'vi' 
                        ? tutor.workload 
                        : tutor.workload === 'Thấp' ? 'Low' : tutor.workload === 'Trung bình' ? 'Medium' : 'High'}
                    </Badge>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button 
                    className="flex-1 bg-[#0d47a1] hover:bg-[#0b3d8f] gap-2"
                    onClick={() => onNavigate('student-book', tutor.id)}
                  >
                    <Calendar className="w-4 h-4" />
                    {language === 'vi' ? 'Đặt lịch' : 'Book'}
                  </Button>
                  <Button variant="outline" className="gap-2">
                    <MessageCircle className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Pagination */}
      {filteredTutors.length > 9 && (
        <div className="flex items-center justify-center mt-8 gap-2">
          <Button variant="outline" size="sm" disabled>
            {language === 'vi' ? 'Trước' : 'Previous'}
          </Button>
          <Button variant="outline" size="sm" className="bg-[#0d47a1] text-white hover:bg-[#0b3d8f]">1</Button>
          <Button variant="outline" size="sm">2</Button>
          <Button variant="outline" size="sm">3</Button>
          <Button variant="outline" size="sm">
            {language === 'vi' ? 'Sau' : 'Next'}
          </Button>
        </div>
      )}
    </div>
  );
}
