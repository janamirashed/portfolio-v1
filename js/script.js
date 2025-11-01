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

    let currentPage = 0;
    let isAnimating = false;

    coverClick.addEventListener('click', function() {
        if (isAnimating) return;
        isAnimating = true;

        openBook.style.animation = '';
        closedBook.style.animation = '';

        closedBook.style.animation = 'fadeOut 0.5s ease-out';

        setTimeout(() => {
            closedBook.classList.add('hidden');
            closedBook.style.animation = '';

            openBook.classList.remove('hidden');
            currentPage = 0;
            updatePage();

            isAnimating = false;
        }, 500);
    });

    pageDisplay.addEventListener('click', function(e) {
        if (isAnimating) return;

        const rect = pageDisplay.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const pageWidth = rect.width;

        if (clickX > pageWidth / 2) {
            if (currentPage === pages.length - 1) {
                closeBook();
            } else {
                currentPage++;
                updatePage();
            }
        }
        else {
            if (currentPage > 0) {
                currentPage--;
                updatePage();
            }
        }
    });

    function updatePage() {
        // Fade out current image
        currentPageImg.style.opacity = '0';

        setTimeout(() => {
            currentPageImg.src = pages[currentPage];
            currentPageImg.style.opacity = '1';
        }, 300);
    }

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
            if (currentPage === pages.length - 1) {
                closeBook();
            } else {
                currentPage++;
                updatePage();
            }
        }
        else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            if (currentPage > 0) {
                currentPage--;
                updatePage();
            }
        }
        else if (e.key === 'Escape') {
            closeBook();
        }
    });

});