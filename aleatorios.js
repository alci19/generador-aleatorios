let aleatorios = []; 


function generaNumeroAleatorio(){
    let aleatorio=Math.floor(Math.random() * 100) + 1;
    return aleatorio;
}

function generarAleatorios(){
    
    let entrada = document.getElementById("txtNumero").value; //recupera el valor de la caja de texto
    let valor = parseInt(entrada); 

    //Validar 5 - 20
    if (valor >= 5 && valor <= 20) {
        for (let i = 0; i < valor; i++) {
            aleatorios.push(generaNumeroAleatorio());
            console.log("Numero: "+ i +"= " +aleatorios[i]);
            mostrarResultados();
        }   
    } else {
        alert("Ingrese un número entre 5 y 20");
    }
}

function mostrarResultados(){
    let indice = "<table><tr><th>Número => </th><th>Valor rand</th></tr>";
    let cpmTabla = document.getElementById("tabla");

    for (let i = 0; i < aleatorios.length; i++) {
        indice += "<tr><th>" + i + " ========> </th><th>" + aleatorios[i] + "</th></tr>";  
    }
    indice += "</table>";
    cpmTabla.innerHTML = indice;
}
