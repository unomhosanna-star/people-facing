'use client'

import {useEffect, useState} from 'react'

/** "Good morning / afternoon / evening", in the visitor's own time. */
export function Greeting({className = ''}: {className?: string}) {
  const [text, setText] = useState('Welcome')
  useEffect(() => {
    const h = new Date().getHours()
    setText(h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening')
  }, [])
  return <p className={className}>{text}</p>
}
