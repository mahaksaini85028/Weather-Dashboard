
const apiKey = "07ae226b43b79185d5507b7fc701e89a";
// ==========================
// OpenWeather API Key
// ==========================
// HTML Elements
// ==========================
const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");

const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const weatherCondition = document.getElementById("weather-condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const feelsLike = document.getElementById("feels-like");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");
const weatherIcon = document.getElementById("weather-icon");
const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");
const date = document.getElementById("date");
const themeBtn = document.getElementById("theme-btn");

// ==========================
// Get Weather Function
// ==========================
async function getWeather(city) {

    try {

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        const response = await fetch(url);

        const data = await response.json();

        if (data.cod != 200) {
            alert("City not found!");
            return;
        }

        cityName.innerText = data.name;

        temperature.innerText = `${Math.round(data.main.temp)}°C`;

        weatherCondition.innerText = data.weather[0].main;

        humidity.innerText = `${data.main.humidity}%`;

        wind.innerText = `${data.wind.speed} km/h`;

        feelsLike.innerText = `${Math.round(data.main.feels_like)}°C`;

        pressure.innerText = `${data.main.pressure} hPa`;

        visibility.innerText = `${data.visibility / 1000} km`;

        weatherIcon.src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
// Sunrise
const sunriseTime = new Date(data.sys.sunrise * 1000);

sunrise.innerText = sunriseTime.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit"
});

// Sunset
const sunsetTime = new Date(data.sys.sunset * 1000);

sunset.innerText = sunsetTime.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit"
});

// Current Date & Time
const now = new Date();

date.innerText = now.toLocaleString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
});
    }

    catch (error) {

        alert("Something went wrong!");

        console.log(error);

    }

}


// ==========================
// Search Button
// ==========================
searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (city === "") {

        alert("Please enter a city name.");

        return;

    }

    getWeather(city);

});

// ==========================
// Enter Key Support
// ==========================
cityInput.addEventListener("keypress", (event) => {

    if (event.key === "Enter") {

        searchBtn.click();

    }
});
// ==========================
// DARK MODE
// ==========================
    themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if 
    (document.body.classList.contains("dark")) {
        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }

});
