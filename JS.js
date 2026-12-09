const imagemMenu = document.querySelector('header img')
const navegacao = document.querySelector('nav')

imagemMenu.addEventListener('click', function() {
    navegacao.classList.toggle('mostrar')
})