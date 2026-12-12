'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export const ActiveLink = ({ num, title }) => {
    const pathname = usePathname()
    const href = pathname + '/' + num

    return (
        <Link href={href} className={"mx-2 p-1 w-max inline-block"}>
            <div className={"flex flex-col justify-center leading-tight"}>
                <div className={"text-xs text-blue-500 font-thin"}>{num}</div>
                <div className={"text-blue-500"}>{title}</div>
            </div>
        </Link>
    )
}
