'use client';

import { useState } from 'react';
import { Navigation } from '@/components/custom/navigation';
import { DashboardStats } from '@/components/custom/dashboard-stats';
import { CategoryChart } from '@/components/custom/category-chart';
import { ExpenseList } from '@/components/custom/expense-list';
import { ExpenseForm } from '@/components/custom/expense-form';
import { SettingsForm } from '@/components/custom/settings-form';
import { usuarios as usuariosIniciais, categorias, gastos, cartoes } from '@/lib/data';
import { calcularResumoMensal } from '@/lib/utils-casal';
import { Card } from '@/components/ui/card';
import { Usuario } from '@/lib/types';

type Tab = 'home' | 'add' | 'reports' | 'settings';

export default function CasalControl() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [usuarios, setUsuarios] = useState<Usuario[]>(usuariosIniciais);

  // Calcular resumo mensal
  const resumo = calcularResumoMensal(gastos, usuarios, categorias);

  const handleUpdateUsuarios = (novosUsuarios: Usuario[]) => {
    setUsuarios(novosUsuarios);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pb-20">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-40">
        <div className="max-w-screen-xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                CasalControl
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Controle financeiro inteligente
              </p>
            </div>
            <div className="flex items-center gap-2">
              {usuarios.map((user) => (
                <div
                  key={user.id}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                  style={{ backgroundColor: user.cor }}
                >
                  {user.nome.charAt(0)}
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-screen-xl mx-auto px-4 py-6 space-y-6">
        {activeTab === 'home' && (
          <>
            {/* Stats Cards */}
            <DashboardStats resumo={resumo} usuarios={usuarios} />

            {/* Charts */}
            <CategoryChart
              gastoPorCategoria={resumo.gastoPorCategoria}
              categorias={categorias}
            />

            {/* Recent Expenses */}
            <ExpenseList gastos={gastos} usuarios={usuarios} categorias={categorias} />
          </>
        )}

        {activeTab === 'add' && (
          <ExpenseForm
            categorias={categorias}
            usuarios={usuarios}
            cartoes={cartoes}
            onSubmit={() => setActiveTab('home')}
          />
        )}

        {activeTab === 'reports' && (
          <Card className="p-6">
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                Relatórios Detalhados
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Funcionalidade em desenvolvimento
              </p>
              <div className="max-w-md mx-auto space-y-4 text-left">
                <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    Em breve:
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                    <li>• Filtros avançados por data, categoria e pessoa</li>
                    <li>• Exportação em PDF, CSV e Excel</li>
                    <li>• Comparativos mensais detalhados</li>
                    <li>• Análise de tendências de gastos</li>
                    <li>• Relatórios personalizados</li>
                  </ul>
                </div>
              </div>
            </div>
          </Card>
        )}

        {activeTab === 'settings' && (
          <SettingsForm usuarios={usuarios} onUpdate={handleUpdateUsuarios} />
        )}
      </main>

      {/* Bottom Navigation */}
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
