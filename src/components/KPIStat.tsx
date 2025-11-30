import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Card, CardContent } from './ui/card';

interface KPIStatProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: string;
    positive: boolean;
  };
  subtitle?: string;
}

export function KPIStat({ title, value, icon: Icon, trend, subtitle }: KPIStatProps) {
  return (
    <Card className="bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-neutral-500 dark:text-neutral-400 mb-1">{title}</p>
            <h3 className="text-neutral-900 dark:text-neutral-50 mb-1">{value}</h3>
            {subtitle && (
              <p className="text-neutral-500 dark:text-neutral-400">{subtitle}</p>
            )}
            {trend && (
              <p className={`mt-2 ${trend.positive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {trend.positive ? '↑' : '↓'} {trend.value}
              </p>
            )}
          </div>
          <div className="w-12 h-12 rounded-xl bg-[#e3f2fd] dark:bg-[#0d47a1]/20 flex items-center justify-center flex-shrink-0">
            <Icon className="w-6 h-6 text-[#0d47a1] dark:text-[#64b5f6]" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
