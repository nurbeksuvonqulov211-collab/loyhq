document.addEventListener('DOMContentLoaded', () => {
    // Slayder ma'lumotlari
    const quotes = [
        { text: "Absolutely amazing staff, they're incredibly attentive and friendly and have made living here even better. My studio came with pretty much everything I needed.", author: "– StudentCrowd Review" },
        { text: "I've lived here for a year and can't wait to spend another. It's a wonderful place to live, everyone is friendly and helpful!", author: "– Google Review" },
        { text: "Secure your room with an advance rent payment — no hidden fees or deposits. Everything was smooth from day one.", author: "– Resident Feedback" }
    ];

    let currentIndex = 0;
    const textEl = document.getElementById('testi-text');
    const authorEl = document.querySelector('.testi-author');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');

    function updateTesti(index) {
        textEl.style.opacity = 0;
        setTimeout(() => {
            textEl.textContent = quotes[index].text;
            authorEl.textContent = quotes[index].author;
            textEl.style.opacity = 1;
        }, 200);
    }

    if(nextBtn && prevBtn) {
        nextBtn.onclick = () => {
            currentIndex = (currentIndex + 1) % quotes.length;
            updateTesti(currentIndex);
        };
        prevBtn.onclick = () => {
            currentIndex = (currentIndex - 1 + quotes.length) % quotes.length;
            updateTesti(currentIndex);
        };
    }

    // Tugmalar animatsiyasi
    document.querySelectorAll('button').forEach(btn => {
        btn.onmousedown = () => btn.style.transform = "translate(2px, 2px)";
        btn.onmouseup = () => btn.style.transform = "translate(0, 0)";
    });
});