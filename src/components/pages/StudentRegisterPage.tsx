import React from 'react';
import { Check, ArrowRight, BookOpen, Users, Calendar, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Checkbox } from '../ui/checkbox';

interface StudentRegisterPageProps {
  onNavigate: (page: string) => void;
}

export function StudentRegisterPage({ onNavigate }: StudentRegisterPageProps) {
  const [step, setStep] = React.useState(1);

  const benefits = [
    {
      icon: Users,
      title: 'Hỗ trợ 1-1',
      description: 'Được ghép cặp với tutor phù hợp và nhận hỗ trợ cá nhân hóa',
    },
    {
      icon: Calendar,
      title: 'Linh hoạt thời gian',
      description: 'Tự do sắp xếp lịch học phù hợp với thời gian biểu của bạn',
    },
    {
      icon: BookOpen,
      title: 'Tài liệu phong phú',
      description: 'Truy cập miễn phí vào thư viện tài liệu học tập chất lượng',
    },
    {
      icon: TrendingUp,
      title: 'Theo dõi tiến độ',
      description: 'Cập nhật tiến độ học tập và nhận feedback từ tutor',
    },
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-neutral-900 dark:text-neutral-50 mb-2">Đăng ký tham gia chương trình</h1>
        <p className="text-neutral-500 dark:text-neutral-400">
          Hoàn thành các bước sau để tham gia chương trình hỗ trợ học tập
        </p>
      </div>

      {/* Steps indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-center gap-4">
          {[1, 2, 3].map((num) => (
            <React.Fragment key={num}>
              <div className={`flex items-center gap-3 ${step >= num ? 'text-[#0d47a1] dark:text-[#64b5f6]' : 'text-neutral-400'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step > num ? 'bg-[#0d47a1] dark:bg-[#64b5f6]' : 
                  step === num ? 'bg-[#0d47a1] dark:bg-[#64b5f6]' :
                  'bg-neutral-200 dark:bg-neutral-700'
                }`}>
                  {step > num ? (
                    <Check className="w-5 h-5 text-white" />
                  ) : (
                    <span className="text-white">{num}</span>
                  )}
                </div>
                <span className={step >= num ? '' : 'text-neutral-400'}>
                  {num === 1 ? 'Thông tin' : num === 2 ? 'Nhu cầu' : 'Xác nhận'}
                </span>
              </div>
              {num < 3 && (
                <div className={`w-20 h-0.5 ${step > num ? 'bg-[#0d47a1] dark:bg-[#64b5f6]' : 'bg-neutral-200 dark:bg-neutral-700'}`} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Benefits sidebar */}
        <div className="space-y-4">
          <h3 className="text-neutral-900 dark:text-neutral-50 mb-4">Lợi ích khi tham gia</h3>
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card key={index} className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#e3f2fd] dark:bg-[#0d47a1]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-[#0d47a1] dark:text-[#64b5f6]" />
                    </div>
                    <div>
                      <h4 className="text-neutral-900 dark:text-neutral-50 mb-1">{benefit.title}</h4>
                      <p className="text-neutral-500 dark:text-neutral-400">{benefit.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Form */}
        <Card className="col-span-2 bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
          <CardHeader>
            <CardTitle>
              {step === 1 ? 'Thông tin cá nhân' : step === 2 ? 'Nhu cầu học tập' : 'Xác nhận thông tin'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Step 1: Personal Info */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Họ và tên *</Label>
                    <Input placeholder="Nguyễn Văn A" />
                  </div>
                  <div className="space-y-2">
                    <Label>MSSV *</Label>
                    <Input placeholder="2011234" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Email *</Label>
                  <Input type="email" placeholder="student@hcmut.edu.vn" />
                </div>
                <div className="space-y-2">
                  <Label>Số điện thoại *</Label>
                  <Input type="tel" placeholder="0901234567" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Khoa *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Chọn khoa" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="khmt">Khoa KHMT</SelectItem>
                        <SelectItem value="dien">Khoa Điện-Điện tử</SelectItem>
                        <SelectItem value="cokhi">Khoa Cơ khí</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Chuyên ngành *</Label>
                    <Input placeholder="Khoa học Máy tính" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>GPA hiện tại *</Label>
                  <Input type="number" step="0.01" placeholder="2.50" />
                </div>
              </div>
            )}

            {/* Step 2: Learning Needs */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Môn học cần hỗ trợ *</Label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Checkbox id="ctdl" />
                      <label htmlFor="ctdl" className="text-neutral-900 dark:text-neutral-50 cursor-pointer">
                        Cấu trúc dữ liệu
                      </label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="gth" />
                      <label htmlFor="gth" className="text-neutral-900 dark:text-neutral-50 cursor-pointer">
                        Giải thuật
                      </label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="tdr" />
                      <label htmlFor="tdr" className="text-neutral-900 dark:text-neutral-50 cursor-pointer">
                        Toán rời rạc
                      </label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="csdl" />
                      <label htmlFor="csdl" className="text-neutral-900 dark:text-neutral-50 cursor-pointer">
                        Cơ sở dữ liệu
                      </label>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Mục tiêu học tập *</Label>
                  <Textarea 
                    placeholder="Mô tả mục tiêu và kỳ vọng của bạn khi tham gia chương trình..."
                    className="min-h-32"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Khó khăn hiện tại</Label>
                  <Textarea 
                    placeholder="Những khó khăn bạn đang gặp phải trong học tập..."
                    className="min-h-24"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Thời gian có thể học</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Buổi" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="morning">Sáng</SelectItem>
                        <SelectItem value="afternoon">Chiều</SelectItem>
                        <SelectItem value="evening">Tối</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Số buổi/tuần" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 buổi</SelectItem>
                        <SelectItem value="2">2 buổi</SelectItem>
                        <SelectItem value="3">3 buổi</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Confirmation */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="p-6 bg-green-50 dark:bg-green-900/20 rounded-xl text-center">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-neutral-900 dark:text-neutral-50 mb-2">Đăng ký thành công!</h3>
                  <p className="text-neutral-600 dark:text-neutral-400">
                    Chúng tôi sẽ xem xét đơn đăng ký của bạn và phản hồi trong vòng 24 giờ
                  </p>
                </div>
                <div className="space-y-3">
                  <h4 className="text-neutral-900 dark:text-neutral-50">Các bước tiếp theo:</h4>
                  <div className="space-y-2">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-[#0d47a1] dark:bg-[#64b5f6] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white">1</span>
                      </div>
                      <p className="text-neutral-600 dark:text-neutral-400">
                        Chờ xét duyệt từ ban quản trị (thường mất 24 giờ)
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-[#0d47a1] dark:bg-[#64b5f6] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white">2</span>
                      </div>
                      <p className="text-neutral-600 dark:text-neutral-400">
                        Nhận email xác nhận và thông tin về tutor được ghép cặp
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-[#0d47a1] dark:bg-[#64b5f6] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white">3</span>
                      </div>
                      <p className="text-neutral-600 dark:text-neutral-400">
                        Liên hệ với tutor để sắp xếp lịch học đầu tiên
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-neutral-200 dark:border-neutral-700">
              {step > 1 && step < 3 && (
                <Button variant="outline" onClick={() => setStep(step - 1)}>
                  Quay lại
                </Button>
              )}
              {step < 3 ? (
                <Button 
                  className="ml-auto bg-[#0d47a1] hover:bg-[#0b3d8f] gap-2"
                  onClick={() => setStep(step + 1)}
                >
                  {step === 2 ? 'Hoàn tất' : 'Tiếp tục'}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button 
                  className="w-full bg-[#0d47a1] hover:bg-[#0b3d8f]"
                  onClick={() => onNavigate('dashboard')}
                >
                  Về trang chủ
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
