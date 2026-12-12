'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import styles from './problemlink.module.css'

export const ProblemLink = ({num, tier}) => {

    const pathname = usePathname()
    const href = pathname + '/' + num

    return (
        <div className={styles.problem}>
            <Link href={href} data-problem-id={num} data-tier={tier}></Link>
        </div>
    )

}
