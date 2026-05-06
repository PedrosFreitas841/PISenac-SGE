import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { FileText, TrendingUp, Package, AlertTriangle } from 'lucide-react';

export default function Relatorios() {
  const [activeReport, setActiveReport] = useState<string | null>(null);

  const reports = [
    { id: 'producao', label: 'Produção do Mês', icon: TrendingUp, color: 'bg-blue-600' },
    { id: 'componentes', label: 'Componentes Mais Usados', icon: Package, color: 'bg-green-600' },
    { id: 'atrasadas', label: 'Ordens Atrasadas', icon: AlertTriangle, color: 'bg-red-600' },
    { id: 'faturamento', label: 'Faturamento Mensal', icon: FileText, color: 'bg-purple-600' },
  ];

  const productionData = [
    { month: 'Jan', orders: 45, value: 125000 },
    { month: 'Fev', orders: 52, value: 148000 },
    { month: 'Mar', orders: 48, value: 135000 },
    { month: 'Abr', orders: 61, value: 172000 },
    { month: 'Mai', orders: 58, value: 165000 },
  ];

  const componentsData = [
    { name: 'Resistores', value: 12500, color: '#3b82f6' },
    { name: 'Capacitores', value: 9800, color: '#10b981' },
    { name: 'LEDs', value: 6200, color: '#f59e0b' },
    { name: 'ICs', value: 3400, color: '#ef4444' },
    { name: 'Outros', value: 5100, color: '#8b5cf6' },
  ];

  const delayedOrders = [
    { id: 2043, client: 'Smart Devices', board: 'Gateway WiFi', delay: '5 dias', impact: 'Alto' },
    { id: 2038, client: 'Eletrônicos Silva', board: 'Módulo GPS', delay: '3 dias', impact: 'Médio' },
    { id: 2035, client: 'Automação XYZ', board: 'Sensor Temp', delay: '2 dias', impact: 'Baixo' },
  ];

  const renderReport = () => {
    switch (activeReport) {
      case 'producao':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-6">
              <div className="bg-blue-50 rounded-lg p-6">
                <p className="text-sm text-blue-600 mb-1">Total de Ordens</p>
                <p className="text-3xl font-bold text-blue-900">264</p>
              </div>
              <div className="bg-green-50 rounded-lg p-6">
                <p className="text-sm text-green-600 mb-1">Placas Produzidas</p>
                <p className="text-3xl font-bold text-green-900">8.450</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-6">
                <p className="text-sm text-purple-600 mb-1">Taxa de Sucesso</p>
                <p className="text-3xl font-bold text-purple-900">98.5%</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Produção nos Últimos 5 Meses</h4>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={productionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis yAxisId="left" orientation="left" stroke="#3b82f6" />
                  <YAxis yAxisId="right" orientation="right" stroke="#10b981" />
                  <Tooltip />
                  <Legend />
                  <Bar yAxisId="left" dataKey="orders" fill="#3b82f6" name="Ordens" />
                  <Bar yAxisId="right" dataKey="value" fill="#10b981" name="Valor (R$)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        );

      case 'componentes':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Componentes Mais Utilizados</h4>
              <div className="flex items-center justify-center">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={componentsData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {componentsData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Componente</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quantidade Usada</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Custo Médio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {componentsData.map((comp, idx) => (
                    <tr key={idx}>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{comp.name}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{comp.value.toLocaleString('pt-BR')}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        R$ {(Math.random() * 10).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'atrasadas':
        return (
          <div className="space-y-6">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <div className="flex items-center gap-3">
                <AlertTriangle className="text-red-600" size={24} />
                <div>
                  <p className="font-semibold text-red-900">3 Ordens Atrasadas</p>
                  <p className="text-sm text-red-700">Requer atenção imediata para evitar mais atrasos</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ordem</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cliente</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Placa</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Atraso</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Impacto</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {delayedOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">#{order.id}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{order.client}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{order.board}</td>
                      <td className="px-6 py-4 text-sm text-red-600 font-semibold">{order.delay}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`text-xs px-2 py-1 rounded ${
                            order.impact === 'Alto'
                              ? 'bg-red-100 text-red-800'
                              : order.impact === 'Médio'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-green-100 text-green-800'
                          }`}
                        >
                          {order.impact}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'faturamento':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-6">
              <div className="bg-green-50 rounded-lg p-6">
                <p className="text-sm text-green-600 mb-1">Faturamento Total</p>
                <p className="text-3xl font-bold text-green-900">R$ 745.000</p>
              </div>
              <div className="bg-blue-50 rounded-lg p-6">
                <p className="text-sm text-blue-600 mb-1">Ticket Médio</p>
                <p className="text-3xl font-bold text-blue-900">R$ 14.327</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-6">
                <p className="text-sm text-purple-600 mb-1">Crescimento</p>
                <p className="text-3xl font-bold text-purple-900">+12.5%</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Evolução do Faturamento</h4>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={productionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="value" fill="#10b981" name="Faturamento (R$)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Report Selection */}
      <div className="grid grid-cols-4 gap-6">
        {reports.map((report) => {
          const Icon = report.icon;
          return (
            <button
              key={report.id}
              onClick={() => setActiveReport(report.id)}
              className={`${report.color} text-white rounded-lg p-6 hover:opacity-90 transition-opacity text-left`}
            >
              <Icon size={32} className="mb-3" />
              <p className="font-semibold">{report.label}</p>
            </button>
          );
        })}
      </div>

      {/* Report Content */}
      {activeReport ? (
        <div>{renderReport()}</div>
      ) : (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <FileText size={64} className="text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">Selecione um relatório acima para visualizar os dados</p>
        </div>
      )}
    </div>
  );
}
