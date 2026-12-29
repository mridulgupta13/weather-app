# weather-app
🌤️ Weather Now – Weather Dashboard

A responsive weather dashboard built using React.js and WeatherAPI that allows users to search for any city and view its current weather conditions.

✨ Features
🔍 Search weather by city name.
🌡️ Display current temperature in Celsius.
☀️ Show weather conditions and weather icons.
💧 Display humidity and precipitation.
🌬️ Show wind speed.
🌡️ Display feels-like temperature.
⚡ Fetch real-time weather data using WeatherAPI.
📱 Responsive user interface.
🛠️ Technologies Used
React.js
JavaScript
CSS3
CSS Modules
WeatherAPI
Vite
📂 Project Structure
text
src/
├── components/
│   ├── SearchBar.jsx
│   ├── SearchBar.module.css
│   ├── CurrentWeather.jsx
│   ├── CurrentWeather.module.css
│   ├── WeatherDetails.jsx
│   ├── WeatherDetails.module.css
│   └── WeatherAPI.jsx
│
├── App.jsx
├── App.css
├── index.css
└── main.jsx

.env
.gitignore
package.json

🚀 Getting Started
1. Clone the repository
bash
git clone https://github.com/mridulgupta13/weather-app.git

2. Navigate to the project directory
bash
cd weather-app

3. Install dependencies
bash
npm install

4. Configure API Key

Create a .env file in the project root:

env
VITE_WEATHER_API_KEY=your_api_key_here


Get your API key from WeatherAPI.

5. Start the development server
bash
npm run dev


Open the local URL provided by Vite in your browser.

📡 API Used

This project uses WeatherAPI to retrieve current weather information.

📚 What I Learned
Building reusable React components.
Managing state with useState.
Passing data between components using props.
Handling API requests using async/await and fetch().
Handling errors using try/catch.
Using environment variables in Vite.
Styling components using CSS Modules.
👨‍💻 Author

Mridul Gupta

GitHub: @mridulgupta13

⭐ If you like this project, consider giving it a star!
