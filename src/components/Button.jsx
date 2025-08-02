import React from 'react'

const Button = ({styles}) => {
  return (
    <button type='button' className={`px-4 py-4 bg-secondary font-manrope font-medium text-[18px] text-white outline-none rounded-[10px] ${styles}`}>
      Get Started
    </button>
  )
}

export default Button