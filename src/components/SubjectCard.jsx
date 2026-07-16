import React from 'react';
import { CheckCircle2, Lock, Unlock, Clock, PlusCircle, MinusCircle } from 'lucide-react';

export default function SubjectCard({ 
  materia, 
  onToggleAprobada, 
  onToggleSimular, 
  estaSimulada,
  planEstudios,
  materiasAprobadas
}) {
  const { codigo, nombre, horasSemanales, correlativas, estado } = materia;

  // Clases CSS específicas según el estado de la materia
  let stateClasses = "";
  let icon = null;
  let statusBadge = null;

  if (estado === "Aprobada") {
    stateClasses = "border-emerald-500/80 bg-emerald-950/20 shadow-[0_0_15px_rgba(16,185,129,0.15)] text-slate-100";
    icon = <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />;
    statusBadge = (
      <span className="px-2 py-0.5 text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-md">
        Aprobada
      </span>
    );
  } else if (estado === "Habilitada") {
    stateClasses = "border-sky-500/60 bg-sky-950/10 shadow-[0_0_15px_rgba(56,189,248,0.1)] hover:border-sky-400 text-slate-100 hover:-translate-y-0.5 transition-transform duration-200";
    icon = <Unlock className="w-5 h-5 text-sky-400 shrink-0" />;
    statusBadge = (
      <span className="px-2 py-0.5 text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20 rounded-md">
        Habilitada
      </span>
    );
  } else {
    // Bloqueada
    stateClasses = "border-slate-800 bg-slate-900/40 text-slate-400 opacity-60 hover:opacity-85 transition-opacity duration-200";
    icon = <Lock className="w-5 h-5 text-slate-500 shrink-0" />;
    statusBadge = (
      <span className="px-2 py-0.5 text-xs font-medium bg-slate-800 text-slate-500 border border-slate-700/50 rounded-md">
        Bloqueada
      </span>
    );
  }

  // Resolver nombres e información sobre las correlativas
  const infoCorrelativas = correlativas.map(corrCodigo => {
    const corrMat = planEstudios.find(m => m.codigo === corrCodigo);
    const estaAprobada = materiasAprobadas.includes(corrCodigo);
    return {
      codigo: corrCodigo,
      nombre: corrMat ? corrMat.nombre : `Materia ${corrCodigo}`,
      aprobada: estaAprobada
    };
  });

  return (
    <div className={`flex flex-col justify-between border rounded-2xl p-5 shadow-lg transition-all duration-300 ${stateClasses}`}>
      <div className="space-y-3">
        {/* Fila superior: Código y Estado */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono font-bold tracking-wider text-slate-400 bg-slate-800/80 px-2 py-1 rounded-md">
            CÓD. {codigo}
          </span>
          {statusBadge}
        </div>

        {/* Nombre de la Materia */}
        <div className="flex items-start justify-between gap-2">
          <h4 className={`text-base font-bold ${estado === "Bloqueada" ? "text-slate-400" : "text-white"}`}>
            {nombre}
          </h4>
          {icon}
        </div>

        {/* Carga Horaria Semanal */}
        <div className="flex items-center text-xs text-slate-400">
          <Clock className="w-3.5 h-3.5 mr-1 text-slate-500" />
          <span>{horasSemanales} horas semanales</span>
        </div>

        {/* Correlativas */}
        {infoCorrelativas.length > 0 && (
          <div className="pt-2 border-t border-slate-800/60">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Correlativas:</p>
            <div className="flex flex-wrap gap-1.5">
              {infoCorrelativas.map(corr => (
                <div 
                  key={corr.codigo}
                  title={`${corr.nombre} (${corr.aprobada ? 'Aprobada' : 'Falta cursar'})`}
                  className={`flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono border transition-all duration-200 ${
                    corr.aprobada 
                      ? 'bg-emerald-950/30 text-emerald-400 border-emerald-500/30' 
                      : 'bg-rose-950/20 text-rose-400 border-rose-500/20'
                  }`}
                >
                  <span className={`w-1 h-1 rounded-full mr-1 ${corr.aprobada ? 'bg-emerald-400' : 'bg-rose-400'}`}></span>
                  {corr.codigo}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Botones de acción en la parte inferior */}
      <div className="mt-5 pt-3 border-t border-slate-800/60 flex items-center justify-between gap-2">
        {/* Toggle Aprobada */}
        <button
          onClick={() => onToggleAprobada(codigo, estado !== "Aprobada")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 ${
            estado === "Aprobada"
              ? "bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30"
              : "bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700/80"
          }`}
        >
          <input 
            type="checkbox" 
            checked={estado === "Aprobada"}
            onChange={() => {}} // Manejado por el click del botón
            className="w-3.5 h-3.5 accent-emerald-500 rounded cursor-pointer pointer-events-none"
          />
          <span>{estado === "Aprobada" ? "Aprobada" : "Aprobar"}</span>
        </button>

        {/* Agregar a Simulación - Sólo disponible si está Habilitada para cursar */}
        {estado === "Habilitada" && (
          <button
            onClick={() => onToggleSimular(codigo)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 border ${
              estaSimulada
                ? "bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border-amber-500/30"
                : "bg-sky-600/25 hover:bg-sky-600/40 text-sky-300 border-sky-500/30"
            }`}
          >
            {estaSimulada ? (
              <>
                <MinusCircle className="w-3.5 h-3.5" />
                <span>Quitar</span>
              </>
            ) : (
              <>
                <PlusCircle className="w-3.5 h-3.5" />
                <span>Simular</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
