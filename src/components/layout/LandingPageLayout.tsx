import React from 'react'
import Header from '../shared/Header'


const LandingPageLayout = (): React.JSX.Element => {
    return (
        <div className='relative h-screen bg-cover bg-center bg-[url("/assets/LandingPage/LandingPageBgNew.jpg")]'>

            <div className='absolute flex items-center flex-col h-full w-full gap-64 md:gap-96'>

                <Header />

                <div className='flex items-center justify-center flex-col gap-14'>

                    <div className='text-center block md:hidden leading-[40px]'>

                        <span className='mx-4 text-5xl text-[#FFFFFF] font-semibold text-center mt-5 content-font'>Stake, <br/> Swap, Thrive<br /></span>
                        <span className='mx-4 text-5xl text-[#FFFFFF] font-semibold text-center mt-5 content-font'>The Jumbo BlockChain Way</span>

                       
                    </div>

                    <div className='text-center hidden md:block'>

                        <span className='mx-4 text-8xl text-[#FFFFFF] font-semibold text-center mt-5 content-font'>Stake, Swap, Thrive<br /></span>
                        <span className='mx-4 text-8xl text-[#FFFFFF] font-semibold text-center mt-5 content-font'>The Jumbo BlockChain Way</span>
                       
                    </div>

                    <span className='text-[#FFFFFF] text-3xl md:text-5xl text-center px-4 content-font'>Swap Smarter, Trade Faster  <br />
                        Your Gateway to Effortless Currency Exchange
                    </span>

                </div>
    

            </div>
        </div>
    )
}

export default LandingPageLayout