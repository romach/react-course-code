import { useId } from "react";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select.tsx";
import { useAuthors } from "./useAuthors.ts";

type AuthorFilterProps = {
  value: string | null;
  onChange: (authorId: string | null) => void;
};

export function AuthorFilter({ value, onChange }: AuthorFilterProps) {
  const selectId = useId();
  const authors = useAuthors();

  const options = authors.status === "success" ? authors.data.content : [];

  return (
    <div className="flex items-center gap-2">
      <label htmlFor={selectId} className="text-sm font-medium">
        Author
      </label>
      <NativeSelect
        id={selectId}
        className="w-48"
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value || null)}
      >
        <NativeSelectOption value="">All authors</NativeSelectOption>
        {options.map((author) => (
          <NativeSelectOption key={author.id} value={author.id}>
            {author.name}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </div>
  );
}
