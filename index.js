const btnsPlusCross = document.getElementsByClassName('plus-cross-btn');
// Test
for (let i = 0; i < btnsPlusCross.length; i++) {
    btnsPlusCross[i].addEventListener('click', () => {
        btnsPlusCross[i].classList.toggle('is-active');
    });
}

