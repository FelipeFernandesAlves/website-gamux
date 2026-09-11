import { cn } from "@/lib/utils"
import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from "@headlessui/react"
import { CheckIcon } from "@heroicons/react/24/solid"
import React from "react";

export interface FormSelectItem {
  id: string | number
  name: string
  value: string | number
  description?: string
  [key: string]: any
}

interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'value' | 'onChange'> {
  options: FormSelectItem[]
  value?: FormSelectItem
  onChange?: (value: FormSelectItem) => void
}

export const Select: React.FC<SelectProps> = ({ className, options, value, onChange }) => {
  return (
    <Listbox value={value} onChange={onChange}>
      <div className={cn(className, "relative w-full h-full text-secondary")}>
        <ListboxButton className="relative w-full border border-border rounded p-2 text-left cursor-pointer">
          <span className="block truncate">
            {value ? value.name : "Selecione uma opção..."}
          </span>
        </ListboxButton>

        <ListboxOptions className="absolute z-10 w-full mt-1 bg-background border border-border rounded shadow-lg max-h-60 overflow-auto">
          {options.map((item) => (
            <ListboxOption
              key={item.id}
              value={item}
              className="relative cursor-pointer select-none py-2 pl-2 pr-4 text-secondary data-focus:bg-indigo-600 data-focus:text-white ui-selected:font-medium transition-colors duration-150"
            >

              <div className="flex gap-1 items-center">
                <span className="block text-[0.9em] truncate data-selected:font-semibold font-normal">
                  {item.name}
                </span>

                <span className="block text-[0.8em] opacity-75 truncate data-selected:font-semibold font-normal">
                  {item.description ? " - " + item.description : ""}
                </span>
              </div>

              <span className="absolute inset-y-0 left-0 hidden items-center pl-3 text-indigo-600 data-focus:text-white data-selected:flex">
                <CheckIcon className="h-5 w-5" />
              </span>
            </ListboxOption>
          ))}
        </ListboxOptions>
      </div>
    </Listbox>
  )
}