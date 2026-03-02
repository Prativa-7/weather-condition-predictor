const apikey = "4864faa75df7830db5c971b8111d4181";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?uinits=metric&q=";

const searchbox = document.querySelector(".search input");
const searchbtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apikey}`);
    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    } else {
        var data = await response.json();

        let kelvin = data.main.temp;
        let temp_converter = (kelvin - 273.15).toFixed(2);
        console.log(temp_converter);

        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(temp_converter) + "°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + "km/hr";

        if (data.weather[0].main == "Clouds") {
            weatherIcon.src = "clouds.png";
        } else if (data.weather[0].main == "Clear") {
            weatherIcon.src = "sunny.png";
        } else if (data.weather[0].main == "Rain") {
            weatherIcon.src = "rainy.png";
        } else if (data.weather[0].main == "Drizzle") {
            weatherIcon.src = "Drizzle";
        } else if (data.weather[0] == "Mist") {
            weatherIcon.src = "snow.png";
        }
        document.querySelector(".weather").style.display = "block";
    }

}

searchbtn.addEventListener("click", () => {
    checkWeather(searchbox.value);
})
checkWeather();