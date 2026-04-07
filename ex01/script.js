let ValorCarro = Number(prompt("Digite o valor do carro:"));
let FormaPagamento = prompt("Escolha a forma de pagamento: 1- Pix (à vista); 2- Cartão de crédito (até 24x); 3- Financiamento (até 48x)");

let ValorFinal;
let parcelas;
let valorParcela;

// pagamento à vista com desconto de 15%
if (FormaPagamento == "1"){
    ValorFinal = ValorCarro * 0.85;
    alert("Valor final: R$ " + ValorFinal.toFixed(2) + " reais");
}
// pagamento parcelado em até 24 vezes
else if (FormaPagamento == "2"){
    ValorFinal = ValorCarro * 1.05;
    parcelas = Number(prompt("Digite a quantidade de parcelas (até 24x)"));
    if (parcelas > 24){
        alert("Número inválido! Só é permitido até 24 parcelas.");
        parcelas = Number(prompt("Digite novamente (até 24x)"));
    }
// valida de novo depois da segunda tentativa
    if (parcelas <= 24){
        valorParcela = ValorFinal / parcelas;
        alert("Valor final: R$ " + ValorFinal.toFixed(2) + 
            "\nParcelas: " + parcelas + "x de R$ " + valorParcela.toFixed(2));
    } else {
        alert("Valor ainda inválido!");
    }
}
// pagamento via financiamento com parcelas de até 48 vezes
else if (FormaPagamento == "3"){
    ValorFinal = ValorCarro * 1.20;
    parcelas = Number(prompt("Digite a quantidade de parcelas (até 48x)"));
    if (parcelas > 48){
        alert("Número inválido! Só é permitido até 48 parcelas.");
        parcelas = Number(prompt("Digite novamente (até 48x)"));
    }
    if (parcelas <= 48){
        valorParcela = ValorFinal / parcelas;
        alert("Valor final: R$ " + ValorFinal.toFixed(2) + 
            "\nParcelas: " + parcelas + "x de R$ " + valorParcela.toFixed(2));
    } else {
        alert("Valor ainda inválido!");
    }
}