let pedido = Number(prompt("Quanto custa o seu pedido?"));

if (pedido > 50){
    let cartãofidelidade = prompt("Você tem cartão fidelidade? (S/N)")
    alert(`Parabéns você ganhou 10% de desconto e o seu pedido ficou ${pedido * 0.90} reais`);
} else {
    alert("Você ganhou um cookie de brinde!");
}