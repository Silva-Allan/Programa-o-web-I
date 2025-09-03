document.addEventListener('DOMContentLoaded', function () {
    const navLinks = document.querySelectorAll('.navBar li a');
    const left = document.querySelector('.left');
    const center = document.querySelector('.center');
    const right = document.querySelector('.right');
    const mains = [left, center, right];

    navLinks.forEach((link, idx) => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            // Reset all mains
            mains.forEach(main => {
                main.style.flex = '1';
                main.style.display = 'block';
            });

            // Expand the clicked section
            if (idx === 0) {
                left.style.flex = '4';
                center.style.display = 'none';
                right.style.display = 'none';
            } else if (idx === 1) {
                center.style.flex = '4';
                left.style.display = 'none';
                right.style.display = 'none';
            } else if (idx === 2) {
                right.style.flex = '4';
                left.style.display = 'none';
                center.style.display = 'none';
            }
        });
    });
});