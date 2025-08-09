import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex h-8 items-center justify-center p-8 bg-pink-700'>
      <ul className='gap-4 flex h-4 items-center justify-center p-8 bg-pink-700'>
        <Link href="/">
          <li>Home</li>
        </Link>
        <Link href="/about">
          <li>About</li>
        </Link>
        <Link href='/contact'>
          <li>Contact Us</li>
        </Link>
        <Link href='/shorten'>
          <li>Shorten URL</li>
        </Link>
      </ul>
    </nav>
  )
}

export default Navbar
