# ZeroBarreras

**Accesibilidad universal · aprendizaje · evaluación orientativa · mejora continua**

ZeroBarreras es una plataforma educativa y de apoyo para comprender la accesibilidad universal, reconocer barreras en espacios y servicios, documentar observaciones y convertir los hallazgos en acciones de mejora. Su enfoque combina aprendizaje práctico, participación de las personas usuarias y registro trazable de evidencias.

La accesibilidad no se reduce a una lista de medidas: implica que las personas puedan llegar, orientarse, comprender la información, utilizar servicios y participar en condiciones de igualdad, autonomía, seguridad y dignidad.

> **Alcance y responsabilidad:** ZeroBarreras es una herramienta educativa y de apoyo a revisiones preliminares. No es una auditoría profesional acreditada, no certifica accesibilidad ni determina automáticamente el cumplimiento legal. Los requisitos dependen de la jurisdicción, el uso, el tipo de espacio y la versión vigente de cada disposición. Las conclusiones técnicas y legales requieren profesionales competentes y participación de las personas afectadas.

## Propósito del proyecto

- **Enseñar:** explicar derechos, accesibilidad, diseño universal y ajustes razonables mediante contenidos y actividades.
- **Reconocer:** explorar barreras físicas, visuales, auditivas, cognitivas, sensoriales y relacionadas con la seguridad.
- **Analizar:** comprender qué tarea se ve afectada, en qué contexto y para quién puede suponer una barrera.
- **Documentar:** registrar criterios, fuentes, métodos, mediciones, observaciones, evidencias y limitaciones.
- **Priorizar:** organizar acciones correctivas según impacto, urgencia, autonomía, seguridad y viabilidad.
- **Comprobar:** revisar los cambios y documentar si la mejora funciona en condiciones comparables.

## Funcionalidades actuales

| Área | Capacidades |
|---|---|
| Marco educativo | Conceptos de accesibilidad universal, derechos y diseño universal |
| Explorador de barreras | Categorías y ejemplos para analizar distintas necesidades de acceso |
| Principios de diseño | Los siete principios del diseño universal |
| Revisión preliminar | Lista interactiva para registrar observaciones y obtener un resumen orientativo |
| Soluciones y referencias | Orientaciones dimensionales que deben contrastarse con la fuente y normativa local |
| Evidencias | Inventario, criterios, métodos, mediciones, revisión, acciones y recomprobación |
| Informes | Exportación de informes y copias locales de datos |
| Adaptación | Contenido español/inglés, unidades métricas/imperiales, ampliación y alto contraste |

La disponibilidad de cada función depende de la versión publicada en `index.html`. Las exportaciones locales no implican sincronización entre dispositivos.

## Recorrido recomendado

1. **Aprender:** consulta [la guía educativa](docs/GUIA_EDUCATIVA.md) y comprende los conceptos fundamentales.
2. **Explorar:** identifica barreras y analiza su efecto sobre tareas concretas, evitando generalizaciones sobre las personas.
3. **Definir el alcance:** registra el espacio o servicio, los límites de la revisión y las fuentes que se utilizarán.
4. **Observar y documentar:** distingue entre hechos observados, mediciones, testimonios, hipótesis y conclusiones.
5. **Clasificar con prudencia:** utiliza los estados conforme, no conforme, pendiente y no aplicable justificado. Un dato ausente no equivale a conformidad ni demuestra por sí solo un incumplimiento.
6. **Priorizar mejoras:** define una acción, responsable, plazo y forma de comprobación.
7. **Revisar:** documenta la recomprobación y conserva el historial de cambios.
8. **Respaldar:** exporta periódicamente una copia de los datos locales y guárdala en un lugar seguro.

## Estructura del repositorio

| Ruta | Responsabilidad |
|---|---|
| `index.html` | Aplicación web principal y módulos interactivos |
| `App_v2_ANTERIOR.html` | Versión histórica conservada como referencia |
| `README.md` | Presentación, alcance, uso y mantenimiento del proyecto |
| `docs/GUIA_EDUCATIVA.md` | Ruta de aprendizaje, actividades y evaluación |
| `docs/CRITERIOS_DE_CALIDAD.md` | Criterios editoriales, técnicos, de accesibilidad y privacidad |
| `docs/PLAN_DE_EVOLUCION.md` | Prioridades y etapas de evolución del producto |
| `Accesibilidad Universal Global ES-EN — Guía revisada.docx` | Documento de referencia bilingüe |
| `Método de recogida y validación de evidencias — v3.docx` | Método documental de evidencias |

## Principios de diseño y contenido

1. **Enfoque de derechos:** la accesibilidad es una condición para la participación en igualdad.
2. **Participación real:** incorporar a personas con discapacidad y a otras personas usuarias en el diseño, las pruebas y la evaluación.
3. **Lenguaje respetuoso:** describir las barreras del entorno y respetar la terminología elegida por cada persona.
4. **Rigor y trazabilidad:** registrar fuente, jurisdicción, edición, fecha, método, unidad, condiciones e incertidumbre cuando correspondan.
5. **Transparencia:** no convertir una lista parcial o un porcentaje de cobertura en una puntuación universal o certificación.
6. **Privacidad desde el diseño:** minimizar datos personales y proteger los archivos de evidencia y las exportaciones.
7. **Mejora continua:** asignar responsables, plazos, revisiones y comprobaciones posteriores.

## Accesibilidad de la propia plataforma

La aplicación debe evaluarse de forma continua, no solo utilizarse para evaluar otros espacios. La revisión incluye navegación por teclado, foco visible, estructura semántica, etiquetas y mensajes comprensibles, contraste, ampliación de texto, adaptación móvil, preferencias de movimiento reducido y pruebas con tecnologías de asistencia y personas usuarias.

WCAG 2.2 es una referencia para el contenido web. No sustituye los requisitos aplicables al entorno construido, productos o servicios.

## Privacidad y gestión de datos

- La aplicación actual utiliza almacenamiento local del navegador para determinados datos; no debe asumirse que existe una cuenta o sincronización remota.
- Los datos pueden perderse si se borra el almacenamiento del navegador o se cambia de dispositivo. Exporta copias de seguridad.
- Evita registrar nombres, rostros, diagnósticos, datos médicos o información de contacto innecesaria.
- Trata los informes y archivos JSON exportados como documentos potencialmente sensibles.
- No publiques evidencias personales en este repositorio ni en otros espacios públicos.
- Revisa el contenido de una copia antes de importarla y conserva un respaldo previo.

## Límites conocidos

- La aplicación principal está concentrada en un archivo HTML con estilos y lógica integrados.
- Las valoraciones son orientativas y dependen del alcance y de la calidad del inventario registrado.
- Una fotografía, una medición o una declaración aislada no demuestra por sí sola el cumplimiento de un requisito.
- Las referencias internacionales no son intercambiables: cada criterio debe vincularse a su jurisdicción, alcance y edición.
- La herramienta no acredita la identidad de revisores ni certifica la autenticidad o suficiencia técnica de los archivos aportados.
- Los casos ilustrativos necesitan fuentes verificables, contexto y fecha de revisión antes de presentarse como evidencia factual.

## Referencias esenciales

- [Convención sobre los Derechos de las Personas con Discapacidad — Naciones Unidas](https://www.un.org/development/desa/disabilities/convention-on-the-rights-of-persons-with-disabilities.html)
- [Discapacidad — Organización Mundial de la Salud](https://www.who.int/news-room/fact-sheets/detail/disability-and-health)
- [Web Content Accessibility Guidelines (WCAG) 2.2 — W3C](https://www.w3.org/TR/WCAG22/)
- [Diseño universal — Center for Excellence in Universal Design](https://universaldesign.ie/what-is-universal-design/)
- [ADA Standards for Accessible Design — Departamento de Justicia de EE. UU.](https://www.ada.gov/law-and-regs/design-standards/2010-stds/)

Las normas ISO y EN completas pueden estar sujetas a licencia. Consulta siempre la edición oficial y la legislación nacional aplicable; no se reproducen aquí textos normativos protegidos.

## Calidad y contribución

El proyecto incluye una validación estática sin dependencias externas. Con Node.js 22 o superior, ejecuta:

```bash
node tests/validate-site.mjs
```

GitHub Actions ejecuta las mismas comprobaciones en cada push y pull request. Son pruebas de integridad y sintaxis; no sustituyen pruebas manuales con teclado, lectores de pantalla, dispositivos móviles ni la revisión técnica de criterios normativos. El proceso completo está documentado en [docs/PROCESO_DE_TRABAJO.md](docs/PROCESO_DE_TRABAJO.md).

## Desarrollo y contribución

Antes de modificar criterios técnicos o cálculos, documenta el requisito, la fuente y edición, la jurisdicción, el alcance, el método de comprobación y los casos de prueba. Mantén la compatibilidad de los datos existentes, evita migraciones destructivas y prueba español e inglés después de cada cambio.

Consulta [los criterios de calidad](docs/CRITERIOS_DE_CALIDAD.md) y [el plan de evolución](docs/PLAN_DE_EVOLUCION.md).
