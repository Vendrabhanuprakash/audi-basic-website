const models = {
  a8: {
    title: "Audi A8",
    category: "Executive sedan",
    photo: "assets/a8.webp",
    description: "The A8 puts long-distance comfort first. Its long proportions leave room for a generous cabin, and the A8 L offers a longer wheelbase for more rear-passenger space.",
    body: "Full-size sedan",
    focus: "Rear-seat comfort",
    detail: "Adaptive air suspension",
    availability: "Check local availability",
    source: "https://www.audi.com/en/media-releases/sharpened-design-and-innovative-technologies-for-the-flagship-the-enhanced-audi-a8-14500",
  },
  q8: {
    title: "Audi Q8",
    category: "Coupé SUV",
    photo: "assets/q8.webp",
    description: "The Q8 takes the high seating position and usable space of an SUV and gives it a sloping coupé roofline. Its wide Singleframe grille and broad wheel arches define the exterior.",
    body: "Five-door coupé SUV",
    focus: "Everyday versatility",
    detail: "quattro all-wheel drive",
    availability: "See Audi India",
    source: "https://www.audi.in/en/models/q8/q8-suv/",
  },
  r8: {
    title: "Audi R8",
    category: "Sports car · Heritage",
    photo: "assets/r8.webp",
    description: "The R8 places its naturally aspirated V10 behind the two seats. Its low seating position and mid-engine layout give it a distinctly different character from the A8 and Q8.",
    body: "Two-seat mid-engine coupé",
    focus: "Sports-car handling",
    detail: "5.2-litre V10",
    availability: "Production ended in 2024",
    source: "https://www.audi.com/en/the-sheer-joy-of-driving-redefined-audi-r8-v10-performance-rwd-until-2024-14405/the-engine-legendary-ten-cylinder-on-the-road-and-the-racetrack-14408",
  },
};

const fields = [
  ["Body style", "body"],
  ["Driving focus", "focus"],
  ["Signature detail", "detail"],
  ["Availability", "availability"],
];

const modelDialog = document.querySelector("#model-dialog");
const modelPhoto = document.querySelector("#model-photo");
const modelFacts = document.querySelector("#model-facts");
const modelSource = document.querySelector("#model-source");

for (const button of document.querySelectorAll("[data-model]")) {
  button.addEventListener("click", () => {
    const model = models[button.dataset.model];

    document.querySelector("#model-category").textContent = model.category;
    document.querySelector("#model-title").textContent = model.title;
    document.querySelector("#model-description").textContent = model.description;
    modelPhoto.src = model.photo;
    modelPhoto.alt = `Illustration of the ${model.title}`;
    modelSource.href = model.source;

    const facts = fields.map(([label, key]) => {
      const fact = document.createElement("div");
      const term = document.createElement("dt");
      const definition = document.createElement("dd");
      term.textContent = label;
      definition.textContent = model[key];
      fact.append(term, definition);
      return fact;
    });

    modelFacts.replaceChildren(...facts);
    modelDialog.showModal();
  });
}

const compareDialog = document.querySelector("#compare-dialog");
const firstSelect = document.querySelector("#compare-first");
const secondSelect = document.querySelector("#compare-second");
const compareData = document.querySelector("#compare-data");

function updateComparison() {
  const first = models[firstSelect.value];
  const second = models[secondSelect.value];

  for (const option of firstSelect.options) option.disabled = option.value === secondSelect.value;
  for (const option of secondSelect.options) option.disabled = option.value === firstSelect.value;

  document.querySelector("#compare-first-title").textContent = first.title;
  document.querySelector("#compare-second-title").textContent = second.title;

  const rows = fields.map(([label, key]) => {
    const row = document.createElement("tr");
    const heading = document.createElement("th");
    heading.scope = "row";
    heading.textContent = label;
    row.append(heading);
    row.insertCell().textContent = first[key];
    row.insertCell().textContent = second[key];
    return row;
  });

  compareData.replaceChildren(...rows);
  document.querySelector("#compare-status").textContent = `Comparing ${first.title} and ${second.title}.`;
}

document.querySelector("#open-compare").addEventListener("click", () => {
  updateComparison();
  compareDialog.showModal();
});

firstSelect.addEventListener("change", updateComparison);
secondSelect.addEventListener("change", updateComparison);

for (const dialog of [modelDialog, compareDialog]) {
  let pointerStartedOnBackdrop = false;

  dialog.addEventListener("pointerdown", (event) => {
    pointerStartedOnBackdrop = event.target === dialog;
  });

  dialog.addEventListener("click", (event) => {
    if (pointerStartedOnBackdrop && event.target === dialog) dialog.close();
  });
}
