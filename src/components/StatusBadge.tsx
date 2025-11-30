import React from 'react';
import { Badge } from './ui/badge';
import { Appointment } from '../lib/mock-data';

interface StatusBadgeProps {
  status: Appointment['status'];
  language: 'vi' | 'en';
}

export function StatusBadge({ status, language }: StatusBadgeProps) {
  const getVariant = (status: Appointment['status']) => {
    switch (status) {
      case 'Mới':
        return 'secondary';
      case 'Xác nhận':
        return 'default';
      case 'Yêu cầu dời':
        return 'outline';
      case 'Đã dời':
        return 'secondary';
      case 'Đã hủy':
        return 'destructive';
      case 'Hoàn thành':
        return 'outline';
      default:
        return 'outline';
    }
  };

  const getText = (status: Appointment['status']) => {
    const statusMap: Record<string, { vi: string; en: string }> = {
      'Mới': { vi: 'Mới', en: 'New' },
      'Xác nhận': { vi: 'Xác nhận', en: 'Confirmed' },
      'Yêu cầu dời': { vi: 'Yêu cầu dời', en: 'Reschedule Request' },
      'Đã dời': { vi: 'Đã dời', en: 'Rescheduled' },
      'Đã hủy': { vi: 'Đã hủy', en: 'Cancelled' },
      'Hoàn thành': { vi: 'Hoàn thành', en: 'Completed' },
    };
    return statusMap[status]?.[language] || status;
  };

  return (
    <Badge variant={getVariant(status)}>
      {getText(status)}
    </Badge>
  );
}
