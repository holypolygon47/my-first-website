function changeColor() {
  const colors = [
    '#c4e197', '#344e74', '#5b9dacff', '#7aceb8ff',
    '#8ce9e9ff', '#9dc0ebff', '#9e8fbbff', '#cda2c7ff',
  ];

  const color1 = colors[Math.floor(Math.random() * colors.length)];
  const color2 = colors[Math.floor(Math.random() * colors.length)];

  document.body.style.background = `linear-gradient(45deg, ${color1}, ${color2})`;
}