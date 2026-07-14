// let url =`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`


async function getweather(city){
try{
  let apikey=`b92e57938eaebc6ded1fcf3a2f5b4bc3`;
  let raw=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`)
   
  if(!raw.ok){
    throw new Error("city not found")
  }

  let data=await raw.json();
  console.log(data.main.temp);
}
catch(err){
  console.log(err.message);
}
}
getweather('London');