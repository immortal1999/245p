import "./WeatherSpeed.css";

// cell values -> CSS class (colors live in WeatherSpeed.css)
const PIXEL_CLASSES = [
  "empty",          // 0
  "branchDark",     // 1
  "branchLight",    // 2
  "leaves",         // 3
  "string",         // 4
  "bellOutline",    // 5
  "bellGlass",      // 6
  "bellHighlight",  // 7
  "patternPink",    // 8
  "patternYellow",  // 9
  "paperOutline",   // 10
  "paperBody",      // 11
  "paperCircle",    // 12
  "leavesLight",    // 13
];

// 24x8 Branch Grid (string hangs from column 9)
const BRANCH_GRID = [
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,13,3,0,0],
  [0,0,0,13,3,0,0,0,0,0,0,0,0,0,0,0,0,0,13,3,3,3,3,0],
  [2,2,2,3,3,2,0,0,0,0,0,0,0,0,0,0,2,2,2,2,2,2,2,2],
  [1,2,2,2,2,2,2,2,0,0,0,0,0,0,2,2,2,2,1,1,1,1,1,1],
  [0,1,1,1,1,2,2,2,2,2,2,2,2,2,2,1,1,1,0,0,0,0,0,0],
  [0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,3,13,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,4,0,0,0,0,3,3,13,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,4,0,0,0,0,0,3,0,0,0,0,0,0,0,0],
];

// 13x26 Chime Grid (String, Glass Bell, Paper Strip); string is column 6
const CHIME_GRID = [
  [0,0,0,0,0,0,4,0,0,0,0,0,0],
  [0,0,0,0,0,0,4,0,0,0,0,0,0],
  [0,0,0,0,0,0,4,0,0,0,0,0,0],
  [0,0,0,0,5,5,5,5,5,0,0,0,0],
  [0,0,5,5,7,7,7,6,6,5,5,0,0],
  [0,5,7,7,7,6,6,6,7,6,6,5,0],
  [5,6,7,6,6,6,6,6,6,7,6,6,5],
  [5,6,8,9,6,6,6,6,6,6,7,6,5],
  [5,6,9,8,8,6,6,6,6,6,6,6,5],
  [5,6,6,9,6,6,6,6,6,6,6,6,5],
  [0,5,5,5,5,5,5,5,5,5,5,5,0],
  [0,0,0,0,0,0,4,0,0,0,0,0,0],
  [0,0,0,0,0,0,4,0,0,0,0,0,0],
  [0,0,0,0,10,10,10,10,10,0,0,0,0],
  [0,0,0,0,10,11,11,11,10,0,0,0,0],
  [0,0,0,0,10,11,12,11,10,0,0,0,0],
  [0,0,0,0,10,11,11,11,10,0,0,0,0],
  [0,0,0,0,10,11,11,12,10,0,0,0,0],
  [0,0,0,0,10,11,11,11,10,0,0,0,0],
  [0,0,0,0,10,12,11,11,10,0,0,0,0],
  [0,0,0,0,10,11,11,11,10,0,0,0,0],
  [0,0,0,0,10,11,12,11,10,0,0,0,0],
  [0,0,0,0,0,10,11,11,11,10,0,0,0],
  [0,0,0,0,0,10,11,11,12,10,0,0,0],
  [0,0,0,0,0,0,10,11,11,11,10,0,0],
  [0,0,0,0,0,0,10,10,10,10,10,0,0],
];

// wind classification
const getWindStatus = (speed) => {
  if (speed <= 1.5) return "CALM";
  if (speed <= 5.4) return "GENTLE BREEZE";
  if (speed <= 10.7) return "MODERATE BREEZE";
  if (speed <= 17.1) return "STRONG WIND";
  return "GALE/STORM";
};

// degrees -> compass direction (0° = N, 90° = E, ...)
const COMPASS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
const getCompass = (deg) => COMPASS[Math.round(deg / 45) % 8];

// draws a grid of pixels
const PixelGrid = ({ grid }) =>
  grid.map((row, r) => (
    <div key={r} className="wind-row">
      {row.map((cell, c) => (
        <div key={c} className={`wind-pixel ${PIXEL_CLASSES[cell]}`} />
      ))}
    </div>
  ));

// speed and deg come from the parent (WeatherView):
// data.wind.speed in m/s, data.wind.deg = direction the wind comes FROM
function WeatherSpeed({ speed, deg }) {
  const currentWind = Math.max(0, Math.min(40, speed));

  // the chime swings up to the right, up to 85 degrees at 40 m/s
  const targetAngle = Math.min(85, (currentWind / 40) * 85);

  // faster wind = faster wobble
  const flutterDuration = Math.max(0.1, 2 - currentWind * 0.045);

  return (
    <div className="wind-container">
      <div className="wind-header">WIND {currentWind.toFixed(1)} m/s</div>
      <div className="wind-subheader">{getWindStatus(currentWind)}</div>
      <div className="wind-direction">
        FROM {getCompass(deg)} ({deg}°)
        {/* arrow points where the wind is blowing TO, so turn it 180° from deg */}
        <span
          className="wind-arrow"
          style={{ transform: `rotate(${(deg + 180) % 360}deg)` }}
        >
          ↑
        </span>
      </div>

      {/* Sky Canvas containing the branch and chime */}
      <div className="wind-canvas">
        <div className="wind-scene">
          <div className="wind-branch">
            <PixelGrid grid={BRANCH_GRID} />
          </div>

          {/* Chime rotates around the point where it hangs from the branch */}
          <div
            className="wind-chime"
            style={{ transform: `rotate(-${targetAngle}deg)` }}
          >
            <div
              className="wind-flutter"
              style={{ "--flutter-speed": `${flutterDuration}s` }}
            >
              <PixelGrid grid={CHIME_GRID} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherSpeed;
