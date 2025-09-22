import React from 'react'

const Loading = () => {
  return (
    <div className='flex gap-0.5 p-4'>
        <span className='h-[8px] w-[8px] bg-gray-600 rounded-xl animate-[bounce_1s_ease_.1s_infinite]'></span>
        <span className='h-[8px] w-[8px] bg-gray-600 rounded-xl animate-[bounce_1s_ease_.3s_infinite]'></span>
        <span className='h-[8px] w-[8px] bg-gray-600 rounded-xl animate-[bounce_1s_ease_.5s_infinite]'></span>
    </div>
  )
}

export default Loading