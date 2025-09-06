// Suave animación de glow para título
const title = document.querySelector('header h1');
setInterval(() => {
  const intensity = Math.random() * 2 + 1;
  title.style.textShadow = `0 0 ${intensity}px #ff6f61, 0 0 ${intensity*2}px #ff6f61`;
}, 500);

// Inicializar AOS
AOS.init({
  duration: 1000,
  once: true
});
