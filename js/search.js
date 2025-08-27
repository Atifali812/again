 const locationInput = document.getElementById("locationInput");
  const suggestionList = document.getElementById("suggestionList");
  const suggestions = suggestionList.querySelectorAll("li");

  locationInput.addEventListener("input", () => {
    let val = locationInput.value.toLowerCase();
    suggestionList.style.display = val ? "block" : "none";

    suggestions.forEach(item => {
      let text = item.textContent.toLowerCase();
      if (text.includes(val)) {
        let start = text.indexOf(val);
        let end = start + val.length;
        item.innerHTML = 
          item.textContent.substring(0, start) +
          `<span class="suggestion-highlight">${item.textContent.substring(start, end)}</span>` +
          item.textContent.substring(end);
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });

  suggestions.forEach(item => {
    item.addEventListener("click", () => {
      locationInput.value = item.textContent;
      suggestionList.style.display = "none";
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".location-field")) {
      suggestionList.style.display = "none";
    }
  });