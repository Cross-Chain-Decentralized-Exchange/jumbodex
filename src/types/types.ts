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