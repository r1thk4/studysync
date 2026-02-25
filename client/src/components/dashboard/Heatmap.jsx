import React from 'react';
import CalendarHeatmap from "react-calendar-heatmap";
import 'react-calendar-heatmap/dist/styles.css';
import { Tooltip } from 'react-tooltip';

const Heatmap = () => {
        
    function shiftDate(date, numDays) {
        const newDate = new Date(date);
        newDate.setDate(newDate.getDate() + numDays);
        return newDate;
    }

    function getRange(count) {
        return Array.from({ length: count }, (_, i) => i);
    }

    function getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    const today = new Date();
    // (Optional) If you wanted exact start/end logic, these variables are here:
    // const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
    // const monthEnd = new Date(today.getFullYear(), today.getMonth()+1, 0);

    const totalHours = 47;
    const avgDaily = "02 hrs 07 mins";

    // Create 200 days of random data
    const values = getRange(200).map(index => {
        return {
            date: shiftDate(today, -index),
            count: getRandomInt(0, 4), // Changed min to 0 to simulate empty days
        };
    });

    return (
        <div className="card-glass p-4 h-full flex flex-col animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <h3 className="widget-title text-foreground text-base mb-3">Productivity</h3>

            <div className="grid grid-cols-2 gap-3 mb-3">
                <div className="bg-muted/50 rounded-lg text-center p-2">
                    <p className="font-heading text-lg text-foreground">{totalHours}</p>
                    <p className="text-[10px] text-muted-foreground">This Month</p>
                </div>
                <div className="bg-muted/50 rounded-lg text-center p-2">
                    <p className="font-heading text-lg text-foreground">{avgDaily}</p>
                    <p className="text-[10px] text-muted-foreground">Daily Avg</p>
                </div>
            </div>

            <div className="flex-1 flex">
                <div className="w-full max-w-full">
                    <div style={ {maxWidth: '350px'}}>
                    <CalendarHeatmap
                        startDate={shiftDate(today, -120)} // Showing last ~4 months looks better in small cards
                        endDate={today}
                        values={values}
                        classForValue={(value) => {
                            if (!value || value.count === 0) return "color-empty";
                            return `color-scale-${value.count}`;
                        }}
                        tooltipDataAttrs={(value) => {
                            // FIX: Handle date formatting and null values safely
                            const dateStr = value.date ? value.date.toISOString().slice(0, 10) : "";
                            const count = value.count ? value.count : 0;
                            return {
                                'data-tooltip-id': 'heatmap-tooltip',
                                'data-tooltip-content': `${dateStr}: ${count} hours`,
                            };
                        }}
                        showMonthLabels={true}
                        showWeekdayLabels={true}
                        gutterSize={2} // Adds spacing between squares
                    />
                    <Tooltip id="heatmap-tooltip" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Heatmap;