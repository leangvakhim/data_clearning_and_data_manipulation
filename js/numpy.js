// State management
let currentPage = 0;
const slides = document.querySelectorAll('.slide');
const totalPages = slides.length;

// DOM Elements
const btnNext = document.getElementById('btn-next');
const btnBack = document.getElementById('btn-back');
const pageIndicator = document.getElementById('page-indicator');
const progressBar = document.getElementById('progress-bar');
const dotContainer = document.getElementById('dot-indicators');

// Initialize Pagination Dots
function initDots() {
    for (let i = 0; i < totalPages; i++) {
        const dot = document.createElement('div');
        dot.className = `w-2 h-2 rounded-full transition-colors duration-300 ${i === 0 ? 'bg-brand-600' : 'bg-slate-300'}`;
        dot.id = `dot-${i}`;
        dotContainer.appendChild(dot);
    }
}

// Update UI based on current page
function updateView() {
    // Hide all slides
    slides.forEach((slide, index) => {
        slide.classList.remove('active');

        // Update dots
        const dot = document.getElementById(`dot-${index}`);
        if (dot) {
            dot.className = `w-2.5 h-2.5 rounded-full transition-colors duration-300 ${index === currentPage ? 'bg-brand-600 scale-110' : 'bg-slate-300'}`;
        }
    });

    // Show current slide
    slides[currentPage].classList.add('active');

    // Update Buttons
    btnBack.disabled = currentPage === 0;
    btnNext.disabled = currentPage === totalPages - 1;

    // If on the last page, change Next button text to 'Finish' or disable it clearly
    if (currentPage === totalPages - 1) {
        btnNext.innerHTML = 'Finished <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>';
    } else {
        btnNext.innerHTML = 'Next <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>';
    }

    // Update Top Indicators
    pageIndicator.innerText = `Page ${currentPage + 1} / ${totalPages}`;

    // Update Progress Bar Width
    const progressPercentage = ((currentPage + 1) / totalPages) * 100;
    progressBar.style.width = `${progressPercentage}%`;
}

// Event Listeners
btnNext.addEventListener('click', () => {
    if (currentPage < totalPages - 1) {
        currentPage++;
        updateView();
    }
});

btnBack.addEventListener('click', () => {
    if (currentPage > 0) {
        currentPage--;
        updateView();
    }
});

// Add Keyboard Navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' && currentPage < totalPages - 1) {
        currentPage++;
        updateView();
    } else if (e.key === 'ArrowLeft' && currentPage > 0) {
        currentPage--;
        updateView();
    }
});

// Initial setup
initDots();
updateView();