// Twin Cities Animal Rescue - Interactive Pet Finder & Form Validation
const ADOPTABLE_PETS = [
  { id: "milo", name: "Milo", species: "Cats", age: "2 years old", summary: "Gentle brown tabby who loves sunny windowsills and quiet afternoons." },
  { id: "maple", name: "Maple", species: "Dogs", age: "3 years old", summary: "Friendly golden-brown retriever mix who enjoys park walks and fetch." },
  { id: "pip", name: "Pip", species: "Small Pets", age: "1 year old", summary: "Curious ginger-and-white guinea pig who loves fresh greens and gentle handling." },
  { id: "bruno", name: "Bruno", species: "Dogs", age: "5 years old", summary: "Calm, affectionate Bernese Mountain Dog mix great with families." }
];

const DRAFT_FIELD_IDS = ["full-name", "email", "interest-type"];

const STORAGE_KEYS = {
  favorites: "tcar_favorite_pets",
  speciesFilter: "tcar_species_filter",
  contactDraft: "tcar_contact_draft"
};

function getSavedFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.favorites);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveFavorites(favorites) {
  localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
}

function toggleFavoritePet(petId) {
  const current = getSavedFavorites();
  const updated = current.includes(petId) ? current.filter(id => id !== petId) : [...current, petId];
  saveFavorites(updated);
  return updated;
}

function renderFavoritesSummary(favorites) {
  const summaryEl = document.getElementById("favorites-summary");
  if (!summaryEl) return;
  if (favorites.length === 0) {
    summaryEl.textContent = "Saved Favorites (0): Click 'Save to Favorites' on any pet below.";
    return;
  }
  const names = ADOPTABLE_PETS.filter(p => favorites.includes(p.id)).map(p => p.name);
  summaryEl.textContent = `Saved Favorites (${names.length}): ${names.join(", ")} — saved in your browser!`;
}

function renderPetCards(selectedSpecies) {
  const gridEl = document.getElementById("pet-finder-grid");
  if (!gridEl) return;
  const favorites = getSavedFavorites();
  const visiblePets = selectedSpecies === "All" ? ADOPTABLE_PETS : ADOPTABLE_PETS.filter(p => p.species === selectedSpecies);

  gridEl.innerHTML = visiblePets.map(pet => {
    const isSaved = favorites.includes(pet.id);
    return `
      <li>
        <strong>${pet.name} (${pet.species} - ${pet.age}):</strong> ${pet.summary}<br>
        <button type="button" class="cta-link favorite-btn" data-pet-id="${pet.id}">
          ${isSaved ? "Saved in Favorites" : "Save to Favorites"}
        </button>
      </li>
    `;
  }).join("");

  renderFavoritesSummary(favorites);
}

function initPetFinder() {
  const filterSelect = document.getElementById("species-filter");
  const gridEl = document.getElementById("pet-finder-grid");
  if (!filterSelect || !gridEl) return;

  const savedSpecies = localStorage.getItem(STORAGE_KEYS.speciesFilter) || "All";
  filterSelect.value = savedSpecies;
  renderPetCards(savedSpecies);

  filterSelect.addEventListener("change", () => {
    localStorage.setItem(STORAGE_KEYS.speciesFilter, filterSelect.value);
    renderPetCards(filterSelect.value);
  });

  gridEl.addEventListener("click", event => {
    const btn = event.target.closest(".favorite-btn");
    if (!btn) return;
    toggleFavoritePet(btn.dataset.petId);
    renderPetCards(filterSelect.value);
  });
}

function setFieldError(fieldId, message) {
  const field = document.getElementById(fieldId);
  const errorEl = document.getElementById(`${fieldId}-error`);
  if (!field || !errorEl) return;
  errorEl.textContent = message;
  field.style.borderColor = message ? "#9B1C1C" : "";
}

function validateContactForm() {
  const fullName = document.getElementById("full-name").value.trim();
  const email = document.getElementById("email").value.trim();
  const interestType = document.getElementById("interest-type").value;
  const availability = document.getElementById("availability").value.trim();
  const petExperience = document.getElementById("pet-experience").value;
  const message = document.getElementById("message").value.trim();
  let isValid = true;

  if (fullName.length < 2) { setFieldError("full-name", "Please enter your full name (at least 2 characters)."); isValid = false; } else { setFieldError("full-name", ""); }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setFieldError("email", "Please enter a valid email address (e.g., alex@example.com)."); isValid = false; } else { setFieldError("email", ""); }
  if (!interestType) { setFieldError("interest-type", "Please select volunteer, foster, or adoption."); isValid = false; } else { setFieldError("interest-type", ""); }
  if (!availability) { setFieldError("availability", "Please share your days or times of availability."); isValid = false; } else { setFieldError("availability", ""); }
  if (!petExperience) { setFieldError("pet-experience", "Please select your experience level with pets."); isValid = false; } else { setFieldError("pet-experience", ""); }
  if (message.length < 15) { setFieldError("message", "Please enter at least 15 characters."); isValid = false; } else { setFieldError("message", ""); }

  return isValid;
}

function loadSavedContactDraft() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.contactDraft) || "{}");
    if (saved.fullName) document.getElementById("full-name").value = saved.fullName;
    if (saved.email) document.getElementById("email").value = saved.email;
    if (saved.interestType) document.getElementById("interest-type").value = saved.interestType;
  } catch (e) {}
}

function saveContactDraft() {
  localStorage.setItem(STORAGE_KEYS.contactDraft, JSON.stringify({
    fullName: document.getElementById("full-name").value.trim(),
    email: document.getElementById("email").value.trim(),
    interestType: document.getElementById("interest-type").value
  }));
}

function initContactForm() {
  const form = document.getElementById("inquiry-form");
  const statusEl = document.getElementById("form-status");
  if (!form || !statusEl) return;

  loadSavedContactDraft();
  DRAFT_FIELD_IDS.forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.addEventListener("input", saveContactDraft); el.addEventListener("change", saveContactDraft); }
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!validateContactForm()) {
      statusEl.style.color = "#9B1C1C";
      statusEl.textContent = "Please fix the highlighted fields above before submitting.";
      return;
    }
    saveContactDraft();
    const name = document.getElementById("full-name").value.trim();
    statusEl.style.color = "#164A41";
    statusEl.textContent = `Thank you, ${name}! Your inquiry is validated and your contact details are saved.`;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initPetFinder();
  initContactForm();
});
