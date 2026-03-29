import { LucideIcon } from "lucide-react";

// 네비게이션 아이템 타입
export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
}

// 통계 카드 타입
export interface StatsCardProps {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

// 활동 아이템 타입
export interface ActivityItem {
  id: string;
  user: string;
  action: string;
  target: string;
  time: string;
  avatar?: string;
}
