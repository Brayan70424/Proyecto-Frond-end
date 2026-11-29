const raiz = document.documentElement;

if (localStorage.getItem('tema') === 'oscuro') {
  raiz.classList.add('oscuro');
}

document.addEventListener('DOMContentLoaded', function () {
  const boton = document.getElementById('cambiar-tema');

  if (boton) {
    boton.addEventListener('click', function () {
      raiz.classList.toggle('oscuro');

      if (raiz.classList.contains('oscuro')) {
        localStorage.setItem('tema', 'oscuro');
      } else {
        localStorage.setItem('tema', 'claro');
      }
    });
  }
});
