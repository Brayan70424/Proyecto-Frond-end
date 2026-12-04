# CalenDay · Tiempo con Propósito

Aplicación web para presupuestar, priorizar y revisar los 1.440 minutos del día.
Hecha con HTML5, CSS3 y JavaScript puro.

Integrantes: Sara Acevedo, Elsy Beltrán, Samuel Molina, Brayan Pineda y
Josthin Mauricio Pérez Peña.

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
| `auditoria.js` | Minutos por categoría y decisión de mantener, reducir o eliminar. |
| `revision.js` | Planeado frente a registrado y reflexión. |

## Datos guardados (localStorage)

`calendayCuenta`, `calendaySesion`, `calendayPerfil`, `calendayProposito`,
`calendayActividades`, `calendayAuditoria`, `calendayRevision`,
`calendayBusqueda` y `tema`.

Es un prototipo: los datos y la contraseña quedan sin cifrar en el navegador.

## Manual de uso

1. Crear una cuenta en Registro.
2. Perfil: escribir las horas de sueño, agregar compromisos y guardar.
3. Propósito: escribir la intención y de 2 a 4 prioridades.
4. Actividades: agregar bloques. Con "Editar" se anotan los minutos registrados.
5. Auditoría: elegir Mantener, Reducir (con meta en minutos) o Eliminar en cada categoría y guardar.
6. Revisión: comparar y guardar la reflexión.
