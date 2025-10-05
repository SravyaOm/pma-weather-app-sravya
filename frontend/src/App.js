// src/App.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';

// Define your backend API URL
const API_URL = 'http://localhost:5001/api';

function App() {
  const [location, setLocation] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState('');
  const [savedSearches, setSavedSearches] = useState([]);
  
  // --- CHANGE 1: Add isLoading state ---
  const [isLoading, setIsLoading] = useState(false);

  // --- CHANGE 2: This useEffect runs ONCE when the app loads ---
  // It checks localStorage for a previously saved location
  useEffect(() => {
    const lastLocation = localStorage.getItem('lastLocation');
    if (lastLocation) {
      setLocation(lastLocation); // Set it in the search bar
      fetchWeatherData(lastLocation); // Automatically fetch weather
    }
    // We are not fetching saved searches here anymore to avoid a double-load
  }, []); // The empty array [] means this runs only once on app load

  // This useEffect now ONLY fetches saved searches
  useEffect(() => {
    fetchSavedSearches();
  }, []);
  
  const showInfo = () => {
    const description = "Product Manager Accelerator is a 4-month program designed to help you land your first PM job. Our program consists of real-world experience, mentorship, and career support.";
    alert(description);
  };

  const fetchWeatherData = async (searchLocation) => {
    setIsLoading(true); // Start loading
    setError('');
    setWeatherData(null);
    try {
      const response = await axios.get(`${API_URL}/weather/${searchLocation}`);
      setWeatherData(response.data);
      // --- CHANGE 3: Save the successful search to localStorage ---
      localStorage.setItem('lastLocation', response.data.current.name);
    } catch (err) {
      setError('Could not find location. Please try again.');
      console.error(err);
    }
    setIsLoading(false); // Stop loading
  };
  
  const fetchSavedSearches = async () => {
    try {
      const response = await axios.get(`${API_URL}/searches`);
      setSavedSearches(response.data);
    } catch (err) {
      console.error("Could not fetch saved searches", err);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (location) {
      fetchWeatherData(location);
    }
  };
  
  const handleSaveSearch = async () => {
    if (weatherData && weatherData.current) {
        try {
            await axios.post(`${API_URL}/searches`, {
                location: weatherData.current.name,
                temperature: weatherData.current.main.temp,
                description: weatherData.current.weather[0].description
            });
            fetchSavedSearches(); // Refresh the list
        } catch (err) {
            console.error("Could not save the search", err);
        }
    }
  };

  const handleDeleteSearch = async (id) => {
    try {
        await axios.delete(`${API_URL}/searches/${id}`);
        fetchSavedSearches(); // Refresh the list
    } catch (err) {
        console.error("Could not delete the search", err);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Weather App</h1>
        <p className="author-name">by Sravya</p>
        <button onClick={showInfo} className="info-btn">Info</button>
        
        <form onSubmit={handleSearch}>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Enter City or Zip Code"
          />
          <button type="submit" disabled={isLoading}>{isLoading ? 'Searching...' : 'Search'}</button>
        </form>

        {error && <p className="error">{error}</p>}
        
        {/* --- CHANGE 4: Show a loading message --- */}
        {isLoading && <p>Loading weather...</p>}

        {!isLoading && weatherData && (
          <div className="weather-container">
            <CurrentWeather data={weatherData.current} onSave={handleSaveSearch} />
            <Forecast data={weatherData.forecast} />
          </div>
        )}
        
        <div className="saved-searches">
            <h2>Saved Searches</h2>
            {savedSearches.length > 0 ? (
                <ul>
                    {savedSearches.map(search => (
                        <li key={search._id}>
                            {search.location} - {Math.round(search.temperature)}°C, {search.description}
                            <button onClick={() => handleDeleteSearch(search._id)} className="delete-btn">X</button>
                        </li>
                    ))}
                </ul>
            ) : <p>No saved searches yet.</p>}
        </div>
      </header>
    </div>
  );
}

export default App;