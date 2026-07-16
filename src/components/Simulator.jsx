import React from 'react';
import { AlertTriangle, Info, Clock, Trash2, CalendarCheck, CheckCircle } from 'lucide-react';

export default function Simulator({ 
  planEstudios, 
  materiasSimuladas, 
  onToggleSimular,
  onClearSimuladas
}) {
  // Obtener los detalles de las materias seleccionadas
  const materiasSeleccionadas = planEstudios.filter(m => 
    materiasSimuladas.includes(m.codigo)
  );

  // Calcular la suma total de horas semanales
  const totalHorasSemanales = materiasSeleccionadas.reduce((acc, m) => 
    acc + m.horasSemanales, 0
  );

  const LIMITE_SALUDABLE = 24;
  const superaLimite = totalHorasSemanales > LIMITE_SALUDABLE;

  return (
    <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6 h-full flex flex-col justify-between">
      <div className="space-y-6">
        {/* Cabecera del Simulador */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400">
              <CalendarCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Simulador de Cuatrimestre</h3>
              <p className="text-xs text-slate-400">Planeá tu cursada semanal</p>
            </div>
          </div>
          {materiasSeleccionadas.length > 0 && (
            <button
              onClick={onClearSimuladas}
              className="p-1.5 hover:bg-rose-500/10 text-slate-400 hover:text-rose-400 rounded-lg transition-colors duration-200"
              title="Limpiar simulador"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Lista de Materias Seleccionadas */}
        {materiasSeleccionadas.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center space-y-3">
            <div className="p-4 bg-slate-800/40 rounded-full border border-slate-700/30">
              <Info className="w-8 h-8 text-slate-500" />
            </div>
            <div className="max-w-[240px]">
              <p className="text-sm font-semibold text-slate-400">Sin materias seleccionadas</p>
              <p className="text-xs text-slate-500 mt-1">
                Marcá el botón <span className="text-sky-400 font-medium">"Simular"</span> en las materias en estado <span className="text-sky-400 font-medium">"Habilitada"</span> para estimar tu carga horaria.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1 custom-scrollbar">
            {materiasSeleccionadas.map(materia => (
              <div 
                key={materia.codigo}
                className="flex items-center justify-between p-3 bg-slate-800/40 border border-slate-700/30 rounded-xl hover:border-slate-700 transition-colors duration-200"
              >
                <div className="space-y-0.5 pr-2">
                  <h4 className="text-sm font-bold text-white truncate max-w-[180px]">
                    {materia.nombre}
                  </h4>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-slate-400">COD. {materia.codigo}</span>
                    <span className="w-1 h-1 bg-slate-600 rounded-full"></span>
                    <span className="text-[10px] text-slate-400">{materia.horasSemanales} hs</span>
                  </div>
                </div>
                <button
                  onClick={() => onToggleSimular(materia.codigo)}
                  className="p-1 hover:bg-rose-500/10 text-slate-500 hover:text-rose-400 rounded-md transition-colors duration-200"
                  title="Quitar de simulación"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Resumen de Carga Horaria y Alertas */}
      {materiasSeleccionadas.length > 0 && (
        <div className="pt-4 border-t border-slate-800 space-y-4">
          {/* Indicador de Horas Semanales */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-300 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-slate-400" />
              Carga Horaria Semanal:
            </span>
            <span className={`text-xl font-black ${superaLimite ? 'text-amber-400' : 'text-sky-400'}`}>
              {totalHorasSemanales} hs
            </span>
          </div>

          {/* Alerta de Carga Horaria */}
          {superaLimite ? (
            <div className="flex items-start gap-3 p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl animate-pulse">
              <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h5 className="text-xs font-bold text-amber-300">¡Alerta de Carga Horaria!</h5>
                <p className="text-[11px] leading-relaxed text-amber-400">
                  Superar las {LIMITE_SALUDABLE} horas semanales de cursada puede dificultar tu rendimiento. Se recomienda planificar con moderación.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-start gap-3 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
              <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h5 className="text-xs font-bold text-emerald-300">Carga Horaria Saludable</h5>
                <p className="text-[11px] leading-relaxed text-emerald-400">
                  Estás cursando {totalHorasSemanales} horas semanales. Esta carga es adecuada para un rendimiento académico equilibrado.
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
