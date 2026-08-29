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
        <img src="source.gif" alt="gif" style="width: 200px; height: 200px; margin-bottom: 20px;">
        <h1> Esse é um caminho sem volta! </h1>
        <a href="formulario.html"style= "text-decoration: none; background-color: #E85D75; color: #FFF1E8; padding: 10px 20px; border-radius: 5px; cursor: pointer; margin: 20px; ">Continuar</a>
    </div>`
}

const recebeOpcao = document.querySelector("#menu-select");

recebeOpcao.addEventListener("change", (evento)=>{

    const marcar = document.querySelector("#marcar")
    const interacao = document.querySelector("#interacao")

    if (recebeOpcao.value == 1){
        interacao.innerHTML = 
        `<p style ="font-size: 20px; color:red;">
            A gente vai pra missa ?
        </p>`
    }else if (recebeOpcao.value == 2){
        interacao.innerHTML = 
        `<p style ="font-size: 20px; color:green;">
            Esse é o horario correto
        </p>`
    }else if(recebeOpcao.value == 3){
        interacao.innerHTML = 
        `<p style ="font-size: 20px; color:red;">
            Eu ja estou ficando com sono
        </p>`
    }else {
        interacao.innerHTML = 
        `<p style ="font-size: 20px; color:red;">
            Ta querendo sair ou dormir ?
        </p>`
    }

})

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