let quebrado = false
let ligado = false
let desligado = false

function acender(){
    if (quebrado) {
        alert("por que você quer acender a luz quebrada ?")
        return
    }
    imgLampada.setAttribute("src","imagens/lampada-on.png")
    document.body.style.background= 'white'
    
}
function quebrar(){
    imgLampada.addEventListener("dblclick", quebrar)
    imgLampada.setAttribute("src","imagens/lampada-quebrada.png")
    alert("pra que quebrar man")
    document.body.style.background= 'black'
    quebrado = true
    ligado = false
    btnTrocar.style.display = "block"
    
    }
function trocar(){
    imgLampada.setAttribute("src","imagens/lampada-off.png")
    btnTrocar.style.display = "none"
    quebrado = false
    ligado = false
}
function apagar(){
    if (quebrado) return
    imgLampada.setAttribute("src","imagens/lampada-off.png")
    document.body.style.background= 'black'
}   
    btnAcender.addEventListener("click",acender)
    btnApagar.addEventListener("click",apagar)
    btnTrocar.addEventListener("click",trocar)

