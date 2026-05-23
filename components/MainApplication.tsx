import React from 'react'
import { Sidebar } from './Sidebar'


type Props = {}

export const MainApplication = (props: Props) => {
  return (
    <div className="flex">
    <Sidebar />
    <div className="flex-1 p-8">
      {/* Aquí irá tu contenido principal más adelante */}
    </div>
    </div>
  )
}




