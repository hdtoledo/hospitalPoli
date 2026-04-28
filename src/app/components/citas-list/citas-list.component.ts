import { Component, inject, OnInit, NgZone, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cita, CitaService } from '../../services/cita.service';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../shared/header.component';

declare var $: any;

@Component({
  selector: 'app-citas-list',
  standalone: true,
  imports: [CommonModule, RouterLink, HeaderComponent],
  template: `
<div class="min-h-screen bg-slate-50">
  <app-header title="Gestión de Citas"></app-header>

  <main class="max-w-4xl mx-auto my-8 p-6 bg-white rounded-2xl shadow-xl">
    <section id="lista-citas" class="min-h-[400px]">
      <div class="flex items-center justify-between mb-8 pb-3 border-b-2 border-slate-100">
        <h2 class="text-2xl font-bold text-blue-800">Panel de Control de Citas</h2>
        <span id="contador-citas" class="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-md">
          {{ citas().length }} Registros
        </span>
      </div>
      
      @if (citas().length > 0) {
        <div class="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
          <table id="tabla-citas" class="w-full text-left bg-white">
            <thead class="bg-slate-50 border-b border-slate-200">
              <tr>
                <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Paciente</th>
                <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Fecha</th>
                <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Operación</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              @for (cita of citas(); track cita.id) {
                <tr class="fila-cita hover:bg-blue-50/50 transition-colors cursor-default" [attr.data-id]="cita.id">
                  <td class="px-6 py-4 text-slate-700 font-semibold">{{ cita.nombre }}</td>
                  <td class="px-6 py-4 text-slate-600 font-medium">{{ cita.fecha }}</td>
                  <td class="px-6 py-4 text-center">
                    <button (click)="eliminar(cita.id, cita.nombre, $event)" 
                            class="btn-eliminar bg-red-50 text-red-600 hover:bg-red-600 hover:text-white px-5 py-2 rounded-xl font-bold text-xs transition-all border border-red-100">
                      Eliminar
                    </button>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      } @else {
        <div id="vacio-jquery" class="flex flex-col items-center justify-center py-24 text-slate-400 bg-slate-50/50 rounded-3xl border-2 border-dashed border-slate-200">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mb-4 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p class="text-xl font-bold">Sin agendamientos activos</p>
        </div>
      }

      <div class="flex justify-center mt-12">
        <a routerLink="/" 
           id="btn-volver-jquery"
           class="bg-slate-900 text-white font-bold py-4 px-12 rounded-2xl shadow-xl hover:shadow-2xl flex items-center gap-2 no-underline">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Regresar al Inicio
        </a>
      </div>
    </section>
  </main>
</div>
  `
})
export class CitasListComponent implements OnInit {
  // Utilizamos signals para la gestión de citas - signal es una funcion que retorna el valor actual y computed es una funcion que retorna un valor computado
  private citaService = inject(CitaService);
  // inject es una funcion que permite inyectar dependencias
  private ngZone = inject(NgZone);
  // ChangeDetectorRef es una clase que permite detectar cambios en el componente
  private cdr = inject(ChangeDetectorRef);
  
  // Exponemos el Signal directamente al template
  citas = this.citaService.citas;

  ngOnInit() {
    $(document).ready(() => {
      // Se definen eventos con JQUERY
      $('#tabla-citas').on('mouseenter', '.fila-cita', function(this: any) {
        $(this).stop(true).animate({ backgroundColor: '#f0f9ff' }, 200);
      }).on('mouseleave', '.fila-cita', function(this: any) {
        $(this).stop(true).animate({ backgroundColor: '#ffffff' }, 200);
      });

      $('#btn-volver-jquery').on('mouseenter', function(this: any) {
        $(this).stop(true, false).animate({ paddingLeft: '55px', paddingRight: '35px' }, 300);
      }).on('mouseleave', function(this: any) {
        $(this).stop(true, false).animate({ paddingLeft: '48px', paddingRight: '48px' }, 300);
      });
    });
  }

  eliminar(id: number, nombre: string, event?: Event) {
    if (confirm(`¿Realmente deseas eliminar la cita de ${nombre}?`)) {
      // Verificamos que el evento sea el correcto y que la fila sea la correcta
      let $fila;
      if (event) {
        $fila = $(event.target).closest('.fila-cita');
      } else {
        $fila = $(`.fila-cita[data-id="${id}"]`);
      }
      
      console.log('ELiminando el ID:', id, 'Fila encontrada:', $fila.length > 0);
      
      if ($fila.length > 0) {
        // Eliminamos fila 
        $fila.removeClass('fila-cita')
             .stop(true, true)
             .fadeOut(400, () => {
               this.ngZone.run(() => {
                 this.citaService.eliminarCita(id);
                 this.cdr.detectChanges();
               });
             });
      } else {
        // Eliminamos la cita de inmediato
        this.ngZone.run(() => {
          this.citaService.eliminarCita(id);
        });
      }
    }
  }
}
