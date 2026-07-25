document.addEventListener('DOMContentLoaded', () => {
    // Initialize syntax highlighting
    hljs.highlightAll();

    const pages = document.querySelectorAll('.page');
    const btnNext = document.getElementById('btn-next');
    const btnBack = document.getElementById('btn-back');
    const currentPageNumSpan = document.getElementById('current-page-num');
    const totalPagesSpan = document.getElementById('total-pages');
    const progressDotsContainer = document.getElementById('progress-dots');

    let currentPageIndex = 0;
    const totalPages = pages.length;

    // Set total pages in header
    totalPagesSpan.textContent = totalPages;

    // Generate progress dots
    for (let i = 0; i < totalPages; i++) {
        const dot = document.createElement('div');
        dot.className = `w-2.5 h-2.5 rounded-full transition-colors duration-300 ${i === 0 ? 'bg-indigo-600' : 'bg-slate-300'}`;
        dot.id = `dot-${i}`;
        progressDotsContainer.appendChild(dot);
    }

    function updateUI() {
        // Update pages visibility
        pages.forEach((page, index) => {
            if (index === currentPageIndex) {
                page.classList.add('active');
            } else {
                page.classList.remove('active');
            }
        });

        // Update Header Number
        currentPageNumSpan.textContent = currentPageIndex + 1;

        // Update Buttons State
        btnBack.disabled = currentPageIndex === 0;

        if (currentPageIndex === totalPages - 1) {
            btnNext.innerHTML = 'Finish <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>';
            btnNext.classList.replace('bg-indigo-600', 'bg-green-600');
            btnNext.classList.replace('hover:bg-indigo-700', 'hover:bg-green-700');
        } else {
            btnNext.innerHTML = 'Next <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>';
            btnNext.classList.replace('bg-green-600', 'bg-indigo-600');
            btnNext.classList.replace('hover:bg-green-700', 'hover:bg-indigo-700');
            btnNext.disabled = false;
        }

        // Update Progress Dots
        for (let i = 0; i < totalPages; i++) {
            const dot = document.getElementById(`dot-${i}`);
            if (i === currentPageIndex) {
                dot.className = 'w-2.5 h-2.5 rounded-full transition-colors duration-300 bg-indigo-600';
            } else if (i < currentPageIndex) {
                dot.className = 'w-2.5 h-2.5 rounded-full transition-colors duration-300 bg-indigo-300';
            } else {
                dot.className = 'w-2.5 h-2.5 rounded-full transition-colors duration-300 bg-slate-300';
            }
        }

        // Scroll to top when changing page
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    btnNext.addEventListener('click', () => {
        if (currentPageIndex < totalPages - 1) {
            currentPageIndex++;
            updateUI();
        } else {
            currentPageIndex.disabled = true;
            // Action on finish (could restart or show a message)
            // currentPageIndex = 0; // Restart for demonstration
            // updateUI();
        }
    });

    btnBack.addEventListener('click', () => {
        if (currentPageIndex > 0) {
            currentPageIndex--;
            updateUI();
        }
    });

    // Initial UI setup
    updateUI();
});