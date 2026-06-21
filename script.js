async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const apiKey = "9b4bee6e33260f8f35306cbb2fbced6c"; 
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  const weatherDisplay = document.getElementById("weatherDisplay");
  weatherDisplay.innerHTML = `<p>Loading...</p>`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod === 200) {
      weatherDisplay.innerHTML = `
        <h2>Weather in ${data.name}</h2>
        <h1>${data.main.temp}°C</h1>
        <p>
          <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="Icon">
          ${data.weather[0].description}
        </p>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Wind: ${data.wind.speed} km/h</p>
      `;
    } else {
      weatherDisplay.innerHTML = `<p>City not found 😢</p>`;
    }
  } catch (error) {
    weatherDisplay.innerHTML = `<p>Error fetching data</p>`;
  }
}
