// ===== WAIT FOR DOM TO LOAD =====
document.addEventListener('DOMContentLoaded', function() {

    const closedBook = document.getElementById('closed-book');
    const openBook = document.getElementById('open-book');
    const coverClick = document.getElementById('coverClick');

    coverClick.addEventListener('click', function() {
        closedBook.classList.add('hidden');

        openBook.classList.remove('hidden');
    });

});