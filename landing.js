const starCount = 80;
for (let i = 0; i < starCount; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    const size = Math.random() * 3 + 1;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.top = `${Math.random() * 100}vh`;
    star.style.left = `${Math.random() * 100}vw`;
    star.style.animation = `twinkle ${Math.random() * 5 + 3}s infinite`;
    document.body.appendChild(star);
}
document.querySelector('.signup-form').addEventListener('submit', function(e) {
      e.preventDefault();
      const email = e.target.email.value;
    
      fetch('https://script.google.com/macros/s/AKfycbzdww5XbeCEI9IsAjofUkW29Hcf4ZlVKHWr5j37f9g2bO3WqI04Oh2VhUUcX0-RRkiGcg/exec', {
        method: 'POST',
        body: new URLSearchParams({ email })
      })
      .then(res => res.text())
      .then(response => {
        console.log('Success:', response);
        // trigger confetti, hide form, show message, etc.
      })
      .catch(err => console.error('Error:', err));
    
    // 🎊 Confetti burst
    confetti({
    particleCount: 150,
    spread: 70,
    origin: { y: 0.6 }
    });

    // ✅ Update success message
    const message = document.getElementById('statusMessage');
    if (message) {
    message.textContent = "🎉 You're on the list! We'll be in touch soon.";
    message.style.opacity = '0';
    message.style.transition = 'opacity 1s ease';
    setTimeout(() => {
        message.style.opacity = '1';
    }, 800);
    }

    // 🎭 Fade out form
    const form = e.target;
    form.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    form.style.opacity = '0';
    form.style.transform = 'scale(0.9)';

    // 🧹 Remove form after animation
    setTimeout(() => {
    form.remove();
    }, 800);

});

