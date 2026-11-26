import { Suspense } from "react";
import { getWeather } from "./lib/weather";

type Obj = {
  searchParams : Promise<{[key:string]:string}> 
}

async function Weather({searchParams}:Obj) {
  const { city } = await searchParams;
  const weather = await getWeather( city ||'London');
  console.log("city",city)

  return <div className="text-center">
    <h1 className="text-3xl font-bold text-red-600">Weather Dashboard</h1>

    <form action="">
      <input type="text" name="city"placeholder="Enter place" />
    <button type="submit">Search</button>
    </form>

    <p>{weather.location.name}</p>
    <p>{weather.location.country}</p>
    <p>{weather.current.temp_c}</p>
  </div>
}

export default function App({searchParams}:Obj) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Weather searchParams={searchParams}/>
    </Suspense>
  )
}