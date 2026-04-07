let pedidos = Number(prompt("Quanto deu a sua compra?"))
let regiao = Number(prompt("Qual a sua região? (1) Sudeste (2) Sul (3) Outras"))
let frete = 0

if (pedidos > 250){
    frete = 0
} else {
    if (regiao == 1){
        frete = 10;
    } if (regiao == 2)
        frete = 20;
    } if (regiao == 3)
        frete = 30;

let total = frete + pedidos
alert(`o valor do pedido foi ${total}`)