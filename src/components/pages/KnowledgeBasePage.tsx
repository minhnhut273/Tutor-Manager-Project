import React from 'react';
import { Search, HelpCircle, BookOpen, FileQuestion, Eye } from 'lucide-react';
import { Input } from '../ui/input';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { knowledgeBaseItems } from '../../lib/mock-data';

export function KnowledgeBasePage() {
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredItems = knowledgeBaseItems.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Đăng ký': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      'Quy trình': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
      'Chính sách': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      'Hướng dẫn': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
      'Thanh toán': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      'Đánh giá': 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
      'Quy định': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
      'Hỗ trợ': 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400',
    };
    return colors[category] || 'bg-neutral-100 text-neutral-700';
  };

  return (
    <div className="p-8">
      {/* Hero search section */}
      <div className="bg-gradient-to-r from-[#0d47a1] to-[#42a5f5] rounded-2xl p-16 mb-12 shadow-lg">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-20 h-20 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center mx-auto mb-6">
            <HelpCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-white mb-4">Trung tâm Tra cứu</h1>
          <p className="text-blue-100 mb-8">
            Tìm câu trả lời cho các thắc mắc của bạn
          </p>
          <div className="relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-neutral-400" />
            <Input
              type="text"
              placeholder="Nhập câu hỏi hoặc từ khóa..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-16 h-16 bg-white dark:bg-neutral-800 border-0 shadow-xl"
            />
          </div>
        </div>
      </div>

      {/* Quick categories */}
      <div className="mb-12">
        <h2 className="text-neutral-900 dark:text-neutral-50 mb-6">Danh mục phổ biến</h2>
        <div className="grid grid-cols-4 gap-6">
          {[
            { icon: BookOpen, label: 'Hướng dẫn sử dụng', color: 'bg-blue-500' },
            { icon: FileQuestion, label: 'Câu hỏi thường gặp', color: 'bg-green-500' },
            { icon: HelpCircle, label: 'Chính sách & Quy định', color: 'bg-purple-500' },
            { icon: Search, label: 'Hỗ trợ kỹ thuật', color: 'bg-orange-500' },
          ].map((category, index) => {
            const Icon = category.icon;
            return (
              <Card
                key={index}
                className="cursor-pointer hover:shadow-lg transition-all group bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700"
              >
                <CardContent className="p-6 flex items-center gap-4">
                  <div className={`w-12 h-12 ${category.color} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-neutral-900 dark:text-neutral-50">{category.label}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Knowledge base items */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-neutral-900 dark:text-neutral-50">Thông tin phổ biến</h2>
          <p className="text-neutral-500 dark:text-neutral-400">
            {filteredItems.length} bài viết
          </p>
        </div>
        <div className="space-y-4">
          {filteredItems.map((item, index) => (
            <Card
              key={index}
              className="cursor-pointer hover:shadow-lg transition-all group bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700"
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Badge className={getCategoryColor(item.category)} variant="secondary">
                        {item.category}
                      </Badge>
                    </div>
                    <h4 className="text-neutral-900 dark:text-neutral-50 mb-2 group-hover:text-[#0d47a1] dark:group-hover:text-[#64b5f6] transition-colors">
                      {item.title}
                    </h4>
                    <div className="flex items-center gap-2 text-neutral-500 dark:text-neutral-400">
                      <Eye className="w-4 h-4" />
                      <span>{item.views.toLocaleString()} lượt xem</span>
                    </div>
                  </div>
                  <HelpCircle className="w-6 h-6 text-neutral-400 dark:text-neutral-500 flex-shrink-0" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Contact support */}
      <Card className="mt-12 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] border-0">
        <CardContent className="p-8 text-center">
          <h3 className="text-white mb-2">Không tìm thấy câu trả lời?</h3>
          <p className="text-white/90 mb-6">
            Liên hệ với đội ngũ hỗ trợ để được giúp đỡ
          </p>
          <div className="flex items-center justify-center gap-4">
            <button className="px-6 py-3 bg-white text-[#f59e0b] rounded-xl hover:bg-white/90 transition-colors">
              Gửi yêu cầu hỗ trợ
            </button>
            <button className="px-6 py-3 bg-white/20 backdrop-blur text-white rounded-xl hover:bg-white/30 transition-colors">
              Chat trực tuyến
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
