import React from 'react'

const layout = ({children}: Readonly<{children: React.ReactNode}>): React.JSX.Element => {
  return (
    <div>

            {children}

    </div>
  )
}

export default layout