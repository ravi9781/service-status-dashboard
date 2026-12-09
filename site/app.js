
/* ==========================================
   SERVICE STATUS DASHBOARD
   JavaScript Functionality
========================================== */

// Get HTML elements
const statusFilter = document.getElementById("status-filter");

const serviceCards = document.querySelectorAll(".service-card");

const noServices = document.getElementById("no-services");

const incidentForm = document.getElementById("incident-form");

const serviceInput = document.getElementById("incident-service");

const summaryInput = document.getElementById("incident-summary");

const serviceError = document.getElementById("service-error");

const summaryError = document.getElementById("summary-error");

const successMessage = document.getElementById("success-message");

const charCount = document.getElementById("char-count");


// ==========================================
// 1. STATUS FILTERING
// ==========================================

statusFilter.addEventListener("change", function () {

    const selectedStatus = this.value;

    let visibleCount = 0;

    serviceCards.forEach(function (card) {

        const serviceStatus = card.dataset.status;

        if (
            selectedStatus === "all" ||
            selectedStatus === serviceStatus
        ) {

            card.style.display = "block";

            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    // Show message when no service matches
    noServices.hidden = visibleCount !== 0;

});


// ==========================================
// 2. SUMMARY CHARACTER COUNTER
// ==========================================

summaryInput.addEventListener("input", function () {

    // Count characters after trimming spaces
    const summaryLength = this.value.trim().length;

    charCount.textContent = `${summaryLength} / 120`;

    // Clear validation error while typing
    summaryError.textContent = "";

    // Hide previous success message
    successMessage.hidden = true;

});


// ==========================================
// 3. SERVICE VALIDATION
// ==========================================

serviceInput.addEventListener("change", function () {

    serviceError.textContent = "";

    successMessage.hidden = true;

});


// ==========================================
// 4. FORM VALIDATION
// ==========================================

incidentForm.addEventListener("submit", function (event) {

    // Prevent page refresh
    event.preventDefault();

    // Clear previous messages
    serviceError.textContent = "";

    summaryError.textContent = "";

    successMessage.hidden = true;

    // Get form values
    const selectedService = serviceInput.value;

    const incidentSummary = summaryInput.value.trim();

    let isValid = true;


    // --------------------------------------
    // Validate service selection
    // --------------------------------------

    if (selectedService === "") {

        serviceError.textContent =
            "Please select a service.";

        isValid = false;

    }


    // --------------------------------------
    // Validate incident summary
    // --------------------------------------

    if (incidentSummary === "") {

        summaryError.textContent =
            "Incident summary is required.";

        isValid = false;

    }

    else if (incidentSummary.length < 10) {

        summaryError.textContent =
            "Summary must be at least 10 characters.";

        isValid = false;

    }

    else if (incidentSummary.length > 120) {

        summaryError.textContent =
            "Summary must not exceed 120 characters.";

        isValid = false;

    }


    // --------------------------------------
    // Stop if validation fails
    // --------------------------------------

    if (!isValid) {

        return;

    }


    // ======================================
    // 5. SUCCESS MESSAGE
    // ======================================

    successMessage.textContent =
        `Demo report accepted for ${selectedService}`;

    successMessage.hidden = false;


    // ======================================
    // 6. RESET FORM AFTER SUCCESS
    // ======================================

    incidentForm.reset();

    charCount.textContent = "0 / 120";

});


// ==========================================
// 7. INITIAL SUMMARY COUNTS
// ==========================================

// Count service statuses dynamically
function updateSummaryCounts() {

    const counts = {
        operational: 0,
        degraded: 0,
        outage: 0
    };

    serviceCards.forEach(function (card) {

        const status = card.dataset.status;

        if (counts.hasOwnProperty(status)) {
            counts[status]++;
        }

    });

    document.getElementById("operational-count").textContent =
        counts.operational;

    document.getElementById("degraded-count").textContent =
        counts.degraded;

    document.getElementById("outage-count").textContent =
        counts.outage;

}

// Run summary count function
updateSummaryCounts();
