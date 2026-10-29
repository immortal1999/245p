import "./Body.css";

// Photos from Wikimedia Commons (free to use with credit)
const galleryImages = [
  {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/HOT_WHEELS_MAINLINE_2013_-_CHEVY_CAMARO.jpg/500px-HOT_WHEELS_MAINLINE_2013_-_CHEVY_CAMARO.jpg",
    credit: "BenedictLiang, CC0",
    link: "https://commons.wikimedia.org/wiki/File:HOT_WHEELS_MAINLINE_2013_-_CHEVY_CAMARO.jpg",
  },
  {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/TOMICA_PREMIUM_EVO_6.jpg/500px-TOMICA_PREMIUM_EVO_6.jpg",
    credit: "BenedictLiang, CC BY-SA 4.0",
    link: "https://commons.wikimedia.org/wiki/File:TOMICA_PREMIUM_EVO_6.jpg",
  },
  {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Matchbox_Cars_Boss_Mustang_1972.jpg/500px-Matchbox_Cars_Boss_Mustang_1972.jpg",
    credit: "Jeff, CC BY 2.0",
    link: "https://commons.wikimedia.org/wiki/File:Matchbox_Cars_Boss_Mustang_1972.jpg",
  },
  {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Tesla_Hot_Wheels_and_Matchbox_cars.jpg/500px-Tesla_Hot_Wheels_and_Matchbox_cars.jpg",
    credit: "Hans Herrington, CC0",
    link: "https://commons.wikimedia.org/wiki/File:Tesla_Hot_Wheels_and_Matchbox_cars.jpg",
  },
  {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Matchbox_Cars.jpg/500px-Matchbox_Cars.jpg",
    credit: "WaddlesJP13, CC BY-SA 4.0",
    link: "https://commons.wikimedia.org/wiki/File:Matchbox_Cars.jpg",
  },
  {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Hot_Wheels_display_at_Safeway.jpg/500px-Hot_Wheels_display_at_Safeway.jpg",
    credit: "Ser Amantio di Nicolao, CC BY-SA 4.0",
    link: "https://commons.wikimedia.org/wiki/File:Hot_Wheels_display_at_Safeway.jpg",
  },
];

function Body() {
  return (
    <>
      <div className="body">
        <h1>Diecast 1/64</h1>
        <p>
          Welcome to the world of 1/64 scale diecast cars. These small metal
          models are about 3 inches long, which makes them easy to collect,
          display, and race on a track.
        </p>

        <h2 id="about">About</h2>
        <p>
          1/64 means the model is 64 times smaller than the real car. It is the
          most popular diecast scale, used by brands like Hot Wheels, Matchbox,
          Mini GT, and Tomica. Models range from cheap toys to detailed
          collector pieces with rubber tires and opening parts.
        </p>
        <figure className="scaleImage">
          <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/ScaleCarComparison.jpg/500px-ScaleCarComparison.jpg" />
          <figcaption>
            <a href="https://commons.wikimedia.org/wiki/File:ScaleCarComparison.jpg">
              Wikimedia Commons, CC BY-SA 3.0
            </a>
          </figcaption>
        </figure>

        <h2 id="services">What to Collect</h2>
        <ul>
          <li>JDM classics like the Nissan Skyline GT-R and Toyota Supra</li>
          <li>American muscle cars like the Ford Mustang and Dodge Charger</li>
          <li>European supercars from Porsche, Ferrari, and Lamborghini</li>
          <li>Rare chase cars and limited editions</li>
          <li>Trucks, vans, and race cars</li>
        </ul>

        <h2 id="clients">Gallery</h2>
        <div className="gallery">
          {galleryImages.map((image) => (
            <figure key={image.src}>
              <img src={image.src} />
              <figcaption>
                <a href={image.link}>{image.credit}</a>
              </figcaption>
            </figure>
          ))}
        </div>

        <h2 id="contact">Get Started</h2>
        <p>
          Start with the cars you love in real life. Check the toy aisle for new
          releases, keep your favorites in the package, and pick up a display
          case to show off your collection.
        </p>
      </div>
    </>
  );
}

export default Body;
