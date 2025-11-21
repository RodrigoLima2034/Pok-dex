function mostrarMensagem(chamei1){
    console.log(`Meu futuro será bom e maravilhoso`);
    
    // --- Código para mostrar a imagem no console ---
    const urlDaImagem = 'https://cdn-icons-png.flaticon.com/512/5968/5968267.png'; // Substitua pelo link real da imagem
    
    var image = new Image();
    image.onload = function() {
        var style = [
            'font-size: 1px;',
            'line-height: ' + this.height + 'px;',
            'padding: ' + this.height * 0.5 + 'px ' + this.width * 0.5 + 'px;',
            'background-size: ' + this.width + 'px ' + this.height + 'px;',
            'background: url(' + urlDaImagem + ');'
        ].join(' ');

        console.log('%c ', style);
    };
    image.src = urlDaImagem;
    // ----------------------------------------------
}

// Chama a função para executar a mensagem e o código da imagem
mostrarMensagem();
