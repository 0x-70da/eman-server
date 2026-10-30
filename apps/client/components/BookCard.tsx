import Image from "next/image";
import Link from "next/link";

import { Badge } from "@workspace/ui/components/badge";
import { Card } from "@workspace/ui/components/card";
import type { Item } from "@workspace/types";

import { formatPrice } from "@/lib/format-price.util";

import AddToCartControls from "./AddToCartControls";

export default function BookCard({ book }: { book: Item }) {
  const isOutOfStock = book.stock === 0;

  return (
    <Card className="relative h-full overflow-hidden p-0">
      <div className="relative aspect-3/2 overflow-hidden bg-muted">
        {book.image ? (
          <Image
            alt={`غلاف كتاب ${book.title}`}
            className="object-cover"
            fill
            sizes="(min-width: 1280px) 20vw, (min-width: 768px) 25vw, (min-width: 640px) 33vw, 100vw"
            src={book.image}
          />
        ) : (
          <div className="flex size-full items-center justify-center p-4 text-center text-sm text-muted-foreground">
            لا توجد صورة للكتاب
          </div>
        )}
        <Badge className="absolute start-2 top-2" variant="secondary">
          {book.category}
        </Badge>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link
          className="group/title after:absolute after:inset-0"
          href={`/books/${book.id}`}
        >
          <h2 className="line-clamp-2 text-lg font-semibold group-hover/title:text-primary">
            {book.title}
          </h2>
        </Link>
        <p className="text-muted-foreground">
          {book.author ?? "مؤلف غير معروف"}
        </p>
        <p className="mt-auto text-lg font-bold">{formatPrice(book.price)}</p>
        {isOutOfStock && (
          <p className="text-sm font-medium text-destructive">نفدت الكمية</p>
        )}
        <AddToCartControls bookId={book.id} stock={book.stock} />
      </div>
    </Card>
  );
}
