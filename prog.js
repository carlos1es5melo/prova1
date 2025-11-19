function calcularVolFrasco(volCilindro,volCalota){
    //Vol_cilindro (cm³) + Vol_calota (cm³)
    return volCilindro + volCalota
}

function calcularVolCilindro(alturaCil, raio, PI){
    // Vc=π.r². Hcil, onde: r = raio da base [cm], Hcil = altura do cilindro [cm]
    return PI * raio ** 2 * alturaCil
}

function calcularVolCalota(alturaCalota,raio, PI){
    //Vcal = [(π . h) /6] . (3.a² + h²), onde: h = altura_calota [cm], a = raio_base_calota [cm]
    return ((PI * alturaCalota) / 6) *  (3 * (raio ** 2) + (alturaCalota ** 2))
}

function calcularVolTanque(largura,altura,comprimento){
    // L *C * H, onde: L = largura (m), C = comprimento (m) e H = altura (m)
    return largura * comprimento * altura
}

function calcularCustoTanque(volTanque){
    // volTanque * 30000
    return volTanque * 30000
}

function calcularCustoFrasco(volFrasco){
    // volFrasco * 0.03
    return volFrasco * 0.03
}


let resposta = document.getElementById('resposta')
function principal(){

    let tipo = document.getElementById('tipo').value
    const PI = 3.14

    // Cilindro
    let alturaCil = Number(document.getElementById('alturaCil').value)
    let raio = Number(document.getElementById('raio').value)

    // Calota
    let alturaCalota = Number(document.getElementById('alturaCalota').value)

    // Tanque
    let largura = Number(document.getElementById('largura').value)
    let comprimento = Number(document.getElementById('comprimento').value)
    let altura = Number(document.getElementById('altura').value)


    resposta.innerHTML = ''
    if(tipo === 'tanque'){
        let volTanque = calcularVolTanque(largura,altura,comprimento)
        let custoTanque = calcularCustoTanque(volTanque)

        console.log(`O volume do tanque é ${volTanque.toFixed(2)}(m³) e o custo é de R$ ${custoTanque.toFixed(2)}`)
        resposta.innerHTML += `O volume do tanque é ${volTanque.toFixed(2)}(m³) e o custo é de R$ ${custoTanque.toFixed(2)}` 
    }else if(tipo === 'frasco'){
        let volCalota = calcularVolCalota(alturaCalota,raio, PI)
        let volCilindro = calcularVolCilindro(alturaCil,raio, PI)
        let volFrasco = calcularVolFrasco(volCilindro,volCalota)
        let custoFrasco = calcularCustoFrasco(volFrasco)
        
        console.log(`O volume do frasco é ${volFrasco.toFixed(2)}(cm³) e o custo é de R$ ${custoFrasco.toFixed(2)}`)
        resposta.innerHTML += `O volume do frasco é ${volFrasco.toFixed(2)}(cm³) e o custo é de R$ ${custoFrasco.toFixed(2)}`
    }else{
        console.log(`Valor inválido`)
        resposta.innerHTML += `Valor inválido`
    }
}
principal()