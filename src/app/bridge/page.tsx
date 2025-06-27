import LockTokenModal from '@/components/modal/LockTokenModal'
import React from 'react'

import Image from 'next/image'
import Header from '@/components/shared/Header'

const page = (): React.JSX.Element => {
  return (
    <div className='text-[#e7e1e1] flex items-center justify-center flex-col gap-8'>

      <div className='flex items-center justify-center relative'>

        <Image

          src={"/assets/BridgePage/BridgeBgNew.jpg"}
          height={1000}
          width={1000}
          alt='Bridge'
          className='h-screen w-screen bg-cover'
          loading='eager'

        />

      </div>
{/* 
      <div className='flex items-center justify-center relative xl:hidden'>

        <Image

          src={"/assets/BridgePage/BridgeBgNew.jpg"}
          height={1000}
          width={1000}
          alt='Bridge'
          className='h-screen w-screen bg-cover'
          loading='eager'

        />

      </div> */}

      <div className='w-full absolute top-0'>

        <Header />

      </div>

      <div className='flex items-center justify-center flex-col mt-20 gap-12 md:gap-16 absolute w-full'>

        {/* <span className="text-transparent bg-custom-gradient bg-clip-text text-3xl font-semibold title-font">Lock Tokens</span> */}

        {/* <div className='flex justify-center items-center xl:justify-start xl:items-start xl:max-w-[90rem] w-full flex-col gap-4'> */}
        <div className='flex justify-center items-center w-full flex-col gap-4'>

        <span className="text-white text-3xl md:text-5xl font-semibold title-font">Lock Tokens</span>

        </div>

        <div className='w-full flex justify-center items-center'>

        <LockTokenModal />

        </div>


      </div>


    </div>
  )
}

export default page