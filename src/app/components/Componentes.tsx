import { useState } from 'react';
import { Plus, Search, AlertTriangle, X } from 'lucide-react';

export default function Componentes() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);

  const components = [
    { id: 1, name: 'Resistor 10kΩ', code: 'R-10K-0805', quantity: 4500, minQuantity: 1000, status: 'normal' },
    { id: 2, name: 'Capacitor 100nF', code: 'C-100N-0805', quantity: 3200, minQuantity: 1000, status: 'normal' },
    { id: 3, name: 'LED SMD 0805 Verde', code: 'LED-G-0805', quantity: 850, minQuantity: 1000, status: 'baixo' },
    { id: 4, name: 'IC ATmega328P', code: 'IC-ATMEGA328', quantity: 45, minQuantity: 100, status: 'critico' },
    { id: 5, name: 'Resistor 1kΩ', code: 'R-1K-0805', quantity: 5200, minQuantity: 1000, status: 'normal' },
    { id: 6, name: 'Transistor BC547', code: 'TR-BC547', quantity: 280, minQuantity: 500, status: 'baixo' },
    { id: 7, name: 'Capacitor 10µF', code: 'C-10U-1206', quantity: 150, minQuantity: 500, status: 'critico' },
    { id: 8, name: 'LED SMD 0805 Vermelho', code: 'LED-R-0805', quantity: 1800, minQuantity: 1000, status: 'normal' },
    { id: 9, name: 'Crystal 16MHz', code: 'XTAL-16M', quantity: 95, minQuantity: 200, status: 'baixo' },
    { id: 10, name: 'Regulador LM7805', code: 'REG-7805', quantity: 15, minQuantity: 100, status: 'critico' },
  ];

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      normal: 'bg-green-100 text-green-800',
      baixo: 'bg-yellow-100 text-yellow-800',
      critico: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      normal: 'Normal',
      baixo: 'Estoque Baixo',
      critico: 'Crítico',
    };
    return labels[status] || 'Desconhecido';
  };

  const filteredComponents = components.filter(comp =>
    comp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    comp.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Alert Banner */}
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
        <AlertTriangle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
        <div>
          <p className="text-sm font-medium text-red-900">Atenção: 3 componentes em nível crítico</p>
          <p className="text-sm text-red-700 mt-1">Recomenda-se compra imediata para evitar paralisação da produção</p>
        </div>
      </div>

      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <div className="flex-1 max-w-md relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Buscar por nome ou código..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus size={20} />
          Adicionar Componente
        </button>
      </div>

      {/* Components Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nome do Componente</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Código</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Qtd. Atual</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Qtd. Mínima</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredComponents.map((comp) => (
              <tr key={comp.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{comp.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600 font-mono">{comp.code}</td>
                <td className="px-6 py-4 text-sm text-gray-900 font-semibold">
                  {comp.quantity.toLocaleString('pt-BR')}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {comp.minQuantity.toLocaleString('pt-BR')}
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded ${getStatusColor(comp.status)}`}>
                    {comp.status === 'critico' && <AlertTriangle size={12} />}
                    {getStatusLabel(comp.status)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Component Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Adicionar Componente</h3>
              <button
                onClick={() => setShowForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>

            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nome do Componente
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: Resistor 10kΩ"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Código
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: R-10K-0805"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Quantidade Inicial
                  </label>
                  <input
                    type="number"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Quantidade Mínima
                  </label>
                  <input
                    type="number"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Fornecedor
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Nome do fornecedor"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Observações
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Informações adicionais sobre o componente"
                  />
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Adicionar Componente
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
