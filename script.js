let input = document.getElementById("cityname");
let btn = document.getElementById("btn");
let weatherdiv = document.getElementById("weather-details");
const API_KEY = "49a95d76396392ba05fb40ff2bb5c17b";

input.addEventListener("keydown", (e) => {
    if(e.key === "Enter"){
        btn.click();
    }
});

 async function weather(cityname){

        try{
          
            let res = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${API_KEY}&units=metric`
            );

            let data = await res.json();
            console.log(data);

            if(data.cod != 200){
                weatherdiv.innerHTML =
                `<p>City not found</p>`;
                return;
            }
           
           
            let icon = data.weather[0].icon;
            weatherdiv.innerHTML = `
                <div class="weather-card">
                    
                    <h2>${data.name}, ${data.sys.country}</h2>
                 <img
            src="https://openweathermap.org/img/wn/${icon}@2x.png"
            alt="weather icon"
            class="weather-icon"
        >
                    
                    <p class="temp"> ${data.main.temp} &deg;C</p>

                    <p class="condition">${data.weather[0].description}</p>
                    <hr>
                    <div>
                        <div class="additional-details">
                            <div class="humidity">
                                <p class="proname">Humidity</p>
                                 <p>${data.main.humidity}%</p>
                            </div>
                            <div class="speed">
                                <p class="proname">Wind Speed</p>
                                 <p>${data.wind.speed} m/s</p>
                            </div>
                        </div>
                    </div>
                </div>
            `;

        }
        catch(error){
            console.log(error);

            weatherdiv.innerHTML =
            `<p>Something went wrong</p>`;
        }

    }


btn.addEventListener("click", function(){

    let cityname = input.value.trim();

    if(cityname === ""){
        alert("Please enter a city name");
        return;
    }

    weather(cityname);

    input.value = "";

});