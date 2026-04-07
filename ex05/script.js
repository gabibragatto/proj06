let ingresso = 40
let idade = Number(prompt("Qual a sua idade?"))
let Estudante = prompt("Você é estudante? (S ou N)")

if (idade < 12 || idade > 60 || Estudante == "S" ) {
    alert("Você tem direito ao desconto, o valor do seu ingresso é R$ 20")
} else {
    alert(`O valor do seu ingresso é R$ ${ingresso}`)
}