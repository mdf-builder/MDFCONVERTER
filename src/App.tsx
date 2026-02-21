/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Package, 
  Scale, 
  Calculator, 
  ArrowRightLeft, 
  Coins, 
  Ruler,
  Info
} from 'lucide-react';
import { motion } from 'motion/react';

interface CalculationResult {
  value: number;
  label: string;
  subtext?: string;
  icon: React.ReactNode;
}

export default function App() {
  // Package to Unit State
  const [pkgCost, setPkgCost] = useState<number | ''>('');
  const [piecesPerPkg, setPiecesPerPkg] = useState<number | ''>('');
  const [pkgQuantity, setPkgQuantity] = useState<number | ''>('');

  // Kg to Meters State
  const [kgCost, setKgCost] = useState<number | ''>('');
  const [weightKg, setWeightKg] = useState<number | ''>('');
  const [metersPerKg, setMetersPerKg] = useState<number | ''>('');

  // Package Calculations
  const packageResults = useMemo(() => {
    if (!pkgCost || !piecesPerPkg || !pkgQuantity) return null;
    
    const totalPieces = Number(piecesPerPkg) * Number(pkgQuantity);
    const unitPrice = Number(pkgCost) / totalPieces;

    return {
      unitPrice,
      totalPieces
    };
  }, [pkgCost, piecesPerPkg, pkgQuantity]);

  // Kg Calculations
  const kgResults = useMemo(() => {
    if (!kgCost || !weightKg || !metersPerKg) return null;

    const totalMeters = Number(weightKg) * Number(metersPerKg);
    const pricePerMeter = Number(kgCost) / totalMeters;

    return {
      totalMeters,
      pricePerMeter
    };
  }, [kgCost, weightKg, metersPerKg]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('pt-BR').format(value);
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans selection:bg-indigo-100">
      {/* Header */}
      <header className="bg-white border-b border-zinc-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-xl text-white">
              <Calculator size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-zinc-900">Conversor de Custos</h1>
              <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Gestão de Insumos e Unidades</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-zinc-400">
            <Info size={16} />
            <span className="text-xs font-medium">Cálculos automáticos em tempo real</span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Section 1: Package to Unit */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-2 mb-2">
              <Package className="text-indigo-600" size={20} />
              <h2 className="text-lg font-semibold">Pacote para Unidade</h2>
            </div>

            <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden">
              <div className="p-6 space-y-4">
                <InputGroup
                  label="Custo Total dos Pacotes"
                  placeholder="Ex: 500,00"
                  value={pkgCost}
                  onChange={setPkgCost}
                  icon={<Coins size={18} />}
                  prefix="R$"
                />
                <div className="grid grid-cols-2 gap-4">
                  <InputGroup
                    label="Peças por Pacote"
                    placeholder="Ex: 12"
                    value={piecesPerPkg}
                    onChange={setPiecesPerPkg}
                    icon={<ArrowRightLeft size={18} />}
                  />
                  <InputGroup
                    label="Qtd de Pacotes"
                    placeholder="Ex: 10"
                    value={pkgQuantity}
                    onChange={setPkgQuantity}
                    icon={<Package size={18} />}
                  />
                </div>
              </div>

              <div className="bg-zinc-50 border-t border-zinc-200 p-6">
                {packageResults ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <ResultItem 
                      label="Valor Unitário"
                      value={formatCurrency(packageResults.unitPrice)}
                      subtext="por peça individual"
                      highlight
                    />
                    <ResultItem 
                      label="Total de Peças"
                      value={`${formatNumber(packageResults.totalPieces)} un`}
                      subtext="no lote completo"
                    />
                  </div>
                ) : (
                  <EmptyState message="Preencha os campos acima para ver o resultado" />
                )}
              </div>
            </div>
          </motion.section>

          {/* Section 2: Kg to Meters */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-2 mb-2">
              <Scale className="text-emerald-600" size={20} />
              <h2 className="text-lg font-semibold">Kg para Metros</h2>
            </div>

            <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden">
              <div className="p-6 space-y-4">
                <InputGroup
                  label="Custo Total da Compra"
                  placeholder="Ex: 1200,00"
                  value={kgCost}
                  onChange={setKgCost}
                  icon={<Coins size={18} />}
                  prefix="R$"
                />
                <div className="grid grid-cols-2 gap-4">
                  <InputGroup
                    label="Peso Comprado (Kg)"
                    placeholder="Ex: 50"
                    value={weightKg}
                    onChange={setWeightKg}
                    icon={<Scale size={18} />}
                  />
                  <InputGroup
                    label="Rendimento (M/Kg)"
                    placeholder="Ex: 2.5"
                    value={metersPerKg}
                    onChange={setMetersPerKg}
                    icon={<Ruler size={18} />}
                  />
                </div>
              </div>

              <div className="bg-zinc-50 border-t border-zinc-200 p-6">
                {kgResults ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <ResultItem 
                      label="Quantidade Total"
                      value={`${formatNumber(kgResults.totalMeters)} m`}
                      subtext="metros totais comprados"
                      highlight
                    />
                    <ResultItem 
                      label="Valor por Metro"
                      value={formatCurrency(kgResults.pricePerMeter)}
                      subtext="custo unitário linear"
                    />
                  </div>
                ) : (
                  <EmptyState message="Preencha os campos acima para ver o resultado" />
                )}
              </div>
            </div>
          </motion.section>

        </div>
      </main>

      <footer className="max-w-5xl mx-auto px-4 py-12 text-center text-zinc-400 text-sm">
        <p>© {new Date().getFullYear()} Conversor de Custos Profissional</p>
      </footer>
    </div>
  );
}

function InputGroup({ 
  label, 
  value, 
  onChange, 
  placeholder, 
  icon, 
  prefix 
}: { 
  label: string; 
  value: number | ''; 
  onChange: (val: number | '') => void;
  placeholder?: string;
  icon?: React.ReactNode;
  prefix?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider ml-1">
        {label}
      </label>
      <div className="relative group">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-indigo-600 transition-colors">
          {icon}
        </div>
        <input
          type="number"
          value={value}
          onChange={(e) => {
            const val = e.target.value;
            onChange(val === '' ? '' : parseFloat(val));
          }}
          placeholder={placeholder}
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-zinc-900 placeholder:text-zinc-300 font-medium"
        />
        {prefix && (
          <div className="absolute left-7 top-1/2 -translate-y-1/2 text-zinc-400 font-medium pointer-events-none">
            {/* Space for prefix if needed, but icon usually covers it */}
          </div>
        )}
      </div>
    </div>
  );
}

function ResultItem({ 
  label, 
  value, 
  subtext, 
  highlight 
}: { 
  label: string; 
  value: string; 
  subtext?: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex flex-col">
      <span className="text-xs font-medium text-zinc-500 mb-1">{label}</span>
      <span className={`text-2xl font-bold tracking-tight ${highlight ? 'text-indigo-600' : 'text-zinc-900'}`}>
        {value}
      </span>
      {subtext && <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold mt-1">{subtext}</span>}
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex items-center justify-center py-4 text-zinc-400 gap-2 italic text-sm">
      <Info size={16} />
      <span>{message}</span>
    </div>
  );
}
