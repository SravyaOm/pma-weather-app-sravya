// src/components/Forecast.js
import React from 'react';

function Forecast({ data }) {
  if (!data) return null;

  // Get forecast for the next 5 days, one entry per day at noon
  const dailyForecasts = data.list.filter(reading => 
    reading.dt_txt.includes("12:00:00")
  );

  return (
    <div className="forecast">
      <h3>5-Day Forecast</h3>
      <div className="forecast-grid">
        {dailyForecasts.map(day => (
          <div key={day.dt} className="forecast-day">
            <p>{new Date(day.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' })}</p>
            <img 
              src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`} 
              alt={day.weather[0].description} 
            />
            <p>{Math.round(day.main.temp)}°C</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Forecast;