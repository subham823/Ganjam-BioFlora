
// ========================================
// GANJAM BIOFLORA - MANGO TREE DATABASE
// ========================================

let plants = [];

const plantGrid = document.getElementById("plantGrid");
const searchInput = document.getElementById("searchInput");
const typeFilter = document.getElementById("typeFilter");
const resultCount = document.getElementById("resultCount");

// ----------------------------------------
// Load database
// ----------------------------------------

async function loadPlants() {
    try {
        const response = await fetch("data/plants.json");

        if (!response.ok) {
            throw new Error("Could not load plants.json");
        }

        plants = await response.json();

        displayPlants(plants);

    } catch (error) {
        console.error("Database error:", error);

        if (plantGrid) {
            plantGrid.innerHTML =
                "<p>Unable to load Mango Tree database.</p>";
        }
    }
}

// ----------------------------------------
// Display plant cards
// ----------------------------------------

function displayPlants(list) {

    if (!plantGrid) return;

    plantGrid.innerHTML = "";

    if (!list.length) {
        plantGrid.innerHTML = "<p>No plant found.</p>";
        if (resultCount) resultCount.textContent = "0 plants found";
        return;
    }

    list.forEach((plant) => {

        const card = document.createElement("div");
        card.className = "plant-card";

        const name =
            plant.displayName ||
            plant.commonName ||
            plant.localName ||
            "Mango Tree";

        card.innerHTML = `
            <div class="plant-icon">🌳</div>

            <div class="plant-content">

                <span class="plant-type">
                    ${plant.type || "Fruit Tree"}
                </span>

                <h2>${name}</h2>

                <p class="scientific-name">
                    ${plant.scientificName || ""}
                </p>

                <p><strong>Family:</strong>
                    ${plant.family || "Anacardiaceae"}
                </p>

                <p><strong>Location:</strong>
                    ${plant.location || "Ganjam, Odisha"}
                </p>

                <button class="details-btn" type="button">
                    View Details →
                </button>

            </div>
        `;

        card.querySelector(".details-btn").addEventListener(
            "click",
            () => showPlantDetails(plant.id)
        );

        plantGrid.appendChild(card);
    });

    if (resultCount) {
        resultCount.textContent =
            `${list.length} plant${list.length === 1 ? "" : "s"} found`;
    }
}

// ----------------------------------------
// Search
// ----------------------------------------

function searchPlants() {

    const text =
        searchInput?.value.toLowerCase().trim() || "";

    const selectedType = typeFilter?.value || "all";

    const filtered = plants.filter((plant) => {

        const searchable = [
            plant.displayName,
            plant.commonName,
            plant.localName,
            plant.scientificName,
            plant.family,
            plant.location
        ];

        const matchesSearch = searchable.some(value =>
            String(value || "").toLowerCase().includes(text)
        );

        const matchesType =
            selectedType === "all" ||
            plant.type === selectedType;

        return matchesSearch && matchesType;
    });

    displayPlants(filtered);
}

// ----------------------------------------
// Details popup
// ----------------------------------------

function showPlantDetails(id) {

    const plant = plants.find(p => String(p.id) === String(id));

    if (!plant) {
        console.error("Plant not found:", id);
        return;
    }

    // Remove an already-open modal
    document.querySelector(".plant-modal")?.remove();

    const modal = document.createElement("div");
    modal.className = "plant-modal";

    const name =
        plant.displayName ||
        plant.commonName ||
        plant.localName ||
        "Mango Tree";

    const botanical = plant.botanicalDescription || {};
    const taxonomy = plant.taxonomy || {};
    const morphology = plant.morphology || {};
    const phenology = plant.phenology || {};
    const chemistry = plant.phytochemistry || {};
    const nutrition = plant.nutritionalComposition || {};
    const traditional = plant.traditionalUses || {};
    const distribution = plant.ganjamDistribution || {};
    const evidence = plant.researchEvidence || {};

    const compounds = (chemistry.reportedCompounds || [])
        .map(item => `
            <li>
                <strong>${item.name}</strong>
                — ${item.class}
                <br>
                <small>Reported in: ${item.reportedIn}</small>
            </li>
        `).join("");

    const references = (plant.references || [])
        .map(item => `
            <li>
                <a href="${item.url}" target="_blank"
                   rel="noopener noreferrer">
                    ${item.title}
                </a>
                — ${item.organization}
            </li>
        `).join("");

    const ecological = (plant.ecologicalImportance || [])
        .map(item => `<li>${item}</li>`).join("");

    const research = (plant.researchAreas || [])
        .map(item => `<li>${item}</li>`).join("");

    modal.innerHTML = `
        <div class="modal-content">

            <button class="close-modal" type="button"
                aria-label="Close">×</button>

            <div class="modal-icon">🌳</div>

            <span class="plant-type">
                ${plant.type || "Evergreen Fruit Tree"}
            </span>

            <h1>${name}</h1>

            <p class="scientific-name">
                ${plant.scientificName || ""}
            </p>

            <hr>

            <section class="detail-section">
                <h3>🌿 Overview</h3>
                <p>${plant.overview || "Not available."}</p>
            </section>

            <section class="detail-section">
                <h3>🔬 Taxonomic Classification</h3>
                ${Object.entries(taxonomy).map(([key, value]) => `
                    <p><strong>${key}:</strong> ${value}</p>
                `).join("")}
            </section>

            <section class="detail-section">
                <h3>🌱 Botanical Description</h3>
                ${Object.entries(botanical).map(([key, value]) => `
                    <p><strong>${key}:</strong> ${value}</p>
                `).join("")}
            </section>

            <section class="detail-section">
                <h3>🍃 Morphological Characteristics</h3>
                ${Object.entries(morphology).map(([key, value]) => `
                    <p><strong>${key}:</strong> ${value}</p>
                `).join("")}
            </section>

            <section class="detail-section">
                <h3>🌸 Seasonal Development</h3>
                ${Object.entries(phenology).map(([key, value]) => `
                    <p><strong>${key}:</strong> ${value}</p>
                `).join("")}
            </section>

            <section class="detail-section">
                <h3>🧪 Phytochemistry</h3>
                <ul>${compounds || "<li>Not available</li>"}</ul>
                <p>${chemistry.note || ""}</p>
            </section>

            <section class="detail-section">
                <h3>🥭 Nutritional Composition</h3>
                <p>${nutrition.fruit || "Not available."}</p>
                <p>${nutrition.variation || ""}</p>
            </section>

            <section class="detail-section">
                <h3>🌍 Ecological Importance</h3>
                <ul>${ecological}</ul>
            </section>

            <section class="detail-section">
                <h3>📖 Traditional Uses</h3>
                <p><strong>Fruit:</strong> ${traditional.fruit || "Not available"}</p>
                <p><strong>Leaves:</strong> ${traditional.leaves || "Not available"}</p>
                <p><strong>Seed:</strong> ${traditional.seed || "Not available"}</p>
                <p><small>${traditional.evidenceNote || ""}</small></p>
            </section>

            <section class="detail-section">
                <h3>🧬 Biotechnology Research Areas</h3>
                <ul>${research}</ul>
            </section>

            <section class="detail-section">
                <h3>📍 Ganjam Distribution</h3>
                <p><strong>District:</strong> ${distribution.district || "Ganjam"}</p>
                <p><strong>State:</strong> ${distribution.state || "Odisha"}</p>
                <p><strong>Verification:</strong> ${distribution.verificationStatus || "Pending"}</p>
                <p>${distribution.note || ""}</p>
            </section>
                      <section class="detail-section">
                <h3>🗺️ Mango Tree Location Map</h3>
                <p>Location: Ganjam District, Odisha, India</p>

                <div id="mangoMap"
                     style="width:100%; height:350px; border-radius:12px;">
                </div>

                <p class="map-note">
                    Specific tree locations are pending field verification.
                </p>
            </section>        

            <section class="detail-section">
                <h3>📊 Research Evidence</h3>
                <p><strong>Data quality:</strong> ${evidence.dataQuality || "Preliminary"}</p>
                <p><strong>Field observation:</strong> ${evidence.fieldObservation || "Not recorded"}</p>
                <p><strong>Experimental results:</strong> ${evidence.experimentalResults || "Not measured"}</p>
            </section>

            <section class="detail-section">
                <h3>📚 Scientific References</h3>
                <ul>${references}</ul>
            </section>

            <p class="warning-note">
                Scientific and traditional information is educational.
                Traditional uses do not establish medical effectiveness.
            </p>

        </div>
    `;

    document.body.appendChild(modal);
// ----------------------------------------
// Ganjam District Interactive Map
// ----------------------------------------

 const mapElement = modal.querySelector("#mangoMap");

 if (mapElement && window.L) {

    const map = L.map(mapElement).setView(
        [19.35, 84.98],
        9
    );

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution: "&copy; OpenStreetMap contributors",
            maxZoom: 19
        }
    ).addTo(map);

    // Refresh map dimensions after modal opens
    setTimeout(() => {
        map.invalidateSize();
    }, 200);
}
    modal.querySelector(".close-modal").addEventListener("click", () => {
        modal.remove();
    });

    modal.addEventListener("click", event => {
        if (event.target === modal) modal.remove();
    });
}

// ----------------------------------------
// Search events
// ----------------------------------------

searchInput?.addEventListener("input", searchPlants);
typeFilter?.addEventListener("change", searchPlants);

// ----------------------------------------
// Start
// ----------------------------------------

loadPlants();
