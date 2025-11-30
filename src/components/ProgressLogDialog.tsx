import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Star, Plus, X, FileText, Link as LinkIcon } from 'lucide-react';
import { useTranslation } from '../lib/translations';

interface Attachment {
  name: string;
  url: string;
  type: 'pdf' | 'link' | 'video';
}

interface ProgressLogDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (data: {
    objectives: string;
    contentCovered: string;
    achievements: string;
    difficulties: string;
    homework: string;
    rating: number;
    skills: string[];
    status: 'Đang học' | 'Đạt mốc' | 'Cần hỗ trợ';
    attachments: Attachment[];
    isDraft: boolean;
  }) => void;
  studentName: string;
  language: 'vi' | 'en';
}

export function ProgressLogDialog({
  open,
  onOpenChange,
  onSave,
  studentName,
  language,
}: ProgressLogDialogProps) {
  const { t } = useTranslation(language);
  
  const [objectives, setObjectives] = React.useState('');
  const [contentCovered, setContentCovered] = React.useState('');
  const [achievements, setAchievements] = React.useState('');
  const [difficulties, setDifficulties] = React.useState('');
  const [homework, setHomework] = React.useState('');
  const [rating, setRating] = React.useState(3);
  const [skills, setSkills] = React.useState<string[]>([]);
  const [status, setStatus] = React.useState<'Đang học' | 'Đạt mốc' | 'Cần hỗ trợ'>('Đang học');
  const [attachments, setAttachments] = React.useState<Attachment[]>([]);
  const [newSkill, setNewSkill] = React.useState('');
  const [showAttachmentForm, setShowAttachmentForm] = React.useState(false);
  const [newAttachment, setNewAttachment] = React.useState<Attachment>({
    name: '',
    url: '',
    type: 'link',
  });

  const handleReset = () => {
    setObjectives('');
    setContentCovered('');
    setAchievements('');
    setDifficulties('');
    setHomework('');
    setRating(3);
    setSkills([]);
    setStatus('Đang học');
    setAttachments([]);
    setNewSkill('');
    setShowAttachmentForm(false);
  };

  const handleSave = (isDraft: boolean) => {
    if (!isDraft && (!objectives.trim() || !achievements.trim())) {
      return;
    }

    onSave({
      objectives,
      contentCovered,
      achievements,
      difficulties,
      homework,
      rating,
      skills,
      status,
      attachments,
      isDraft,
    });

    handleReset();
    onOpenChange(false);
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setSkills(skills.filter(s => s !== skill));
  };

  const handleAddAttachment = () => {
    if (newAttachment.name.trim() && newAttachment.url.trim()) {
      setAttachments([...attachments, newAttachment]);
      setNewAttachment({ name: '', url: '', type: 'link' });
      setShowAttachmentForm(false);
    }
  };

  const handleRemoveAttachment = (index: number) => {
    setAttachments(attachments.filter((_, i) => i !== index));
  };

  const isValid = objectives.trim() && achievements.trim();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t('progressLog.title')}</DialogTitle>
          <DialogDescription>
            {t('progressLog.sessionInfo')}: {studentName}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Objectives */}
          <div className="space-y-2">
            <Label htmlFor="objectives" className="flex items-center gap-1">
              {t('progressLog.objectives')}
              <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="objectives"
              value={objectives}
              onChange={(e) => setObjectives(e.target.value)}
              placeholder={t('progressLog.objectivesPlaceholder')}
              rows={2}
            />
          </div>

          {/* Content Covered */}
          <div className="space-y-2">
            <Label htmlFor="content">{t('progressLog.contentCovered')}</Label>
            <Textarea
              id="content"
              value={contentCovered}
              onChange={(e) => setContentCovered(e.target.value)}
              placeholder={t('progressLog.contentCoveredPlaceholder')}
              rows={3}
            />
          </div>

          {/* Achievements */}
          <div className="space-y-2">
            <Label htmlFor="achievements" className="flex items-center gap-1">
              {t('progressLog.achievements')}
              <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="achievements"
              value={achievements}
              onChange={(e) => setAchievements(e.target.value)}
              placeholder={t('progressLog.achievementsPlaceholder')}
              rows={2}
            />
          </div>

          {/* Difficulties */}
          <div className="space-y-2">
            <Label htmlFor="difficulties">{t('progressLog.difficulties')}</Label>
            <Textarea
              id="difficulties"
              value={difficulties}
              onChange={(e) => setDifficulties(e.target.value)}
              placeholder={t('progressLog.difficultiesPlaceholder')}
              rows={2}
            />
          </div>

          {/* Homework */}
          <div className="space-y-2">
            <Label htmlFor="homework">{t('progressLog.homework')}</Label>
            <Textarea
              id="homework"
              value={homework}
              onChange={(e) => setHomework(e.target.value)}
              placeholder={t('progressLog.homeworkPlaceholder')}
              rows={2}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Rating */}
            <div className="space-y-2">
              <Label>{t('progressLog.rating')}</Label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="focus:outline-none"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= rating
                          ? 'fill-yellow-500 text-yellow-500'
                          : 'text-neutral-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Status */}
            <div className="space-y-2">
              <Label>{t('progressLog.status')}</Label>
              <Select value={status} onValueChange={(value: any) => setStatus(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Đang học">{t('progressLog.statusLearning')}</SelectItem>
                  <SelectItem value="Đạt mốc">{t('progressLog.statusAchieved')}</SelectItem>
                  <SelectItem value="Cần hỗ trợ">{t('progressLog.statusNeedHelp')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-2">
            <Label>{t('progressLog.skills')}</Label>
            <div className="flex gap-2 mb-2 flex-wrap">
              {skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="flex items-center gap-1">
                  {skill}
                  <button
                    onClick={() => handleRemoveSkill(skill)}
                    className="ml-1 hover:bg-neutral-300 dark:hover:bg-neutral-600 rounded-full"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                placeholder={language === 'vi' ? 'Tên kỹ năng' : 'Skill name'}
                onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
              />
              <Button type="button" variant="outline" onClick={handleAddSkill}>
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Attachments */}
          <div className="space-y-2">
            <Label>{t('progressLog.attachments')}</Label>
            
            {attachments.length > 0 && (
              <div className="space-y-2 mb-2">
                {attachments.map((attachment, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 border border-neutral-200 dark:border-neutral-700 rounded"
                  >
                    <div className="flex items-center gap-2">
                      {attachment.type === 'pdf' ? (
                        <FileText className="w-4 h-4 text-red-500" />
                      ) : (
                        <LinkIcon className="w-4 h-4 text-blue-500" />
                      )}
                      <span className="text-sm text-neutral-900 dark:text-neutral-50">
                        {attachment.name}
                      </span>
                    </div>
                    <button
                      onClick={() => handleRemoveAttachment(index)}
                      className="text-red-500 hover:text-red-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {showAttachmentForm ? (
              <div className="p-4 border border-neutral-200 dark:border-neutral-700 rounded space-y-3">
                <Input
                  placeholder={t('progressLog.fileName')}
                  value={newAttachment.name}
                  onChange={(e) => setNewAttachment({ ...newAttachment, name: e.target.value })}
                />
                <Input
                  placeholder={t('progressLog.fileUrl')}
                  value={newAttachment.url}
                  onChange={(e) => setNewAttachment({ ...newAttachment, url: e.target.value })}
                />
                <Select
                  value={newAttachment.type}
                  onValueChange={(value: any) => setNewAttachment({ ...newAttachment, type: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="link">Link</SelectItem>
                    <SelectItem value="pdf">PDF</SelectItem>
                    <SelectItem value="video">Video</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    onClick={handleAddAttachment}
                    disabled={!newAttachment.name.trim() || !newAttachment.url.trim()}
                  >
                    {t('actions.add')}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setShowAttachmentForm(false);
                      setNewAttachment({ name: '', url: '', type: 'link' });
                    }}
                  >
                    {t('actions.cancel')}
                  </Button>
                </div>
              </div>
            ) : (
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowAttachmentForm(true)}
                className="w-full"
              >
                <Plus className="w-4 h-4 mr-2" />
                {t('progressLog.addAttachment')}
              </Button>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {t('actions.cancel')}
          </Button>
          <Button variant="outline" onClick={() => handleSave(true)}>
            {t('progressLog.saveDraft')}
          </Button>
          <Button
            onClick={() => handleSave(false)}
            disabled={!isValid}
            className="bg-[#0d47a1] hover:bg-[#0d47a1]/90"
          >
            {t('progressLog.saveComplete')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
