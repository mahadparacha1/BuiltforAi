import React from 'react'

const TryFree = ({styles}) => {
  return (
    <button type='button' className={`px-[20px] py-[12px] bg-secondary font-Manrope font-normal text-[15px]  text-white outline-none rounded-[100px] ${styles}`}>
      Try for Free
    </button>
  )
}

export default TryFree