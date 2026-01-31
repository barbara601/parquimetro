//recebe o dinheiro, mostra o tempo e o troco
class Parquimetro {
    constructor(valor){
        this.valor = valor;
    }
    calcular(){
        if (this.valor < 1){
            return "Valor insuficiente! Insira no mínimo R$1,00"
        }
        //zera os valores do tempo e do troco
        let tempo = 0;
        let troco = 0;
        //se receber 3 reais o tempo é 120 minutos
        if (this.valor >= 3){
            tempo = 120;
            troco = this.valor - 3;
        }else if (this.valor >= 1.75){
        //se receber um valor >= 1.75 o tempo é 60 minutos
            tempo = 60;
            troco = this.valor - 1.75;
        }else{
        //se receber 1 real o tempo é 30 minutos
            tempo = 30;
            troco = this.valor - 1;
        }
        let mensagem = `Tempo: ${tempo} minutos | Troco: R$ ${troco}`;
        //retorna quanto tempo o usuário tem disponível e o troco a receber 
        return mensagem
    }
}
function calcular(){
    const valorRecebido = document.getElementById("valorRecebido").value;
    const valor = parseFloat(valorRecebido.replace(",","."));
    const resultado = document.getElementById("resultado");
    const parquimetro = new Parquimetro(valor);
    resultado.textContent = parquimetro.calcular(valor);
}