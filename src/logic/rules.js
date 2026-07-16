/**
 * Determina el estado de una materia individual.
 * @param {Object} materia - Objeto de la materia con sus correlativas.
 * @param {string[]} materiasAprobadas - Lista de códigos de materias aprobadas.
 * @returns {"Aprobada" | "Habilitada" | "Bloqueada"} Estado calculado.
 */
export function getEstadoMateria(materia, materiasAprobadas) {
  if (materiasAprobadas.includes(materia.codigo)) {
    return "Aprobada";
  }
  
  // Si no tiene correlativas, y no está aprobada, está habilitada para cursar
  if (!materia.correlativas || materia.correlativas.length === 0) {
    return "Habilitada";
  }
  
  // Verificamos si TODAS las correlativas están aprobadas
  const todasCorrelativasAprobadas = materia.correlativas.every(corrCodigo => 
    materiasAprobadas.includes(corrCodigo)
  );
  
  return todasCorrelativasAprobadas ? "Habilitada" : "Bloqueada";
}

/**
 * Retorna todo el plan de estudios con el estado actualizado de cada materia.
 * @param {Object[]} planEstudios - Lista completa de materias.
 * @param {string[]} materiasAprobadas - Lista de códigos aprobados.
 * @returns {Object[]} Materias con su propiedad 'estado' agregada.
 */
export function getMateriasConEstado(planEstudios, materiasAprobadas) {
  return planEstudios.map(materia => ({
    ...materia,
    estado: getEstadoMateria(materia, materiasAprobadas)
  }));
}

/**
 * Calcula en cascada qué materias deben ser agregadas o quitadas de la lista de aprobadas.
 * @param {string} codigo - Código de la materia que se está alternando.
 * @param {boolean} marcarAprobada - Si se desea marcar como aprobada (true) o desmarcar (false).
 * @param {string[]} materiasAprobadas - Lista actual de códigos aprobados.
 * @param {Object[]} planEstudios - Plan de estudios completo.
 * @returns {string[]} Nueva lista de materias aprobadas.
 */
export function toggleMateriaAprobada(codigo, marcarAprobada, materiasAprobadas, planEstudios) {
  let resultado = new Set(materiasAprobadas);
  
  if (marcarAprobada) {
    // Si marcamos como aprobada, debemos asegurar que todas sus correlativas estén también aprobadas.
    // Buscamos recursivamente todas las correlativas de la materia seleccionada y las agregamos.
    const agregarCorrelativasRecursivo = (cod) => {
      resultado.add(cod);
      const mat = planEstudios.find(m => m.codigo === cod);
      if (mat && mat.correlativas) {
        mat.correlativas.forEach(corr => {
          if (!resultado.has(corr)) {
            agregarCorrelativasRecursivo(corr);
          }
        });
      }
    };
    agregarCorrelativasRecursivo(codigo);
  } else {
    // Si desmarcamos una materia de aprobadas, debemos desmarcar recursivamente todas las materias
    // que dependan de ella (es decir, aquellas que tengan esta materia como correlativa directa o indirecta).
    resultado.delete(codigo);
    
    let huboCambios = true;
    while (huboCambios) {
      huboCambios = false;
      planEstudios.forEach(mat => {
        if (resultado.has(mat.codigo)) {
          // Si alguna de sus correlativas no está en el conjunto de aprobadas, la removemos.
          const tieneCorrelativaFaltante = mat.correlativas.some(corr => !resultado.has(corr));
          if (tieneCorrelativaFaltante) {
            resultado.delete(mat.codigo);
            huboCambios = true;
          }
        }
      });
    }
  }
  
  return Array.from(resultado);
}
