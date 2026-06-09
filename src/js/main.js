window.addEventListener('scroll', () => {
    document.getElementById('site-nav')
        .classList.toggle('scrolled', window.scrollY > 10);
});

(function startCounter() {
    const startDate = new Date('2023-07-28T03:00:00Z');
    const counters = document.querySelectorAll('.counter-number');

    function update() {
        const now  = new Date();
        const diff = Math.floor((now - startDate) / 1000);

        const days    = Math.floor(diff / 86400);
        const hours   = Math.floor((diff % 86400) / 3600);
        const minutes = Math.floor((diff % 3600) / 60);
        const seconds = diff % 60;

        if (counters[0]) counters[0].textContent = days;
        if (counters[1]) counters[1].textContent = String(hours).padStart(2, '0');
        if (counters[2]) counters[2].textContent = String(minutes).padStart(2, '0');
        if (counters[3]) counters[3].textContent = String(seconds).padStart(2, '0');
    }

    update();
    setInterval(update, 1000);
})();