import React from 'react'
import Header from '../shared/Header'

import Image from 'next/image'

const LandingPageLayout = (): React.JSX.Element => {
    return (
        <div className='relative h-screen bg-cover bg-center mx-5 bg-[url("/assets/LandingPage/LandingPageBg.jpg")]'>

            <div className='absolute flex items-center justify-center flex-col h-full w-full gap-40'>

                <Header />

                <div className='flex items-center justify-center flex-col gap-14'>

                    <div className='text-center block md:hidden'>

                        {/* <span className='mx-4 text-5xl md:text-7xl bg-gradient-to-r from-[#7C35C5] to-[#D69069] bg-clip-text text-transparent font-semibold text-center mt-5'>Revolutionizing Crypto Finance <br /> */}
                        <span className='mx-4 text-5xl bg-gradient-to-r from-[#7C35C5] to-[#D69069] bg-clip-text text-transparent font-semibold text-center mt-5'>Revolutionizing <br/> Crypto Finance <br />
                            for Limitless Possibilities</span>

                    </div>

                    <div className='text-center hidden md:block'>

                        {/* <span className='mx-4 text-5xl md:text-7xl bg-gradient-to-r from-[#7C35C5] to-[#D69069] bg-clip-text text-transparent font-semibold text-center mt-5'>Revolutionizing Crypto Finance <br /> */}
                        <span className='mx-4 text-7xl bg-gradient-to-r from-[#7C35C5] to-[#D69069] bg-clip-text text-transparent font-semibold text-center mt-5'>Revolutionizing Crypto Finance <br />
                            for Limitless Possibilities</span>

                    </div>

                    <span className='text-white text-3xl md:text-4xl text-center px-4'>Swap Smarter, Trade Faster  <br />
                        Your Gateway to Effortless Currency Exchange</span>

                </div>
                <Image

                    src={"/assets/LandingPage/LandingPageGlobe.svg"}
                    alt='Globe'
                    height={600}
                    width={500}
                    className='bg-center min-h-[20rem] h-full w-full'

                />

            </div>
        </div>
    )
}

export default LandingPageLayout