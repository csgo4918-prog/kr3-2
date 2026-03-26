document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.stat-item__number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.innerText.replace(/,/g, ''));
        const duration = 5000; 
        const step = target / (duration / 16); 
        
        let current = 0;

        const updateCount = () => {
            current += step;
            
            if (current < target) {
                counter.innerText = Math.round(current).toLocaleString('en-US');
                requestAnimationFrame(updateCount);
            } else {
                counter.innerText = target.toLocaleString('en-US');
            }
        };

        updateCount();
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.hero__slide');
    let current = 0;

    function playSlider() {
        
        slides[current].classList.remove('active');
        slides[current].classList.add('exit');
        
        let prev = current;
        current = (current + 1) % slides.length;

       
        slides[current].classList.add('active');

        
        setTimeout(() => {
            slides[prev].classList.remove('exit');
        }, 800);
    }

    if (slides.length > 1) {
        setInterval(playSlider, 4000);
    }
});