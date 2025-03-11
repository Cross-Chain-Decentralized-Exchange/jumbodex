"use client"

import StakeModal from '@/components/modal/StakeModal';
import UnstakeModal from '@/components/modal/UnstakeModal';
import React, { useState } from 'react'

const page = (): React.JSX.Element => {

    const [activeTab, setActiveTab] = useState<number>(0);

    return (
        <div className='flex items-center justify-center gap-10 flex-col mt-20 mb-40 mx-10 md:mx-0'>

            <div className='flex items-center justify-center flex-row gap-20'>

                <div className={`${activeTab === 0 ? "text-[#7C35C5] border-[#7C35C5] font-semibold" : "text-white border-white font-normal"} text-3xl cursor-pointer border-b-2 pb-2`} onClick={() => setActiveTab(0)}>Stake</div>
                <div className={`${activeTab === 1 ? "text-[#7C35C5] border-[#7C35C5] font-semibold" : "text-white border-white font-normal"} text-3xl cursor-pointer border-b-2 pb-2`} onClick={() => setActiveTab(1)}>Unstake</div>

            </div>

            {
                activeTab === 0 ?

                    <StakeModal />
                    :
                    <UnstakeModal />

            }

        </div>
    )
}

export default page