import React from 'react'
import Header from '../shared/Header'

import Image from 'next/image'

const LandingPageLayout = (): React.JSX.Element => {
    return (
        <div className='relative h-screen bg-cover bg-center mx-5 bg-[url("/assets/LandingPage/LandingPageBg.jpg")]'>

            <div className='absolute flex items-center justify-center flex-col h-full w-full gap-40'>

                <Header />

                <span className='mx-8 md:px-0 text-6xl md:text-7xl bg-gradient-to-r from-[#7C35C5] to-[#D69069] bg-clip-text text-transparent font-semibold text-center mt-5'>Revolutionizing Crypto Finance <br />
                    for Limitless Possibilities</span>

                <Image

                    src={"/assets/LandingPage/LandingPageGlobe.svg"}
                    alt='Globe'
                    height={600}
                    width={500}
                    // className='bg-center min-h-[20rem] min-w-[55rem] h-full w-full'
                    className='bg-center min-h-[20rem] h-full w-full'

                />

            </div>
        </div>
    )
}

export default LandingPageLayout