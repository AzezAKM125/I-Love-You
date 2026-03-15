document.addEventListener('DOMContentLoaded', () => {
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const response = document.getElementById('response');

    yesBtn.addEventListener('click', () => {
        window.location.href = 'first-question.html';
    });

    noBtn.addEventListener('click', () => {
        response.textContent = 'ددوسي اي احسلج ام خشم';
        response.classList.add('show');
        noBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            noBtn.style.transform = '';
            response.textContent = 'هل أنت مستعد للأسئلة؟';
            response.classList.remove('show');
        }, 2000);
    });
});
