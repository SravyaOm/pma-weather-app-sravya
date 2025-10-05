// src/components/CurrentWeather.js
import React from 'react';

function CurrentWeather({ data, onSave }) {
  if (!data) return null;

  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  return (
    <div className="current-weather">
      <h2>{data.name}, {data.sys.country}</h2>
      <img src={iconUrl} alt={data.weather[0].description} />
      <p className="temp">{Math.round(data.main.temp)}°C</p>
      <p className="desc">{data.weather[0].description}</p>
      <p>Feels like: {Math.round(data.main.feels_like)}°C</p>
      
      {/* --- CHANGE: Added Humidity and Wind Speed --- */}
      <p>Humidity: {data.main.humidity}%</p>
      <p>Wind: {data.wind.speed} m/s</p>
      
      <button onClick={onSave} className="save-btn">Save This Search</button>
    </div>
  );
}

export default CurrentWeather;