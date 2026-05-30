'use client'

import  { useState } from 'react'
import { Container } from '../container';
import Image from 'next/image';
import { motion, useMotionValueEvent, useScroll } from "motion/react"
import Link from 'next/link';


function Navbar() {
    const [hoveredItem, setHoveredItem] = useState<number | null>(null);
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState<boolean>(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
       if (latest > 20) {
           setScrolled(true);
       } else {
           setScrolled  (false);
       }
    });

    const navItems = [{
        title: "Home",
        href: "/"
    }, {
        title: "About",
        href: "/about"
    }, {
        title: "Projects",
        href: "/projects"
    }, {
        title: "Contact",
        href: "/contact"
    }];
  return (
    <Container>
 
        <motion.div
        
  animate={{
    width: scrolled ? "500px" : "1000px",
    y: scrolled ? 10 : 0,
    boxShadow: scrolled ? "var(--shadow-accents)" : "none",
  }}
  transition={{
    duration: 0.3,
    ease: "easeInOut",
  }}

  className="fixed  inset-x-0 top-0 z-50 mx-auto flex max-w-4xl items-center justify-between rounded-full  py-2 dark:bg-neutral-900"
        >
            <Image
              src="/anupam.jpeg"
              alt="Logo"
              width={60}
              height={60}
              className=' rounded-full'
            />

            <ul className="flex space-x-4">
              {navItems.map((item, idx) => (
               <Link key={item.title}
                href={item.href} 
                onMouseEnter={() => setHoveredItem(idx)}
                onMouseLeave={() => setHoveredItem(null)}
                className="text-primary relative px-2 py-1 text-sm ">
               {
                hoveredItem == idx &&(
                    <motion.span
                        layoutId="hovered-span"
                        className="absolute rounded-md inset-0 bottom-0  h-full w-full bg-neutral-200 dark:bg-neutral-100"
                    />
                )
               }
            <span className=' relative z-10 ' >    {item.title}</span>
               </Link>
              ))}
            </ul>
        </motion.div>
  
    </Container>
  )
}

export default Navbar;