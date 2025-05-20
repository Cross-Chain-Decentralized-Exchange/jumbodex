import { EventLog , Log } from "ethers"
import React from "react"


export interface SidebarProps{

    open: boolean;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>

}

export interface NavlinksProps{

    title: string;
    href: string;

}

export interface NavlinkItemProps{

    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;

}

export interface SettingsModalProps{

    setShowSettings: React.Dispatch<React.SetStateAction<boolean>>

}

export interface SubHeadingProps {

    lockedAmount: number;
    totalStakedAmount: number;

}


export interface TilesSectionProps {
    lockedAmount: number;
    setLockedAmount: React.Dispatch<React.SetStateAction<number>>;
    totalStakedAmount: number;
    setTotalStakedAmount: React.Dispatch<React.SetStateAction<number>>;
    stakedNotifications: (Log|EventLog)[];


}

export interface TransactionDetailsProps {

  amount: string;
  time: string;

}

export interface TransactionModalProps {

    stakedNotifications: (Log | EventLog)[];
    setStakedNotifications: React.Dispatch<React.SetStateAction<(Log | EventLog)[]>>;

}

export interface UnstakeModalProps {

    availableTokenAmount: number;
    setAvailableTokenAmount: React.Dispatch<React.SetStateAction<number>>;
    totalStakedAmount: number;
    lockedAmount: number;
    rewardAmount: number;

}

export interface StakeModalProps {

    totalStakedAmount: number;
    rewardRate: number;

}

export interface GradientButtonProps {
  name: string;
  link?: string;
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  gradientFrom?: string;
  gradientTo?: string;
  disabled?: boolean;
  icon?: any;
}

export interface ComboboxProps{

    tokenData: SwapConfigProps[] | LiquidityConfigProps[] | PairConfigProps[];
    selectedToken: {label: string, value: string} | null;
    setSelectedToken: React.Dispatch<React.SetStateAction<{label: string, value: string} | null>>;

}


export interface SwapConfigProps{

    label: string;
    value: string;
    chainId?: number;
    isNative?: boolean;

}

export interface LiquidityConfigProps{

    label: string;
    value: string;
    chainId: number;
    isNative: boolean;

}

export interface PairConfigProps{

    label: string;
    value: string;
    // tokenA: string;
    // tokenB: string;

}