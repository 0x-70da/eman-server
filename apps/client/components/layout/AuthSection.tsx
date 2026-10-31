"use client";

import Link from "next/link";
import { CircleUser, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@workspace/ui/components/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import { Skeleton } from "@workspace/ui/components/skeleton";

import { authClient } from "@/lib/auth-client";

export default function AuthSection({
  showAll = false,
}: {
  showAll?: boolean;
}) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return <Skeleton aria-label="جارٍ تحميل الحساب" className="h-9 w-24" />;
  }

  if (!session?.user) {
    return (
      <div className="flex items-center gap-2">
        <Button render={<Link href="/login" />} size="sm" variant="outline">
          تسجيل الدخول
        </Button>
        <Button
          className={showAll ? undefined : "hidden sm:inline-flex"}
          render={<Link href="/signup" />}
          size="sm"
        >
          إنشاء حساب
        </Button>
      </div>
    );
  }

  async function handleSignOut() {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="حسابي"
        className="inline-flex size-9 items-center justify-center rounded-md hover:bg-muted"
      >
        <CircleUser aria-hidden="true" className="size-5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <div className="px-2 py-1.5 text-sm text-muted-foreground">
          {session.user.name || session.user.email}
        </div>
        <DropdownMenuItem render={<Link href="/orders" />}>
          طلباتي
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleSignOut}>
          <LogOut aria-hidden="true" className="me-2 size-4" />
          تسجيل الخروج
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
