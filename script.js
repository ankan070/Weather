const apiid = "e928c2e3b838f6e5976f6ac05a1401de";
const apiURL ="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const forecastURL = "https://api.openweathermap.org/data/2.5/forecast?units=metric&q=";

const searchbox = document.querySelector(".search input");
const search = document.querySelector(".search button");
const weathericn = document.querySelector(".weather-icon");

search.addEventListener("click", () => {
  const city = searchbox.value.trim();
  if (!city) return;
  checkweather(city);
  checkForecast(city);
});

// Press Enter to search
searchbox.addEventListener("keypress", (e) => {
  if (e.key === "Enter") search.click();
});

async function checkweather(city) {
  const response = await fetch(apiURL + city + `&appid=${apiid}`);

  const searchCitySection = document.querySelector(".search-city");
  const weatherSection = document.querySelector(".weather");
  const errorSection = document.querySelector(".not-found");

  if (response.status == 404) {
    errorSection.classList.remove("hidden");
    weatherSection.classList.add("hidden");
    searchCitySection.classList.add("hidden");
    document.querySelector(".forecast").classList.add("hidden");
  } else {
    const data = await response.json();

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML =
      Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/hr";

    const weatherMain = data.weather[0].main.toLowerCase();
    if (weatherMain.includes("cloud")) weathericn.src = "images/clouds.png";
    else if (weatherMain.includes("rain")) weathericn.src = "images/rain.png";
    else if (weatherMain.includes("clear")) weathericn.src = "images/clear.png";
    else if (weatherMain.includes("drizzle"))
      weathericn.src = "images/drizzle.png";
    else if (weatherMain.includes("mist")) weathericn.src = "images/mist.png";

    weatherSection.classList.remove("hidden");
    errorSection.classList.add("hidden");
    searchCitySection.classList.add("hidden");
  }
}

async function checkForecast(city) {
  const response = await fetch(forecastURL + city + `&appid=${apiid}`);
  const forecastContainer = document.querySelector(".forecast");

  if (response.status == 404) {
    forecastContainer.classList.add("hidden");
    return;
  }

  const data = await response.json();
  forecastContainer.innerHTML = "";

  const dailyData = data.list.filter((item) =>
    item.dt_txt.includes("12:00:00")
  );

  dailyData.slice(0, 5).forEach((day) => {
    const dateObj = new Date(day.dt_txt);
    const dayName = dateObj.toLocaleDateString(undefined, { weekday: "short" });

    const temp = Math.round(day.main.temp) + "°C";
    const weather = day.weather[0].main.toLowerCase();

    let iconSrc = "images/clear.png";
    if (weather.includes("cloud")) iconSrc = "images/clouds.png";
    else if (weather.includes("rain")) iconSrc = "images/rain.png";
    else if (weather.includes("drizzle")) iconSrc = "images/drizzle.png";
    else if (weather.includes("mist")) iconSrc = "images/mist.png";

    const card = `
      <div class="forecast-day">
        <p>${dayName}</p>
        <img src="${iconSrc}" alt="${day.weather[0].description}">
        <p>${temp}</p>
      </div>
    `;
    forecastContainer.innerHTML += card;
  });

  forecastContainer.classList.remove("hidden");
}
