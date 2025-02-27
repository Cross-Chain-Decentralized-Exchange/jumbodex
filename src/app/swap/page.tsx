import SwapModal from '@/components/modal/SwapModal'
import React from 'react'

const page = (): React.JSX.Element => {
  return (
    <div className='flex items-center justify-center mt-20 gap-8 flex-col mx-5 mb-40'>

      <div className='flex items-center justify-center flex-col gap-2'>

          <span className='text-[#7C35C5] text-3xl font-semibold'>Swap</span>
          <span className='text-white text-xl font-normal'>Fast,Fair And Flexible</span>

      </div>

      <SwapModal/>

    </div>
  )
}

export default page