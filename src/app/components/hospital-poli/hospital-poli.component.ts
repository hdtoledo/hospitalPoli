import { Component, OnInit, inject, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CitaService } from '../../services/cita.service';
import { HeaderComponent } from '../shared/header.component';

declare var $: any;

@Component({
  selector: 'app-hospital-poli',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent],
  template: `
<div class="min-h-screen bg-slate-50">
  <app-header [title]="nombreHospital"></app-header>

  <main class="max-w-4xl mx-auto my-8 p-6 bg-white rounded-2xl shadow-xl">
    <section id="servicios" class="mb-12">
      <h2 class="text-2xl font-bold text-blue-800 text-center mb-8 pb-3 border-b-2 border-slate-100">Servicios Médicos</h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        @for (servicio of servicios; track servicio) {
          <p class="servicio-tag bg-slate-100 p-3 rounded-lg font-semibold text-slate-600 text-center cursor-pointer transition-all">
            {{ servicio }}
          </p>
        }
      </div>
      
      <div class="flex flex-col md:flex-row gap-6 justify-center">
        <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=400" alt="Hospital" class="hospital-img w-full md:w-[48%] h-64 object-cover rounded-2xl shadow-md">
        <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400" alt="Doctor" class="hospital-img w-full md:w-[48%] h-64 object-cover rounded-2xl shadow-md">
      </div>
    </section>

    <section id="agendamiento" class="mb-8">
      <h2 class="text-2xl font-bold text-blue-800 text-center mb-8 pb-3 border-b-2 border-slate-100">Agendar Nueva Cita</h2>
      
      <div class="formulario-contenedor max-w-sm mx-auto p-8 bg-slate-50 rounded-2xl shadow-inner space-y-4">
        <div class="space-y-1">
          <label class="text-xs font-bold text-slate-400 uppercase ml-1">Nombre del Paciente</label>
          <input type="text" id="input-nombre" [(ngModel)]="formulario.nombre" name="nombre"
                 class="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all shadow-sm"
                 placeholder="Ej: Juan Pérez">
        </div>
        
        <div class="space-y-1">
          <label class="text-xs font-bold text-slate-400 uppercase ml-1">Fecha Programada</label>
          <input type="date" id="input-fecha" [(ngModel)]="formulario.fecha" name="fecha"
                 class="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all shadow-sm">
        </div>

        <button id="btn-agendar-jquery" type="button"
                class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transform active:scale-95 transition-all">
          Agendar
        </button>
      </div>

      <div id="mensaje-exito-jquery" class="hidden mt-8 p-6 bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-2xl text-center shadow-xl ring-2 ring-white/20">
        <div class="flex flex-col items-center gap-3">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
          </svg>
          <p id="texto-confirmacion" class="font-bold text-lg leading-tight">{{ confirmacion }}</p>
        </div>
      </div>
    </section>
  </main>
</div>
  `
})
// Se implementa OnInit para inicializar el componente - Oninit es una interfaz que se implementa para inicializar el componente
// inject es una funcion que permite inyectar dependencias
// ChangeDetectorRef es una clase que permite detectar cambios en el componente
// NgZone es una clase que permite detectar cambios en el componente
// signal es una funcion que retorna el valor actual y computed es una funcion que retorna un valor computado
export class HospitalPoliComponent implements OnInit {
  private citaService = inject(CitaService);
  private cdr = inject(ChangeDetectorRef);
  private ngZone = inject(NgZone);
  
  nombreHospital = 'Hospital El Poli';
  confirmacion = '';
  formulario = { nombre: '', fecha: '' };
  servicios = ['Medicina General', 'Pediatría', 'Urgencias', 'Laboratorio'];

  ngOnInit() {
    $(document).ready(() => {
      $('#btn-agendar-jquery').on('click', () => {
        this.ngZone.run(() => {
          this.procesarCitaJQuery();
        });
      });

      $('.servicio-tag').on('mouseenter', function(this: any) {
        $(this).animate({ paddingLeft: '20px', paddingRight: '20px', backgroundColor: '#dbeafe' }, 200);
      }).on('mouseleave', function(this: any) {
        $(this).animate({ paddingLeft: '12px', paddingRight: '12px', backgroundColor: '#f1f5f9' }, 200);
      });

      $('.hospital-img').on('mouseenter', function(this: any) {
        $(this).css('transition', 'all 0.5s').css('filter', 'grayscale(0%)').css('transform', 'scale(1.05)');
      }).on('mouseleave', function(this: any) {
        $(this).css('filter', 'grayscale(20%)').css('transform', 'scale(1)');
      });
    });
  }

  // Se define la funcion procesarCitaJQuery para procesar la cita - esta funcion se ejecuta cuando se hace click en el boton agendar cita - se utiliza JQUERY para procesar la cita - se utiliza signals para gestionar el estado interno - se utiliza NgZone para detectar cambios en el componente - se utiliza ChangeDetectorRef para detectar cambios en el componente - se utiliza inject para inyectar dependencias
  procesarCitaJQuery() {
    const nombre = $('#input-nombre').val();
    const fecha = $('#input-fecha').val();

    if (nombre && fecha) {
      // Se utiliza el servicio de citas para agregar la cita
      this.citaService.agregarCita(String(nombre), String(fecha));
      
      this.confirmacion = `¡Cita Exitosa! Agendada para ${nombre} el ${fecha}.`;
      this.cdr.detectChanges();

      const $msg = $('#mensaje-exito-jquery');
      $msg.stop(true, true)
          .fadeIn(0)
          .css({ opacity: 0, marginTop: '40px' })
          .animate({ opacity: 1, marginTop: '20px' }, 800, 'swing')
          .delay(3500)
          .fadeOut(1000, () => {
            this.ngZone.run(() => {
              this.confirmacion = '';
              this.cdr.detectChanges();
            });
          });

      $('#input-nombre').val('');
      $('#input-fecha').val('');
      this.formulario = { nombre: '', fecha: '' };

    } else {
      $('.formulario-contenedor').stop(true, true)
        .animate({ marginLeft: '-15px' }, 40)
        .animate({ marginLeft: '15px' }, 40)
        .animate({ marginLeft: '-15px' }, 40)
        .animate({ marginLeft: '0px' }, 40);
        
      alert('Debes completar los datos.');
    }
  }
}
