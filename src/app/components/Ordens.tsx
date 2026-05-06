import { useState } from 'react';
import { Plus, Search, Eye } from 'lucide-react';

export default function Ordens() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<number | null>(null);

  const orders = [
    { id: 2048, client: 'TechCorp LTDA', board: 'Placa Principal V2', quantity: 50, status: 'Em Produção', deadline: '15/05/2026' },
    { id: 2047, client: 'Eletrônicos Silva', board: 'Módulo IoT', quantity: 100, status: 'Aguardando', deadline: '20/05/2026' },
    { id: 2046, client: 'Indústrias ABC', board: 'Controlador CNC', quantity: 30, status: 'Em Produção', deadline: '12/05/2026' },
    { id: 2045, client: 'Automação XYZ', board: 'Interface USB', quantity: 200, status: 'Pausada', deadline: '08/05/2026' },
    { id: 2044, client: 'TechCorp LTDA', board: 'Sensor Board', quantity: 75, status: 'Finalizada', deadline: '05/05/2026' },
    { id: 2043, client: 'Smart Devices', board: 'Gateway WiFi', quantity: 150, status: 'Atrasada', deadline: '01/05/2026' },
  ];

  const componentsNeeded = [
    { name: 'Resistor 10kΩ', quantity: 500, available: 450, status: 'normal' },
    { name: 'Capacitor 100nF', quantity: 300, available: 300, status: 'normal' },
    { name: 'LED SMD 0805', quantity: 200, available: 50, status: 'baixo' },
    { name: 'IC ATmega328', quantity: 50, available: 0, status: 'critico' },
  ];

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      'Em Produção': 'bg-green-100 text-green-800',
      'Aguardando': 'bg-blue-100 text-blue-800',
      'Pausada': 'bg-yellow-100 text-yellow-800',
      'Finalizada': 'bg-gray-100 text-gray-800',
      'Atrasada': 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const filteredOrders = orders.filter(order =>
    order.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.board.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.id.toString().includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      {!selectedOrder ? (
        <>
          {/* Header Actions */}
          <div className="flex items-center justify-between">
            <div className="flex-1 max-w-md relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Buscar por cliente, placa ou ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              <Plus size={20} />
              Nova Ordem
            </button>
          </div>

          {/* Orders Table */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tipo de Placa</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantidade</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Prazo</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">#{order.id}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{order.client}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{order.board}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{order.quantity}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex text-xs px-2 py-1 rounded ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{order.deadline}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setSelectedOrder(order.id)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <>
          {/* Order Detail View */}
          <button
            onClick={() => setSelectedOrder(null)}
            className="text-blue-600 hover:text-blue-800 mb-4"
          >
            ← Voltar para lista
          </button>

          <div className="bg-white rounded-lg shadow p-6 space-y-6">
            <div className="border-b border-gray-200 pb-4">
              <h3 className="text-2xl font-bold text-gray-900">Ordem #{selectedOrder}</h3>
              <p className="text-gray-600 mt-1">TechCorp LTDA - Placa Principal V2</p>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-gray-600">Quantidade</p>
                <p className="text-lg font-semibold text-gray-900">50 unidades</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <p className="text-lg font-semibold text-green-600">Em Produção</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Prazo</p>
                <p className="text-lg font-semibold text-gray-900">15/05/2026</p>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Componentes Necessários</h4>
              <div className="bg-gray-50 rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Componente</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Necessário</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Disponível</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {componentsNeeded.map((comp, idx) => (
                      <tr key={idx}>
                        <td className="px-4 py-3 text-sm text-gray-900">{comp.name}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{comp.quantity}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{comp.available}</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-1 rounded ${
                            comp.status === 'normal' ? 'bg-green-100 text-green-800' :
                            comp.status === 'baixo' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {comp.status === 'normal' ? 'OK' : comp.status === 'baixo' ? 'Baixo' : 'Crítico'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex gap-4">
              <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors">
                Iniciar Produção
              </button>
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                Finalizar Ordem
              </button>
              <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors">
                Editar
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
