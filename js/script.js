// ===== WAIT FOR DOM TO LOAD =====
document.addEventListener('DOMContentLoaded', function() {

    // ===== GET ELEMENTS =====
    const closedBook = document.getElementById('closed-book');
    const openBook = document.getElementById('open-book');
    const coverClick = document.getElementById('coverClick');
    const pageDisplay = document.querySelector('.page-display');
    const currentPageImg = document.getElementById('current-page');

    // ===== PAGE DATA =====
    const pages = [
        'assets/images/page-one.png',
        'assets/images/page-two.png',
        'assets/images/page-three.png'
    ];

    let currentPage = 0;
    let isAnimating = false; // Prevent clicks during animations

    // ===== BOOK OPENING FUNCTIONALITY =====
    coverClick.addEventListener('click', function() {
        if (isAnimating) return;
        isAnimating = true;

        // Reset any previous animations
        openBook.style.animation = '';
        closedBook.style.animation = '';

        // Hide closed book
        closedBook.style.animation = 'fadeOut 0.5s ease-out';

        setTimeout(() => {
            closedBook.classList.add('hidden');
            closedBook.style.animation = '';

            // Show open book
            openBook.classList.remove('hidden');
            currentPage = 0;
            updatePage();

            isAnimating = false;
        }, 500);
    });

    // ===== CLICK ON PAGE (RIGHT/LEFT SIDE) =====
    pageDisplay.addEventListener('click', function(e) {
        if (isAnimating) return;

        const rect = pageDisplay.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const pageWidth = rect.width;

        // If clicked on right half
        if (clickX > pageWidth / 2) {
            // If on last page, close the book
            if (currentPage === pages.length - 1) {
                closeBook();
            } else {
                // Go to next page
                currentPage++;
                updatePage();
            }
        }
        // If clicked on left half
        else {
            // Go to previous page
            if (currentPage > 0) {
                currentPage--;
                updatePage();
            }
        }
    });

    // ===== UPDATE PAGE FUNCTION =====
    function updatePage() {
        // Fade out current image
        currentPageImg.style.opacity = '0';

        setTimeout(() => {
            currentPageImg.src = pages[currentPage];
            currentPageImg.style.opacity = '1';
        }, 300);
    }

    // ===== CLOSE BOOK FUNCTION =====
    function closeBook() {
        if (isAnimating) return;
        isAnimating = true;

        // Add closing animation
        openBook.style.animation = 'bookClose 0.8s ease-out';

        setTimeout(() => {
            openBook.classList.add('hidden');
            openBook.style.animation = ''; // Reset animation
            closedBook.classList.remove('hidden');
            closedBook.style.animation = ''; // Reset animation

            isAnimating = false;
        }, 800);
    }

    // ===== KEYBOARD NAVIGATION =====
    document.addEventListener('keydown', function(e) {
        if (openBook.classList.contains('hidden') || isAnimating) return;

        // Right arrow or Space - next page
        if (e.key === 'ArrowRight' || e.key === ' ') {
            e.preventDefault();
            if (currentPage === pages.length - 1) {
                closeBook();
            } else {
                currentPage++;
                updatePage();
            }
        }
        // Left arrow - previous page
        else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            if (currentPage > 0) {
                currentPage--;
                updatePage();
            }
        }
        // Escape key - close book
        else if (e.key === 'Escape') {
            closeBook();
        }
    });

});