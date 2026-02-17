import { useState, useEffect, useRef } from 'react';
import './Timer.css';

function Timer() {
    const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
    const [isRunning, setIsRunning] = useState(false);
    const [sessions, setSessions] = useState(() => {
        const saved = localStorage.getItem('focusSessions');
        return saved ? parseInt(saved) : 0;
    });
    const intervalRef = useRef(null);

    useEffect(() => {
        if (isRunning && timeLeft > 0) {
            intervalRef.current = setInterval(() => {
                setTimeLeft(prev => {
                    if (prev <= 1) {
                        setIsRunning(false);
                        const newSessions = sessions + 1;
                        setSessions(newSessions);
                        localStorage.setItem('focusSessions', newSessions.toString());
                        // Play completion sound or notification here
                        return 25 * 60;
                    }
                    return prev - 1;
                });
            }, 1000);
        } else {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isRunning, timeLeft, sessions]);

    const toggleTimer = () => {
        setIsRunning(!isRunning);
    };

    const resetTimer = () => {
        setIsRunning(false);
        setTimeLeft(25 * 60);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const progress = ((25 * 60 - timeLeft) / (25 * 60)) * 100;

    return (
        <div className="timer-card card">
            <div className="card-header">
                <h3 className="card-title">🍅 Pomodoro Timer</h3>
                <span className="badge badge-primary">{sessions} Sessions</span>
            </div>

            <div className="timer-display">
                <svg className="timer-circle" viewBox="0 0 200 200">
                    <circle
                        className="timer-circle-bg"
                        cx="100"
                        cy="100"
                        r="90"
                    />
                    <circle
                        className="timer-circle-progress"
                        cx="100"
                        cy="100"
                        r="90"
                        style={{
                            strokeDasharray: `${2 * Math.PI * 90}`,
                            strokeDashoffset: `${2 * Math.PI * 90 * (1 - progress / 100)}`
                        }}
                    />
                </svg>
                <div className="timer-time">
                    {formatTime(timeLeft)}
                </div>
            </div>

            <div className="timer-controls">
                <button
                    className={`btn ${isRunning ? 'btn-accent' : 'btn-primary'}`}
                    onClick={toggleTimer}
                >
                    {isRunning ? '⏸ Pause' : '▶ Start'}
                </button>
                <button
                    className="btn btn-outline"
                    onClick={resetTimer}
                >
                    🔄 Reset
                </button>
            </div>

            <div className="timer-info">
                <p className="timer-tip">
                    💡 Focus for 25 minutes, then take a 5-minute break
                </p>
            </div>
        </div>
    );
}

export default Timer;
