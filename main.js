document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.stat-item__number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.innerText.replace(/,/g, ''));
        const duration = 2000; 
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