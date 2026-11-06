import { useState, useEffect, useRef } from "react";
import "./WeatherView.css";

// External Libraries
import { SwitchTransition, CSSTransition } from "react-transition-group";

// Components
import Main from "./Main.js";
import WeatherMeter from "./WeatherMeter.js";
import WeatherCloud from "./WeatherCloud.js";
import WeatherSpeed from "./WeatherSpeed.js";

const zip = "92841";
const country = "US";
const APIkey = "7ac74addeba70331889ea0c6298e30c1";

function WeatherView() {
  const [loadingData, setLoadingData] = useState(true);
  const [error, setError] = useState(false);
  const [emptyData, setEmptyData] = useState(false);
  const [data, setData] = useState(false);

  // one ref/state with its own DOM
  const refs = {
    loading: useRef(null),
    error: useRef(null),
    empty: useRef(null),
    data: useRef(null),
  };

  useEffect(() => {
    // fetch() only rejects on network errors
    const getJSON = (url) =>
      fetch(url).then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      });

    // 1. ZIP -> coordinates
    getJSON(
      `https://api.openweathermap.org/geo/1.0/zip?zip=${zip},${country}&appid=${APIkey}`
    )
      // 2. coordinates -> current weather; units=metric returns Celsius and m/s
      .then((location) =>
        getJSON(
          `https://api.openweathermap.org/data/2.5/weather?lat=${location.lat}&lon=${location.lon}&units=metric&appid=${APIkey}`
        )
      )
      .then((actualData) => {
        console.log(actualData);
        setError(false);
        setEmptyData(!actualData || !actualData.main);
        setData(actualData);
      })
      .catch((err) => {
        console.log(err.message);
        setError(true);
      })
      .finally(() => setLoadingData(false));
  }, []); // empty dependency array: runs once, after the first render

  // only one state is shown at a time; the others are hidden
  let status = "data";
  if (loadingData) status = "loading";
  else if (error) status = "error";
  else if (emptyData) status = "empty";

  const nodeRef = refs[status];

  return (
    <Main
      content={
        <div className="weather">
          <h2>Current Weather</h2>
          <SwitchTransition mode="out-in">
            <CSSTransition
              key={status}
              nodeRef={nodeRef}
              timeout={1000}
              classNames="fade"
            >
              <div ref={nodeRef} className="weatherInfo">
                {status === "loading" && <p>Loading...</p>}
                {status === "error" && (
                  <p>Could not load the weather.</p>
                )}
                {status === "empty" && <p>No weather data available.</p>}
                {status === "data" && (
                  <>
                    Location: {data.name}
                    <br/>
                    <WeatherMeter
                      temp={data.main.temp}
                      min={data.main.temp_min}
                      max={data.main.temp_max}
                    />
                    <br />
                    Weather: {data.weather[0].description}
                    <br />
                    <WeatherCloud clouds={data.clouds.all} />
                    <br />
                    <WeatherSpeed speed={data.wind.speed} deg={data.wind.deg} />
                  </>
                )}
              </div>
            </CSSTransition>
          </SwitchTransition>
        </div>
      }
    />
  );
}

export default WeatherView;
