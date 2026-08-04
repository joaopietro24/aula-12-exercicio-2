
function criarAluno(nome, nota) {
    return {
        nome: nome,
        nota: nota,

       
        verificarSituacao: function() {
            if (this.nota >= 7) {
                return "Aprovado";
            } else if (this.nota >= 5 && this.nota < 7) {
                return "Recuperação";
            } else {
                return "Reprovado";
            }
        }
    };
}


const listaAlunos = [
    criarAluno("Pedro Henrique", 4.5),
    criarAluno("Larissa", 8.2),
    criarAluno("Guilherme", 6.8),
    criarAluno("Beatriz", 9.5),
    criarAluno("Thiago", 5.0)
];


listaAlunos.sort(function(a, b) {
    return b.nota - a.nota;
});


console.log("=== RANKING DA TURMA (MAIOR NOTA PARA A MENOR) ===");

for (let i = 0; i < listaAlunos.length; i++) {
    const aluno = listaAlunos[i];
    const posicao = i + 1; // Para começar o ranking no 1º e não no 0
    
    console.log(`${posicao}º Lugar: ${aluno.nome} - Nota: ${aluno.nota.toFixed(1)} | Situação: ${aluno.verificarSituacao()}`);
}
