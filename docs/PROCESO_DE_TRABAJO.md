# Proceso de trabajo y control de calidad

## Objetivo

Realizar cambios en ZeroBarreras de forma segura, verificable y gradual. La prioridad es conservar las funciones y los datos existentes, mejorar la experiencia de aprendizaje y evitar que una herramienta orientativa se presente como certificación técnica o legal.

## 1. Registro de la tarea

Antes de programar, registrar el problema, las personas usuarias y tareas afectadas, el módulo implicado, los riesgos para datos y accesibilidad, y los criterios concretos de aceptación.

## 2. Revisión del estado actual

1. Leer el código y los documentos afectados.
2. Identificar dependencias, puntos de entrada y almacenamiento.
3. Distinguir la revisión rápida (`universal-audit-v2`) del flujo de evidencias (`accessibility-evidence-v3`).
4. No asumir sincronización remota: ambos flujos almacenan datos en el navegador.
5. Registrar el comportamiento actual antes de modificarlo.
6. Conservar `App_v2_ANTERIOR.html` como referencia; no utilizarlo como archivo activo.

## 3. Diseño de la solución

- Resolver primero errores funcionales, de datos y seguridad.
- Después mejorar claridad, navegación y contenido.
- Separar la orientación educativa de las obligaciones normativas.
- Para cualquier criterio técnico, identificar fuente, edición, jurisdicción, alcance, método y excepciones.
- No inventar puntuaciones globales, sellos ni certificaciones.
- Evitar migraciones destructivas y mantener compatibilidad con los datos existentes.

## 4. Implementación

- Crear una rama específica para cada conjunto de cambios.
- Mantener el cambio lo más acotado posible.
- No reescribir la aplicación monolítica sin pruebas de regresión y un plan de migración.
- Mantener paridad de contenido en español e inglés.
- Añadir o actualizar pruebas junto con cada cambio.
- No almacenar datos personales, credenciales ni evidencias sensibles en el repositorio.

## 5. Validación automática

Con Node.js 22 o superior:

```bash
node tests/validate-site.mjs
```

La prueba verifica:

- Sintaxis de todos los scripts JavaScript incrustados.
- Metadatos básicos y declaración de idioma.
- Existencia de las traducciones utilizadas en español e inglés.
- Unicidad de identificadores HTML estáticos.
- Destinos de enlaces internos.
- Integridad bilingüe e identificadores únicos de los 20 criterios de revisión rápida.
- Declaración asíncrona de la importación JSON del módulo de evidencias.

GitHub Actions ejecuta el mismo control en pushes y pull requests. La prueba estática no simula un navegador y no acredita que todos los comportamientos sean correctos.

## 6. Validación manual antes de publicar

| Área | Comprobación mínima |
|---|---|
| Inicio | La página carga sin errores en consola |
| Idiomas | Cambiar ES/EN no pierde respuestas ni borradores |
| Unidades | Métrico/imperial conserva valores y muestra conversiones coherentes |
| Revisión rápida | Respuestas completas, parciales, negativas y sin responder |
| Evidencias | Crear, editar, validar, revisar y cerrar una ficha |
| Datos | Exportar, restaurar una copia y verificar su contenido |
| Privacidad | No exponer diagnósticos, nombres ni evidencias identificables |
| Teclado | Recorrer navegación, filtros, formularios y acciones sin ratón |
| Lectores de pantalla | Verificar nombres, estados, mensajes y orden de lectura |
| Móvil | Revisar anchos de 320 px, 375 px y una pantalla de escritorio |
| Contraste y zoom | Comprobar foco, alto contraste, ampliación y movimiento reducido |

Las comprobaciones manuales solo deben marcarse como realizadas cuando alguien las haya ejecutado realmente.

## 7. Revisión y publicación

1. Abrir un pull request con objetivo, alcance, archivos modificados, riesgos y pruebas.
2. Esperar el resultado de GitHub Actions.
3. Revisar el diff y confirmar que no hay cambios de datos involuntarios.
4. Ejecutar la lista manual aplicable.
5. Corregir observaciones antes de fusionar.
6. Publicar una nota de versión con cambios, límites y pruebas ejecutadas.

## 8. Criterios para detener una publicación

No publicar si falla la validación automática, se pierde información, no se puede restaurar una copia válida, hay discrepancias de traducción con impacto técnico, se presenta un resultado parcial como conclusión global o se publican requisitos dimensionales sin fuente y jurisdicción.

## 9. Estado de verificación

Cada entrega debe declarar por separado:

- **Automático aprobado:** las pruebas del repositorio terminaron correctamente.
- **Manual aprobado:** las comprobaciones manuales indicadas fueron realizadas.
- **Pendiente:** falta una prueba o revisión.
- **No aplicable:** la comprobación no corresponde al cambio.

Nunca describir una prueba como aprobada por el solo hecho de haberla documentado.
