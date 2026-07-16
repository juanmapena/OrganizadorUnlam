import React from 'react';
import { Award, BookOpen, Clock, Calendar } from 'lucide-react';

export default function ProgressBar({ planEstudios, materiasAprobadas }) {
  const totalMaterias = planEstudios.length;
  const materiasAprobadasCant = materiasAprobadas.length;
  const porcentajeMaterias = totalMaterias > 0 
    ? Math.round((materiasAprobadasCant / totalMaterias) * 100) 
    : 0;

  // Calcular horas totales aprobadas
  const totalHoras = planEstudios.reduce((acc, m) => acc + m.horasSemanales, 0);
  const horasAprobadas = planEstudios
    .filter(m => materiasAprobadas.includes(m.codigo))
    .reduce((acc, m) => acc + m.horasSemanales, 0);
  
  const porcentajeHoras = totalHoras > 0 
    ? Math.round((horasAprobadas / totalHoras) * 100) 
    : 0;

  // Calcular cuatrimestres completamente completados (del 1 al 5)
  const cuatrimestres = [1, 2, 3, 4, 5];
  const cuatrimestresCompletados = cuatrimestres.filter(cuat => {
    const materiasCuat = planEstudios.filter(m => m.cuatrimestreSugerido === cuat);
    return materiasCuat.length > 0 && materiasCuat.every(m => materiasAprobadas.includes(m.codigo));
  }).length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Tarjeta 1: Progreso General Materias */}
      <div className="relative overflow-hidden bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl p-6 shadow-xl transition-all duration-300 hover:border-teal-500/50 group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full blur-3xl -mr-8 -mt-8 transition-all duration-500 group-hover:bg-teal-500/10"></div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Materias Aprobadas</p>
            <h3 className="text-3xl font-extrabold text-white mt-1">
              {materiasAprobadasCant} <span className="text-sm font-normal text-slate-500">/ {totalMaterias}</span>
            </h3>
          </div>
          <div className="p-3 bg-teal-500/10 rounded-xl text-teal-400 group-hover:scale-110 transition-transform duration-300">
            <BookOpen className="w-6 h-6" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-semibold text-slate-300">
            <span>Progreso</span>
            <span className="text-teal-400 font-bold">{porcentajeMaterias}%</span>
          </div>
          <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
            <div 
              className="bg-gradient-to-r from-teal-500 to-emerald-400 h-full rounded-full transition-all duration-700 ease-out shadow-[0_0_8px_rgba(20,184,166,0.3)]"
              style={{ width: `${porcentajeMaterias}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Tarjeta 2: Carga Horaria Aprobada */}
      <div className="relative overflow-hidden bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl p-6 shadow-xl transition-all duration-300 hover:border-sky-500/50 group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 rounded-full blur-3xl -mr-8 -mt-8 transition-all duration-500 group-hover:bg-sky-500/10"></div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Horas de Cursada Aprobadas</p>
            <h3 className="text-3xl font-extrabold text-white mt-1">
              {horasAprobadas} <span className="text-sm font-normal text-slate-500">/ {totalHoras} hs</span>
            </h3>
          </div>
          <div className="p-3 bg-sky-500/10 rounded-xl text-sky-400 group-hover:scale-110 transition-transform duration-300">
            <Clock className="w-6 h-6" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-semibold text-slate-300">
            <span>Horas académicas</span>
            <span className="text-sky-400 font-bold">{porcentajeHoras}%</span>
          </div>
          <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
            <div 
              className="bg-gradient-to-r from-sky-500 to-indigo-400 h-full rounded-full transition-all duration-700 ease-out shadow-[0_0_8px_rgba(56,189,248,0.3)]"
              style={{ width: `${porcentajeHoras}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Tarjeta 3: Cuatrimestres Completados */}
      <div className="relative overflow-hidden bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl p-6 shadow-xl transition-all duration-300 hover:border-amber-500/50 group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl -mr-8 -mt-8 transition-all duration-500 group-hover:bg-amber-500/10"></div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Cuatrimestres Completados</p>
            <h3 className="text-3xl font-extrabold text-white mt-1">
              {cuatrimestresCompletados} <span className="text-sm font-normal text-slate-500">/ 5</span>
            </h3>
          </div>
          <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400 group-hover:scale-110 transition-transform duration-300">
            <Calendar className="w-6 h-6" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-semibold text-slate-300">
            <span>Cuatrimestres al día</span>
            <span className="text-amber-400 font-bold">{Math.round((cuatrimestresCompletados / 5) * 100)}%</span>
          </div>
          <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
            <div 
              className="bg-gradient-to-r from-amber-500 to-orange-400 h-full rounded-full transition-all duration-700 ease-out shadow-[0_0_8px_rgba(245,158,11,0.3)]"
              style={{ width: `${Math.round((cuatrimestresCompletados / 5) * 100)}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}
