import {
  LayoutDashboard,
  Settings,
  Users,
  BarChart3,
  FileText,
  Bell,
  HelpCircle,
} from "lucide-react";
import { NavItem } from "@/types";

// 사이트 기본 설정
export const siteConfig = {
  name: "NextJS Starter",
  description: "Next.js 15 + TailwindCSS v4 + shadcn/ui 스타터킷",
  url: "https://example.com",
};

// 사이드바 메인 메뉴
export const navItems: NavItem[] = [
  {
    title: "대시보드",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "분석",
    href: "/analytics",
    icon: BarChart3,
  },
  {
    title: "사용자",
    href: "/users",
    icon: Users,
  },
  {
    title: "문서",
    href: "/documents",
    icon: FileText,
  },
  {
    title: "알림",
    href: "/notifications",
    icon: Bell,
    badge: "3",
  },
];

// 사이드바 하단 메뉴
export const navItemsBottom: NavItem[] = [
  {
    title: "설정",
    href: "/settings",
    icon: Settings,
  },
  {
    title: "도움말",
    href: "/help",
    icon: HelpCircle,
  },
];
