export function calcularMelhorOpcao(user) {
  const opcoes = [
    {
      nome: "Lato Sensu (MBA’s/Especializações)",
      duracao: 12,
      dificuldade: 8,
      retorno: 4,
    },
    {
      nome: "Stricto Sensu (Mestrado/Doutorado)",
      duracao: 36,
      dificuldade: 10,
      retorno: 2,
    },
    {
      nome: "Cursos Complementares",
      duracao: 6,
      dificuldade: 6,
      retorno: 6,
    },
    {
      nome: "Ingressar no Mercado de Trabalho",
      duracao: 0,
      dificuldade: 4,
      retorno: 10,
    },
  ];

  let melhor = null;
  let menorScore = Infinity;

  opcoes.forEach((op) => {
    const score =
      Math.abs(op.duracao - user.duracao) +
      Math.abs(op.dificuldade - user.dificuldade) +
      Math.abs(op.retorno - user.retorno);

    if (score < menorScore) {
      menorScore = score;
      melhor = op;
    }
  });

  return melhor;
}
