import iconEastern from "./img/icon-eastern.svg";
import iconWestern from "./img/icon-western.svg";
import iconFusion from "./img/icon-fusion.svg";

// Content from the original static index.html, kept in one place
// so the sidebar, home view and cuisine view all share it.
const cuisines = [
  {
    id: "eastern",
    name: "Eastern",
    icon: iconEastern,
    wiki: "https://en.wikipedia.org/wiki/Asian_cuisine",
    summary:
      "Eastern cuisine covers the cooking of East, Southeast and South Asia. It is built " +
      "on rice and noodles, balanced with flavors like soy sauce, ginger, garlic, chili " +
      "and fresh herbs. Dishes such as ramen, pho, dim sum and curry are often shared " +
      "family-style.",
    dishes: ["Ramen", "Pho", "Dim sum", "Curry"],
  },
  {
    id: "western",
    name: "Western",
    icon: iconWestern,
    wiki: "https://en.wikipedia.org/wiki/European_cuisine",
    summary:
      "Western cuisine comes from Europe and the Americas. It centers on bread, pasta, " +
      "potatoes, meat and dairy, often roasted, grilled or baked. Classics like steak, " +
      "pizza, burgers and pastries are usually served as individual plated courses.",
    dishes: ["Steak", "Pizza", "Burgers", "Pastries"],
  },
  {
    id: "fusion",
    name: "Fusion",
    icon: iconFusion,
    wiki: "https://en.wikipedia.org/wiki/Fusion_cuisine",
    summary:
      "Fusion cuisine blends ingredients and techniques from different food cultures " +
      "into something new. Korean tacos, sushi burritos and ramen burgers show how " +
      "cooks mix traditions to create dishes that cross borders.",
    dishes: ["Korean tacos", "Sushi burritos", "Ramen burgers"],
  },
];

export default cuisines;
