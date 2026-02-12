import React from 'react'
import { useState, useEffect } from 'react'

const Stopwatch = () => {
    // const [second, setSecond] = useState(0);
    // const [minutes, setMinutes] = useState(0);
    // const [hours, setHours] = useState(0);
    const [isActive, setIsActive] = useState(false);
    const [time, setTime] = useState(0);
    const [laps, setLaps] = useState([]);

    const handleLap = () => {
        setLaps(prevLaps => [...prevLaps, time]);
    };

    // useEffect(() => {
    //     let interval = null;
    //     if (isActive) {
    //         interval = setInterval(() => {
    //             setSecond(prevSecond => {
    //                 if (prevSecond === 59) {
    //                     setMinutes(prevMinutes => {
    //                         if (prevMinutes === 59) {
    //                             setHours(prevHours => prevHours + 1);
    //                             return 0;
    //                         }
    //                         return prevMinutes + 1;
    //                     });
    //                     return 0;
    //                 }
    //                 return prevSecond + 1;
    //             });
    //         }, 1000);
    //     } else if (interval) {
    //         clearInterval(interval);
    //     }
    //     return () => clearInterval(interval);
    // }, [isActive]);

    useEffect(() => {
        if (!isActive) return;
        const interval = setInterval(() => {
            setTime(prevTime => prevTime + 1000);
        }, 1000);
        return () => clearInterval(interval);
    }, [isActive]);

    const formatTime = (time) => {
      return time.toString().padStart(2, '0');
    };

    const second = formatTime(Math.floor((time / 1000) % 60));
    const minutes = formatTime(Math.floor((time / 1000 / 60) % 60));
    const hours = formatTime(Math.floor((time / (1000 * 60 * 60)) % 24));

    const handleStart = () => setIsActive(true);
    const handleStop = () => setIsActive(false);
    const handleReset = () => {
        // setSecond(0);
        // setMinutes(0);
        // setHours(0);
        setTime(0);
        setLaps([]);
        setIsActive(false);
    };
    return (
    <div>
        <p>{hours}:{minutes}:{second}</p>
        <button onClick={handleStart}>Start</button>
        <button onClick={handleStop}>Stop</button>
        <button onClick={handleLap}>Lap</button>
        <button onClick={handleReset}>Reset</button>

        <h2>Laps</h2>
        <ul>
            {laps.map((lap, index) => (
                <li key={index}>
                    {formatTime(Math.floor((lap / (1000 * 60 * 60)) % 24))}:
                    {formatTime(Math.floor((lap / 1000 / 60) % 60))}:
                    {formatTime(Math.floor((lap / 1000) % 60))}
                </li>
            ))}
        </ul>
    </div>
    )
}

export default Stopwatch
