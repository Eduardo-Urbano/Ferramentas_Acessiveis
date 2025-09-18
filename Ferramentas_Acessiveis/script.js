window.onload = function(){
    var corpoDaPagina = window.document.querySelector('body');
    var aumentarTexto = window.document.getElementById('aumentar-texto');
    var diminuirTexto = window.document.getElementById('diminuir-texto');

    var fontSize = 100;
    var qntAumentarDiminuir = 10;

    aumentarTexto.addEventListener('click', function()
        {
            fontSize += fontSize + qntAumentarDiminuir;
            corpoDaPagina.style.fontSize = fontSize + '%';
        });

    diminuirTexto.addEventListener('click', function()
        {
            fontSize -= fontSize - qntAumentarDiminuir;
            corpoDaPagina.style.fontSize = fontSize + '%';
        });

    document.getElementById('preto-e-branco').addEventListener('click', function() {
        corpoDaPagina.classList.toggle('preto-e-branco');
    });

    document.getElementById('alternar-contraste').addEventListener('click', function() {
        corpoDaPagina.classList.toggle('alto-contraste');
    });

    document.getElementById('libras').addEventListener('click', function() {
        window.VLibras.Widget('https://vlibras.gov.br/app');
    });
};