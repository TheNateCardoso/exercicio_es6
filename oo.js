class Aluno {
    // Declaração de campos privados (obrigatório para usar o #)
    #nome;
    #nota;

    constructor(nome, nota) {
        this.#nome = nome;
        this.#nota = nota;
    }

    // "Getters" para permitir a leitura controlada dos dados
    get nome() {
        return this.#nome;
    }

    get nota() {
        return this.#nota;
    }
}

// Criando a lista de instâncias
const listaAlunos = [
    new Aluno('Sakura', 8),
    new Aluno('Naruto', 5),
    new Aluno('Sasuke', 9),
    new Aluno('Hinata', 10),
    new Aluno('Rock Lee', 4)
];

// Função de filtragem usando Arrow Function e retorno implícito
const filtrarAprovados = (alunos) => alunos.filter(aluno => aluno.nota >= 6);

// Execução
const aprovados = filtrarAprovados(listaAlunos);

// Exibindo apenas os nomes dos aprovados para testar o acesso
console.log(aprovados.map(a => a.nome));