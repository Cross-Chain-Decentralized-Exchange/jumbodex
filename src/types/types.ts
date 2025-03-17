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

export interface TransactionDetailsProps {

  amount: string,
  time: string,

}

export interface UnstakeModalProps {

    availableTokenAmount: number,
    setAvailableTokenAmount: React.Dispatch<React.SetStateAction<number>>,
    totalStakedAmount: number,
    lockedAmount: number,
    rewardAmount: number,

}

export interface StakeModalProps {

    totalStakedAmount: number,
    rewardRate: number

}