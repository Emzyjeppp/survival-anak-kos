// CONFIGURATION & STATIC DATA
const CITY_MULTIPLIERS = {
    yogyakarta: 1.0,
    malang: 1.1,
    bandung: 1.3,
    depok: 1.4,
    jakarta: 1.8
};

const TIPS_POOL = [
    {
        id: "drink",
        title: "Bawa Minum Sendiri",
        icon: "fa-solid fa-bottle-water",
        text: "Hindari membeli es teh manis atau minuman perasa di warung. Minta air putih hangat gratis (jika ada) atau bawa botol minum sendiri dari kos untuk hemat Rp3.000 - Rp4.000 per makan.",
        modes: ["safe", "warning", "critical", "extreme"],
        magicCom: null
    },
    {
        id: "karbo",
        title: "Taktik Karbohidrat Ekstra",
        icon: "fa-solid fa-bowl-rice",
        text: "Saat makan di warteg atau burjo, mintalah porsi nasi yang lebih banyak (seringkali gratis atau hanya tambah Rp1.000). Karbohidrat ekstra akan menunda lapar hingga jadwal makan berikutnya.",
        modes: ["warning", "critical", "extreme"],
        magicCom: null
    },
    {
        id: "kuah",
        title: "Minta Kuah Banjir Gratis",
        icon: "fa-solid fa-soup",
        text: "Minta nasi putih disiram aneka kuah (kuah lodeh, sop, kari, atau bumbu rendang) yang banyak. Di warteg, kuah siram ini 100% gratis dan sudah cukup membuat nasi gurih meskipun tanpa lauk mahal.",
        modes: ["critical", "extreme"],
        magicCom: null
    },
    {
        id: "rebus-telur",
        title: "Rebus Telur Hemat Energi",
        icon: "fa-solid fa-egg",
        text: "Cuci telur mentah sampai bersih, lalu masukkan langsung ke panci rice cooker bersama beras yang sedang dimasak. Telur akan matang sempurna berbarengan dengan nasi tanpa butuh alat masak tambahan.",
        modes: ["safe", "warning", "critical", "extreme"],
        magicCom: true
    },
    {
        id: "goreng-magic",
        title: "Menggoreng di Rice Cooker",
        icon: "fa-solid fa-fire-burner",
        text: "Panci rice cooker anti lengket (teflon) bisa digunakan untuk ceplok/dadar telur atau goreng tahu. Oleskan sedikit mentega atau minyak goreng di dasar panci, lalu nyalakan mode 'Cook'.",
        modes: ["safe", "warning", "critical", "extreme"],
        magicCom: true
    },
    {
        id: "puasa",
        title: "Puasa Sunnah",
        icon: "fa-solid fa-moon",
        text: "Manfaatkan puasa Senin & Kamis. Selain bernilai ibadah, puasa sangat efektif memangkas anggaran makan siang. Sahur dan berbuka bisa dirapel dengan menu hemat di kos.",
        modes: ["critical", "extreme"],
        magicCom: null
    },
    {
        id: "seminar",
        title: "Berburu Seminar & Rapat",
        icon: "fa-solid fa-school",
        text: "Pantau info BEM, seminar nasional, rapat UKM, atau sidang skripsi senior. Biasanya ada sisa nasi kotak atau setidaknya gorengan dan air mineral gratis yang lumayan untuk mengganjal perut.",
        modes: ["safe", "warning", "critical", "extreme"],
        magicCom: null
    },
    {
        id: "angkringan",
        title: "Strategi Angkringan Malam",
        icon: "fa-solid fa-store",
        text: "Nasi kucing angkringan Jogja (biasanya Rp3.000 per bungkus) ditambah 2 gorengan dan kuah jahe hangat adalah solusi penyelamat perut lapar di malam hari dengan modal di bawah Rp10.000.",
        modes: ["warning", "critical", "extreme"],
        magicCom: null,
        city: "yogyakarta"
    },
    {
        id: "rapel",
        title: "Makan Dirapel (2x Sehari)",
        icon: "fa-solid fa-arrows-to-dot",
        text: "Sesuaikan jam makanmu: makan berat pertama di jam 11:00 siang (dirapel untuk sarapan & makan siang), dan makan berat kedua di jam 18:00 sore. Sisa budget kecil di malam hari bisa untuk gorengan.",
        modes: ["critical", "extreme"],
        magicCom: false
    }
];

// STATE MANAGEMENT
let appState = {
    money: 133000,
    days: 10,
    hasRiceCooker: true,
    hasStock: false,
    city: "yogyakarta",
    journal: [] // Array of { day: 1, spent: 7800, isChecked: false, result: 'survived' }
};

// DOM ELEMENTS
const moneyInput = document.getElementById("money-input");
const daysInput = document.getElementById("days-input");
const daysVal = document.getElementById("days-val");
const riceCookerToggle = document.getElementById("rice-cooker-toggle");
const stockToggle = document.getElementById("stock-toggle");
const citySelect = document.getElementById("city-select");

const statusCard = document.getElementById("status-card");
const statusBadge = document.getElementById("status-badge");
const dailyAllowanceVal = document.getElementById("daily-allowance-val");
const survivalRatingVal = document.getElementById("survival-rating-val");
const statusBar = document.getElementById("status-bar");
const statusMessage = document.getElementById("status-message");

const initialPurchaseSection = document.getElementById("initial-purchase-section");
const initialShoppingList = document.getElementById("initial-shopping-list");
const totalInitialVal = document.getElementById("total-initial-val");
const remainingLaukTotal = document.getElementById("remaining-lauk-total");
const dailyLaukVal = document.getElementById("daily-lauk-val");
const laukMenuText = document.getElementById("lauk-menu-text");

const laukTitleEl = document.getElementById("lauk-title-el");
const laukDescEl = document.getElementById("lauk-desc-el");
const laukRemainingLabel = document.getElementById("lauk-remaining-label");
const laukDailyLabel = document.getElementById("lauk-daily-label");

const daysGrid = document.getElementById("days-grid");
const daysSurvivedCount = document.getElementById("days-survived-count");
const totalSpentVal = document.getElementById("total-spent-val");
const remainingBalanceVal = document.getElementById("remaining-balance-val");
const resetJournalBtn = document.getElementById("reset-journal-btn");

const simSaveAmount = document.getElementById("sim-save-amount");
const simNewBudget = document.getElementById("sim-new-budget");
const simBudgetDiff = document.getElementById("sim-budget-diff");

const tipsContainer = document.getElementById("tips-container");
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

// INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
    loadStateFromStorage();
    setupEventListeners();
    recalculate();
});

// LOAD STATE
function loadStateFromStorage() {
    const savedState = localStorage.getItem("survival_kos_state");
    if (savedState) {
        try {
            const parsed = JSON.parse(savedState);
            appState = { ...appState, ...parsed };
            
            // Sync UI inputs
            moneyInput.value = appState.money;
            daysInput.value = appState.days;
            daysVal.innerText = `${appState.days} Hari`;
            riceCookerToggle.checked = appState.hasRiceCooker;
            stockToggle.checked = appState.hasStock;
            citySelect.value = appState.city;
        } catch (e) {
            console.error("Error reading saved localStorage state:", e);
        }
    }
}

// SAVE STATE
function saveStateToStorage() {
    localStorage.setItem("survival_kos_state", JSON.stringify(appState));
}

// EVENT LISTENERS
function setupEventListeners() {
    moneyInput.addEventListener("input", (e) => {
        appState.money = parseInt(e.target.value) || 0;
        recalculate();
    });
    
    daysInput.addEventListener("input", (e) => {
        const val = parseInt(e.target.value);
        appState.days = val;
        daysVal.innerText = `${val} Hari`;
        recalculate();
    });
    
    riceCookerToggle.addEventListener("change", (e) => {
        appState.hasRiceCooker = e.target.checked;
        recalculate();
    });
    
    stockToggle.addEventListener("change", (e) => {
        appState.hasStock = e.target.checked;
        recalculate();
    });
    
    citySelect.addEventListener("change", (e) => {
        appState.city = e.target.value;
        recalculate();
    });
    
    resetJournalBtn.addEventListener("click", () => {
        if (confirm("Apakah kamu yakin ingin me-reset jurnal pengeluaran harianmu?")) {
            resetJournal();
        }
    });

    if (simSaveAmount) {
        simSaveAmount.addEventListener("input", () => {
            recalculate();
        });
    }

    // TABS SYSTEM
    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            tabButtons.forEach(b => b.classList.remove("active"));
            tabContents.forEach(c => c.classList.remove("active"));
            
            btn.classList.add("active");
            const targetTab = document.getElementById(btn.dataset.tab);
            if (targetTab) {
                targetTab.classList.add("active");
            }
        });
    });
}

// CALCULATE & RENDER ALL
function recalculate() {
    // Sync stock toggle state with magic com
    const stockCard = stockToggle.closest(".toggle-card");
    if (!appState.hasRiceCooker) {
        appState.hasStock = false;
        stockToggle.checked = false;
        stockToggle.disabled = true;
        if (stockCard) stockCard.classList.add("disabled");
    } else {
        stockToggle.disabled = false;
        if (stockCard) stockCard.classList.remove("disabled");
    }

    const mult = CITY_MULTIPLIERS[appState.city] || 1.0;
    
    // 1. Calculate general stats
    const totalCash = appState.money;
    const totalDays = appState.days;
    const dailyRawBudget = totalDays > 0 ? (totalCash / totalDays) : 0;
    
    // Determine Survival Mode
    let mode = "safe";
    let statusText = "Mode Standar";
    let rating = "Napas Lega 😊";
    let message = "";
    let colorClass = "safe";
    
    const limitSafe = 30000 * mult;
    const limitHemat = 15000 * mult;
    const limitKritis = 10000 * mult;
    
    if (dailyRawBudget >= limitSafe) {
        mode = "safe";
        statusText = "Mode Standar";
        rating = "Napas Lega 😊";
        message = "Anggaranmu aman! Kamu bisa makan teratur 3 kali sehari di warung rames atau burjo dengan tenang.";
        colorClass = "safe";
    } else if (dailyRawBudget >= limitHemat) {
        mode = "warning";
        statusText = "Mode Hemat";
        rating = "Harus Waspada 🤨";
        message = "Budget mulai menipis. Sebaiknya kurangi jajan cemilan atau minum es manis. Makan rames dasar atau gorengan jadi andalan.";
        colorClass = "warning";
    } else if (dailyRawBudget >= limitKritis) {
        mode = "critical";
        statusText = "Mode Kritis";
        rating = "Survival Siaga 🥺";
        message = "Dompet krisis! Jika punya rice cooker, segera belanja bahan pokok di kosan agar anggaran lauk harian tetap rasional.";
        colorClass = "critical";
    } else {
        mode = "extreme";
        statusText = "Mode Ekstrem";
        rating = "Survival Akut 💀";
        message = "DARURAT! Anggaran harianmu sangat kecil. Kamu harus berstrategi ketat dengan nasi kuah gratis, puasa, atau cari sisa makanan seminar.";
        colorClass = "extreme";
    }
    
    // Update Theme Color Variables dynamically (muted "ink stamp" palette)
    let themeColor = "#2F6B4F"; // Safe — stamp green
    if (mode === "warning") themeColor = "#B67F1E"; // Warning — mustard ink
    if (mode === "critical") themeColor = "#C2571B"; // Critical — burnt orange ink
    if (mode === "extreme") themeColor = "#B23B2E"; // Extreme — stamp red

    document.documentElement.style.setProperty('--accent', themeColor);
    document.documentElement.style.setProperty('--accent-glow', themeColor + '29');
    
    // Update Dashboard UI
    statusBadge.innerText = statusText;
    statusBadge.style.backgroundColor = themeColor;
    dailyAllowanceVal.innerText = formatRupiah(Math.round(dailyRawBudget));
    survivalRatingVal.innerText = rating;
    survivalRatingVal.style.color = themeColor;
    statusMessage.innerText = message;
    
    // Set Status Bar Width
    const percent = Math.min(100, Math.max(5, (dailyRawBudget / (45000 * mult)) * 100));
    statusBar.style.width = `${percent}%`;
    statusBar.style.backgroundColor = themeColor;
    
    // Manage alert pulsing for extreme mode
    statusCard.className = "status-card";
    if (mode === "extreme") {
        statusCard.classList.add("extreme");
    }
    
    // 2. Shopping Plan Logic (Tab 1)
    let initialList = [];
    let initialTotalCost = 0;
    
    // Base prices (Yogyakarta)
    const prices = {
        beras: Math.round(24000 * mult), // 1.5kg
        telur: Math.round(15000 * mult), // 1/2 kg
        mi: Math.round(10000 * mult)     // 3 packs + bonus
    };
    
    if (appState.hasRiceCooker && !appState.hasStock) {
        // Recommend initial shopping to secure carbs & protein
        initialList = [
            { name: "Beras (1.5 kg)", price: prices.beras },
            { name: "Telur (1/2 kg, ~8 butir)", price: prices.telur },
            { name: "Mi Instan (3 bungkus) & Kecap", price: prices.mi }
        ];
        initialTotalCost = prices.beras + prices.telur + prices.mi;
        
        // Check if cash is enough for initial purchase
        if (totalCash <= initialTotalCost) {
            // Cash is too small, cancel initial purchase recommendation
            initialList = [];
            initialTotalCost = 0;
        }
    }
    
    // Render initial shopping list
    initialShoppingList.innerHTML = "";
    if (initialList.length > 0) {
        initialPurchaseSection.style.display = "block";
        initialList.forEach(item => {
            const li = document.createElement("li");
            li.className = "shopping-item";
            li.innerHTML = `
                <span class="item-name">${item.name}</span>
                <span class="item-price">${formatRupiah(item.price)}</span>
            `;
            initialShoppingList.appendChild(li);
        });
        totalInitialVal.innerText = formatRupiah(initialTotalCost);
    } else {
        initialPurchaseSection.style.display = "none";
        totalInitialVal.innerText = "Rp0";
    }
    
    // Lauk calculations
    const remainingLaukSum = Math.max(0, totalCash - initialTotalCost);
    const dailyLaukSum = totalDays > 0 ? (remainingLaukSum / totalDays) : 0;
    
    remainingLaukTotal.innerText = formatRupiah(remainingLaukSum);
    dailyLaukVal.innerText = formatRupiah(Math.round(dailyLaukSum));

    // Dynamic labels based on magic com status
    if (appState.hasRiceCooker) {
        laukTitleEl.innerHTML = `<i class="fa-solid fa-utensils"></i> Jatah Lauk Harian Matang`;
        laukDescEl.innerText = "Setelah belanja awal, sisa uang digunakan untuk beli lauk matang/sayur per hari.";
        laukRemainingLabel.innerText = "Sisa Anggaran Lauk:";
        laukDailyLabel.innerText = "Budget Lauk / Hari:";
    } else {
        laukTitleEl.innerHTML = `<i class="fa-solid fa-utensils"></i> Anggaran Makan Harian Matang`;
        laukDescEl.innerText = "Tanpa alat masak, seluruh uang digunakan untuk membeli makanan matang (nasi + lauk) per hari.";
        laukRemainingLabel.innerText = "Sisa Anggaran Makan:";
        laukDailyLabel.innerText = "Budget Makan / Hari:";
    }
    
    // Lauk Menu text recommendations
    let laukMenuRecommendation = "";
    if (appState.hasRiceCooker) {
        if (dailyLaukSum >= 15000 * mult) {
            laukMenuRecommendation = "Nasi aman di kos. Kamu bisa makan protein warteg mewah (Ayam/Ikan) seharga Rp12.000 - Rp15.000 ditambah sayur hangat.";
        } else if (dailyLaukSum >= 8000 * mult) {
            laukMenuRecommendation = "Nasi aman di kos. Kamu bisa beli sayur matang porsi sedang (Rp4.000) dan tahu/tempe/telur dadar warteg (Rp4.000) untuk dibagi 2x makan.";
        } else if (dailyLaukSum >= 4000 * mult) {
            laukMenuRecommendation = "Nasi aman di kos. Beli kuah sayur rames (Rp2.000) ditambah tempe bacem atau telur rebus masakan sendiri di rice cooker (dari stok telur modal awal).";
        } else {
            laukMenuRecommendation = "Nasi aman di kos. Kamu harus mengandalkan telur rebus dari modal awal atau lauk tempe/gorengan paling murah sekali sehari.";
        }
    } else {
        // No rice cooker
        if (dailyRawBudget >= 30000 * mult) {
            laukMenuRecommendation = "Makan di luar aman. Bisa beli nasi rames komplit/nasi ayam di burjo atau warteg 3 kali sehari.";
        } else if (dailyRawBudget >= 15000 * mult) {
            laukMenuRecommendation = "Makan 2 kali sehari di warteg. Pilih menu nasi sayur + tempe/tahu bacem (sekitar Rp10.000 per porsi). Bawa minum air dari kos.";
        } else if (dailyRawBudget >= 8000 * mult) {
            laukMenuRecommendation = "Beli nasi rames paling hemat di warteg (Rp8.000), dirapel makan 1-2 kali sehari. Beli nasi kucing angkringan di malam hari.";
        } else {
            laukMenuRecommendation = "Makan berat hanya 1x sehari di sore hari (dirapel). Beli nasi putih lalu minta siram aneka bumbu/kuah kuah yang banyak + 2 gorengan (Rp7.000 total).";
        }
    }
    laukMenuText.innerText = laukMenuRecommendation;
    
    // 3. Sync & Render Journal (Tab 2)
    syncJournalState(totalDays, Math.round(dailyLaukSum), initialTotalCost);
    
    // 4. Render Tips (Tab 3)
    renderTips(mode);
    
    // Save state
    saveStateToStorage();
}

// SYNC JOURNAL DAY CARDS WITH STATE
function syncJournalState(totalDays, dailyLaukLimit, initialCost) {
    // If journal length is different, resize it while preserving checks
    if (appState.journal.length !== totalDays) {
        const oldJournal = [...appState.journal];
        appState.journal = [];
        
        for (let d = 1; d <= totalDays; d++) {
            const found = oldJournal.find(j => j.day === d);
            if (found) {
                appState.journal.push(found);
            } else {
                appState.journal.push({
                    day: d,
                    spent: dailyLaukLimit,
                    isChecked: false,
                    result: 'survived'
                });
            }
        }
    }
    
    // Render journal grid HTML
    const limitLabel = appState.hasRiceCooker ? "Batas Lauk" : "Batas Makan";
    daysGrid.innerHTML = "";
    appState.journal.forEach(j => {
        const card = document.createElement("div");
        card.className = "day-card";
        if (j.isChecked) {
            card.classList.add(j.result === "survived" ? "survived" : "failed");
        }
        
        card.innerHTML = `
            <span class="day-label">Hari ${j.day}</span>
            <span class="day-limit">${limitLabel}: ${formatRupiah(dailyLaukLimit)}</span>
            <div class="day-input-wrapper">
                <span>Rp</span>
                <input type="number" class="day-spend-input" value="${j.spent}" min="0" step="500" ${j.isChecked ? 'disabled' : ''}>
            </div>
            <div class="day-actions">
                <button class="btn-checkbox" data-day="${j.day}">
                    <i class="${j.isChecked ? 'fa-solid fa-square-check' : 'fa-regular fa-square'}"></i> 
                    ${j.isChecked ? 'Log!' : 'Selesai'}
                </button>
            </div>
        `;
        
        // Add events to input
        const input = card.querySelector(".day-spend-input");
        input.addEventListener("change", (e) => {
            const value = parseInt(e.target.value) || 0;
            j.spent = value;
            saveStateToStorage();
        });
        
        // Add events to checkbox button
        const checkBtn = card.querySelector(".btn-checkbox");
        checkBtn.addEventListener("click", () => {
            toggleDayLog(j.day, input, dailyLaukLimit);
        });
        
        daysGrid.appendChild(card);
    });
    
    calculateJournalStatistics(initialCost);
}

// TOGGLE LOG FOR A SPECIFIC DAY
function toggleDayLog(dayNum, inputElem, limit) {
    const j = appState.journal.find(x => x.day === dayNum);
    if (!j) return;
    
    if (j.isChecked) {
        // Uncheck
        j.isChecked = false;
        j.result = "survived";
    } else {
        // Check
        j.isChecked = true;
        const spentVal = parseInt(inputElem.value) || 0;
        j.spent = spentVal;
        j.result = spentVal <= limit ? "survived" : "failed";
    }
    
    recalculate();
}

// RESET JOURNAL LOGS
function resetJournal() {
    appState.journal = [];
    recalculate();
}

// JOURNAL STATS CALCULATIONS
function calculateJournalStatistics(initialCost) {
    let daysSurvived = 0;
    let totalSpent = initialCost; // Initial grocery purchase is part of the spend
    
    appState.journal.forEach(j => {
        if (j.isChecked) {
            daysSurvived++;
            totalSpent += j.spent;
        }
    });
    
    const remainingRealBalance = Math.max(0, appState.money - totalSpent);
    const totalDays = appState.days;
    const remainingDays = totalDays - daysSurvived;
    
    daysSurvivedCount.innerText = `${daysSurvived} / ${totalDays}`;
    totalSpentVal.innerText = formatRupiah(totalSpent);
    remainingBalanceVal.innerText = formatRupiah(remainingRealBalance);

    // Predictive Saving Simulator Calculation
    if (simSaveAmount && simNewBudget && simBudgetDiff) {
        const saveTarget = parseInt(simSaveAmount.value) || 0;
        
        // Baseline remaining daily budget
        let baselineDaily = 0;
        let newDaily = 0;
        let diff = 0;
        
        if (remainingDays > 0) {
            baselineDaily = remainingRealBalance / remainingDays;
            
            if (remainingDays > 1) {
                // If we save money tomorrow, the saved money gets distributed to the *subsequent* days
                // Tomorrow we spend: baselineDaily - saveTarget
                // Leftover money is: remainingRealBalance - (baselineDaily - saveTarget) = baselineDaily * (remainingDays - 1) + saveTarget
                // Distributed to (remainingDays - 1) days:
                newDaily = (remainingRealBalance - (baselineDaily - saveTarget)) / (remainingDays - 1);
            } else {
                // If only 1 day left, saving tomorrow doesn't distribute to future days
                newDaily = Math.max(0, baselineDaily - saveTarget);
            }
            diff = newDaily - baselineDaily;
        }
        
        simNewBudget.innerText = formatRupiah(Math.round(newDaily));
        simBudgetDiff.innerText = `(${diff >= 0 ? '+' : ''}${formatRupiah(Math.round(diff))})`;
        
        if (diff >= 0) {
            simNewBudget.style.color = "var(--ink-safe)";
            simBudgetDiff.style.color = "var(--ink-safe)";
        } else {
            simNewBudget.style.color = "var(--ink-extreme)";
            simBudgetDiff.style.color = "var(--ink-extreme)";
        }
    }
}

// RENDER TIPS BASED ON ACTIVE STATE
const CITY_DISPLAY_NAMES = {
    yogyakarta: { title: "Jogja", desc: "mahasiswa Jogja" },
    malang: { title: "Malang", desc: "mahasiswa Malang" },
    bandung: { title: "Bandung", desc: "mahasiswa Bandung" },
    depok: { title: "Depok", desc: "mahasiswa Depok" },
    jakarta: { title: "Jakarta", desc: "mahasiswa Jakarta" }
};

function renderTips(currentMode) {
    tipsContainer.innerHTML = "";
    
    // Update tips title and description dynamically based on selected city
    const cityInfo = CITY_DISPLAY_NAMES[appState.city] || { title: "Jogja", desc: "mahasiswa Jogja" };
    const tipsTitleEl = document.getElementById("tips-title-el");
    const tipsDescEl = document.getElementById("tips-desc-el");
    if (tipsTitleEl) {
        tipsTitleEl.innerHTML = `<i class="fa-solid fa-graduation-cap"></i> Tips Survival Anak Kos ${cityInfo.title}`;
    }
    if (tipsDescEl) {
        tipsDescEl.innerText = `Trik cerdas bertahan hidup yang dihimpun dari kearifan lokal ${cityInfo.desc}.`;
    }
    
    // Filter tips based on current state (mode, magicCom availability, and city)
    const filtered = TIPS_POOL.filter(tip => {
        // Match mode
        if (!tip.modes.includes(currentMode)) return false;
        // Match magic com
        if (tip.magicCom !== null && tip.magicCom !== appState.hasRiceCooker) return false;
        // Match city
        if (tip.city && tip.city !== appState.city) return false;
        
        return true;
    });
    
    // If no specific tips match, load default basic tips (but filter out magic com tips if user has no magic com)
    let displayList = filtered;
    if (displayList.length === 0) {
        displayList = TIPS_POOL.slice(0, 4).filter(tip => {
            if (tip.magicCom !== null && tip.magicCom !== appState.hasRiceCooker) return false;
            return true;
        });
    }
    
    displayList.forEach(tip => {
        const card = document.createElement("div");
        card.className = "tip-card";
        card.innerHTML = `
            <div class="tip-icon"><i class="${tip.icon}"></i></div>
            <div class="tip-content">
                <h4>${tip.title}</h4>
                <p>${tip.text}</p>
            </div>
        `;
        tipsContainer.appendChild(card);
    });
}

// ============================================================
// SOS EMERGENCY LOGIC
// ============================================================
let activeSosStyle = "lucu";

const sosModal = document.getElementById("sos-modal");
const sosTriggerBtn = document.getElementById("sos-trigger-btn");
const closeSosBtn = document.getElementById("close-sos-btn");
const copySosBtn = document.getElementById("copy-sos-btn");
const waSosBtn = document.getElementById("wa-sos-btn");
const sosPreviewText = document.getElementById("sos-preview-text");
const styleTabs = document.querySelectorAll(".style-tab");

if (sosTriggerBtn) {
    sosTriggerBtn.addEventListener("click", () => {
        updateSosMessage();
        sosModal.style.display = "flex";
    });
}

if (closeSosBtn) {
    closeSosBtn.addEventListener("click", () => {
        sosModal.style.display = "none";
    });
}

// Close when clicking outside content
window.addEventListener("click", (e) => {
    if (e.target === sosModal) {
        sosModal.style.display = "none";
    }
});

// Style Tabs Switcher
styleTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        styleTabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        activeSosStyle = tab.dataset.style;
        updateSosMessage();
    });
});

// Update SOS Message based on active state variables
function updateSosMessage() {
    const cash = appState.money;
    const days = appState.days;
    const mult = CITY_MULTIPLIERS[appState.city] || 1.0;
    
    // Recalculate initial groceries cost to match tab 1
    let initialTotalCost = 0;
    if (appState.hasRiceCooker && !appState.hasStock) {
        const prices = {
            beras: Math.round(24000 * mult),
            telur: Math.round(15000 * mult),
            mi: Math.round(10000 * mult)
        };
        const cost = prices.beras + prices.telur + prices.mi;
        if (cash > cost) {
            initialTotalCost = cost;
        }
    }
    
    const remainingLaukSum = Math.max(0, cash - initialTotalCost);
    const dailyLaukSum = days > 0 ? Math.round(remainingLaukSum / days) : 0;
    const cityCapitalized = appState.city.charAt(0).toUpperCase() + appState.city.slice(1);
    
    // Label type (Lauk vs Makan)
    const budgetLabel = appState.hasRiceCooker ? "lauk harian" : "makan harian";
    const budgetDetailLabel = appState.hasRiceCooker ? "Budget lauk harian" : "Budget makan harian";
    
    let message = "";
    
    if (activeSosStyle === "lucu") {
        message = `Panggilan darurat dari ${cityCapitalized}! 🚨\n\nInfo Keuangan Kos:\n• Sisa dana: ${formatRupiah(cash)}\n• Hari bertahan: ${days} hari lagi\n• ${budgetDetailLabel}: ${formatRupiah(dailyLaukSum)} / hari\n\nKondisi saat ini sangat genting, mendekati mode puasa berturut-turut. Kalau dompetmu lagi tebal, pinjam dulu seratus ya? Nanti langsung diganti pas kiriman mendarat! 🙏😭 #SurvivalKos`;
    } else if (activeSosStyle === "akademik") {
        message = `Yth. Rekan Terdekat,\n\nBerdasarkan kalkulasi laporan neraca keuangan harian saya di ${cityCapitalized}, terdapat ketidakseimbangan likuiditas yang signifikan:\n• Sisa Saldo: ${formatRupiah(cash)}\n• Periode Bertahan: ${days} hari\n• Alokasi Dana Efektif (${budgetLabel}): ${formatRupiah(dailyLaukSum)} / hari\n\nSehubungan dengan hal tersebut, apabila terdapat kelonggaran finansial, saya bermaksud mengajukan pinjaman jangka pendek sebesar Rp100.000 untuk menstabilkan konsumsi dasar. Atas perhatian dan bantuannya, saya ucapkan terima kasih.`;
    } else {
        // ortu
        message = `Assalamualaikum Wr. Wb. Ibu/Bapak,\n\nSemoga Ibu dan Bapak selalu dalam keadaan sehat dan dilancarkan rezekinya. Aamiin.\n\nSekadar mengabarkan kondisi di kos ${cityCapitalized}, saat ini sisa uang bulanan tinggal ${formatRupiah(cash)} untuk digunakan selama ${days} hari ke depan (sekitar ${formatRupiah(dailyLaukSum)} per hari setelah disisihkan untuk kebutuhan ${budgetLabel}).\n\nJika ada kelonggaran rezeki, mohon bantuan kirimannya dipercepat sedikit nggih Pak/Bu. Mohon maaf mengganggu waktunya, terima kasih banyak sebelumnya.`;
    }
    
    sosPreviewText.innerText = message;
    
    // Update WA link
    if (waSosBtn) {
        waSosBtn.href = `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
    }
}

// Copy to Clipboard
if (copySosBtn) {
    copySosBtn.addEventListener("click", () => {
        const text = sosPreviewText.innerText;
        navigator.clipboard.writeText(text).then(() => {
            const origText = copySosBtn.innerHTML;
            copySosBtn.innerHTML = `<i class="fa-solid fa-check"></i> Berhasil Disalin!`;
            setTimeout(() => {
                copySosBtn.innerHTML = origText;
            }, 2000);
        }).catch(err => {
            console.error("Gagal menyalin teks: ", err);
        });
    });
}

// HELPER: CURRENCY FORMATTING
function formatRupiah(number) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0
    }).format(number);
}

// ============================================================
// DECISION WHEEL (MAKAN APA?) LOGIC
// ============================================================
const WHEEL_ITEMS = [
    { name: "Indomie Rebus + Telur", basePrice: 8000, desc: "Penyelamat klasik tanggal tua. Kuah hangat gurih penenang jiwa lara." },
    { name: "Nasi Rames Sayur Lodeh", basePrice: 6000, desc: "Sehat, murah, berserat. Minta siram kuah lodeh banjir agar makin nikmat." },
    { name: "Nasi Kucing + Gorengan", basePrice: 5000, desc: "Menu andalan angkringan. Porsi kecil tapi nendang jika ditambah sate usus." },
    { name: "Nasi Putih + Telur Dadar", basePrice: 7000, desc: "Protein hewani terjangkau. Tambahkan sedikit kecap manis di atas telur hangat." },
    { name: "Promag + Air Putih Hangat", basePrice: 500, desc: "Menu legendaris pertahanan terakhir ketika dompet benar-benar Rp0." },
    { name: "Nasi Goreng Burjo Polos", basePrice: 10000, desc: "Mewah di saat krisis. Karbohidrat melimpah digoreng gurih khas abang burjo." },
    { name: "Nasi Putih Kuah Banjir", basePrice: 3000, desc: "Hemat ekstrem! Hanya beli nasi putih lalu minta disiram kuah sop dan rendang." },
    { name: "Tahu Tempe Bacem", basePrice: 4000, desc: "Menu manis gurih kaya protein nabati peneman nasi putih hangat di kos." }
];

const wheelCanvas = document.getElementById("wheel-canvas");
const spinBtn = document.getElementById("spin-wheel-btn");
const wheelMenuTitle = document.getElementById("wheel-menu-title");
const wheelMenuPrice = document.getElementById("wheel-menu-price");
const wheelMenuDesc = document.getElementById("wheel-menu-desc");
const wheelResultCard = document.getElementById("wheel-result-card");

let wheelColors = ["#eae6dd", "#e2dbcc", "#d5cdbd", "#bd4c1b", "#2f6b4f", "#b23b2e", "#f2c230", "#6c6250"];
let currentAngle = 0;
let isSpinning = false;

// Draw the static wheel initially
if (wheelCanvas) {
    drawWheel();
    
    // Redraw if tab is switched to wheel
    const wheelTabBtn = document.querySelector("[data-tab='tab-wheel']");
    if (wheelTabBtn) {
        wheelTabBtn.addEventListener("click", () => {
            setTimeout(drawWheel, 100);
        });
    }
}

function drawWheel() {
    if (!wheelCanvas) return;
    const ctx = wheelCanvas.getContext("2d");
    const size = wheelCanvas.width;
    const center = size / 2;
    const radius = center - 6;
    const sliceAngle = (2 * Math.PI) / WHEEL_ITEMS.length;

    ctx.clearRect(0, 0, size, size);

    WHEEL_ITEMS.forEach((item, index) => {
        const angle = currentAngle + index * sliceAngle;
        
        // Draw sector slice
        ctx.beginPath();
        ctx.moveTo(center, center);
        ctx.arc(center, center, radius, angle, angle + sliceAngle);
        ctx.closePath();
        ctx.fillStyle = wheelColors[index % wheelColors.length];
        ctx.fill();
        ctx.strokeStyle = "#26201A";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Draw sector text label
        ctx.save();
        ctx.translate(center, center);
        ctx.rotate(angle + sliceAngle / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = (ctx.fillStyle === "#bd4c1b" || ctx.fillStyle === "#2f6b4f" || ctx.fillStyle === "#b23b2e" || ctx.fillStyle === "#6c6250") ? "#f8f3e6" : "#26201A";
        ctx.font = "bold 9px 'Lora', serif";
        
        // Limit string size for small slices
        let name = item.name;
        if (name.length > 18) name = name.substring(0, 16) + "...";
        ctx.fillText(name, radius - 15, 3);
        ctx.restore();
    });

    // Draw center pin ring
    ctx.beginPath();
    ctx.arc(center, center, 14, 0, 2 * Math.PI);
    ctx.fillStyle = "#f8f3e6";
    ctx.fill();
    ctx.strokeStyle = "#26201A";
    ctx.lineWidth = 2.5;
    ctx.stroke();
}

if (spinBtn) {
    spinBtn.addEventListener("click", () => {
        if (isSpinning) return;
        isSpinning = true;
        spinBtn.disabled = true;
        wheelResultCard.classList.remove("active-result");
        wheelMenuTitle.innerText = "Memutar...";
        wheelMenuPrice.innerText = "-";
        wheelMenuDesc.innerText = "Memilih menu terbaik untuk kantongmu...";

        const spinDuration = 4000; // 4 seconds animation
        const startTimestamp = performance.now();
        const baseSpins = 4 + Math.random() * 4; // rotate 4 to 8 times
        const targetRotation = baseSpins * 2 * Math.PI;
        const initialAngle = currentAngle;

        function animate(timestamp) {
            const elapsed = timestamp - startTimestamp;
            const progress = Math.min(elapsed / spinDuration, 1);
            
            // Ease-out cubic formula
            const ease = 1 - Math.pow(1 - progress, 3);
            currentAngle = initialAngle + ease * targetRotation;
            drawWheel();

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                finalizeSpin();
            }
        }
        requestAnimationFrame(animate);
    });
}

function finalizeSpin() {
    isSpinning = false;
    spinBtn.disabled = false;

    const sliceAngle = (2 * Math.PI) / WHEEL_ITEMS.length;
    // Normalize currentAngle to 0 - 2PI
    const normAngle = (currentAngle % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
    
    // The pointer points downwards (which is at 1.5 * Math.PI or -Math.PI/2 relative to canvas drawing angles)
    // To match canvas rotation: pointer position index calculations
    const pointerOffset = 1.5 * Math.PI; 
    let itemIndex = Math.floor((pointerOffset - normAngle + 2 * Math.PI) % (2 * Math.PI) / sliceAngle);
    if (itemIndex < 0 || itemIndex >= WHEEL_ITEMS.length) {
        itemIndex = 0;
    }

    const selected = WHEEL_ITEMS[itemIndex];
    const mult = CITY_MULTIPLIERS[appState.city] || 1.0;
    const finalPrice = Math.round(selected.basePrice * mult);

    // Apply active-result stamp pop
    wheelResultCard.classList.add("active-result");
    
    // Update texts
    wheelMenuTitle.innerText = selected.name;
    wheelMenuPrice.innerText = formatRupiah(finalPrice);
    wheelMenuDesc.innerText = selected.desc;
}

