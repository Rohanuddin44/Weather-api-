const input = document.getElementById("input")
const btn = document.getElementById("btn")
const sec_div=document.getElementById("sec_div")
const city_Para =document.createElement("p")
const temp_Para = document.createElement("p")
const feel_like_Para = document.createElement("p")



function work(){
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${input.value}&appid=3134e65822ab3c1d80eef4333710c9a3&units=metric`)
    .then(response => response.json())
    .then((data) => {
        console.log(data)
        city_Para.textContent=`${input.value.toUpperCase()}`
        temp_Para.textContent=`Temperature:${data.main.temp}C`
        feel_like_Para.textContent=`Feel_like:${data.main.temp}C`
        sec_div.append(city_Para,temp_Para,feel_like_Para)
        input.value=""
    })
    
    
    
}
