import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@workspace/ui/components/button";

import { buildBooksUrl } from "@/lib/books-url";

type PaginationProps = {
  q?: string;
  categoryId?: string;
  page: number;
  totalPages: number;
};

export default function Pagination({
  q,
  categoryId,
  page,
  totalPages,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const current = { q, categoryId, page };

  return (
    <nav
      aria-label="التنقل بين صفحات الكتب"
      className="flex items-center justify-center gap-4"
    >
      <Button
        aria-label="الصفحة السابقة"
        disabled={page <= 1}
        render={
          <Link
            href={buildBooksUrl(current, { page: page - 1 })}
            aria-disabled={page <= 1}
            tabIndex={page <= 1 ? -1 : undefined}
          />
        }
        size="icon"
        variant="outline"
      >
        <ChevronLeft className="rtl:rotate-180" />
      </Button>
      <span className="text-sm text-muted-foreground">
        صفحة {new Intl.NumberFormat("ar-EG").format(page)} من{" "}
        {new Intl.NumberFormat("ar-EG").format(totalPages)}
      </span>
      <Button
        aria-label="الصفحة التالية"
        disabled={page >= totalPages}
        render={
          <Link
            href={buildBooksUrl(current, { page: page + 1 })}
            aria-disabled={page >= totalPages}
            tabIndex={page >= totalPages ? -1 : undefined}
          />
        }
        size="icon"
        variant="outline"
      >
        <ChevronRight className="rtl:rotate-180" />
      </Button>
    </nav>
  );
}
