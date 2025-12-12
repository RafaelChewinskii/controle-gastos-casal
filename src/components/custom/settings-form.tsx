'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Usuario } from '@/lib/types';
import { Save, User, DollarSign, Percent } from 'lucide-react';
import { toast } from 'sonner';
import { formatarMoeda } from '@/lib/utils-casal';

interface SettingsFormProps {
  usuarios: Usuario[];
  onUpdate: (usuarios: Usuario[]) => void;
}

export function SettingsForm({ usuarios, onUpdate }: SettingsFormProps) {
  const [pessoaA, setPessoaA] = useState(usuarios[0]);
  const [pessoaB, setPessoaB] = useState(usuarios[1]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!pessoaA.nome || !pessoaB.nome) {
      toast.error('Preencha os nomes das pessoas');
      return;
    }

    if (!pessoaA.salarioBase || !pessoaB.salarioBase) {
      toast.error('Preencha os salários base');
      return;
    }

    if (!pessoaA.percentualContaConjunta || !pessoaB.percentualContaConjunta) {
      toast.error('Preencha as porcentagens para conta conjunta');
      return;
    }

    onUpdate([pessoaA, pessoaB]);
    toast.success('Configurações salvas com sucesso!');
  };

  const calcularDeposito = (salario?: number, percentual?: number) => {
    if (!salario || !percentual) return 0;
    return (salario * percentual) / 100;
  };

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
        Configurações do Casal
      </h2>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Pessoa A */}
        <div className="space-y-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
          <div className="flex items-center gap-2 mb-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
              style={{ backgroundColor: pessoaA.cor }}
            >
              <User className="w-4 h-4" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Pessoa A
            </h3>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="nomeA">Nome</Label>
              <Input
                id="nomeA"
                placeholder="Ex: João"
                value={pessoaA.nome}
                onChange={(e) => setPessoaA({ ...pessoaA, nome: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="salarioA">
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    Salário Base (R$)
                  </div>
                </Label>
                <Input
                  id="salarioA"
                  type="number"
                  step="0.01"
                  placeholder="0,00"
                  value={pessoaA.salarioBase || ''}
                  onChange={(e) =>
                    setPessoaA({ ...pessoaA, salarioBase: parseFloat(e.target.value) || 0 })
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="percentualA">
                  <div className="flex items-center gap-1">
                    <Percent className="w-4 h-4" />
                    % para Conta Conjunta
                  </div>
                </Label>
                <Input
                  id="percentualA"
                  type="number"
                  min="0"
                  max="100"
                  placeholder="30"
                  value={pessoaA.percentualContaConjunta || ''}
                  onChange={(e) =>
                    setPessoaA({
                      ...pessoaA,
                      percentualContaConjunta: parseFloat(e.target.value) || 0,
                    })
                  }
                  required
                />
              </div>
            </div>

            {pessoaA.salarioBase && pessoaA.percentualContaConjunta && (
              <div className="p-3 bg-white dark:bg-gray-900 rounded-md border border-purple-200 dark:border-purple-800">
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  <strong>Depósito mensal:</strong>{' '}
                  {formatarMoeda(calcularDeposito(pessoaA.salarioBase, pessoaA.percentualContaConjunta))}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Pessoa B */}
        <div className="space-y-4 p-4 bg-pink-50 dark:bg-pink-900/20 rounded-lg border border-pink-200 dark:border-pink-800">
          <div className="flex items-center gap-2 mb-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
              style={{ backgroundColor: pessoaB.cor }}
            >
              <User className="w-4 h-4" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Pessoa B
            </h3>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="nomeB">Nome</Label>
              <Input
                id="nomeB"
                placeholder="Ex: Maria"
                value={pessoaB.nome}
                onChange={(e) => setPessoaB({ ...pessoaB, nome: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="salarioB">
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    Salário Base (R$)
                  </div>
                </Label>
                <Input
                  id="salarioB"
                  type="number"
                  step="0.01"
                  placeholder="0,00"
                  value={pessoaB.salarioBase || ''}
                  onChange={(e) =>
                    setPessoaB({ ...pessoaB, salarioBase: parseFloat(e.target.value) || 0 })
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="percentualB">
                  <div className="flex items-center gap-1">
                    <Percent className="w-4 h-4" />
                    % para Conta Conjunta
                  </div>
                </Label>
                <Input
                  id="percentualB"
                  type="number"
                  min="0"
                  max="100"
                  placeholder="30"
                  value={pessoaB.percentualContaConjunta || ''}
                  onChange={(e) =>
                    setPessoaB({
                      ...pessoaB,
                      percentualContaConjunta: parseFloat(e.target.value) || 0,
                    })
                  }
                  required
                />
              </div>
            </div>

            {pessoaB.salarioBase && pessoaB.percentualContaConjunta && (
              <div className="p-3 bg-white dark:bg-gray-900 rounded-md border border-pink-200 dark:border-pink-800">
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  <strong>Depósito mensal:</strong>{' '}
                  {formatarMoeda(calcularDeposito(pessoaB.salarioBase, pessoaB.percentualContaConjunta))}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Resumo Total */}
        {pessoaA.salarioBase &&
          pessoaA.percentualContaConjunta &&
          pessoaB.salarioBase &&
          pessoaB.percentualContaConjunta && (
            <div className="p-4 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
              <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Resumo da Conta Conjunta
              </h4>
              <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                {formatarMoeda(
                  calcularDeposito(pessoaA.salarioBase, pessoaA.percentualContaConjunta) +
                    calcularDeposito(pessoaB.salarioBase, pessoaB.percentualContaConjunta)
                )}
                <span className="text-sm font-normal text-gray-600 dark:text-gray-400 ml-2">
                  / mês
                </span>
              </p>
            </div>
          )}

        {/* Botão Submit */}
        <Button
          type="submit"
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
          size="lg"
        >
          <Save className="w-5 h-5 mr-2" />
          Salvar Configurações
        </Button>
      </form>
    </Card>
  );
}
