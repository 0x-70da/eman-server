import { Search } from "lucide-react";
import Form from "next/form";

import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";

type SearchInputProps = {
  defaultQuery?: string;
  categoryId?: string;
};

export default function SearchInput({
  defaultQuery,
  categoryId,
}: SearchInputProps) {
  return (
    <Form action="/books" className="flex w-full flex-col gap-3 sm:flex-row">
      {categoryId && (
        <input name="categoryId" type="hidden" value={categoryId} />
      )}
      <div className="relative flex-1">
        <Search
          aria-hidden="true"
          className="text-muted-foreground pointer-events-none absolute start-3 top-1/2 size-5 -translate-y-1/2"
        />
        <Input
          aria-label="البحث عن كتاب"
          className="h-12 ps-11 text-base"
          defaultValue={defaultQuery}
          name="q"
          placeholder="ابحث عن كتاب..."
          type="search"
        />
      </div>
      <Button className="h-12 px-8" size="lg" type="submit">
        بحث
      </Button>
    </Form>
  );
}
