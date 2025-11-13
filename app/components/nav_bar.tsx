import Link from 'next/link'
import React from 'react'

const NavBar = () => {
    return (
        <div className='px-3 py-1 h-full flex items-center'>
            <Link href={"/"}>{"<"}POP</Link >
        </div>
    )
}

export default NavBar