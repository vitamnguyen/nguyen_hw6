// Country list
const countryList = [
  "Afghanistan",
  "Albania",
  "Algeria",
  "Andorra",
  "Angola",
  "Anguilla",
  "Antarctica",
  "Antigua-and-Barbuda",
  "Argentina",
  "Armenia",
  "Aruba",
  "Australia",
  "Autria",
  "Azerbaïjan"
];

// get references to DOM elements
const countryInput = document.getElementById("country");
const suggestionsDiv = document.getElementById("suggestions");

// function to clear suggestions
const clearSuggestions = () => {
  suggestionsDiv.innerHTML = "";
};

// function to show suggestions based on current input
const showSuggestions = (text) => {
  clearSuggestions();

  const query = text.trim().toLowerCase();
  if (query === "") {
    return;
  }

  const matches = countryList.filter(country =>
    country.toLowerCase().startsWith(query)
  );

  matches.forEach(country => {
    const div = document.createElement("div");
    div.textContent = country;
    div.classList.add("suggestion");

    div.addEventListener("click", () => {
      countryInput.value = country;
      clearSuggestions();
    });

    suggestionsDiv.appendChild(div);
  });
};

// listen for input changes
countryInput.addEventListener("input", () => {
  showSuggestions(countryInput.value);
});

// hide suggestions when input loses focus (optional)
countryInput.addEventListener("blur", () => {
  setTimeout(clearSuggestions, 150);
});