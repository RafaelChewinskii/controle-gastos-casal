'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Categoria, Usuario, Cartao, FormaPagamento } from '@/lib/types';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { CalendarIcon, Save } from 'lucide-react';
import { toast } from 'sonner';

interface ExpenseFormProps {
  categorias: Categoria[];
  usuarios: Usuario[];
  cartoes: Cartao[];
  onSubmit: () => void;
}

export function ExpenseForm({ categorias, usuarios, cartoes, onSubmit }: ExpenseFormProps) {
  const [descricao, setDescricao] = useState('');
  const [valorTotal, setValorTotal] = useState('');
  const [data, setData] = useState<Date>(new Date());
  const [categoriaId, setCategoriaId] = useState('');
  const [usuarioId, setUsuarioId] = useState('');
  const [formaPagamento, setFormaPagamento] = useState<FormaPagamento>('pix');
  const [cartaoId, setCartaoId] = useState('');
  const [valorPessoaA, setValorPessoaA] = useState('');
  const [valorPessoaB, setValorPessoaB] = useState('');

  const calcularValorContaConjunta = (): number => {
    const total = parseFloat(valorTotal) || 0;
    const pessoaA = parseFloat(valorPessoaA) || 0;
    const pessoaB = parseFloat(valorPessoaB) || 0;
    return Math.max(0, total - pessoaA - pessoaB);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!descricao || !valorTotal || !categoriaId || !usuarioId) {
      toast.error('Preencha todos os campos obrigatórios');
      return;
    }

    const total = parseFloat(valorTotal);
    const pessoaA = parseFloat(valorPessoaA) || 0;
    const pessoaB = parseFloat(valorPessoaB) || 0;

    if (pessoaA + pessoaB > total) {
      toast.error('A soma dos valores individuais não pode ser maior que o total');
      return;
    }

    const valorContaConjunta = calcularValorContaConjunta();
    
    // Mensagem de sucesso detalhada
    if (pessoaA === 0 && pessoaB === 0) {
      toast.success(`Despesa registrada! Total de R$ ${total.toFixed(2)} vai para conta conjunta`);
    } else {
      toast.success(
        `Despesa rateada registrada! Conta conjunta: R$ ${valorContaConjunta.toFixed(2)}`
      );
    }

    // Limpar formulário
    setDescricao('');
    setValorTotal('');
    setValorPessoaA('');
    setValorPessoaB('');
    setData(new Date());
    setCategoriaId('');
    setUsuarioId('');
    setFormaPagamento('pix');
    setCartaoId('');

    onSubmit();
  };

  const valorContaConjunta = calcularValorContaConjunta();
  const temRateio = parseFloat(valorPessoaA) > 0 || parseFloat(valorPessoaB) > 0;

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
        Registrar Nova Despesa
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Descrição */}
        <div className="space-y-2">
          <Label htmlFor="descricao">Descrição *</Label>
          <Input
            id="descricao"
            placeholder="Ex: Supermercado, Cinema, Restaurante..."
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            required
          />
        </div>

        {/* Valor Total e Data */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="valorTotal">Valor Total (R$) *</Label>
            <Input
              id="valorTotal"
              type="number"
              step="0.01"
              placeholder="0,00"
              value={valorTotal}
              onChange={(e) => setValorTotal(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label>Data *</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {format(data, "dd 'de' MMMM, yyyy", { locale: ptBR })}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={data}
                  onSelect={(date) => date && setData(date)}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {/* Informação sobre conta conjunta */}
        <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
          <p className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
            💡 Regra Geral
          </p>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Por padrão, toda despesa é da <strong>conta conjunta</strong>. 
            Se quiser ratear entre as pessoas, preencha os campos abaixo.
          </p>
        </div>

        {/* Rateio Opcional */}
        <div className="space-y-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <h3 className="font-semibold text-gray-900 dark:text-gray-100">
            Rateio (Opcional)
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Informe quanto cada pessoa gastou individualmente. O restante vai para a conta conjunta.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="valorPessoaA">
                {usuarios[0]?.nome || 'Pessoa A'} gastou (R$)
              </Label>
              <Input
                id="valorPessoaA"
                type="number"
                step="0.01"
                placeholder="0,00"
                value={valorPessoaA}
                onChange={(e) => setValorPessoaA(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="valorPessoaB">
                {usuarios[1]?.nome || 'Pessoa B'} gastou (R$)
              </Label>
              <Input
                id="valorPessoaB"
                type="number"
                step="0.01"
                placeholder="0,00"
                value={valorPessoaB}
                onChange={(e) => setValorPessoaB(e.target.value)}
              />
            </div>
          </div>

          {valorTotal && temRateio && (
            <div className="p-3 bg-white dark:bg-gray-900 rounded-md border border-purple-200 dark:border-purple-800">
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
                Resumo do Rateio:
              </p>
              <div className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                <p>• {usuarios[0]?.nome}: R$ {(parseFloat(valorPessoaA) || 0).toFixed(2)}</p>
                <p>• {usuarios[1]?.nome}: R$ {(parseFloat(valorPessoaB) || 0).toFixed(2)}</p>
                <p className="font-semibold text-purple-600 dark:text-purple-400">
                  • Conta Conjunta: R$ {valorContaConjunta.toFixed(2)}
                </p>
                <p className="pt-2 border-t border-gray-200 dark:border-gray-700">
                  Total: R$ {parseFloat(valorTotal).toFixed(2)}
                </p>
              </div>
            </div>
          )}

          {valorTotal && !temRateio && (
            <div className="p-3 bg-purple-50 dark:bg-purple-900/30 rounded-md border border-purple-200 dark:border-purple-800">
              <p className="text-sm font-medium text-purple-700 dark:text-purple-300">
                ✓ Despesa totalmente da conta conjunta: R$ {parseFloat(valorTotal).toFixed(2)}
              </p>
            </div>
          )}
        </div>

        {/* Categoria e Quem Pagou */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="categoria">Categoria *</Label>
            <Select value={categoriaId} onValueChange={setCategoriaId} required>
              <SelectTrigger>
                <SelectValue placeholder="Selecione a categoria" />
              </SelectTrigger>
              <SelectContent>
                {categorias.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id}>
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: cat.cor }}
                      />
                      {cat.nome}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="usuario">Quem pagou? *</Label>
            <Select value={usuarioId} onValueChange={setUsuarioId} required>
              <SelectTrigger>
                <SelectValue placeholder="Selecione a pessoa" />
              </SelectTrigger>
              <SelectContent>
                {usuarios.map((user) => (
                  <SelectItem key={user.id} value={user.id}>
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: user.cor }}
                      />
                      {user.nome}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Forma de Pagamento */}
        <div className="space-y-2">
          <Label htmlFor="pagamento">Forma de Pagamento *</Label>
          <Select
            value={formaPagamento}
            onValueChange={(value) => setFormaPagamento(value as FormaPagamento)}
            required
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pix">PIX</SelectItem>
              <SelectItem value="credito">Cartão de Crédito</SelectItem>
              <SelectItem value="debito">Cartão de Débito</SelectItem>
              <SelectItem value="dinheiro">Dinheiro</SelectItem>
              <SelectItem value="boleto">Boleto</SelectItem>
              <SelectItem value="outro">Outro</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Cartão (se for crédito/débito) */}
        {(formaPagamento === 'credito' || formaPagamento === 'debito') && (
          <div className="space-y-2">
            <Label htmlFor="cartao">Cartão</Label>
            <Select value={cartaoId} onValueChange={setCartaoId}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione o cartão" />
              </SelectTrigger>
              <SelectContent>
                {cartoes.map((cartao) => (
                  <SelectItem key={cartao.id} value={cartao.id}>
                    {cartao.nome} - {cartao.bandeira}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Botão Submit */}
        <Button
          type="submit"
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
          size="lg"
        >
          <Save className="w-5 h-5 mr-2" />
          Salvar Despesa
        </Button>
      </form>
    </Card>
  );
}
