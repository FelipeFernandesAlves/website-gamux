import React, { useState, type InputHTMLAttributes, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { Tag } from "./Tag";
import { ClearInput } from "../Input";

export interface TagInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
  tags?: string[];
  onChange?: (tags: string[]) => void;
  maxTags?: number;
}

export const TagInput: React.FC<TagInputProps> = ({
  tags,
  onChange,
  placeholder = "Digite e pressione Enter...",
  className,
  maxTags,
}) => {
  const [inputValue, setInputValue] = useState("");

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!onChange) return

    if (!tags) {
      tags = []
    }

    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();

      const newTag = inputValue.trim();

      if (!newTag || tags.includes(newTag)) return;
      if (maxTags && tags.length >= maxTags) return;

      onChange([...tags, newTag]);
      setInputValue("");
    }

    else if (e.key === "Backspace" && inputValue === "") {
      if (tags.length > 0) {
        onChange(tags.slice(0, -1));
      }
    }
  };

  const removeTag = (tagToRemove: string) => {
    if (!onChange || !tags) {
      return
    }

    onChange(tags.filter((tag) => tag !== tagToRemove));
  };

  return (
    <div
      className={cn(
        "flex w-full flex-wrap items-center gap-2 rounded-md border-2 border-border bg-transparent p-1 text-sm shadow-sm transition-colors",
        className
      )}
    >
      {
        tags && tags.map((tag: string) => (
          <Tag key={tag} label={tag} onRemove={() => removeTag(tag)} />
        ))
      }

      <ClearInput
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={tags && tags.length === 0 ? placeholder : ""}
        className="flex-1 min-w-30 bg-transparent outline-none placeholder:text-gray-400"
        disabled={maxTags !== undefined && tags && tags.length >= maxTags}
      />
    </div>
  );
};