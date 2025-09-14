import { LoaderIcon } from 'lucide-react'
import React from 'react'
import { useThemeStore } from '../Store/useThemeStore'

const LoaderPage = () => {
  const {theme} = useThemeStore()
  return (
    <div className='max-h-screen flex justify-center items-center' data-theme={theme}>
      <LoaderIcon className='animate-spin size-10 '/>
    </div>
  )
}

export default LoaderPage
