import React from 'react';
import { Search, Grid3x3, List, FileText, Video, Image as ImageIcon, Download, Plus, Filter, Share2 } from 'lucide-react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { mockMaterials, Material, mockStudents } from '../../lib/mock-data';
import { ShareMaterialDialog } from '../ShareMaterialDialog';
import { toast } from 'sonner@2.0.3';

interface MaterialsPageProps {
  language?: 'vi' | 'en';
  userRole?: 'tutor' | 'student' | 'manager' | 'admin';
}

export function MaterialsPage({ language = 'vi', userRole = 'student' }: MaterialsPageProps) {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = React.useState<string>('all');
  const [showShareDialog, setShowShareDialog] = React.useState(false);
  const [materialToShare, setMaterialToShare] = React.useState<Material | null>(null);
  const [materials, setMaterials] = React.useState<Material[]>(mockMaterials);
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  // Get tutor students for sharing
  const tutorStudents = userRole === 'tutor' 
    ? mockStudents.filter(student => student.assignedTutor === 'Trần Thị Bình')
    : [];

  const handleShareMaterial = (material: Material) => {
    setMaterialToShare(material);
    setShowShareDialog(true);
  };

  const handleShareSubmit = (data: any) => {
    console.log('Sharing material:', data);
    toast.success(language === 'vi' ? 'Đã chia sẻ tài liệu' : 'Material shared', {
      description: language === 'vi'
        ? `Đã chia sẻ với ${data.recipients.length} sinh viên`
        : `Shared with ${data.recipients.length} students`,
    });
  };

  const detectTypeFromFile = (fileName: string): Material['type'] => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'pdf':
        return 'PDF';
      case 'mp4':
      case 'mov':
      case 'mkv':
        return 'Video';
      case 'ppt':
      case 'pptx':
      case 'key':
        return 'Slide';
      default:
        return 'Bài tập';
    }
  };

  const formatSize = (bytes: number) => {
    const mb = bytes / 1024 / 1024;
    if (mb < 1) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }
    return `${mb.toFixed(1)} MB`;
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const newMaterial: Material = {
      id: `upload-${Date.now()}`,
      title: file.name,
      type: detectTypeFromFile(file.name),
      category: 'Khác',
      author: language === 'vi' ? 'Bạn' : 'You',
      uploadDate: new Date().toISOString().slice(0, 10),
      downloads: 0,
      size: formatSize(file.size),
    };

    setMaterials((prev) => [newMaterial, ...prev]);
    toast.success(language === 'vi' ? 'Đã tải lên tài liệu' : 'Uploaded material', {
      description: language === 'vi'
        ? 'Tệp đã được thêm vào thư viện'
        : 'File added to library',
    });

    // Allow uploading same file twice
    event.target.value = '';
  };

  const categories = [
    'Tất cả',
    'Khoa học Máy tính',
    'Trí tuệ Nhân tạo',
    'Điện tử',
    'Cơ khí',
    'Hóa học',
    'Xây dựng',
    'Môi trường',
    'Y sinh',
    'Khác',
  ];

  const filteredMaterials = materials.filter((material) => {
    const matchesSearch = material.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || selectedCategory === 'Tất cả' || material.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const slugify = (text: string) =>
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/gi, '-')
      .replace(/(^-|-$)+/g, '') || 'material';

  const handleDownload = (material: Material) => {
    const fileName = `${slugify(material.title)}-${material.id}.txt`;
    const content = [
      `Title: ${material.title}`,
      `Type: ${material.type}`,
      `Category: ${material.category}`,
      `Author: ${material.author}`,
      `Size: ${material.size}`,
      '',
      'Nội dung demo: Tệp tải xuống mẫu cho mục trong thư viện.',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    toast.success(language === 'vi' ? 'Đã bắt đầu tải xuống' : 'Download started');
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'PDF':
        return FileText;
      case 'Video':
        return Video;
      case 'Slide':
        return ImageIcon;
      case 'Bài tập':
        return FileText;
      default:
        return FileText;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'PDF':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      case 'Video':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400';
      case 'Slide':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Bài tập':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      default:
        return 'bg-neutral-100 text-neutral-700';
    }
  };

  return (
    <div className="p-8">
      {/* Hero search banner */}
      <div className="bg-gradient-to-r from-[#0d47a1] to-[#42a5f5] rounded-2xl p-12 mb-8 shadow-lg">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-white mb-4">Thư viện Tài liệu</h1>
          <p className="text-blue-100 mb-8">
            Tìm kiếm và tải xuống tài liệu học tập
          </p>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <Input
              type="text"
              placeholder="Tìm kiếm tài liệu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-14 bg-white dark:bg-neutral-800 border-0 shadow-xl"
            />
          </div>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Category sidebar */}
        <aside className="w-64 flex-shrink-0">
          <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
            <CardContent className="p-4">
              <h3 className="mb-4 text-neutral-900 dark:text-neutral-50">Danh mục</h3>
              <div className="space-y-1">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category === 'Tất cả' ? 'all' : category)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      (selectedCategory === category || (selectedCategory === 'all' && category === 'Tất cả'))
                        ? 'bg-[#e3f2fd] dark:bg-[#0d47a1]/20 text-[#0d47a1] dark:text-[#64b5f6]'
                        : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </aside>

        {/* Main content */}
        <div className="flex-1">
          {/* Controls */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('grid')}
                className={viewMode === 'grid' ? 'bg-[#0d47a1] hover:bg-[#0b3d8f]' : ''}
              >
                <Grid3x3 className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('list')}
                className={viewMode === 'list' ? 'bg-[#0d47a1] hover:bg-[#0b3d8f]' : ''}
              >
                <List className="w-4 h-4" />
              </Button>
              <span className="text-neutral-500 dark:text-neutral-400 ml-2">
                {filteredMaterials.length} tài liệu
              </span>
            </div>
            <div className="relative">
              <input
                ref={fileInputRef}
                type="file"
                // className="hidden"
                style={{ display: 'none' }}
                onChange={handleFileChange}
              />
              <Button className="gap-2 bg-[#0d47a1] hover:bg-[#0b3d8f]" onClick={handleUploadClick}>
                <Plus className="w-4 h-4" />
                Tải lên
              </Button>
            </div>
          </div>

          {/* Grid view */}
          {viewMode === 'grid' && (
            <div className="grid grid-cols-3 gap-6">
              {filteredMaterials.map((material) => {
                const TypeIcon = getTypeIcon(material.type);
                return (
                  <Card
                    key={material.id}
                    className="cursor-pointer hover:shadow-lg transition-all group bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700"
                  >
                    <CardContent className="p-6">
                      <div className="w-full h-32 bg-neutral-100 dark:bg-neutral-700 rounded-lg flex items-center justify-center mb-4 group-hover:bg-neutral-200 dark:group-hover:bg-neutral-600 transition-colors">
                        <TypeIcon className="w-12 h-12 text-neutral-400 dark:text-neutral-500" />
                      </div>
                      <div className="mb-3">
                        <Badge className={getTypeColor(material.type)} variant="secondary">
                          {material.type}
                        </Badge>
                      </div>
                      <h4 className="text-neutral-900 dark:text-neutral-50 mb-2 line-clamp-2">
                        {material.title}
                      </h4>
                      <p className="text-neutral-500 dark:text-neutral-400 mb-3">
                        {material.author}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-neutral-500 dark:text-neutral-400">{material.size}</span>
                        <div className="flex gap-1">
                          {userRole === 'tutor' && (
                            <Button 
                              size="sm" 
                              variant="ghost" 
                              className="gap-2"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleShareMaterial(material);
                              }}
                            >
                              <Share2 className="w-4 h-4" />
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="ghost"
                            className="gap-2"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDownload(material);
                            }}
                          >
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}

          {/* List view */}
          {viewMode === 'list' && (
            <div className="space-y-3">
              {filteredMaterials.map((material) => {
                const TypeIcon = getTypeIcon(material.type);
                return (
                  <Card
                    key={material.id}
                    className="cursor-pointer hover:shadow-lg transition-all group bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-neutral-100 dark:bg-neutral-700 rounded-lg flex items-center justify-center flex-shrink-0">
                          <TypeIcon className="w-8 h-8 text-neutral-400 dark:text-neutral-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge className={getTypeColor(material.type)} variant="secondary">
                              {material.type}
                            </Badge>
                            <Badge variant="outline">{material.category}</Badge>
                          </div>
                          <h4 className="text-neutral-900 dark:text-neutral-50 mb-1">
                            {material.title}
                          </h4>
                          <div className="flex items-center gap-4 text-neutral-500 dark:text-neutral-400">
                            <span>{material.author}</span>
                            <span>•</span>
                            <span>{material.size}</span>
                            <span>•</span>
                            <span>{material.downloads} lượt tải</span>
                            <span>•</span>
                            <span>{material.uploadDate}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {userRole === 'tutor' && (
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="gap-2"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleShareMaterial(material);
                              }}
                            >
                              <Share2 className="w-4 h-4" />
                              {language === 'vi' ? 'Chia sẻ' : 'Share'}
                            </Button>
                          )}
                          <Button
                            size="sm"
                            className="gap-2 bg-[#0d47a1] hover:bg-[#0b3d8f]"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDownload(material);
                            }}
                          >
                            <Download className="w-4 h-4" />
                            {language === 'vi' ? 'Tải xuống' : 'Download'}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Share Material Dialog */}
      {userRole === 'tutor' && (
        <ShareMaterialDialog
          open={showShareDialog}
          onOpenChange={setShowShareDialog}
          onShare={handleShareSubmit}
          material={materialToShare}
          students={tutorStudents}
          language={language}
        />
      )}
    </div>
  );
}
