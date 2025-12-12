'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Gasto, Usuario, Categoria } from '@/lib/types';
import { formatarMoeda } from '@/lib/utils-casal';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { CreditCard, Smartphone, Banknote, Receipt, MoreHorizontal, PiggyBank } from 'lucide-react';

interface ExpenseListProps {
  gastos: Gasto[];
  usuarios: Usuario[];
  categorias: Categoria[];
}

const iconesPagamento = {
  pix: Smartphone,
  credito: CreditCard,
  debito: CreditCard,
  dinheiro: Banknote,
  boleto: Receipt,
  outro: MoreHorizontal,
};

export function ExpenseList({ gastos, usuarios, categorias }: ExpenseListProps) {
  // Ordenar gastos por data (mais recente primeiro)
  const gastosOrdenados = [...gastos].sort((a, b) => b.data.getTime() - a.data.getTime());

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
        Gastos Recentes
      </h3>
      <div className="space-y-3">
        {gastosOrdenados.map((gasto) => {
          const usuario = usuarios.find((u) => u.id === gasto.usuarioId);
          const categoria = categorias.find((c) => c.id === gasto.categoriaId);
          const IconePagamento = iconesPagamento[gasto.formaPagamento];

          // Verificar se é gasto totalmente da conta conjunta
          const isContaConjunta = gasto.valorPessoaA === 0 && gasto.valorPessoaB === 0;
          const isRateado = gasto.valorPessoaA > 0 || gasto.valorPessoaB > 0;

          return (
            <div
              key={gasto.id}
              className="flex items-start justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <div className="flex items-center gap-4 flex-1">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold shrink-0"
                  style={{ backgroundColor: categoria?.cor }}
                >
                  {categoria?.nome.charAt(0)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 truncate">
                      {gasto.descricao}
                    </h4>
                    {isContaConjunta && (
                      <Badge variant="secondary" className="text-xs bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                        <PiggyBank className="w-3 h-3 mr-1" />
                        Conta Conjunta
                      </Badge>
                    )}
                    {isRateado && (
                      <Badge variant="secondary" className="text-xs bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">
                        Rateado
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 flex-wrap">
                    <span>{categoria?.nome}</span>
                    <span>•</span>
                    <span>{format(gasto.data, "dd 'de' MMM", { locale: ptBR })}</span>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <IconePagamento className="w-3 h-3" />
                      <span className="capitalize">{gasto.formaPagamento}</span>
                    </div>
                  </div>

                  {/* Mostrar rateio se houver */}
                  {isRateado && (
                    <div className="mt-2 text-xs text-gray-600 dark:text-gray-400 space-y-1">
                      {gasto.valorPessoaA > 0 && (
                        <div className="flex items-center gap-1">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: usuarios[0]?.cor }} />
                          <span>{usuarios[0]?.nome}: {formatarMoeda(gasto.valorPessoaA)}</span>
                        </div>
                      )}
                      {gasto.valorPessoaB > 0 && (
                        <div className="flex items-center gap-1">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: usuarios[1]?.cor }} />
                          <span>{usuarios[1]?.nome}: {formatarMoeda(gasto.valorPessoaB)}</span>
                        </div>
                      )}
                      {gasto.valorContaConjunta > 0 && (
                        <div className="flex items-center gap-1">
                          <PiggyBank className="w-2 h-2 text-emerald-600 dark:text-emerald-400" />
                          <span className="text-emerald-600 dark:text-emerald-400">
                            Conta Conjunta: {formatarMoeda(gasto.valorContaConjunta)}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="text-right ml-4 shrink-0">
                <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
                  {formatarMoeda(gasto.valor)}
                </p>
                <div className="flex items-center gap-1 justify-end mt-1">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: usuario?.cor }}
                  />
                  <span className="text-xs text-gray-600 dark:text-gray-400">
                    Pago por {usuario?.nome}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
