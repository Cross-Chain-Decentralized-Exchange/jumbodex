import LockTokenModal from '@/components/modal/LockTokenModal'
import React from 'react'

const page = (): React.JSX.Element => {
  return (
    <div className='text-[#e7e1e1] flex items-center justify-center flex-col gap-8 mt-20 mb-40 mx-6'>

      <span className="text-transparent bg-custom-gradient bg-clip-text text-3xl font-semibold title-font">Lock Tokens</span>

      <LockTokenModal/>


    </div>
  )
}

export default page