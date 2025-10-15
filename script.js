// DOM Elements
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const showCertBtn = document.getElementById('showCertBtn');
const statusText = document.getElementById('statusText');
const alice = document.getElementById('alice');
const ca = document.getElementById('ca');
const bob = document.getElementById('bob');
const arrow1 = document.getElementById('arrow1');
const arrow2 = document.getElementById('arrow2');
const aliceKeys = document.getElementById('aliceKeys');
const certBadge = document.getElementById('certBadge');
const verifyBadge = document.getElementById('verifyBadge');
const successBanner = document.getElementById('successBanner');
const certModal = document.getElementById('certModal');
const closeModal = document.getElementById('closeModal');

// Accordion functionality
const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const accordionItem = header.parentElement;
        const isActive = accordionItem.classList.contains('active');
        
        // Close all accordion items
        document.querySelectorAll('.accordion-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            accordionItem.classList.add('active');
        }
    });
});

// Simulation state
let isRunning = false;

// Helper function to wait
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Helper function to update status
function updateStatus(text) {
    statusText.textContent = text;
}

// Helper function to highlight entity
function highlightEntity(entity) {
    // Remove all highlights
    alice.classList.remove('active');
    ca.classList.remove('active');
    bob.classList.remove('active');
    
    // Dim all entities
    alice.classList.add('dimmed');
    ca.classList.add('dimmed');
    bob.classList.add('dimmed');
    
    // Highlight active entity
    entity.classList.add('active');
    entity.classList.remove('dimmed');
}

// Helper function to reset all highlights
function resetHighlights() {
    alice.classList.remove('active', 'dimmed');
    ca.classList.remove('active', 'dimmed');
    bob.classList.remove('active', 'dimmed');
}

// Main simulation function
async function startSimulation() {
    if (isRunning) return;
    
    isRunning = true;
    startBtn.disabled = true;
    resetBtn.disabled = true;
    
    // Reset everything first
    resetSimulation();
    
    try {
        // Step 1: Alice generates key pair
        updateStatus("Step 1: Alice generates her public and private key pair.");
        highlightEntity(alice);
        await wait(1000);
        aliceKeys.textContent = "🔐 🔑";
        aliceKeys.classList.add('show');
        await wait(2000);
        
        // Step 2: Alice sends to CA
        updateStatus("Step 2: Alice sends her public key and identity information to the Certificate Authority (CA).");
        highlightEntity(alice);
        await wait(500);
        arrow1.classList.add('show');
        await wait(1500);
        highlightEntity(ca);
        await wait(1000);
        
        // Step 3: CA signs certificate
        updateStatus("Step 3: CA verifies Alice's identity and signs the data using its private key, creating an X.509 certificate.");
        highlightEntity(ca);
        await wait(1000);
        certBadge.classList.add('show');
        await wait(2000);
        
        // Step 4: CA provides certificate to Bob
        updateStatus("Step 4: CA provides Alice's signed certificate to Bob.");
        highlightEntity(ca);
        await wait(500);
        arrow2.classList.add('show');
        await wait(1500);
        highlightEntity(bob);
        await wait(1000);
        
        // Step 5: Bob verifies certificate
        updateStatus("Step 5: Bob verifies the certificate using the CA's public key.");
        highlightEntity(bob);
        await wait(1000);
        verifyBadge.textContent = "🔍";
        verifyBadge.classList.add('show');
        await wait(2000);
        verifyBadge.textContent = "✅";
        await wait(500);
        
        // Step 6: Success
        updateStatus("Step 6: Certificate Verified Successfully! Secure communication established.");
        resetHighlights();
        alice.classList.add('active');
        bob.classList.add('active');
        await wait(500);
        successBanner.classList.add('show');
        await wait(3000);
        
    } catch (error) {
        console.error('Simulation error:', error);
    } finally {
        isRunning = false;
        startBtn.disabled = false;
        resetBtn.disabled = false;
    }
}

// Reset simulation
function resetSimulation() {
    // Reset status
    updateStatus("Click 'Start Simulation' to begin the certificate lifecycle demonstration");
    
    // Reset highlights
    resetHighlights();
    
    // Hide all animated elements
    arrow1.classList.remove('show');
    arrow2.classList.remove('show');
    aliceKeys.classList.remove('show');
    certBadge.classList.remove('show');
    verifyBadge.classList.remove('show');
    successBanner.classList.remove('show');
    
    // Clear content
    aliceKeys.textContent = "";
    verifyBadge.textContent = "";
}

// Show certificate modal
function showCertificate() {
    certModal.classList.add('show');
}

// Close certificate modal
function closeCertificate() {
    certModal.classList.remove('show');
}

// Event listeners
startBtn.addEventListener('click', startSimulation);
resetBtn.addEventListener('click', resetSimulation);
showCertBtn.addEventListener('click', showCertificate);
closeModal.addEventListener('click', closeCertificate);

// Close modal when clicking outside
certModal.addEventListener('click', (e) => {
    if (e.target === certModal) {
        closeCertificate();
    }
});

// Keyboard support for modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && certModal.classList.contains('show')) {
        closeCertificate();
    }
});

// Initialize - open first accordion item by default
document.addEventListener('DOMContentLoaded', () => {
    const firstAccordion = document.querySelector('.accordion-item');
    if (firstAccordion) {
        firstAccordion.classList.add('active');
    }
});