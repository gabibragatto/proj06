let Salario = Number(prompt("Qual o seu salário?"))
let Parcela = Number(prompt("Qual o valor da parcela que você deseja pagar?"))

if (Parcela > Salario * 0.3 ) {
    alert("Empréstimo Negado: Parcela muito alta")
} else {
    alert("empréstimo pré-aprovado")
}