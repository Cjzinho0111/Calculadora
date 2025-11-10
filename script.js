// Caessando input
const tela = document.getElementById(`Tela`);

// A função está adicionando um número
function adicionarValor(valor) {
    tela.value += valor;
}

// limpar/ Apagar
function limparTela() { // Declara a função limparTela (sem parâmetros)
    tela.value = ""; //Define o valor como strig vazia, apagando todo o conteúdo
}

function apagarUltimo() {
    tela.value = tela.value.slice(0, -1);
    // Substitui o texto pelo mesmo texto sem o ùltimo caractere
    // Slice(0, -1) cria uma substrig que não sei o que caractere
}

function calcularResultado() {
    try { // Define um bloco de código que o programa tentara colocar // Tenta executar o bloco a seguir - se der erro, vai para o catch
        tela.value = eval(tela.value); // ATENÇÃO: eval executa um código JavaScript - funciona para expressões matemáticas simples, mas requer cuidado com entrada do usuário

    } catch // Captura qualquer erro vindo do try (por exemplo expressão inválida)
    {
        tela.value = "Erro";
    }
}

// Ele faz a calculadora entender, que você está acionando os números do teclado
document.addEventListener("keydown", function (evento){  // Nova declaração de função, junto com o evento // Se o usuário clicar no numero ele vai adicionar um número 
    const tecla = evento.key;           // Pega o valor da tecla pressionada (ex.: "1", "+", "Enter", "Backspace")
    if("0123456789+-*/.".includes(tecla)){
        adicionarValor(tecla)
    }
    if (tecla === "Backspace"){
        apagarUltimo();
    }
    if (tecla === "Enter"  || tecla === "="){
        calcularResultado();
    }
    if (tecla === "Escape")
        limparTela();
}
)


