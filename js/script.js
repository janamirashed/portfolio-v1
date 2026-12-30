document.addEventListener('DOMContentLoaded', function() {
    const closedBook = document.getElementById('closed-book');
    const openBook = document.getElementById('open-book');
    const coverClick = document.getElementById('coverClick');
    const pageDisplay = document.querySelector('.page-display');
    const currentPageImg = document.getElementById('current-page');

    const pages = [
        'assets/images/page-one.png',
        'assets/images/page-two.png',
        'assets/images/page-three.png'
    ];

    // Preload all pages so flips do not flash while loading
    pages.forEach(function(src) {
        const img = new Image();
        img.src = src;
    });

    let currentPage = 0;
    let isAnimating = false;

    coverClick.addEventListener('click', function() {
        if (isAnimating) return;
        isAnimating = true;

        openBook.style.animation = '';
        closedBook.style.animation = 'fadeOut 0.5s ease-out';

        setTimeout(() => {
            closedBook.classList.add('hidden');
            closedBook.style.animation = '';

            currentPage = 0;
            currentPageImg.src = pages[0];
            currentPageImg.style.opacity = '1';
            openBook.classList.remove('hidden');

            isAnimating = false;
        }, 500);
    });

    function goToPage(index) {
        if (isAnimating || index === currentPage || index < 0 || index >= pages.length) return;
        isAnimating = true;
        currentPage = index;
        currentPageImg.style.opacity = '0';

        setTimeout(() => {
            currentPageImg.src = pages[currentPage];
            currentPageImg.style.opacity = '1';
            isAnimating = false;
        }, 250);
    }

    function nextOrClose() {
        if (currentPage === pages.length - 1) {
            closeBook();
        } else {
            goToPage(currentPage + 1);
        }
    }

    pageDisplay.addEventListener('click', function(e) {
        if (isAnimating) return;

        const rect = pageDisplay.getBoundingClientRect();
        const clickX = e.clientX - rect.left;

        if (clickX > rect.width / 2) {
            nextOrClose();
        } else {
            goToPage(currentPage - 1);
        }
    });

    function closeBook() {
        if (isAnimating) return;
        isAnimating = true;

        openBook.style.animation = 'bookClose 0.8s ease-out';

        setTimeout(() => {
            openBook.classList.add('hidden');
            openBook.style.animation = '';
            closedBook.classList.remove('hidden');
            closedBook.style.animation = '';

            isAnimating = false;
        }, 800);
    }

    document.addEventListener('keydown', function(e) {
        if (openBook.classList.contains('hidden') || isAnimating) return;

        if (e.key === 'ArrowRight' || e.key === ' ') {
            e.preventDefault();
            nextOrClose();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            goToPage(currentPage - 1);
        } else if (e.key === 'Escape') {
            closeBook();
        }
    });
});
