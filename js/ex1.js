/* Const array w each house having code and name property */
// List of houses
const houseData = [
  { key: "ST", label: "Stark" },
  { key: "LA", label: "Lannister" },
  { key: "BA", label: "Baratheon" },
  { key: "TA", label: "Targaryen" }
];

// Function that returns characters for a given house code
const fetchMembers = code => {
  switch (code) {
    case "ST":
      return ["Eddard", "Catelyn", "Robb", "Sansa", "Arya", "Jon Snow"];
    case "LA":
      return ["Tywin", "Cersei", "Jaime", "Tyrion"];
    case "BA":
      return ["Robert", "Stannis", "Renly"];
    case "TA":
      return ["Aerys", "Daenerys", "Viserys"];
    default:
      return [];
  }
};

// get DOM element references
const houseMenu = document.getElementById("house");
const listArea = document.getElementById("characters");

// fill house dropdown when page loads
houseData.forEach(entry => {
  const opt = document.createElement("option");
  opt.value = entry.key;
  opt.textContent = entry.label;
  houseMenu.appendChild(opt);
});

// When user selects a house
houseMenu.addEventListener("change", () => {
  listArea.innerHTML = ""; // clear old list

  const chosen = houseMenu.value; // selected house code
  const people = fetchMembers(chosen); // get characters

  people.forEach(person => {
    const item = document.createElement("li");
    item.textContent = person;
    listArea.appendChild(item);
  });
});