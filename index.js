const btnsPlusCross = document.getElementsByClassName('plus-cross-btn');
// Тестирует сборку
for (let i = 0; i < btnsPlusCross.length; i++) {
    btnsPlusCross[i].addEventListener('click', () => {
        btnsPlusCross[i].classList.toggle('is-active');
    });
}

