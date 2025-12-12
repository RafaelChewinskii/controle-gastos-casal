'use client';

import { Card } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Users, Wallet, PiggyBank } from 'lucide-react';
import { formatarMoeda, formatarPorcentagem } from '@/lib/utils-casal';
import { ResumoMensal, Usuario } from '@/lib/types';

interface DashboardStatsProps {
  resumo: ResumoMensal;
  usuarios: Usuario[];
}

export function DashboardStats({ resumo, usuarios }: DashboardStatsProps) {
  const { 
    totalGasto, 
    gastoPorUsuario, 
    comparativoMesAnterior, 
    saldoEntreUsuarios,
    totalContaConjunta,
    depositoMensalPessoaA,
    depositoMensalPessoaB,
    saldoContaConjunta
  } = resumo;

  const usuario1 = usuarios[0];
  const usuario2 = usuarios[1];

  return (
    <div className="space-y-4">
      {/* Conta Conjunta - Card Principal */}
      <Card className="p-6 bg-gradient-to-br from-emerald-500 to-teal-500 text-white border-0">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-sm opacity-90 mb-1">Conta Conjunta</p>
            <h3 className="text-3xl font-bold">
              {formatarMoeda(saldoContaConjunta)}
            </h3>
            <p className="text-xs opacity-80 mt-1">
              Saldo (Depósitos - Gastos)
            </p>
          </div>
          <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
            <PiggyBank className="w-6 h-6" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/20">
          <div>
            <p className="text-xs opacity-80">Depósitos Mensais</p>
            <p className="text-lg font-bold">
              {formatarMoeda(depositoMensalPessoaA + depositoMensalPessoaB)}
            </p>
          </div>
          <div>
            <p className="text-xs opacity-80">Gasto no Mês</p>
            <p className="text-lg font-bold">
              {formatarMoeda(totalContaConjunta)}
            </p>
          </div>
        </div>
      </Card>

      {/* Cards Secundários */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Total Gasto */}
        <Card className="p-6 bg-gradient-to-br from-purple-500 to-pink-500 text-white border-0">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm opacity-90 mb-1">Total do Mês</p>
              <h3 className="text-3xl font-bold">{formatarMoeda(totalGasto)}</h3>
            </div>
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
              <Wallet className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            {comparativoMesAnterior >= 0 ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            <span className="text-sm font-medium">
              {formatarPorcentagem(comparativoMesAnterior)} vs mês anterior
            </span>
          </div>
        </Card>

        {/* Gasto por Pessoa */}
        <Card className="p-6 bg-white dark:bg-gray-800">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Gasto Individual</p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {formatarMoeda(Math.max(gastoPorUsuario[usuario1.id], gastoPorUsuario[usuario2.id]))}
              </h3>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl">
              <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: usuario1.cor }}
                />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {usuario1.nome}
                </span>
              </div>
              <span className="text-sm font-bold text-gray-900 dark:text-gray-100">
                {formatarMoeda(gastoPorUsuario[usuario1.id])}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: usuario2.cor }}
                />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {usuario2.nome}
                </span>
              </div>
              <span className="text-sm font-bold text-gray-900 dark:text-gray-100">
                {formatarMoeda(gastoPorUsuario[usuario2.id])}
              </span>
            </div>

            {saldoEntreUsuarios !== 0 && (
              <div className="pt-3 mt-3 border-t border-gray-200 dark:border-gray-700">
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {saldoEntreUsuarios > 0
                    ? `${usuario2.nome} deve ${formatarMoeda(Math.abs(saldoEntreUsuarios))} para ${usuario1.nome}`
                    : `${usuario1.nome} deve ${formatarMoeda(Math.abs(saldoEntreUsuarios))} para ${usuario2.nome}`}
                </p>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Detalhes dos Depósitos */}
      <Card className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border border-purple-200 dark:border-purple-800">
        <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
          Depósitos Mensais para Conta Conjunta
        </h4>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: usuario1.cor }} />
              <span className="text-xs text-gray-600 dark:text-gray-400">{usuario1.nome}</span>
            </div>
            <p className="text-sm font-bold text-gray-900 dark:text-gray-100">
              {formatarMoeda(depositoMensalPessoaA)}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500">
              {usuario1.percentualContaConjunta}% de {formatarMoeda(usuario1.salarioBase || 0)}
            </p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: usuario2.cor }} />
              <span className="text-xs text-gray-600 dark:text-gray-400">{usuario2.nome}</span>
            </div>
            <p className="text-sm font-bold text-gray-900 dark:text-gray-100">
              {formatarMoeda(depositoMensalPessoaB)}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500">
              {usuario2.percentualContaConjunta}% de {formatarMoeda(usuario2.salarioBase || 0)}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
