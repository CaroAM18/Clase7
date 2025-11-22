const botonAlerta = document.getElementById('alerta')

botonAlerta.addEventListener('click', function (event) {
    event.preventDefault();
    alert('Has hecho click');
});