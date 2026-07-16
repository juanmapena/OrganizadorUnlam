import React, { useState, useEffect } from 'react';
import { getMateriasConEstado, toggleMateriaAprobada } from './logic/rules';
import planEstudiosData from './data/planEstudios.json';
import ProgressBar from './components/ProgressBar';
import SubjectCard from './components/SubjectCard';
import Simulator from './components/Simulator';
import { GraduationCap, RotateCcw, AlertCircle, Sparkles, BookOpen, Layers } from 'lucide-react';

export default function App() {
  // Inicialización de estados con LocalStorage
  const [materiasAprobadas, setMateriasAprobadas] = useState(() => {
    const saved = localStorage.getItem('unlam_aprobadas');
    return saved ? JSON.parse(saved) : [];
  });

  const [materiasSimuladas, setMateriasSimuladas] = useState(() => {
    const saved = localStorage.getItem('unlam_simuladas');
    return saved ? JSON.parse(saved) : [];
  });

  // Efecto para persistir y limpiar estados inválidos en el simulador
  useEffect(() => {
    localStorage.setItem('unlam_aprobadas', JSON.stringify(materiasAprobadas));
    
    // Obtener las materias con sus estados actualizados
    const materiasActualizadas = getMateriasConEstado(planEstudiosData, materiasAprobadas);
    
    // Filtrar la lista de simulación: sólo se permiten materias que queden en estado "Habilitada"
    const simuladasFiltradas = materiasSimuladas.filter(codigo => {
      const mat = materiasActualizadas.find(m => m.codigo === codigo);
      return mat && mat.estado === "Habilitada";
    });

    if (simuladasFiltradas.length !== materiasSimuladas.length) {
      setMateriasSimuladas(simuladasFiltradas);
    }
  }, [materiasAprobadas]);

  useEffect(() => {
    localStorage.setItem('unlam_simuladas', JSON.stringify(materiasSimuladas));
  }, [materiasSimuladas]);

  // Manejar el cambio de aprobación de una materia (con soporte en cascada)
  const handleToggleAprobada = (codigo, marcarAprobada) => {
    const nuevaLista = toggleMateriaAprobada(
      codigo, 
      marcarAprobada, 
      materiasAprobadas, 
      planEstudiosData
    );
    setMateriasAprobadas(nuevaLista);
  };

  // Manejar la selección en el simulador
  const handleToggleSimular = (codigo) => {
    setMateriasSimuladas(prev => 
      prev.includes(codigo) 
        ? prev.filter(c => c !== codigo) 
        : [...prev, codigo]
    );
  };

  // Limpiar todas las materias del simulador
  const handleClearSimuladas = () => {
    setMateriasSimuladas([]);
  };

  // Restablecer por completo el organizador
  const handleResetTodo = () => {
    if (window.confirm("¿Estás seguro de que quieres restablecer todo tu progreso? Se borrarán todas las materias aprobadas y la simulación actual.")) {
      setMateriasAprobadas([]);
      setMateriasSimuladas([]);
    }
  };

  // Calcular las materias con su estado actual
  const materiasConEstado = getMateriasConEstado(planEstudiosData, materiasAprobadas);

  // Agrupar materias por cuatrimestre sugerido (1 a 5)
  const cuatrimestres = [
    { id: 1, nombre: "1° Cuatrimestre", año: "Primer Año" },
    { id: 2, nombre: "2° Cuatrimestre", año: "Primer Año" },
    { id: 3, nombre: "3° Cuatrimestre", año: "Segundo Año" },
    { id: 4, font: "4° Cuatrimestre", nombre: "4° Cuatrimestre", año: "Segundo Año" },
    { id: 5, nombre: "5° Cuatrimestre", año: "Tercer Año (Final)" }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-teal-500/30 selection:text-teal-200">
      
      {/* Background glowing effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-sky-500/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      {/* Header */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-tr from-teal-500 to-sky-400 rounded-2xl text-slate-950 shadow-[0_0_15px_rgba(20,184,166,0.3)]">
              <GraduationCap className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-black bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent tracking-tight">
                Organizador UNLaM
              </h1>
              <p className="text-[11px] sm:text-xs font-medium text-teal-400 uppercase tracking-widest flex items-center gap-1">
                <span>DIIT</span>
                <span className="text-slate-700">•</span>
                <span>Tecnicatura en Desarrollo Web</span>
              </p>
            </div>
          </div>
          
          <button
            onClick={handleResetTodo}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-slate-900 border border-slate-800 hover:border-rose-500/40 text-slate-300 hover:text-rose-400 rounded-xl transition-all duration-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Restablecer Todo</span>
          </button>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Banner Motivacional/Informativo */}
        <div className="relative overflow-hidden p-6 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800/80 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
          <div className="space-y-1 z-10">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-teal-400 animate-pulse" />
              Planificá tu Carrera Académica
            </h2>
            <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">
              Hacé clic en los botones de "Aprobar" para actualizar tu progreso. La correlatividad se calcula de manera automática (incluye desbloqueo y bloqueo en cascada). Utilizá el simulador de cursada para planificar tu carga horaria semanal ideal.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
            <span className="px-2.5 py-1 rounded-md bg-emerald-950/30 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Verde: Aprobada
            </span>
            <span className="px-2.5 py-1 rounded-md bg-sky-950/30 text-sky-400 border border-sky-500/20 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span> Azul: Habilitada
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 text-slate-500 border border-slate-800 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-500"></span> Gris: Bloqueada
            </span>
          </div>
        </div>

        {/* Panel de Progreso */}
        <ProgressBar 
          planEstudios={planEstudiosData} 
          materiasAprobadas={materiasAprobadas} 
        />

        {/* Plan Grid y Sidebar Simulador */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* El Mapa de la Carrera (Lefthand/Main section - cols: 8) */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex items-center gap-2 mb-2">
              <Layers className="w-5 h-5 text-teal-400" />
              <h3 className="text-xl font-extrabold text-white tracking-tight">Mapa del Plan de Estudios</h3>
            </div>
            
            {cuatrimestres.map(cuat => {
              const materiasCuat = materiasConEstado.filter(m => m.cuatrimestreSugerido === cuat.id);
              const aprobadasCuat = materiasCuat.filter(m => materiasAprobadas.includes(m.codigo)).length;
              const esCompletado = aprobadasCuat === materiasCuat.length;

              return (
                <div 
                  key={cuat.id}
                  className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden shadow-md"
                >
                  {/* Cabecera del Cuatrimestre */}
                  <div className="px-6 py-4 bg-slate-900/40 border-b border-slate-900/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <h4 className="text-base font-extrabold text-white">{cuat.nombre}</h4>
                      <span className="text-xs text-slate-400 font-medium">({cuat.año})</span>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-slate-400">
                        Progreso: <span className={esCompletado ? "text-emerald-400 font-bold" : "text-slate-300"}>{aprobadasCuat} / {materiasCuat.length}</span>
                      </span>
                      {esCompletado && (
                        <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-md">
                          Completado
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Lista de Materias en Grid */}
                  <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {materiasCuat.map(materia => (
                      <SubjectCard 
                        key={materia.codigo}
                        materia={materia}
                        planEstudios={planEstudiosData}
                        materiasAprobadas={materiasAprobadas}
                        estaSimulada={materiasSimuladas.includes(materia.codigo)}
                        onToggleAprobada={handleToggleAprobada}
                        onToggleSimular={handleToggleSimular}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* El Simulador (Righthand/Sidebar section - cols: 4) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <Simulator 
              planEstudios={planEstudiosData}
              materiasSimuladas={materiasSimuladas}
              onToggleSimular={handleToggleSimular}
              onClearSimuladas={handleClearSimuladas}
            />
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 mt-20 bg-slate-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Tecnicatura en Desarrollo Web - UNLaM.</p>
          <div className="flex gap-4">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-teal-400 transition-colors">Código Abierto</a>
            <span>•</span>
            <a href="https://unlam.edu.ar" target="_blank" rel="noopener noreferrer" className="hover:text-teal-400 transition-colors">Sitio Oficial UNLaM</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
