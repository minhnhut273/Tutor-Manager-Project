import React from 'react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Star, Search, Filter, MessageSquare, TrendingUp, BarChart3 } from 'lucide-react';
import { useTranslation, formatDateTime } from '../../lib/translations';
import { mockTutorReviews, TutorReview } from '../../lib/mock-data';
import { EmptyState } from '../EmptyState';

interface TutorReviewsPageProps {
  language: 'vi' | 'en';
}

export function TutorReviewsPage({ language }: TutorReviewsPageProps) {
  const { t } = useTranslation(language);
  
  // Filter reviews for tutor ID = 1 (Trần Thị Bình)
  const tutorId = '1';
  const tutorReviews = mockTutorReviews.filter(r => r.tutorId === tutorId);

  const [searchQuery, setSearchQuery] = React.useState('');
  const [ratingFilter, setRatingFilter] = React.useState<string>('all');
  const [subjectFilter, setSubjectFilter] = React.useState<string>('all');
  const [sortBy, setSortBy] = React.useState<string>('newest');

  // Get unique subjects
  const subjects = Array.from(new Set(tutorReviews.map(r => r.subject)));

  // Filter reviews
  const filteredReviews = tutorReviews.filter(review => {
    const matchesSearch = 
      review.comment.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.anonymousId.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesRating = 
      ratingFilter === 'all' ||
      (ratingFilter === '5' && review.rating === 5) ||
      (ratingFilter === '4+' && review.rating >= 4) ||
      (ratingFilter === '3+' && review.rating >= 3);
    
    const matchesSubject = subjectFilter === 'all' || review.subject === subjectFilter;

    return matchesSearch && matchesRating && matchesSubject;
  });

  // Sort reviews
  const sortedReviews = [...filteredReviews].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime();
      case 'oldest':
        return new Date(a.submittedAt).getTime() - new Date(b.submittedAt).getTime();
      case 'highestRating':
        return b.rating - a.rating;
      case 'lowestRating':
        return a.rating - b.rating;
      default:
        return 0;
    }
  });

  // Calculate stats
  const totalReviews = tutorReviews.length;
  const averageRating = totalReviews > 0
    ? tutorReviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews
    : 0;

  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: tutorReviews.filter(r => r.rating === rating).length,
    percentage: totalReviews > 0 
      ? (tutorReviews.filter(r => r.rating === rating).length / totalReviews) * 100
      : 0
  }));

  // Render star rating
  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating
                ? 'fill-[#fbbf24] text-[#fbbf24]'
                : 'text-neutral-300 dark:text-neutral-600'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-neutral-900 dark:text-neutral-50 mb-2">
          {t('tutorReviews.title')}
        </h1>
        <p className="text-neutral-500 dark:text-neutral-400">
          {t('tutorReviews.subtitle')}
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Average Rating */}
        <Card className="p-4 border-[#0d47a1] dark:border-[#64b5f6]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#fbbf24]/10 rounded-full flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-[#fbbf24]" />
            </div>
            <div className="flex-1">
              <p className="text-neutral-500 dark:text-neutral-400">
                {t('tutorReviews.averageRating')}
              </p>
              <div className="flex items-center gap-2">
                <span className="text-neutral-900 dark:text-neutral-50">
                  {averageRating.toFixed(1)}
                </span>
                {renderStars(Math.round(averageRating))}
              </div>
            </div>
          </div>
        </Card>

        {/* Total Reviews */}
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#0d47a1]/10 dark:bg-[#64b5f6]/10 rounded-full flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-[#0d47a1] dark:text-[#64b5f6]" />
            </div>
            <div className="flex-1">
              <p className="text-neutral-500 dark:text-neutral-400">
                {t('tutorReviews.totalReviews')}
              </p>
              <p className="text-neutral-900 dark:text-neutral-50">
                {totalReviews} {t('tutorReviews.reviews')}
              </p>
            </div>
          </div>
        </Card>

        {/* Rating Distribution */}
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div className="flex-1">
              <p className="text-neutral-500 dark:text-neutral-400 mb-1">
                {t('tutorReviews.ratingDistribution')}
              </p>
              <div className="space-y-1">
                {ratingDistribution.slice(0, 2).map((item) => (
                  <div key={item.rating} className="flex items-center gap-2">
                    <span className="text-neutral-600 dark:text-neutral-300 w-4">{item.rating}★</span>
                    <div className="flex-1 h-1.5 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#fbbf24]" 
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                    <span className="text-neutral-500 dark:text-neutral-400 w-8">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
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

        {/* Rating Filter */}
        <Select value={ratingFilter} onValueChange={setRatingFilter}>
          <SelectTrigger className="w-[180px]">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder={t('tutorReviews.filterByRating')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('tutorReviews.allRatings')}</SelectItem>
            <SelectItem value="5">{t('tutorReviews.rating5')}</SelectItem>
            <SelectItem value="4+">{t('tutorReviews.rating4Plus')}</SelectItem>
            <SelectItem value="3+">{t('tutorReviews.rating3Plus')}</SelectItem>
          </SelectContent>
        </Select>

        {/* Subject Filter */}
        <Select value={subjectFilter} onValueChange={setSubjectFilter}>
          <SelectTrigger className="w-[200px]">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder={t('tutorReviews.filterBySubject')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('tutorReviews.allSubjects')}</SelectItem>
            {subjects.map(subject => (
              <SelectItem key={subject} value={subject}>{subject}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Sort By */}
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder={t('tutorReviews.filterByDate')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">{t('tutorReviews.newest')}</SelectItem>
            <SelectItem value="oldest">{t('tutorReviews.oldest')}</SelectItem>
            <SelectItem value="highestRating">{t('tutorReviews.highestRating')}</SelectItem>
            <SelectItem value="lowestRating">{t('tutorReviews.lowestRating')}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Reviews List */}
      {sortedReviews.length === 0 ? (
        <EmptyState
          icon={MessageSquare}
          title={t('tutorReviews.noReviews')}
          description=""
        />
      ) : (
        <div className="space-y-4">
          {sortedReviews.map((review) => (
            <Card key={review.id} className="p-6 hover:shadow-md transition-shadow">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  {/* Anonymous Avatar */}
                  <div className="w-10 h-10 bg-[#0d47a1] dark:bg-[#64b5f6] rounded-full flex items-center justify-center">
                    <span className="text-white dark:text-neutral-900">
                      {review.anonymousId.split('#')[1].charAt(0)}
                    </span>
                  </div>
                  
                  <div>
                    <p className="text-neutral-900 dark:text-neutral-50">
                      {review.anonymousId}
                    </p>
                    <div className="flex items-center gap-2 text-neutral-500 dark:text-neutral-400">
                      <span>{formatDateTime(review.submittedAt, language)}</span>
                    </div>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex flex-col items-end gap-1">
                  {renderStars(review.rating)}
                  <span className="text-neutral-600 dark:text-neutral-300">
                    {review.rating}/5 {t('tutorReviews.stars')}
                  </span>
                </div>
              </div>

              {/* Subject & Context */}
              <div className="mb-3 flex flex-wrap gap-2">
                <Badge variant="outline" className="border-[#0d47a1] dark:border-[#64b5f6] text-[#0d47a1] dark:text-[#64b5f6]">
                  {review.subject}
                </Badge>
                <Badge variant="outline" className="text-neutral-600 dark:text-neutral-400">
                  {review.sessionContext}
                </Badge>
              </div>

              {/* Comment */}
              <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {review.comment}
              </p>
            </Card>
          ))}
        </div>
      )}

      {/* Showing count */}
      {sortedReviews.length > 0 && (
        <div className="mt-6 text-center text-neutral-500 dark:text-neutral-400">
          {language === 'vi'
            ? `Hiển thị ${sortedReviews.length} / ${totalReviews} đánh giá`
            : `Showing ${sortedReviews.length} / ${totalReviews} reviews`}
        </div>
      )}
    </div>
  );
}
