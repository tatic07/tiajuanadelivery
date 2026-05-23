import React from 'react'
import Dash from './Icons/Dash';
import Trades from './Icons/Trades';
import Dailyjournal from './Icons/Dailyjournal';
import Notebook from './Icons/Notebook';
import Reports from './Icons/Reports';
import Playbooks from './Icons/Playbooks';
import Progresstracker from './Icons/Progresstracker';
import Tradereplay from './Icons/Tradereplay';
import Resourcecenter from './Icons/Resourcecenter';
export const Sidebar = () => {
  const navItems = [
  {
    id: 1,
    name: "Dashboard",
    path: "/dashboard", 
    Icon:<Dash/>
  },
  {
    id: 2,
    name: "Daily Journal",
    path: "/dailyjournal", 
     Icon:<Dailyjournal/>
  },
  {
    id: 3,
    name: "Trades",
    path: "/Trades",
    Icon:<Trades/>
  },
  {
    id: 4,
    name: "Notebook",
    path: "/Notebook",
    Icon:<Notebook/>
  },
  {
    id: 5,
    name: "Reports",
    path: "/Reports",
    Icon:<Reports/>
    

  },
  {
    id: 6,
    name: "Playbooks",
    path: "/Playbooks",
    Icon:<Playbooks/>


  },
{
    id: 7,
    name: "Progress Tracker",
    path: "/Progresstracker",
    Icon:<Progresstracker/>

  },
  {
    id: 8,
    name: "Trade Replay",
    path: "/tradereplay",
    Icon:<Tradereplay/>
    

  },
  {
    id: 9,
    name: "Resource Center",
    path: "/resourcecenter",
    Icon:<Resourcecenter/>

  },

];
  return (   
<nav className="w-64 h-screen bg-white/50 backdrop-blur-lg text-white p-4 rounded-r-3xl">
  <h2 className="text-2xl font-bold mb-4 text-black"> Mi Trading Journal       
        </h2>
        {/* BOTON */}
        <div className='w-full flex items-center justify-center'>
         <a href="#"className="bg-gray-500 p-4 rounded-lg inset-shadow-sm inset-shadow-blue-500/50 ">ADD TRADE</a>
        </div>
      
                    {/* Separacion Entre Letras                   */}
  <ul className="w-full flex flex-col gap-1 mt-6" >                    
    {navItems.map((item) => (
                    // Separacion de Iconos 
      <li className="hover:bg-gray-500 flex items-center gap-2 py-1 text-black" key={item.id}>
        {item.Icon}
        <a href={item.path}>{item.name}</a>
      </li>
    ))}
  </ul>
</nav>



  )
}






