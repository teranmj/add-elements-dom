const btn = document.getElementById('agregar');
const listaCreada = document.getElementById('lista');

btn.addEventListener('click', () => {
const elementos = prompt("introduce tu elemento");

if (elementos !== null && elementos.trim() !==''){
    const texto = elementos.trim();
    const li = document.createElement('li')
    li.textContent = texto
    listaCreada.appendChild(li)
}

})
