document.addEventListener('DOMContentLoaded', () => {
  const colorBox = document.getElementById('color-box');
  const changeColorBtn = document.getElementById('change-color-btn');
  const colorLabel = document.getElementById('color-label');

  function getRandomColor() {
    const hex = Math.floor(Math.random() * 0xFFFFFF)
      .toString(16)
      .padStart(6, '0')
      .toUpperCase();
    return `#${hex}`;
  }

  function getLuminance(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return 0.299 * r + 0.587 * g + 0.114 * b;
  }

  function applyColor(color) {
    colorBox.style.transform = 'scale(0.96)';
    colorBox.style.transition = 'transform 0.1s ease';

    setTimeout(() => {
      colorBox.style.backgroundColor = color;
      colorLabel.textContent = color;
    
      const r = parseInt(color.slice(1, 3), 16);
      const g = parseInt(color.slice(3, 5), 16);
      const b = parseInt(color.slice(5, 7), 16);
      colorBox.style.boxShadow = `0 8px 32px rgba(${r}, ${g}, ${b}, 0.45)`;

      
      const lum = getLuminance(color);
      colorLabel.style.color = lum > 140
        ? 'rgba(0, 0, 0, 0.75)'
        : 'rgba(255, 255, 255, 0.9)';

      colorBox.style.transform = 'scale(1)';
      colorBox.style.transition = 'background-color 0.4s cubic-bezier(0.4,0,0.2,1), box-shadow 0.4s ease, transform 0.15s ease';
    }, 100);
  }

  changeColorBtn.addEventListener('click', () => {
    const newColor = getRandomColor();
    applyColor(newColor);
  });
});
