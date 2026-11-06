// Images (photos from Wikimedia Commons, free to use with credit)
import copoCamaro from "./img/cars/copo-camaro.jpg";
import imprezaWrx from "./img/cars/impreza-wrx.jpg";
import maseratiBora from "./img/cars/maserati-bora.jpg";
import jaguarPolice from "./img/cars/jaguar-police.jpg";
import mercedes300se from "./img/cars/mercedes-300se.jpg";
import celica1600gt from "./img/cars/celica-1600gt.jpg";


const MAIN_DATA = [
  { content: "Welcome to Diecast 1/64! Collect, display, and race 3-inch metal cars." },
  {
    content: "Brands: Hot Wheels, Matchbox, Mini GT, and Tomica all make 1/64 cars.",
    products: [
      {
        name: "Hot Wheels Chevrolet COPO Camaro",
        price: "$5.99",
        image: copoCamaro,
        credit: "Tahmid Rubayet Hossan, CC BY 4.0",
        link: "https://commons.wikimedia.org/wiki/File:HOTWHEELS_CHEVROLET_COPO_CAMARO.jpg",
      },
      {
        name: "Matchbox Subaru Impreza WRX",
        price: "$4.99",
        image: imprezaWrx,
        credit: "Pudpuduk, CC BY-SA 2.0",
        link: "https://commons.wikimedia.org/wiki/File:Impreza_WRX_matchbox_car_in_Struga,_Macedonia_(2556273368).jpg",
      },
      {
        name: "Matchbox Maserati Bora (1972)",
        price: "$12.99",
        image: maseratiBora,
        credit: "Jeff, CC BY 2.0",
        link: "https://commons.wikimedia.org/wiki/File:Matchbox_Cars_Maserati_Bora_1972.jpg",
      },
      {
        name: "Matchbox Jaguar Police Car",
        price: "$8.99",
        image: jaguarPolice,
        credit: "Matchboxler, CC BY-SA 4.0",
        link: "https://commons.wikimedia.org/wiki/File:Matchbox_Jaguar_police_car.jpg",
      },
      {
        name: "Matchbox Mercedes 300 SE (1960s)",
        price: "$14.99",
        image: mercedes300se,
        credit: "Frank Behnsen, CC BY-SA 3.0",
        link: "https://commons.wikimedia.org/wiki/File:Matchbox_No._46_1960s_Mercedes_300_SE.jpg",
      },
      {
        name: "Playart Toyota Celica 1600GT",
        price: "$9.99",
        image: celica1600gt,
        credit: "Theplayartguide, CC BY-SA 3.0",
        link: "https://commons.wikimedia.org/wiki/File:Playartcelica1600gt.jpg",
      },
    ],
  },
];

export { MAIN_DATA };
