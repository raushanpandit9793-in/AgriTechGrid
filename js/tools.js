
/* =====================================================
   AGRITECHGRID - AGRICULTURAL TOOLS
   Seed | Fertilizer | Irrigation | Area Converter
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const resourceGrid = document.querySelector(".resource-grid");

    // Stop if the AI Tool section is not available
    if (!resourceGrid) {
        console.warn("Agricultural tools section not found.");
        return;
    }


    // ==========================================
    // 1. CREATE AGRICULTURAL TOOLS INTERFACE
    // ==========================================

    resourceGrid.innerHTML = `

        <!-- SEED RATE CALCULATOR -->

        <article class="resource-card tool-card">

            <div class="resource-icon">🌱</div>

            <h3>Seed Rate Calculator</h3>

            <p>Estimate the quantity of seeds required for your field.</p>

            <label for="seedArea">Field Area (hectares)</label>

            <input type="number"
                id="seedArea"
                min="0"
                step="any"
                placeholder="Enter field area">

            <label for="seedRate">Seed Rate (kg/hectare)</label>

            <input type="number"
                id="seedRate"
                min="0"
                step="any"
                placeholder="Enter seed rate">

            <button type="button" class="btn btn-primary"
                id="calculateSeed">
                Calculate Seeds
            </button>

            <div class="tool-result"
                id="seedResult"
                aria-live="polite">
                Your result will appear here.
            </div>

        </article>


        <!-- FERTILIZER CALCULATOR -->

        <article class="resource-card tool-card">

            <div class="resource-icon">🌿</div>

            <h3>Fertilizer Calculator</h3>

            <p>Estimate fertilizer quantity based on field area.</p>

            <label for="fertilizerArea">Field Area (hectares)</label>

            <input type="number"
                id="fertilizerArea"
                min="0"
                step="any"
                placeholder="Enter field area">

            <label for="fertilizerRate">
                Fertilizer Rate (kg/hectare)
            </label>

            <input type="number"
                id="fertilizerRate"
                min="0"
                step="any"
                placeholder="Enter fertilizer rate">

            <button type="button" class="btn btn-primary"
                id="calculateFertilizer">
                Calculate Fertilizer
            </button>

            <div class="tool-result"
                id="fertilizerResult"
                aria-live="polite">
                Your result will appear here.
            </div>

        </article>


        <!-- IRRIGATION CALCULATOR -->

        <article class="resource-card tool-card">

            <div class="resource-icon">💧</div>

            <h3>Irrigation Calculator</h3>

            <p>Estimate water volume for your agricultural field.</p>

            <label for="irrigationArea">Field Area (hectares)</label>

            <input type="number"
                id="irrigationArea"
                min="0"
                step="any"
                placeholder="Enter field area">

            <label for="waterDepth">
                Water Depth (millimetres)
            </label>

            <input type="number"
                id="waterDepth"
                min="0"
                step="any"
                placeholder="Enter water depth">

            <button type="button" class="btn btn-primary"
                id="calculateWater">
                Calculate Water
            </button>

            <div class="tool-result"
                id="waterResult"
                aria-live="polite">
                Your result will appear here.
            </div>

        </article>


        <!-- AREA CONVERTER -->

        <article class="resource-card tool-card">

            <div class="resource-icon">📏</div>

            <h3>Land Area Converter</h3>

            <p>Convert agricultural land measurements easily.</p>

            <label for="areaValue">Enter Area</label>

            <input type="number"
                id="areaValue"
                min="0"
                step="any"
                placeholder="Enter area">

            <label for="areaUnit">Select Unit</label>

            <select id="areaUnit">

                <option value="acre">Acres</option>

                <option value="hectare">Hectares</option>

                <option value="sqm">Square Metres</option>

            </select>

            <button type="button" class="btn btn-primary"
                id="convertArea">
                Convert Area
            </button>

            <div class="tool-result"
                id="areaResult"
                aria-live="polite">
                Your result will appear here.
            </div>

        </article>

    `;


    // ==========================================
    // 2. HELPER FUNCTIONS
    // ==========================================

    function getNumber(id) {

        const input = document.getElementById(id);

        if (!input || input.value.trim() === "") {
            return null;
        }

        const value = Number(input.value);

        if (!Number.isFinite(value) || value < 0) {
            return null;
        }

        return value;

    }


    function showResult(id, message, isError = false) {

        const result = document.getElementById(id);

        result.textContent = message;

        result.classList.toggle("error", isError);

        result.classList.add("visible");

    }


    function formatNumber(value) {

        return Number(value.toFixed(2)).toLocaleString("en-IN");

    }


    // ==========================================
    // 3. SEED RATE CALCULATOR
    // ==========================================

    document.getElementById("calculateSeed")
        .addEventListener("click", function () {

            const area = getNumber("seedArea");

            const rate = getNumber("seedRate");

            if (area === null || rate === null ||
                area === 0 || rate === 0) {

                showResult(
                    "seedResult",
                    "Please enter valid values greater than zero.",
                    true
                );

                return;

            }

            const totalSeeds = area * rate;

            showResult(
                "seedResult",
                "Estimated seed requirement: " +
                formatNumber(totalSeeds) + " kg"
            );

        });


    // ==========================================
    // 4. FERTILIZER CALCULATOR
    // ==========================================

    document.getElementById("calculateFertilizer")
        .addEventListener("click", function () {

            const area = getNumber("fertilizerArea");

            const rate = getNumber("fertilizerRate");

            if (area === null || rate === null ||
                area === 0 || rate === 0) {

                showResult(
                    "fertilizerResult",
                    "Please enter valid values greater than zero.",
                    true
                );

                return;

            }

            const totalFertilizer = area * rate;

            showResult(
                "fertilizerResult",
                "Estimated fertilizer requirement: " +
                formatNumber(totalFertilizer) + " kg"
            );

        });


    // ==========================================
    // 5. IRRIGATION CALCULATOR
    // ==========================================

    document.getElementById("calculateWater")
        .addEventListener("click", function () {

            const area = getNumber("irrigationArea");

            const depth = getNumber("waterDepth");

            if (area === null || depth === null ||
                area === 0 || depth === 0) {

                showResult(
                    "waterResult",
                    "Please enter valid values greater than zero.",
                    true
                );

                return;

            }

            /*
             1 hectare = 10,000 square metres
             1 mm water depth = 1 litre per square metre

             Therefore:
             Water (litres) = hectares × mm × 10,000
            */

            const waterLitres = area * depth * 10000;

            const waterKilolitres = waterLitres / 1000;

            showResult(
                "waterResult",
                "Estimated water requirement: " +
                formatNumber(waterKilolitres) + " kL (" +
                formatNumber(waterLitres) + " litres)"
            );

        });


    // ==========================================
    // 6. LAND AREA CONVERTER
    // ==========================================

    document.getElementById("convertArea")
        .addEventListener("click", function () {

            const value = getNumber("areaValue");

            const unit = document.getElementById("areaUnit").value;

            if (value === null || value === 0) {

                showResult(
                    "areaResult",
                    "Please enter a valid area greater than zero.",
                    true
                );

                return;

            }


            // Convert selected area to square metres

            let squareMetres;

            if (unit === "acre") {

                squareMetres = value * 4046.8564224;

            } else if (unit === "hectare") {

                squareMetres = value * 10000;

            } else {

                squareMetres = value;

            }


            const acres = squareMetres / 4046.8564224;

            const hectares = squareMetres / 10000;


            showResult(
                "areaResult",

                "Converted Area:\n" +
                formatNumber(squareMetres) + " m²\n" +
                formatNumber(acres) + " acres\n" +
                formatNumber(hectares) + " hectares"
            );

        });


    // ==========================================
    // 7. INITIALIZATION MESSAGE
    // ==========================================

    console.log(
        "AgriTechGrid agricultural calculators loaded successfully."
    );

});
