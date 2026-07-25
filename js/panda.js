document.addEventListener('DOMContentLoaded', () => {
    // Initialize Syntax Highlighting
    hljs.highlightAll();

    // Data defining the pages
    const pagesData = [
        { id: "page-0", title: "Introduction" },
        { id: "page-1", title: "Series (1D Array)" },
        { id: "page-2", title: "DataFrames (2D Data)" },
        { id: "page-3", title: "Reading & Writing" },
        { id: "page-4", title: "Viewing & Structure" },
        { id: "page-5", title: "Column Selection" },
        { id: "page-6", title: "Indexing (.loc vs .iloc)" },
        { id: "page-7", title: "Filtering Data" },
        { id: "page-8", title: "Final Code Examples" }
    ];

    let currentPageIndex = 0;
    const totalPages = pagesData.length;

    // DOM Elements
    const pages = document.querySelectorAll('.page-content');
    const btnNext = document.getElementById('btn-next');
    const btnBack = document.getElementById('btn-back');
    const indicatorCurrent = document.getElementById('page-indicator-current');
    const indicatorTotal = document.getElementById('page-indicator-total');
    const progressBar = document.getElementById('progress-bar');

    // Initialize Navigation
    indicatorTotal.textContent = totalPages;

    // Update UI based on current page
    function updateUI() {
        // Update Pages Visibility
        pages.forEach((page, index) => {
            if (index === currentPageIndex) {
                page.classList.add('active');
                // Small timeout to allow display:block to apply before animating opacity
                setTimeout(() => {
                    page.style.opacity = '1';
                    page.style.transform = 'translateY(0)';
                }, 50);
            } else {
                page.classList.remove('active');
                page.style.opacity = '0';
                page.style.transform = 'translateY(10px)';
            }
        });

        // Update Buttons
        btnBack.disabled = currentPageIndex === 0;

        if (currentPageIndex === totalPages - 1) {
            btnNext.innerHTML = 'Finish <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>';
            btnNext.classList.add('bg-green-600', 'hover:bg-green-700');
            btnNext.classList.remove('bg-primary', 'hover:bg-primaryHover');
        } else {
            btnNext.innerHTML = 'Next <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>';
            btnNext.classList.remove('bg-green-600', 'hover:bg-green-700');
            btnNext.classList.add('bg-primary', 'hover:bg-primaryHover');
        }

        // Update Indicators
        indicatorCurrent.textContent = currentPageIndex + 1;
        const progressPct = ((currentPageIndex + 1) / totalPages) * 100;
        progressBar.style.width = `${progressPct}%`;

        // Scroll to top of content
        document.getElementById('content-container').scrollTop = 0;
    }

    // Navigation Functions
    function goToPage(index) {
        if (index >= 0 && index < totalPages) {
            currentPageIndex = index;
            updateUI();
        }
    }

    btnNext.addEventListener('click', () => {
        if (currentPageIndex < totalPages - 1) {
            goToPage(currentPageIndex + 1);
        } else {
            // Reached the end
            currentPageIndex.disabled = true;
            // alert("You have completed the tutorial!");
            // goToPage(0); // Restart
        }
    });

    btnBack.addEventListener('click', () => {
        if (currentPageIndex > 0) {
            goToPage(currentPageIndex - 1);
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            if (currentPageIndex < totalPages - 1) btnNext.click();
        } else if (e.key === 'ArrowLeft') {
            if (currentPageIndex > 0) btnBack.click();
        }
    });

    // Initialize
    updateUI();
});