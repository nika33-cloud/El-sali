import React, {useState} from 'react'
import { HashLink } from "react-router-hash-link";
import logo from '../assets/logo1.jpg'

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className='flex justify-between md:p-5 p-3'>
        <div className='flex'>
          <img src={logo} className='w-17 h-12' />
          <p className='mx-2 font-bold'>El Sali <br />Services</p>
        </div>
        
                {/* Hamburger Icon */}
        <div className="md:hidden">
          <button
            className="text-black text-[45px] z-50 relative"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "x" : "☰"}
          </button>
        </div>

        <ul className='hidden md:flex gap-20 py-3'>
            <li><HashLink smooth to="/#services">Services</HashLink></li>
            <li><HashLink smooth to="/#booking">Booking</HashLink></li>
            <li><HashLink smooth to="/#review">Testimonials</HashLink></li>
            <li><HashLink smooth to="/#contact">Contact</HashLink></li>
           
        </ul>
      <button className='hidden md:block bg-blue-400 rounded-2xl px-3'>Book Now</button>

              <ul
          className={`
            md:hidden
            fixed top-20 right-0 h-full w-full bg-black text-white p-10
            flex flex-col gap-10 items-center text-[20px] font-semibold
            opacity-85 transform transition-transform duration-300 ease-in-out
            ${menuOpen ? 'translate-x-0' : 'translate-x-full'}
            z-50
          `}
        >
            <li><HashLink smooth to="/#services">Services</HashLink></li>
            <li><HashLink smooth to="/#booking">Booking</HashLink></li>
            <li><HashLink smooth to="/#testimonials">Testimonials</HashLink></li>
            <li><HashLink smooth to="/#contact">Contact</HashLink></li>
      <button className='bg-blue-400 rounded-2xl px-3'>Book Now</button>
        </ul>
        
      </nav>
    </>
  )
}

export default Header
