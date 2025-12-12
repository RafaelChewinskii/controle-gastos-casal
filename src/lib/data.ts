// Dados mockados do CasalControl
import { Usuario, Categoria, Gasto, Cartao } from './types';

export const usuarios: Usuario[] = [
  {
    id: 'user-1',
    nome: 'Pessoa A',
    cor: '#9333EA', // purple-600
    salarioBase: 5000,
    percentualContaConjunta: 30, // 30% do salário vai para conta conjunta
  },
  {
    id: 'user-2',
    nome: 'Pessoa B',
    cor: '#EC4899', // pink-600
    salarioBase: 4500,
    percentualContaConjunta: 30, // 30% do salário vai para conta conjunta
  },
];

export const categorias: Categoria[] = [
  { id: 'cat-1', nome: 'Alimentação', cor: '#EF4444', icone: 'UtensilsCrossed' },
  { id: 'cat-2', nome: 'Lazer', cor: '#F59E0B', icone: 'Gamepad2' },
  { id: 'cat-3', nome: 'Saúde', cor: '#10B981', icone: 'Heart' },
  { id: 'cat-4', nome: 'Casa', cor: '#3B82F6', icone: 'Home' },
  { id: 'cat-5', nome: 'Transporte', cor: '#6366F1', icone: 'Car' },
  { id: 'cat-6', nome: 'Compras', cor: '#8B5CF6', icone: 'ShoppingBag' },
  { id: 'cat-7', nome: 'Pets', cor: '#EC4899', icone: 'Dog' },
  { id: 'cat-8', nome: 'Viagens', cor: '#14B8A6', icone: 'Plane' },
  { id: 'cat-9', nome: 'Conta fixa', cor: '#64748B', icone: 'Receipt' },
  { id: 'cat-10', nome: 'Outros', cor: '#9CA3AF', icone: 'MoreHorizontal' },
];

export const cartoes: Cartao[] = [
  {
    id: 'card-1',
    nome: 'Nubank',
    bandeira: 'Mastercard',
    fechamento: 10,
    melhorDia: 11,
    tipo: 'credito',
    cor: '#8A05BE',
  },
  {
    id: 'card-2',
    nome: 'Inter',
    bandeira: 'Visa',
    fechamento: 15,
    melhorDia: 16,
    tipo: 'credito',
    cor: '#FF7A00',
  },
];

// Gastos de exemplo do mês atual
const hoje = new Date();
const mesAtual = hoje.getMonth();
const anoAtual = hoje.getFullYear();

export const gastos: Gasto[] = [
  {
    id: 'exp-1',
    valor: 120.50,
    descricao: 'Supermercado',
    data: new Date(anoAtual, mesAtual, 5),
    usuarioId: 'user-1',
    categoriaId: 'cat-1',
    formaPagamento: 'credito',
    cartaoId: 'card-1',
    valorPessoaA: 0,
    valorPessoaB: 0,
    valorContaConjunta: 120.50, // Gasto totalmente da conta conjunta
  },
  {
    id: 'exp-2',
    valor: 85.00,
    descricao: 'Cinema',
    data: new Date(anoAtual, mesAtual, 8),
    usuarioId: 'user-2',
    categoriaId: 'cat-2',
    formaPagamento: 'pix',
    valorPessoaA: 0,
    valorPessoaB: 0,
    valorContaConjunta: 85.00, // Gasto totalmente da conta conjunta
  },
  {
    id: 'exp-3',
    valor: 250.00,
    descricao: 'Consulta médica',
    data: new Date(anoAtual, mesAtual, 12),
    usuarioId: 'user-1',
    categoriaId: 'cat-3',
    formaPagamento: 'debito',
    valorPessoaA: 250.00, // Gasto individual da Pessoa A
    valorPessoaB: 0,
    valorContaConjunta: 0,
  },
  {
    id: 'exp-4',
    valor: 450.00,
    descricao: 'Conta de luz',
    data: new Date(anoAtual, mesAtual, 15),
    usuarioId: 'user-2',
    categoriaId: 'cat-9',
    formaPagamento: 'boleto',
    valorPessoaA: 0,
    valorPessoaB: 0,
    valorContaConjunta: 450.00, // Gasto totalmente da conta conjunta
  },
  {
    id: 'exp-5',
    valor: 180.00,
    descricao: 'Restaurante',
    data: new Date(anoAtual, mesAtual, 18),
    usuarioId: 'user-1',
    categoriaId: 'cat-1',
    formaPagamento: 'credito',
    cartaoId: 'card-2',
    valorPessoaA: 50.00, // Pessoa A gastou R$ 50
    valorPessoaB: 30.00, // Pessoa B gastou R$ 30
    valorContaConjunta: 100.00, // Resto (R$ 100) vai para conta conjunta
  },
  {
    id: 'exp-6',
    valor: 95.00,
    descricao: 'Uber',
    data: new Date(anoAtual, mesAtual, 20),
    usuarioId: 'user-2',
    categoriaId: 'cat-5',
    formaPagamento: 'credito',
    cartaoId: 'card-1',
    valorPessoaA: 0,
    valorPessoaB: 95.00, // Gasto individual da Pessoa B
    valorContaConjunta: 0,
  },
  {
    id: 'exp-7',
    valor: 320.00,
    descricao: 'Compras online',
    data: new Date(anoAtual, mesAtual, 22),
    usuarioId: 'user-1',
    categoriaId: 'cat-6',
    formaPagamento: 'credito',
    cartaoId: 'card-1',
    valorPessoaA: 320.00, // Gasto individual da Pessoa A
    valorPessoaB: 0,
    valorContaConjunta: 0,
  },
];
