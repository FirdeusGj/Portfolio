import domoraHome from "../assets/templates/domora-home.webp";
import domoraSearch from "../assets/templates/domora-search.webp";
import domoraDashboard from "../assets/templates/domora-dashboard.webp";
import domoraMobile from "../assets/templates/domora-mobile.webp";
import lumastayHome from "../assets/templates/lumastay-home.webp";
import lumastaySearch from "../assets/templates/lumastay-search.webp";
import lumastayCalendar from "../assets/templates/lumastay-calendar.webp";
import lumastayMobile from "../assets/templates/lumastay-mobile.webp";

export const templatesData = [
  {
    id: "domora",
    name: "Domora",
    kind: "Real estate website template",
    summary:
      "Property listings with search and a map, agents and agencies, a blog and an agent dashboard.",
    highlights: ["3 home page styles", "Grid, list and map search", "Agent dashboard"],
    cover: { src: domoraHome, alt: "Domora home page with a property search box" },
    shots: [
      { src: domoraSearch, alt: "Domora search results with filters" },
      { src: domoraDashboard, alt: "Domora agent dashboard" },
      { src: domoraMobile, alt: "Three Domora pages on a phone" },
    ],
  },
  {
    id: "lumastay",
    name: "Lumastay",
    kind: "Stays and rentals booking template",
    summary:
      "A booking website for places to stay, with date search, a price breakdown, checkout screens and a host dashboard.",
    highlights: ["Date and guest search", "Every fee shown", "Host dashboard"],
    cover: { src: lumastayHome, alt: "Lumastay home page with a search by place, dates and guests" },
    shots: [
      { src: lumastaySearch, alt: "Lumastay search results" },
      { src: lumastayCalendar, alt: "Lumastay host calendar with nightly prices" },
      { src: lumastayMobile, alt: "Three Lumastay pages on a phone" },
    ],
  },
];
