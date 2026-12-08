// Cria a classe, neste caso, "CaixaDagua"
class CaixaDagua {

    // Guarda o campo privado #litros, o "#" evita que o objeto declarado fique fora
    // da classe.
    #litros = 0;

// O constructor é o metódo para inicializar objetos dentro da classe, o que vai
// permitir mais pra frente, definirmos valores diferentes para #litros e capacidade.
    constructor(capacidade) {
        this.capacidade = capacidade;
    }

// Getter, que cria propriedade (litros) e retoma uma propriedade isolada, neste caso #litros
    get litros() {
        return this.#litros;
    }

// Setter, o qual define valores para propriedades, neste caso litros(valor).
    set litros(valor) {
        // Define que se "litros(valor)" for menor do que 0 ou maior do que a capacidade.
        // o código não deve executar a ação e exibe a mensagem escrita abaixo.
        if (valor < 0 || valor > this.capacidade) {
            console.log("Valor inválido:", valor + ".", "A caixa guarda no máximo", this.capacidade, "litros.");
    }

    // Caso não sejam atendidas nenhuma das condições de "impedimento" da execução
    // dos comandos, o programa define #litros igual a valor e exibe a mensagem do status.
     else {
        this.#litros = valor;
        console.log("Caixa com", this.#litros, "litros.");
    }
}

    // Getter, que cria propriedade (nivel), a qual retorna #litros e capacidade,
    // agora em uma equação para calcular porcentagem.
    // O "return" retorna #litros dividido por capacidade, multiplicado por 100,
    // encontrando o valor em porcentagem, que para ser exibido de maneira mais "limpa"
    // utiliza ".toFixed(0)" para zerar as casas decimais e "%" para simbolizar.
    get nivel() {
        return (this.#litros / this.capacidade * 100).toFixed(0) + "%";
    }

// Método que cria ação que será executada quando chamada. Neste caso, ele
// define que litros é igual a litros menos o valor. (Como se tirassemos água da caixa)
    consumir(valor) {
        (this.litros = this.litros - valor);
    }
}

const caixa = new CaixaDagua(1000); // Definirá o valor de capacidade como 1000

console.log("=== Capacidade da caixa:", caixa.capacidade, "litros💧 ===\n"); // Capacidade = 1000
caixa.litros = 800; // Adiciona 800 litros
console.log(caixa.nivel, "\n"); // Mostra o nível (%), 30%
caixa.consumir(300); // Consome(Retira) o valor digitado, neste caso 300. 800-300 = 500
console.log(caixa.nivel, "\n"); // 50%
caixa.litros = 1500; // Tenta adicionar 1500 litros(300 + 1500 = 1800) e operação falha, mantendo 300 litros
caixa.consumir(900); // Tenta consumir 900 litros (300 - 900 = -600) e operação falha, mantendo 300 litros