import "./WeatherMeter.css";

const SEGMENTS = 10;

// Blue -> Green -> Yellow -> Red from left (min) to right (max)
const getSegmentColor = (index) => {
  const position = index / SEGMENTS;
  if (position < 0.25) return "cold";
  if (position < 0.5) return "cool";
  if (position < 0.75) return "warm";
  return "hot";
};

// temp, min and max come from the parent (WeatherView), in °C
function WeatherMeter({ temp, min, max }) {
  // where the current temp sits between min and max (0 to 1); avoid dividing by 0
  const ratio = max > min ? (temp - min) / (max - min) : 0.5;
  const filled = Math.round(Math.max(0, Math.min(1, ratio)) * SEGMENTS);

  return (
    <div className="meterContainer">
      <div className="meterHeader">{Math.round(temp)}°C</div>

      {/* Pixelated Meter Bar */}
      <div className="meterWrapper">
        {Array.from({ length: SEGMENTS }).map((_, index) => (
          <div
            key={index}
            className={
              index < filled
                ? `segment active ${getSegmentColor(index)}`
                : "segment"
            }
          />
        ))}
      </div>

      {/* Min / Max Labels */}
      <div className="meterLabels">
        <span>MIN {Math.round(min)}°C</span>
        <span>MAX {Math.round(max)}°C</span>
      </div>
    </div>
  );
}

export default WeatherMeter;
