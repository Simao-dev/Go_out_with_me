//const naoButton = document.querySelector('#nao');

function handleNaoClick() {

    let min = 20;
    let max = 100;
    let aleatorio = Math.floor(Math.random() * max - min + 1) + min;
    let aleatorio2 = Math.floor(Math.random() * max - min + 1) + min;
    
    const button = document.querySelector('#nao');

        button.style.transform = `translate(${aleatorio}px, ${aleatorio2}px)`;
    
}

function handleSimClick() {
    const sim = document.querySelector('#container');
    sim.innerHTML=
    `<div style="display:flex; flex-direction: column; align-items: center; justify-content: center; margin: 20px;">
        <div class="titulo">
            <h1> Caminho </h1>
            <h1><i>sem volta,</i> </h1>
            <h1>Tem certeza? </h1>
        </div>
        <div class="cont-button">
            <a href="formulario.html" class="link-form"> Continuar</a>
        </div>
    </div>`
}


function enviar (){
   let recebeOpcao = document.querySelector("#menu-select").value;
   console.log(recebeOpcao)
   let recebeData = document.querySelector("#data").value;
   console.log(recebeData)

   if (recebeOpcao == 0 || recebeData == 0){
        mostrarModal()
   }

}

function mostrarModal() {
    const modal = document.getElementById("modal");
    modal.style.display = "block";
}

function fecharModal() {
    const modal = document.getElementById("modal");
    modal.style.display = "none";
}