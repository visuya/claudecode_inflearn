import type { Metadata } from "next";
import { Users, DollarSign, ShoppingCart, TrendingUp } from "lucide-react";
import { StatsCard } from "@/components/dashboard/stats-card";
import { RecentActivity } from "@/components/dashboard/recent-activity";

export const metadata: Metadata = {
  title: "대시보드",
};

const stats = [
  {
    title: "총 사용자",
    value: "12,345",
    description: "지난 달 대비",
    icon: Users,
    trend: { value: 12, isPositive: true },
  },
  {
    title: "이번 달 매출",
    value: "₩8,234,000",
    description: "지난 달 대비",
    icon: DollarSign,
    trend: { value: 8, isPositive: true },
  },
  {
    title: "신규 주문",
    value: "573",
    description: "지난 달 대비",
    icon: ShoppingCart,
    trend: { value: 3, isPositive: false },
  },
  {
    title: "전환율",
    value: "3.24%",
    description: "지난 달 대비",
    icon: TrendingUp,
    trend: { value: 1.2, isPositive: true },
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* 페이지 헤더 */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">대시보드</h1>
        <p className="text-muted-foreground">
          서비스 현황을 한눈에 확인하세요.
        </p>
      </div>

      {/* 통계 카드 그리드 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* 하단 콘텐츠 */}
      <div className="grid gap-4 lg:grid-cols-2">
        <RecentActivity />

        {/* 빠른 시작 카드 */}
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <h2 className="font-semibold mb-1">빠른 시작 가이드</h2>
          <p className="text-sm text-muted-foreground mb-4">
            스타터킷을 활용하여 프로젝트를 시작하세요.
          </p>
          <ul className="space-y-2 text-sm">
            {[
              "shadcn/ui 컴포넌트 추가하기",
              "페이지 및 라우트 구성하기",
              "API 라우트 설정하기",
              "인증 로직 구현하기",
              "데이터베이스 연동하기",
            ].map((item, index) => (
              <li key={index} className="flex items-center gap-2">
                <span className="flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold shrink-0">
                  {index + 1}
                </span>
                <span className="text-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
