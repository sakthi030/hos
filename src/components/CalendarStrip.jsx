import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

const CalendarStrip = ({ selectedDate, onChange, onOpenPicker }) => {
  const [currentWeekStart, setCurrentWeekStart] = useState(new Date());

  const getDaysInWeek = (start) => {
    const days = [];
    const date = new Date(start);
    date.setDate(date.getDate() - date.getDay());
    for (let i = 0; i < 7; i++) {
      days.push(new Date(date));
      date.setDate(date.getDate() + 1);
    }
    return days;
  };

  const days = getDaysInWeek(currentWeekStart);

  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (date) => {
    return date.toDateString() === selectedDate.toDateString();
  };

  const nextWeek = () => {
    const next = new Date(currentWeekStart);
    next.setDate(next.getDate() + 7);
    setCurrentWeekStart(next);
  };

  const prevWeek = () => {
    const prev = new Date(currentWeekStart);
    prev.setDate(prev.getDate() - 7);
    setCurrentWeekStart(prev);
  };

  const goToToday = () => {
    const today = new Date();
    setCurrentWeekStart(new Date());
    onChange(today);
  };

  useEffect(() => {
    const focusWeekStart = new Date(selectedDate);
    focusWeekStart.setDate(focusWeekStart.getDate() - focusWeekStart.getDay());
    setCurrentWeekStart(focusWeekStart);
  }, [selectedDate]);

  return (
    <div className="calendar-strip glass">
      <div className="calendar-header">
        <div className="month-display" onClick={goToToday}>
          <h4>{currentWeekStart.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h4>
          {(!isToday(selectedDate)) && <span className="today-badge">Today</span>}
        </div>
        <div className="calendar-nav">
          <button onClick={onOpenPicker} className="calendar-nav-btn picker-btn" title="Open Calendar Picker">
            <Calendar size={14} />
          </button>
          <button onClick={prevWeek} className="calendar-nav-btn" title="Previous Week">
            <ChevronLeft size={16} />
          </button>
          <button onClick={nextWeek} className="calendar-nav-btn" title="Next Week">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
      <div className="days-scroll">
        {days.map((day, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onChange(day)}
            className={`day-card ${isSelected(day) ? 'active' : ''} ${isToday(day) ? 'is-today' : ''}`}
          >
            <span className="day-name">{day.toLocaleDateString('en-US', { weekday: 'short' }).charAt(0)}</span>
            <span className="day-number">{day.getDate()}</span>
            {isToday(day) && <div className="today-dot"></div>}
          </motion.div>
        ))}
      </div>

      <style jsx>{`
        .calendar-strip {
          padding: 18px;
          border-radius: 24px;
          margin-bottom: 24px;
          width: 100%;
          background: white;
          box-shadow: 0 4px 20px -5px rgba(0, 0, 0, 0.05);
          border: 1px solid var(--border-color);
          max-width: 500px;
        }

        .calendar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 18px;
          padding: 0 4px;
        }

        .month-display {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .month-display:hover {
          opacity: 0.8;
        }

        .month-display h4 {
          margin: 0;
          font-size: 16px;
          font-weight: 800;
          color: var(--text-main);
          letter-spacing: -0.5px;
        }

        .today-badge {
          font-size: 10px;
          font-weight: 800;
          background: var(--primary-light);
          color: var(--primary);
          padding: 4px 10px;
          border-radius: 8px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .calendar-nav {
          display: flex;
          gap: 8px;
          align-items: center;
        }

        .calendar-nav-btn {
          background: #f1f5f9;
          width: 34px;
          height: 34px;
          border-radius: 10px;
          color: #64748b;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #e2e8f0;
          cursor: pointer;
          transition: all 0.2s;
        }

        .calendar-nav-btn:hover {
          background: white;
          color: var(--primary);
          border-color: var(--primary);
          transform: translateY(-1px);
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
        }

        .calendar-nav-btn.picker-btn {
          background: var(--primary-light);
          color: var(--primary);
          border-color: transparent;
        }

        .days-scroll {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 6px; /* Slightly tighter gap */
          padding: 8px; /* Increased padding to prevent shadow clipping */
        }

        .day-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 10px 2px; /* Reduce horizontal padding */
          border-radius: 16px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          background: #f8fafc;
          border: 1px solid transparent;
          position: relative;
          min-width: 0; /* Allow shrinking */
        }

        .day-card:hover:not(.active) {
          background: white;
          border-color: var(--primary);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }

        .day-card.active {
          background: var(--primary);
          color: white;
          box-shadow: 0 10px 20px -5px rgba(16, 185, 129, 0.4);
          transform: scale(1.05);
          border-color: var(--primary);
          z-index: 2;
        }

        .day-name {
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-bottom: 4px;
          letter-spacing: 0.5px;
        }

        .day-number {
          font-size: 17px;
          font-weight: 800;
          color: var(--text-main);
        }

        .day-card.active .day-name,
        .day-card.active .day-number {
          color: white;
        }

        .day-card.is-today:not(.active) {
          border-color: var(--primary);
          background: white;
        }

        .day-card.is-today:not(.active) .day-number {
          color: var(--primary);
        }

        .today-dot {
          position: absolute;
          bottom: 6px;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: currentColor;
          opacity: 0.6;
        }
      `}</style>
    </div>
  );
};

export default CalendarStrip;
