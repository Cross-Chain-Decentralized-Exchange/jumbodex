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
    stakedNotifications: (Log|EventLog | NotificationsProps)[];


}

export interface SwapTransactionDetailsProps {

  tokenInAddress: string;
  tokenOutAddress: string;
  amountIn: string;
  amountOut: string;
  timestamp: string;

}

//pairAddress, amountA, amountB, type, timestamp, lpTokens

export interface TransactionDetailsProps{

    amount: string;
    time: string;

}

export interface LiquidityTransactionDetailsProps{

    pairAddress: string;
    amountA: string;
    amountB: string;
    type: string;
    timestamp: string;
    lpTokens: string;

}

export interface TransactionModalProps {

    // stakedNotifications: (Log | EventLog | NotificationsProps)[];
    // setStakedNotifications: React.Dispatch<React.SetStateAction<(Log | EventLog)[]>>;
    stakedNotifications: (NotificationsProps)[];
    setStakedNotifications: React.Dispatch<React.SetStateAction<(NotificationsProps)[]>>;

}

export interface DexTransactionModalProps{

    swapAndLiquidityNotifications: (EventLog | Log)[],
    setSwapAndLiquidityNotifications: React.Dispatch<React.SetStateAction<(EventLog | Log)[]>>
    // swapAndLiquidityNotifications: NotificationsProps[],
    // setSwapAndLiquidityNotifications: React.Dispatch<React.SetStateAction<NotificationsProps[]>>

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

export interface NotificationsProps{

    notification_type: string,
    amount: bigint | string,
    timestamp: bigint | string;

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

    itemData: SwapConfigProps[] | LiquidityConfigProps[] | PairConfigProps[] | CrossChainConfigProps[] | [{label: string, value: string}];
    selectedItem: {label: string, value: string} | null;
    setSelectedItem: React.Dispatch<React.SetStateAction<{label: string, value: string} | null>>;
    placeholder: string;
    className?: string;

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
}

export  interface SlippageConfigProps{

    label: string,
    value: string

}

export interface CrossChainConfigProps{

    label: string;
    value: string;
    contractAddress: string;
    chainId: string;
    tokens: {

        label: string;
        value: string;
        decimals: number;

    }[]

}