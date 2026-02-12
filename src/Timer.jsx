import React from 'react'
import { useState, useEffect } from 'react'

const Timer = () => {
    const [second, setSecond] = useState(0);
    const [minutes, setMinutes] = useState(0);
    const [hours, setHours] = useState(0);

    const deadline = new Date("December 31, 2026 23:59:59").getTime();
    const getTime = () => {
        const now = new Date().getTime();
        const t = deadline - now;
        const seconds = Math.floor((t / 1000) % 60);
        const minutes = Math.floor((t / 1000 / 60) % 60);
        const hours = Math.floor((t / (1000 * 60 * 60)) % 24);

        setSecond(seconds);
        setMinutes(minutes);
        setHours(hours);
  }

    useEffect(() => {
        const interval = setInterval(() => getTime(), 1000);
        return () => clearInterval(interval);
    }, [])
  
  return (
    <div>
        <h1>Timer</h1>
        <p>{hours}:{minutes}:{second}</p>


    </div>
  )
}

export default Timer
