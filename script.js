document.addEventListener('DOMContentLoaded', () => {
    // 1. Timeline Slider
    const slider = document.getElementById('timelineSlider');
    const track = document.getElementById('sliderTrack');
    
    if (slider && track) {
        slider.addEventListener('input', (e) => {
            const value = e.target.value;
            const offset = value * -100;
            track.style.transform = `translateX(${offset}%)`;
        });
    }

    // 2. Cursor Hover Animation (3D Tilt)
    const cards = document.querySelectorAll('.tilt-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -15;
            const rotateY = ((x - centerX) / centerX) * 15;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        });
    });
});
