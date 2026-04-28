import { Injectable, signal, computed } from '@angular/core';

export interface Cita {
  id: number;
  nombre: string;
  fecha: string;
}

// Servicio de citas utilizando SIGNALS de Angular 
// Los Signals son la forma más moderna y fiable de manejar reactividad,
// eliminando problemas de detección de cambios en zonas externas como jQuery. 
//jquery a veces genera conflictos con angular y para que esto no pase se utiliza NgZone 
// @Injectable es una clase que se utiliza para inyectar dependencias
@Injectable({
  providedIn: 'root',
})
export class CitaService {
  // Signal privado para el estado interno - 
  private _citas = signal<Cita[]>([]);

  // Signal público de solo lectura para los componentes
  citas = computed(() => this._citas());

  // Agregar cita con ID único
  agregarCita(nombre: string, fecha: string) {
    const nuevaCita: Cita = {
      id: Date.now(), // ID único basado en tiempo
      nombre,
      fecha
    };
    this._citas.update(prev => [...prev, nuevaCita]);
    console.log('Cita agregada en servicio:', nuevaCita);
  }

  // Eliminar cita por ID
  eliminarCita(id: number) {
    this._citas.update(prev => prev.filter(c => c.id !== id));
    console.log('Cita eliminada en servicio, ID:', id);
  }

  obtenerCitasRaw(): Cita[] {
    return this._citas();
  }
}
