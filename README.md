# Proyecto Hospital El Poli - Entrega 3 Frontend

Este proyecto es una aplicación web interactiva para el agendamiento y gestión de citas médicas, desarrollada como parte de la materia **Frontend** en la **Institución Universitaria Politécnico Grancolombiano**.

## Información del Proyecto
- **Institución:** Politécnico Grancolombiano
- **Materia:** Frontend
- **Profesor:** Oscar Campos Porras
- **Desarrollado por:** Hector David Toledo Garcia
- **Programa:** Ingeniería de Software

## Tecnologías Utilizadas

El proyecto fue migrado de un entorno estático (CodePen) a un ecosistema robusto utilizando las siguientes tecnologías:

- **Angular 17+**: Framework principal. Destaca por el uso de *Standalone Components* y la moderna reactividad mediante **Signals** (`signal`, `computed`), lo que permite que la aplicación mantenga el estado de las citas en tiempo real y actualice el DOM de manera ultraeficiente.
- **Tailwind CSS**: Framework de utilidades utilizado para construir un diseño visual premium, moderno y 100% responsivo sin tener que escribir hojas de estilo manuales extensas.
- **jQuery**: Integrado directamente en Angular para añadir interactividad clásica y animaciones visuales fluidas (`fadeIn`, `fadeOut`, `animate`, manipulación de propiedades CSS y del DOM).

---

## Arquitectura y Componentes de la Aplicación

La aplicación ha sido dividida en componentes reutilizables y servicios para mantener el código limpio y mantenible:

### 1. `HeaderComponent` (Compartido)
Un componente *Standalone* (`<app-header>`) ubicado en `src/app/components/shared/header.component.ts`. Este componente encapsula toda la barra superior de navegación. 
- **Ventaja:** Al ser compartido, cualquier cambio en el menú de navegación se refleja automáticamente tanto en la vista de inicio como en la lista de citas. Utiliza el enrutador de Angular (`routerLink`) para navegar sin recargar la página.

### 2. `HospitalPoliComponent` (Página Principal / Agendamiento)
El componente principal de la ruta raíz (`/`). Contiene la landing page de la clínica y el formulario de agendamiento.
- **Funcionamiento:** Al enviar el formulario, el componente invoca el servicio de Angular para registrar la cita.
- **Interactividad jQuery:** Maneja las validaciones visuales, muestra alertas dinámicas y genera animaciones cuando se añade una cita correctamente (e.g., resaltado temporal).

### 3. `CitasListComponent` (Panel de Gestión / Eliminación)
El componente para la ruta (`/citas`). Muestra una tabla con todos los agendamientos registrados.
- **Signals en el HTML:** Accede a las citas reactivamente mediante el uso de Signals `@for (cita of citas(); track cita.id)`. Si el servicio cambia, la tabla se actualiza mágicamente.
- **Eliminación con jQuery + Angular:** El borrado de registros presenta un desafío técnico de sincronización. Al hacer clic en eliminar:
  1. Se identifica la fila clicada mediante el `$event.target`.
  2. Se limpia cualquier animación residual (`hover` events) con `.removeClass()` y `.stop(true)`.
  3. Se ejecuta la animación de salida: `$fila.fadeOut(400, ...)` de jQuery.
  4. Una vez la animación gráfica termina, el *callback* utiliza **`ngZone.run()`** para invocar al servicio de Angular y borrar definitivamente el registro. Esto reconcilia el ecosistema de jQuery con el motor de cambios de Angular.

### 4. `CitaService` (Gestión del Estado)
El cerebro de los datos (`src/app/services/cita.service.ts`). Actúa como un almacén de memoria centralizado. 
Utiliza el nuevo primitivo de reactividad de Angular 17 (`signal<Cita[]>`). Las funciones `agregarCita` y `eliminarCita` mutan este signal, lo que hace que cualquier componente que lo esté observando (como la tabla de citas o el contador) reaccione automáticamente a los cambios.

---

## Integración Profunda: jQuery en Angular

Una de las particularidades de este proyecto es la coexistencia de Angular y jQuery. Aunque Angular se encarga del estado y el enrutamiento, jQuery brilla en la manipulación precisa de efectos.


---

## Instalación y Ejecución

1. **Clonar el repositorio:**
2. **Instalar dependencias:** (Asegurará la descarga de Angular, Tailwind y jQuery)
   ```bash
   npm install
   ```
3. **Ejecutar servidor de desarrollo:**
   ```bash
   ng serve
   ```
   Acceder a `http://localhost:4200/`

4. **Construcción para producción:**
   ```bash
   ng build
   ```

## Referencias
- **CodePen Original:** [https://codepen.io/hdtoledog/pen/raMGovv](https://codepen.io/hdtoledog/pen/raMGovv)
