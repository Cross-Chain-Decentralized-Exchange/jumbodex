import exp from "constants"

export interface SidebarProps{

    open: boolean,
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>

}

export interface NavlinksProps{

    title: string,
    href: string,

}

export interface NavlinkItemProps{

    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>,

}

export interface SettingsModalProps{

    setShowSettings: React.Dispatch<React.SetStateAction<boolean>>

}

export interface SubHeadingProps {

    lockedAmount: number,
    totalStakedAmount: number,

}


export interface TilesSectionProps {
    lockedAmount: number,
    setLockedAmount: React.Dispatch<React.SetStateAction<number>>,
    totalStakedAmount: number,
    setTotalStakedAmount: React.Dispatch<React.SetStateAction<number>>,

}

export type TransactionDetailsProps = {

  amount: string,
  time: string,

}