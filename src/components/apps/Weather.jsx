import { motion } from 'framer-motion'
import './AppWindow.css'

function Weather({ onClose }) {
  // Mock weather data
  const weather = {
    temp: 22,
    condition: 'Partly Cloudy',
    location: 'Mountain View',
    humidity: 65,
    wind: 12,
    forecast: [
      { day: 'Mon', temp: 23, icon: '🌤️' },
      { day: 'Tue', temp: 21, icon: '☁️' },
      { day: 'Wed', temp: 24, icon: '☀️' },
      { day: 'Thu', temp: 20, icon: '🌧️' },
      { day: 'Fri', temp: 22, icon: '🌤️' }
    ]
  }

  return (
    <motion.div
      className="app-window"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      transition={{ type: 'spring', damping: 25 }}
    >
      <div className="app-window-inner glass-strong">
        <div className="app-header">
          <div className="app-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
            </svg>
            <span>Weather</span>
          </div>
          <button className="close-btn" onClick={onClose}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="weather-body">
          <div className="weather-current">
            <div className="weather-location">{weather.location}</div>
            <div className="weather-temp">{weather.temp}°</div>
            <div className="weather-condition">{weather.condition}</div>

            <div className="weather-details">
              <div className="weather-detail glass">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                </svg>
                <div>
                  <div className="detail-label">Humidity</div>
                  <div className="detail-value">{weather.humidity}%</div>
                </div>
              </div>
              <div className="weather-detail glass">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
                </svg>
                <div>
                  <div className="detail-label">Wind</div>
                  <div className="detail-value">{weather.wind} km/h</div>
                </div>
              </div>
            </div>
          </div>

          <div className="weather-forecast">
            <div className="forecast-title">5-Day Forecast</div>
            <div className="forecast-grid">
              {weather.forecast.map((day, idx) => (
                <div key={idx} className="forecast-day glass">
                  <div className="forecast-day-name">{day.day}</div>
                  <div className="forecast-icon">{day.icon}</div>
                  <div className="forecast-temp">{day.temp}°</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Weather
