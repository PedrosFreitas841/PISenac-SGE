import { AlertTriangle, CheckCircle, Clock, Package, Plus, Play, ShoppingCart } from 'lucide-react';

export default function Dashboard() {
  const stats = [
    { label: 'Ordens em Andamento', value: '12', color: 'bg-blue-500', icon: Clock },
    { label: 'Ordens Atrasadas', value: '3', color: 'bg-red-500', icon: AlertTriangle },
    { label: 'Ordens Finalizadas', value: '45', color: 'bg-green-500', icon: CheckCircle },
    { label: 'Componentes em Falta', value: '8', color: 'bg-orange-500', icon: Package },
  ];

  const alerts = [
    { type: 'error', message: 'Componente R1234 em falta - Ordem #2045 pausada' },
    { type: 'warning', message: 'Ordem #2042 com prazo em 2 dias' },
    { type: 'error', message: 'Ordem #2038 atrasada há 3 dias' },
  ];

  const recentOrders = [
    { id: '2048', client: 'TechCorp LTDA', board: 'Placa Principal V2', status: 'Em Produção', progress: 65 },
    { id: '2047', client: 'Eletrônicos Silva', board: 'Módulo IoT', status: 'Aguardando', progress: 0 },
    { id: '2046', client: 'Indústrias ABC', board: 'Controlador CNC', status: 'Em Produção', progress: 40 },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <Icon className="text-white" size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Ações Rápidas</h3>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
            <Plus size={20} />
            Nova Ordem
          </button>
          <button className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors">
            <Play size={20} />
            Iniciar Produção
          </button>
          <button className="flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors">
            <ShoppingCart size={20} />
            Comprar Componentes
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Alerts */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Alertas do Sistema</h3>
          <div className="space-y-3">
            {alerts.map((alert, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-3 p-3 rounded-lg ${
                  alert.type === 'error' ? 'bg-red-50' : 'bg-yellow-50'
                }`}
              >
                <AlertTriangle
                  size={20}
                  className={alert.type === 'error' ? 'text-red-600' : 'text-yellow-600'}
                />
                <p className={`text-sm ${
                  alert.type === 'error' ? 'text-red-800' : 'text-yellow-800'
                }`}>
                  {alert.message}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Ordens Recentes</h3>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="border-b border-gray-200 pb-4 last:border-0">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-medium text-gray-900">#{order.id} - {order.client}</p>
                    <p className="text-sm text-gray-600">{order.board}</p>
                  </div>
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      order.status === 'Em Produção'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
                {order.progress > 0 && (
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                      <span>Progresso</span>
                      <span>{order.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all"
                        style={{ width: `${order.progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
