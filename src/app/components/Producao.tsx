import { Pause, CheckCircle, Clock } from 'lucide-react';

export default function Producao() {
  const currentOrder = {
    id: 2048,
    client: 'TechCorp LTDA',
    board: 'Placa Principal V2',
    type: 'SMD',
    quantity: 50,
    produced: 32,
    startTime: '09:30',
    estimatedEnd: '16:45',
  };

  const componentsUsed = [
    { name: 'Resistor 10kΩ', needed: 200, used: 128, progress: 64 },
    { name: 'Capacitor 100nF', needed: 150, used: 96, progress: 64 },
    { name: 'LED SMD 0805', needed: 50, used: 32, progress: 64 },
    { name: 'IC ATmega328', needed: 50, used: 32, progress: 64 },
  ];

  const productionSteps = [
    { step: 'Preparação', status: 'completed', time: '09:30 - 09:45' },
    { step: 'Aplicação de Pasta', status: 'completed', time: '09:45 - 10:30' },
    { step: 'Montagem SMD', status: 'in_progress', time: '10:30 - 14:00' },
    { step: 'Reflow', status: 'pending', time: '14:00 - 15:30' },
    { step: 'Inspeção', status: 'pending', time: '15:30 - 16:30' },
    { step: 'Teste Final', status: 'pending', time: '16:30 - 16:45' },
  ];

  return (
    <div className="space-y-6">
      {/* Current Order Card */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Ordem em Produção</h3>
            <p className="text-gray-600 mt-1">#{currentOrder.id} - {currentOrder.client}</p>
          </div>
          <span className="bg-green-100 text-green-800 px-4 py-2 rounded-lg font-semibold">
            Ativo
          </span>
        </div>

        <div className="grid grid-cols-4 gap-6 mb-6">
          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-sm text-blue-600 mb-1">Tipo de Placa</p>
            <p className="text-xl font-bold text-blue-900">{currentOrder.board}</p>
          </div>
          <div className="bg-purple-50 rounded-lg p-4">
            <p className="text-sm text-purple-600 mb-1">Tipo de Montagem</p>
            <p className="text-xl font-bold text-purple-900">{currentOrder.type}</p>
          </div>
          <div className="bg-orange-50 rounded-lg p-4">
            <p className="text-sm text-orange-600 mb-1">Progresso</p>
            <p className="text-xl font-bold text-orange-900">
              {currentOrder.produced}/{currentOrder.quantity}
            </p>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <p className="text-sm text-green-600 mb-1">Tempo Estimado</p>
            <p className="text-xl font-bold text-green-900">{currentOrder.estimatedEnd}</p>
          </div>
        </div>

        {/* Production Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Progresso Total</span>
            <span className="text-sm font-bold text-gray-900">
              {Math.round((currentOrder.produced / currentOrder.quantity) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div
              className="bg-green-600 h-4 rounded-full transition-all duration-500"
              style={{ width: `${(currentOrder.produced / currentOrder.quantity) * 100}%` }}
            />
          </div>
        </div>

        {/* Time Info */}
        <div className="flex items-center gap-6 text-sm text-gray-600 mb-6">
          <div className="flex items-center gap-2">
            <Clock size={16} />
            <span>Início: {currentOrder.startTime}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={16} />
            <span>Tempo decorrido: 3h 15min</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={16} />
            <span>Tempo restante: ~4h 30min</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button className="flex items-center gap-2 bg-yellow-600 text-white px-6 py-3 rounded-lg hover:bg-yellow-700 transition-colors">
            <Pause size={20} />
            Pausar Produção
          </button>
          <button className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors">
            <CheckCircle size={20} />
            Finalizar Produção
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Components Consumption */}
        <div className="bg-white rounded-lg shadow p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Componentes Consumidos</h4>
          <div className="space-y-4">
            {componentsUsed.map((comp, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{comp.name}</span>
                  <span className="text-sm text-gray-600">
                    {comp.used}/{comp.needed}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all"
                    style={{ width: `${comp.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Production Steps */}
        <div className="bg-white rounded-lg shadow p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Etapas de Produção</h4>
          <div className="space-y-3">
            {productionSteps.map((step, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-3 p-3 rounded-lg ${
                  step.status === 'completed'
                    ? 'bg-green-50'
                    : step.status === 'in_progress'
                    ? 'bg-blue-50'
                    : 'bg-gray-50'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    step.status === 'completed'
                      ? 'bg-green-600'
                      : step.status === 'in_progress'
                      ? 'bg-blue-600'
                      : 'bg-gray-300'
                  }`}
                >
                  {step.status === 'completed' ? (
                    <CheckCircle size={18} className="text-white" />
                  ) : step.status === 'in_progress' ? (
                    <Clock size={18} className="text-white" />
                  ) : (
                    <span className="text-white text-xs">{idx + 1}</span>
                  )}
                </div>
                <div className="flex-1">
                  <p
                    className={`text-sm font-medium ${
                      step.status === 'completed'
                        ? 'text-green-900'
                        : step.status === 'in_progress'
                        ? 'text-blue-900'
                        : 'text-gray-600'
                    }`}
                  >
                    {step.step}
                  </p>
                  <p className="text-xs text-gray-500">{step.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
