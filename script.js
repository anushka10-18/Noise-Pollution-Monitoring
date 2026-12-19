// Chart.js initialization
let noiseChart;
let historyData = [];
let readings = [];
let peakValue = 0;
let sumValues = 0;
let countValues = 0;

// Initialize chart
function initChart() {
    const ctx = document.getElementById('noiseChart').getContext('2d');
    noiseChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'Noise Level (dB)',
                data: [],
                borderColor: '#00adb5',
                backgroundColor: 'rgba(0, 173, 181, 0.1)',
                fill: true,
                tension: 0.4,
                pointRadius: 4,
                pointHoverRadius: 6,
                pointBackgroundColor: '#00adb5'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: {
                        color: '#ffffff'
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    title: {
                        display: true,
                        text: 'Decibels (dB)',
                        color: '#a0a0b0'
                    },
                    ticks: {
                        color: '#a0a0b0'
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    title: {
                        display: true,
                        text: 'Reading Number',
                        color: '#a0a0b0'
                    },
                    ticks: {
                        color: '#a0a0b0'
                    }
                }
            }
        }
    });
}

// Update gauge display
function updateGauge(dbValue) {
    const percentage = (dbValue / 90) * 100;
    const angle = (dbValue / 90) * 180 - 90;
    
    document.getElementById('gaugeValue').textContent = dbValue;
    document.getElementById('gaugeMarker').style.transform = `rotate(${angle}deg)`;
    document.getElementById('currentDb').textContent = dbValue;
    document.getElementById('liveDbValue').textContent = dbValue;
    
    // Update status
    const statusDiv = document.getElementById('noiseStatus');
    const homeStatus = document.getElementById('liveStatus');
    const statusIcon = document.getElementById('statusIcon');
    
    if (dbValue <= 50) {
        statusDiv.innerHTML = '<span class="status-icon">🔇</span><span class="status-text">Quiet</span>';
        homeStatus.textContent = 'Quiet';
        statusIcon.innerHTML = '🔇';
        statusDiv.style.background = 'rgba(76, 175, 80, 0.2)';
    } else if (dbValue < 75) {
        statusDiv.innerHTML = '<span class="status-icon">⚠️</span><span class="status-text">Moderate</span>';
        homeStatus.textContent = 'Moderate';
        statusIcon.innerHTML = '⚠️';
        statusDiv.style.background = 'rgba(255, 193, 7, 0.2)';
    } else {
        statusDiv.innerHTML = '<span class="status-icon">🔊</span><span class="status-text">High Noise!</span>';
        homeStatus.textContent = 'High';
        statusIcon.innerHTML = '🔊';
        statusDiv.style.background = 'rgba(244, 67, 54, 0.2)';
    }
    
    // Update statistics
    updateStatistics(dbValue);
}

// Update statistics (peak, average)
function updateStatistics(dbValue) {
    readings.push(dbValue);
    if (readings.length > 100) readings.shift();
    
    if (dbValue > peakValue) {
        peakValue = dbValue;
        document.getElementById('peakDb').textContent = peakValue;
    }
    
    sumValues += dbValue;
    countValues++;
    const avgValue = Math.round(sumValues / countValues);
    document.getElementById('avgDb').textContent = avgValue;
    
    // Update timestamp
    const now = new Date();
    document.getElementById('lastUpdate').textContent = now.toLocaleTimeString();
    
    // Update chart
    updateChart(dbValue);
}

// Update chart with new data
function updateChart(dbValue) {
    historyData.push(dbValue);
    if (historyData.length > 20) historyData.shift();
    
    const labels = historyData.map((_, i) => i + 1);
    noiseChart.data.labels = labels;
    noiseChart.data.datasets[0].data = historyData;
    noiseChart.update();
}

// Simulate random data (replace with actual API call)
function simulateData() {
    // Generate random dB between 0-90 for demo
    // In production, replace this with actual API call to Arduino Cloud
    const randomValue = Math.floor(Math.random() * 90);
    updateGauge(randomValue);
}

// ============================================
// FOR ACTUAL IMPLEMENTATION WITH ARDUINO CLOUD API
// ============================================
// Uncomment and configure this section for real data
/*
async function getNoiseLevel() {
    const CLIENT_ID = "YOUR_CLIENT_ID";
    const CLIENT_SECRET = "YOUR_CLIENT_SECRET";
    const THING_ID = "YOUR_THING_ID";
    
    async function getAccessToken() {
        const response = await fetch("https://api2.arduino.cc/iot/v1/clients/token", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
                grant_type: "client_credentials",
                client_id: CLIENT_ID,
                client_secret: CLIENT_SECRET,
                audience: "https://api2.arduino.cc/iot"
            })
        });
        const data = await response.json();
        return data.access_token;
    }
    
    try {
        const token = await getAccessToken();
        const response = await fetch(
            `https://api2.arduino.cc/iot/v2/things/${THING_ID}/properties/noiselevel/value`,
            { headers: { "Authorization": `Bearer ${token}` } }
        );
        const data = await response.json();
        return data.value;
    } catch (error) {
        console.error("Error fetching data:", error);
        return null;
    }
}

async function fetchRealData() {
    const dbValue = await getNoiseLevel();
    if (dbValue !== null) {
        updateGauge(dbValue);
    }
    setTimeout(fetchRealData, 2000);
}
*/

// Navigation active state
function setActiveNav() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Mobile menu toggle
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Smooth scroll for anchor links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Contact form handling (for FormSubmit.co)
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            // FormSubmit.co handles the submission
            // Just show a loading message
            const submitBtn = form.querySelector('.btn-submit');
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
        });
    }
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    initChart();
    initMobileMenu();
    initSmoothScroll();
    initContactForm();
    setActiveNav();
    
    // Start simulation (replace with fetchRealData() for actual API)
    simulateData();
    setInterval(simulateData, 2000);
    
    // Update active nav on scroll
    window.addEventListener('scroll', setActiveNav);
});