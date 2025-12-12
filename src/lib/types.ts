// Tipos do CasalControl

export type Usuario = {
  id: string;
  nome: string;
  foto?: string;
  cor: string;
  salarioBase?: number;
  percentualContaConjunta?: number; // Porcentagem do salário que vai para conta conjunta
};

export type Categoria = {
  id: string;
  nome: string;
  cor: string;
  icone: string;
};

export type FormaPagamento = 
  | 'pix' 
  | 'credito' 
  | 'debito' 
  | 'dinheiro' 
  | 'boleto' 
  | 'outro';

export type Cartao = {
  id: string;
  nome: string;
  bandeira: string;
  fechamento: number;
  melhorDia: number;
  tipo: 'credito' | 'debito';
  cor: string;
};

export type Gasto = {
  id: string;
  valor: number;
  descricao: string;
  data: Date;
  usuarioId: string; // Quem pagou
  categoriaId: string;
  formaPagamento: FormaPagamento;
  cartaoId?: string;
  // Rateio do gasto
  valorPessoaA: number; // Quanto a Pessoa A gastou individualmente
  valorPessoaB: number; // Quanto a Pessoa B gastou individualmente
  valorContaConjunta: number; // Quanto vai para a conta conjunta (resto)
};

export type Configuracoes = {
  tema: 'claro' | 'escuro';
  limiteMensal?: number;
  notificacoes: boolean;
};

export type ResumoMensal = {
  totalGasto: number;
  gastoPorUsuario: Record<string, number>;
  gastoPorCategoria: Record<string, number>;
  comparativoMesAnterior: number;
  saldoEntreUsuarios: number;
  totalContaConjunta: number; // Total gasto da conta conjunta
  depositoMensalPessoaA: number; // Quanto Pessoa A deposita por mês
  depositoMensalPessoaB: number; // Quanto Pessoa B deposita por mês
  saldoContaConjunta: number; // Depósitos - gastos da conta conjunta
};
