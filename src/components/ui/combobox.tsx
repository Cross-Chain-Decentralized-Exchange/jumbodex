"use client"

import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { ComboboxProps } from "@/types/types"



const Combobox: React.FC<ComboboxProps> = ({itemData, selectedItem, setSelectedItem, placeholder, className}): React.JSX.Element => {

  const [open, setOpen] = React.useState(false)
//   const [value, setValue] = React.useState("")

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          // className="w-[100px] justify-between bg-transparent text-[#e7e1e1]"
          className={cn("w-[90px] sm:w-[110px] h-[30px] text-lg sm:text-xl rounded-lg px-2 justify-between bg-transparent text-[#e7e1e1]", className)}
        >
          {selectedItem
            ? itemData.find((item) => item?.value === selectedItem?.value)?.label
            : `Select ${placeholder}`}
          <ChevronsUpDown className="opacity-50 mr-1" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[90px] text-xl sm:w-[110px] sm:text-2xl p-0">
        <Command>
          <CommandInput className="text-xl" placeholder={`Search ${placeholder}...`} />
          <CommandList>
            <CommandEmpty className="text-xl text-center">{`No ${placeholder} found.`}</CommandEmpty>
            <CommandGroup>
              {itemData?.map((item) => (
                <CommandItem
                    key={item?.value}
                    className="text-xl"
                    onSelect={(label) => {
                    const selected = itemData?.find(t => t?.label?.toLowerCase() === label.toLowerCase())
                    if (selected) {
                    setSelectedItem({label: item.label, value: selected.value})
                    }
                    setOpen(false)
                }}
                >
                  {item?.label}
                  <Check
                    className={cn(
                      "ml-auto",
                      selectedItem?.value === item.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}


export default Combobox;