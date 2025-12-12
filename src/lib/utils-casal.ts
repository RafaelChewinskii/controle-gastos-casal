// Utilitários do CasalControl
import { Gasto, Usuario, Categoria, ResumoMensal } from './types';
import { startOfMonth, endOfMonth, subMonths } from 'date-fns';

export function calcularResumoMensal(
  gastos: Gasto[],
  usuarios: Usuario[],
  categorias: Categoria[],
  mes?: Date
): ResumoMensal {
  const dataReferencia = mes || new Date();
  const inicioMes = startOfMonth(dataReferencia);
  const fimMes = endOfMonth(dataReferencia);

  // Filtrar gastos do mês
  const gastosMes = gastos.filter(
    (g) => g.data >= inicioMes && g.data <= fimMes
  );

  // Total gasto
  const totalGasto = gastosMes.reduce((acc, g) => acc + g.valor, 0);

  // Gasto por usuário (usando valorPessoaA e valorPessoaB)
  const gastoPorUsuario: Record<string, number> = {};
  usuarios.forEach((u) => {
    gastoPorUsuario[u.id] = 0;
  });

  gastosMes.forEach((g) => {
    gastoPorUsuario['user-1'] += g.valorPessoaA;
    gastoPorUsuario['user-2'] += g.valorPessoaB;
  });

  // Gasto por categoria
  const gastoPorCategoria: Record<string, number> = {};
  categorias.forEach((c) => {
    gastoPorCategoria[c.id] = 0;
  });

  gastosMes.forEach((g) => {
    gastoPorCategoria[g.categoriaId] += g.valor;
  });

  // Comparativo com mês anterior
  const mesAnterior = subMonths(dataReferencia, 1);
  const inicioMesAnterior = startOfMonth(mesAnterior);
  const fimMesAnterior = endOfMonth(mesAnterior);

  const gastosMesAnterior = gastos.filter(
    (g) => g.data >= inicioMesAnterior && g.data <= fimMesAnterior
  );

  const totalMesAnterior = gastosMesAnterior.reduce((acc, g) => acc + g.valor, 0);
  const comparativoMesAnterior = totalMesAnterior > 0
    ? ((totalGasto - totalMesAnterior) / totalMesAnterior) * 100
    : 0;

  // Saldo entre usuários
  const saldoEntreUsuarios = gastoPorUsuario['user-1'] - gastoPorUsuario['user-2'];

  // Calcular depósitos mensais para conta conjunta
  const usuario1 = usuarios.find(u => u.id === 'user-1');
  const usuario2 = usuarios.find(u => u.id === 'user-2');

  const depositoMensalPessoaA = usuario1?.salarioBase && usuario1?.percentualContaConjunta
    ? (usuario1.salarioBase * usuario1.percentualContaConjunta) / 100
    : 0;

  const depositoMensalPessoaB = usuario2?.salarioBase && usuario2?.percentualContaConjunta
    ? (usuario2.salarioBase * usuario2.percentualContaConjunta) / 100
    : 0;

  // Total gasto da conta conjunta
  const totalContaConjunta = gastosMes.reduce((acc, g) => acc + g.valorContaConjunta, 0);

  // Saldo da conta conjunta (depósitos - gastos)
  const saldoContaConjunta = (depositoMensalPessoaA + depositoMensalPessoaB) - totalContaConjunta;

  return {
    totalGasto,
    gastoPorUsuario,
    gastoPorCategoria,
    comparativoMesAnterior,
    saldoEntreUsuarios,
    totalContaConjunta,
    depositoMensalPessoaA,
    depositoMensalPessoaB,
    saldoContaConjunta,
  };
}

export function formatarMoeda(valor: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valor);
}

export function formatarPorcentagem(valor: number): string {
  return `${valor >= 0 ? '+' : ''}${valor.toFixed(1)}%`;
}
