import React from 'react'
import CustomGradientButton from '../shared/CustomGradientButton'

const PositionModal = (): React.JSX.Element => {
  return (


    <div className='min-h-[18rem] max-w-[35rem] w-full rounded-2xl flex items-center justify-center gap-3 flex-col px-10 py-4 shadow-custom'>

      <div className='flex justify-between flex-row text-[#e7e1e1] w-full content-font'>

        <span>Token A</span>
        <span>100</span>

      </div>

      <span className='h-[1px] w-full bg-gray-500'></span>
      <div className='flex items-center justify-between flex-row text-[#e7e1e1] w-full content-font'>

        <span>Token B</span>
        <span>200</span>

      </div>

      <span className='h-[1px] w-full bg-gray-500'></span>

      <div className='flex items-center justify-between flex-row text-[#e7e1e1] w-full content-font'>

        <span>LP Tokens</span>
        <span>100</span>

      </div>

      <div className='flex items-center justify-center mt-4'>

          <CustomGradientButton name='Remove Liquidity' className='h-[3.5rem] w-[12rem] hover:bg-transparent content-font'/>

      </div>


    </div>

  )
}

export default PositionModal



{/* <span className='text-3xl text-[#e7e1e1] font-semibold content-font'>You Haven't Joined Any Pair Yet</span> */ }