import React from 'react'

const Wrapper = ({children , className}) => {
  return (
    <div className={`max-w-240 m-auto ${className}`}>{children}</div>
  )
}

export default Wrapper