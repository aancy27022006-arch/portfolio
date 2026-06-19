const counters = document.querySelectorAll(".counter");
let started = false;

function startCounters() {
    if (started) return;
    started = true;

    counters.forEach(counter => {
        const target = +counter.getAttribute("data-target");
        let count = 0;
        const speed = 100;

        const updateCount = () => {
            const increment = target / speed;

            if (count < target) {
                count += increment;
                counter.innerText = Math.ceil(count) + "+";
                requestAnimationFrame(updateCount);
            } else {
                counter.innerText = target + "+";
            }
        };

        updateCount();
    });
}

const statsSection = document.querySelector(".stats");

const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
        startCounters();
    }
}, {
    threshold: 0.5
});

observer.observe(statsSection);
