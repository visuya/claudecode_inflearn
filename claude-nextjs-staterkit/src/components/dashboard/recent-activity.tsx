import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ActivityItem } from "@/types";

const activities: ActivityItem[] = [
  {
    id: "1",
    user: "김철수",
    action: "새 프로젝트를 생성했습니다",
    target: "웹앱 리뉴얼",
    time: "3분 전",
  },
  {
    id: "2",
    user: "이영희",
    action: "파일을 업로드했습니다",
    target: "디자인 시안.pdf",
    time: "15분 전",
  },
  {
    id: "3",
    user: "박민준",
    action: "댓글을 작성했습니다",
    target: "API 설계 문서",
    time: "1시간 전",
  },
  {
    id: "4",
    user: "정수진",
    action: "작업을 완료했습니다",
    target: "로그인 페이지 구현",
    time: "2시간 전",
  },
  {
    id: "5",
    user: "최동현",
    action: "초대를 수락했습니다",
    target: "스타터킷 팀",
    time: "3시간 전",
  },
];

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>최근 활동</CardTitle>
        <CardDescription>팀원들의 최근 활동 내역입니다.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {activities.map((activity) => (
            <li key={activity.id} className="flex items-start gap-3">
              <Avatar className="size-8 mt-0.5 shrink-0">
                <AvatarFallback className="text-xs">
                  {activity.user.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm">
                  <span className="font-medium">{activity.user}</span>
                  {" · "}
                  <span className="text-muted-foreground">{activity.action}</span>
                </p>
                <p className="text-sm font-medium text-foreground truncate">
                  {activity.target}
                </p>
              </div>
              <span className="text-xs text-muted-foreground shrink-0">
                {activity.time}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
