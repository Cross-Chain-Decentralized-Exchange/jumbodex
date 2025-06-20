import Footer from '@/components/shared/Footer'
import Header from '@/components/shared/Header'
import React from 'react'

const layout = ({children}: {children: React.ReactNode}): React.JSX.Element => {
  return (
    <div>
        
        {/* <Header/> */}
        
            {children}

        {/* <Footer/> */}

    </div>
  )
}

export default layout