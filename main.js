let stars = document.getElementById('stars');
let moon = document.getElementById('moon');
let mountains3 = document.getElementById('mountains3');
let mountains4 = document.getElementById('mountains4');
let river = document.getElementById('river');
let boat = document.getElementById('boat');
let natural = document.querySelector('.natural');
let main = document.querySelector('.main');

window.onscroll = function() {
    let value = scrollY;

    stars.style.left = value + 'px';
    moon.style.top = value * 4.4 + 'px';
    mountains3.style.top = value * 2 + 'px';
    mountains4.style.top = value * 1.5 + 'px';
    river.style.top = value + 'px';
    boat.style.top = value + 'px';
    boat.style.left = value * 6 + 'px';

    if (value < 60) {
        natural.style.fontSize = value + 'px';
        natural.style.position = 'fixed';
    } else {
        natural.style.fontSize = '60px';
    }

    if (value >= 398) {
        natural.style.display = 'none';
    } else {
        natural.style.display = 'block';
    }

    if (value >= 80) {
        main.style.background = 'linear-gradient(#20a2bd, #7a93b4)';
    } else {
        main.style.background = 'linear-gradient(#200016, #10001f)';
    }
}