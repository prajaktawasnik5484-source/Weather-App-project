const apiKey = "b54f09ea8d9ca6fb77f277e50d2d0a54";

async function getWeather() {

    const city = document.getElementById("city").value;

    if(city===""){
        alert("Please enter city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(url);
        const data = await response.json();

        if(data.cod=="404"){
            document.getElementById("weather").innerHTML="<h3>City not found</h3>";
            return;
        }

        const icon = data.weather[0].icon;

        document.getElementById("weather").innerHTML=`
        <h2>${data.name}</h2>
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Weather Icon">
        <h3>${data.main.temp} °C</h3>
        <p>${data.weather[0].main}</p>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Wind: ${data.wind.speed} m/s</p>
        `;

    }catch(error){
        console.log(error);
    }
}