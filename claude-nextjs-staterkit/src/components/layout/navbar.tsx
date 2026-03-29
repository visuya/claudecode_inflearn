import { Bell, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UserNav } from "./user-nav";

export function Navbar() {
  return (
    <header className="flex h-14 items-center gap-4 border-b bg-background px-4">
      {/* 검색창 */}
      <div className="flex-1 max-w-sm">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="검색..."
            className="pl-8 h-8 bg-muted/50"
          />
        </div>
      </div>

      {/* 우측 액션 버튼 */}
      <div className="flex items-center gap-2 ml-auto">
        <Button variant="ghost" size="icon" className="relative size-8">
          <Bell className="size-4" />
          {/* 알림 뱃지 */}
          <span className="absolute top-1 right-1 size-2 rounded-full bg-destructive" />
        </Button>

        <UserNav />
      </div>
    </header>
  );
}
