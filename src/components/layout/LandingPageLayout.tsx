import React from 'react'
import Header from '../shared/Header'

import Image from 'next/image'

const LandingPageLayout = (): React.JSX.Element => {
    return (
        <div className='relative h-screen bg-cover bg-center mx-5 bg-[url("/assets/LandingPage/LandingPageBgNew.jpg")]'>

            <div className='absolute flex items-center flex-col h-full w-full gap-64 md:gap-96'>

                <Header />

                <div className='flex items-center justify-center flex-col gap-14'>

                    <div className='text-center block md:hidden leading-[40px]'>

                        <span className='mx-4 text-5xl text-[#FFFFFF] font-semibold text-center mt-5 content-font'>Stake, <br/> Swap, Thrive<br /></span>
                        <span className='mx-4 text-5xl text-[#FFFFFF] font-semibold text-center mt-5 content-font'>The Jumbo BlockChain Way</span>

                        {/* <span className='mx-4 text-5xl bg-custom-gradient bg-clip-text text-transparent font-semibold text-center mt-5 content-font'>Stake <br/> Swap Thrive<br /></span>
                        <span className='mx-4 text-5xl bg-custom-gradient bg-clip-text text-transparent font-semibold text-center mt-5 content-font'>The Jumbo BlockChain Way</span> */}

                    </div>

                    <div className='text-center hidden md:block'>

                        <span className='mx-4 text-8xl text-[#FFFFFF] font-semibold text-center mt-5 content-font'>Stake, Swap, Thrive<br /></span>
                        <span className='mx-4 text-8xl text-[#FFFFFF] font-semibold text-center mt-5 content-font'>The Jumbo BlockChain Way</span>
                        {/* <span className='mx-4 text-7xl bg-custom-gradient bg-clip-text text-transparent font-semibold text-center mt-5 content-font'>Stake Swap Thrive<br /></span>
                        <span className='mx-4 text-7xl bg-custom-gradient bg-clip-text text-transparent font-semibold text-center mt-5 content-font'>The Jumbo BlockChain Way</span> */}

                    </div>

                    {/* <span className='text-[#e7e1e1] text-3xl md:text-4xl text-center px-4 content-font'>Swap Smarter, Trade Faster  <br /> */}
                    <span className='text-[#FFFFFF] text-3xl md:text-5xl text-center px-4 content-font'>Swap Smarter, Trade Faster  <br />
                        Your Gateway to Effortless Currency Exchange
                    </span>

                </div>
                {/* <Image

                    src={"/assets/LandingPage/LandingPageGlobe.svg"}
                    alt='Globe'
                    height={600}
                    width={500}
                    className='bg-center min-h-[20rem] h-full w-full'

                /> */}

            </div>
        </div>
    )
}

export default LandingPageLayout