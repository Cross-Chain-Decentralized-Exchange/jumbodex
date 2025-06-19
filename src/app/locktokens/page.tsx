import LockTokenModal from '@/components/modal/LockTokenModal'
import React from 'react'

import Image from 'next/image'
import Header from '@/components/shared/Header'

const page = (): React.JSX.Element => {
  return (
    <div className='text-[#e7e1e1] flex items-center justify-center flex-col gap-8  mb-40 mx-6'>

      <div className='flex items-center justify-center relative'>

        <Image

          src={"/assets/LockTokenPage/LockTokenBg.jpg"}
          height={500}
          width={500}
          alt='Lock Token'
          className='h-screen w-screen'

        />

      </div>

      <div className='w-full absolute top-0'>

        <Header />

      </div>

      <div className='flex items-center justify-center flex-col gap-10 absolute'>

        {/* <span className="text-transparent bg-custom-gradient bg-clip-text text-3xl font-semibold title-font">Lock Tokens</span> */}
        <span className="text-white text-3xl md:text-5xl font-semibold title-font">Lock Tokens</span>

        <LockTokenModal />

      </div>


    </div>
  )
}

export default page