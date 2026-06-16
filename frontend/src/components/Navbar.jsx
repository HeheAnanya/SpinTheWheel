import React from 'react'
import CardNav from '../../../spinthewheel_cardnav/src/components/CardNav';
import logo from "../assets/logo.png"


const Navbar = () => {
const navItems = [
  { label: 'Home',   href: '/' },
  { label: 'How it Works',  href: '/how_it_works' },
  { label: 'Who are we',  href: '/who_are_we' },
];
  return (
   <>
      <CardNav items={navItems} logo = {logo}/>
    </>
  )
}

export default Navbar
