const redSlider = document.getElementById('red');
const greenSlider = document.getElementById('green');
const blueSlider = document.getElementById('blue');

const redValue = document.getElementById('redValue');
const greenValue = document.getElementById('greenValue');
const blueValue = document.getElementById('blueValue');

const rgbText = document.getElementById('rgbText');
const body = document.body;

function actualizarColor() {
    const r = redSlider.value;
    const g = greenSlider.value;
    const b = blueSlider.value;
    
    const color = `rgb(${r}, ${g}, ${b})`;
    body.style.backgroundColor = color;
    
    redValue.textContent = r;
    greenValue.textContent = g;
    blueValue.textContent = b;
    
    rgbText.textContent = color;
}

redSlider.addEventListener('input', actualizarColor);
greenSlider.addEventListener('input', actualizarColor);
blueSlider.addEventListener('input', actualizarColor);
