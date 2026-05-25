function updateClock(){

let now = new Date();

let hours = now.getHours();
let minutes = now.getMinutes();
let seconds = now.getSeconds();

let time = `${hours}:${minutes}:${seconds}`;

document.getElementById("clock").innerText=time;
let date = now.toDateString();

document.getElementById("date").innerText=date;
let greeting="";

if(hours<12){
greeting="Good Morning Jebin ☀️";
}

else if(hours<18){
greeting="Good Afternoon Jebin 🌤️";
}

else{
greeting="Good Evening Jebin 🌙";
}

document.getElementById("greeting").innerText=greeting;
async function getWeather(){

try{

const city="Chennai";

const apiKey="9cae78a2f716c3bd237aaff294cc414d";

const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

let response=await fetch(url);

let data=await response.json();

if(data.cod != 200){

document.getElementById("weather").innerHTML=
"Weather unavailable ⛅";

return;

}

document.getElementById("weather").innerHTML=`

<p>📍 ${data.name}</p>

<p>🌡️ ${data.main.temp}°C</p>

<p>☁️ ${data.weather[0].description}</p>

`;

}

catch(error){

document.getElementById("weather").innerHTML=
"Weather failed 😭";



}

getWeather();

}

getWeather();

}

setInterval(updateClock,1000);


updateClock();