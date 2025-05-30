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



const Combobox: React.FC<ComboboxProps> = ({tokenData, selectedToken, setSelectedToken}): React.JSX.Element => {

  const [open, setOpen] = React.useState(false)
//   const [value, setValue] = React.useState("")

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[100px] justify-between bg-transparent text-[#e7e1e1]"
        >
          {selectedToken
            ? tokenData.find((token) => token?.value === selectedToken?.value)?.label
            : "Select Token"}
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[100px] p-0">
        <Command>
          <CommandInput placeholder="Search Token..." />
          <CommandList>
            <CommandEmpty>No Token found.</CommandEmpty>
            <CommandGroup>
              {tokenData?.map((token) => (
                <CommandItem
                    key={token?.value}
                    onSelect={(label) => {
                    const selected = tokenData?.find(t => t?.label?.toLowerCase() === label.toLowerCase())
                    if (selected) {
                    setSelectedToken({label: token.label, value: selected.value})
                    }
                    setOpen(false)
                }}
                >
                  {token?.label}
                  <Check
                    className={cn(
                      "ml-auto",
                      selectedToken?.value === token.value ? "opacity-100" : "opacity-0"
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