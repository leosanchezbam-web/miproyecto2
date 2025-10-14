function calcular(){
    let capital=parseFloat(document.getElementById("capital").value);
    let dias=parseInt(document.getElementById("dias").value);

    let interes= ((capital*dias*36.50)/100)/365;

    let montot=capital+interes;

    document.getElementById("capitalinicial").textContent="El capital inicial es:"+capital;
    document.getElementById("intereses").textContent="Los intereses ganados son:"+interes;
    document.getElementById("montototal").textContent="El monto total es:"+montot;

}