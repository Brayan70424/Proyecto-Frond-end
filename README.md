# CalenDay · Tiempo con Propósito

Aplicación web para presupuestar, priorizar y revisar los 1.440 minutos del día.
Hecha con HTML5, CSS3 y JavaScript puro.

Integrantes: Sara Acevedo, Elsy Beltrán, Samuel Molina y Brayan Pineda.

## Cómo abrirla

Abrir `index.html` en el navegador. No requiere instalar nada.

## Archivos JavaScript

| Archivo | Qué hace |
|---|---|
| `tema.js` | Cambia entre modo claro y oscuro. |
| `comun.js` | Sesión, encabezado, buscador, fechas de la semana y recordatorio. |
| `registro.js` / `login.js` | Crear la cuenta e iniciar sesión. |
| `inicio.js` | Resumen de la semana. |
| `perfil.js` | Perfil, compromisos y minutos disponibles. |
| `proposito.js` | Propósito y de 2 a 4 prioridades. |
| `actividades.js` | Agenda, filtros, cruces, editar y duplicar. |
| `auditoria.js` | Pendiente. |
| `revision.js` | Planeado frente a registrado y reflexión. |

## Datos guardados (localStorage)

`calendayCuenta`, `calendaySesion`, `calendayPerfil`, `calendayProposito`,
`calendayActividades`, `calendayAuditoria` (pendiente), `calendayRevision`,
`calendayBusqueda` y `tema`.

Es un prototipo: los datos y la contraseña quedan sin cifrar en el navegador.

## Manual de uso

1. Crear una cuenta en Registro.
2. Perfil: escribir las horas de sueño, agregar compromisos y guardar.
3. Propósito: escribir la intención y de 2 a 4 prioridades.
4. Actividades: agregar bloques. Con "Editar" se anotan los minutos registrados.
5. Auditoría: pendiente.
6. Revisión: comparar y guardar la reflexión.

## Matriz de pruebas

| Caso | Resultado esperado |
|---|---|
| Registrarse e iniciar sesión | Se crea la cuenta y se puede entrar. |
| Sueño 8 h y compromiso de 2 h | Quedan 840 minutos. |
| Compromiso que supera las 24 h | No se agrega. |
| Quinta prioridad | Se bloquea con un mensaje. |
| Hora final anterior a la inicial | No se guarda. |
| Dos actividades que se cruzan | Aparece una alerta. |
| Editar los minutos registrados | Se actualiza la actividad. |
| Registrado menor al 50 % | Aparece un aviso en Revisión. |
| Actividad que empieza en 10 minutos | Aparece el recordatorio. |
