
// 2 classe uma para represntar e outra para manipular
//manipular
class ParquiSaldo {
    #saldo
    constructor(){
        this.#saldo = 0;

    }
    depositar(valor){
        this.#saldo += valor;

    }
    tempo(){
        let tempo = this.#saldo * 30;
        return tempo;
    }   
    get saldo(){
        return this.#saldo;
    }   


    

}

class Parquideposito {
    
    constructor(conta){
        this.conta = conta;
    }
    depositar(){
        let valorDeposito = parseFloat(document.getElementById("valorDeposito").value);
        this.conta.depositar(valorDeposito);
    }
    mostrarSaldo(){
        document.getElementById("saldo").textContent = `Saldo: R$ ${this.conta.saldo}`;
        document.getElementById("troco").textContent = `Valor do troco: R$ ${this.conta.saldo - 1.00}`;
        document.getElementById("tempo").textContent = `Tempo: ${this.conta.tempo()} minutos`; 
        document.getElementById("valorDeposito").value = "";

        
    }
}

//cria intanciass
const saldo = new ParquiSaldo();
const pagar = new Parquideposito(saldo);
const button = document.getElementById("botaoPagar");
button.addEventListener("click", () => {
    pagar.depositar();
    pagar.mostrarSaldo();
});