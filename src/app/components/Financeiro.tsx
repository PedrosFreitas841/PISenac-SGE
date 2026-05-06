import { useState } from 'react';
import { Search, CheckCircle, Clock, X } from 'lucide-react';

export default function Financeiro() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<number | null>(null);

  const financial = [
    { orderId: 2048, client: 'TechCorp LTDA', board: 'Placa Principal V2', value: 12500.00, status: 'Pendente', dueDate: '20/05/2026' },
    { orderId: 2047, client: 'Eletrônicos Silva', board: 'Módulo IoT', value: 8900.00, status: 'Pendente', dueDate: '25/05/2026' },
    { orderId: 2046, client: 'Indústrias ABC', board: 'Controlador CNC', value: 15800.00, status: 'Pago', dueDate: '15/05/2026' },
    { orderId: 2045, client: 'Automação XYZ', board: 'Interface USB', value: 22400.00, status: 'Pendente', dueDate: '18/05/2026' },
    { orderId: 2044, client: 'TechCorp LTDA', board: 'Sensor Board', value: 9750.00, status: 'Pago', dueDate: '10/05/2026' },
    { orderId: 2043, client: 'Smart Devices', board: 'Gateway WiFi', value: 18600.00, status: 'Pago', dueDate: '08/05/2026' },
  ];

  const totalPending = financial
    .filter(f => f.status === 'Pendente')
    .reduce((sum, f) => sum + f.value, 0);

  const totalPaid = financial
    .filter(f => f.status === 'Pago')
    .reduce((sum, f) => sum + f.value, 0);

  const filteredFinancial = financial.filter(f =>
    f.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.orderId.toString().includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm text-gray-600 mb-1">Total a Receber</p>
          <p className="text-3xl font-bold text-orange-600">
            R$ {totalPending.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm text-gray-600 mb-1">Total Recebido</p>
          <p className="text-3xl font-bold text-green-600">
            R$ {totalPaid.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm text-gray-600 mb-1">Total Geral</p>
          <p className="text-3xl font-bold text-gray-900">
            R$ {(totalPending + totalPaid).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center justify-between">
        <div className="flex-1 max-w-md relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Buscar por cliente ou ordem..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Financial Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ordem</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Produto</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valor</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vencimento</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredFinancial.map((item) => (
              <tr key={item.orderId} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">#{item.orderId}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{item.client}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{item.board}</td>
                <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                  R$ {item.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{item.dueDate}</td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded ${
                      item.status === 'Pago'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-orange-100 text-orange-800'
                    }`}
                  >
                    {item.status === 'Pago' ? (
                      <>
                        <CheckCircle size={12} />
                        Pago
                      </>
                    ) : (
                      <>
                        <Clock size={12} />
                        Pendente
                      </>
                    )}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {item.status === 'Pendente' && (
                    <button
                      onClick={() => {
                        setSelectedOrder(item.orderId);
                        setShowPaymentForm(true);
                      }}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      Registrar Pagamento
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Payment Form Modal */}
      {showPaymentForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Registrar Pagamento</h3>
              <button
                onClick={() => setShowPaymentForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Ordem
                </label>
                <input
                  type="text"
                  value={`#${selectedOrder}`}
                  disabled
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Data do Pagamento
                </label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Forma de Pagamento
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Transferência Bancária</option>
                  <option>Boleto</option>
                  <option>PIX</option>
                  <option>Cartão de Crédito</option>
                  <option>Dinheiro</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Observações
                </label>
                <textarea
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Informações adicionais sobre o pagamento"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Confirmar Pagamento
                </button>
                <button
                  type="button"
                  onClick={() => setShowPaymentForm(false)}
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
