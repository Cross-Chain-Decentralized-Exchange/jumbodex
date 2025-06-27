import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow hover:bg-primary/90 text-md h-[5rem] w-[10rem]",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          // "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
          "border border-input bg-background shadow-sm",
        secondary:
          "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        custom: "border-[1px] border-white bg-black text-xl text-[#e7e1e1] font-semibold bg-transparent cursor-pointer hover:bg-[#7c35c5] transition-all ease-in-out duration-300 hover:border-none",
        custom2: "bg-[#B56DFF] text-black text-lg",
        custom3: "border-[1px] border-white text-2xl text-[#7c35c5] bg-[#e7e1e1] font-semibold bg-transparent cursor-pointer hover:bg-transparent hover:text-[#e7e1e1] transition-all ease-in-out duration-300 hover:border-none",
        custom4: "border-[1px] border-white text-2xl text-newThemeColor2 bg-[#e7e1e1] font-semibold bg-transparent cursor-pointer transition-all ease-in-out duration-300 hover:border-none",
        swap: "border-none transition-all ease-in-out duration-300 cursor-pointer text-xl md:text-2xl",
        liquidity: "border-none transition-all ease-in-out duration-300 cursor-pointer text-xl md:text-2xl",
        stake: "border-none transition-all ease-in-out duration-300 cursor-pointer text-xl md:text-2xl",
        unstake: "border-none transition-all ease-in-out duration-300 cursor-pointer text-xl md:text-2xl",
        lock: "border-none transition-all ease-in-out duration-300 cursor-pointer text-xl md:text-2xl",
        claimRewards: "border-none transition-all ease-in-out duration-300 cursor-pointer text-xl md:text-2xl",

      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
        custom: "h-[3rem] w-[9rem] rounded-lg",
        custom2: "w-[6rem] h-[2.5rem] rounded-lg",
        custom3: "w-[12rem] h-[3.5rem] bg-white rounded-xl",
        custom4: "w-[12rem] h-[3.5rem] bg-white rounded-xl",
        swap: "min-w-[8rem] h-[3.5rem] bg-newThemeColor rounded-xl text-white px-3",
        liquidity: "min-w-[8rem] h-[3.5rem] bg-newThemeColor rounded-xl text-white px-3",
        stake: "min-w-[8rem] h-[3.5rem] bg-newThemeColor rounded-xl text-white px-3",
        unstake: "min-w-[8rem] h-[3.5rem] bg-newThemeColor rounded-xl text-white px-3",
        lock: "min-w-[8rem] h-[3.5rem] bg-newThemeColor rounded-xl text-white px-3",
        claimRewards: "min-w-[8rem] h-full min-h-[2rem] md:min-h-[3.5rem] max-h-[3.5rem] bg-newThemeColor2 rounded-xl text-white px-3",

      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
