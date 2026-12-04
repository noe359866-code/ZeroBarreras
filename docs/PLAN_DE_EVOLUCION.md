# Plan de evolución de ZeroBarreras

Este documento establece una dirección de producto para evolucionar la plataforma sin perder sus funciones actuales ni presentar resultados educativos como certificaciones.

## Visión

Construir una plataforma de aprendizaje y mejora de accesibilidad que ayude a comprender barreras, realizar revisiones responsables, involucrar a personas usuarias y gestionar mejoras con evidencia verificable.

## Principios no negociables

- Derechos, autonomía, dignidad y participación en igualdad.
- Diseño con las personas, no únicamente para las personas.
- Lenguaje claro, inclusivo y no paternalista.
- Separación explícita entre orientación educativa, evaluación técnica y obligación legal.
- Privacidad, seguridad y control de los datos.
- Compatibilidad con los registros existentes y cambios reversibles.
- Accesibilidad de la plataforma en sí misma.

## Líneas de evolución

### 1. Experiencia y navegación

- Crear una arquitectura de información más clara: Inicio, Aprende, Explora barreras, Revisa un espacio, Evidencias, Plan de mejora y Recursos.
- Incorporar una introducción breve que explique qué puede y qué no puede hacer la plataforma.
- Añadir indicadores de progreso que no confundan avance educativo con nivel de accesibilidad.
- Mejorar la búsqueda y los filtros por tema, entorno, actividad y tipo de barrera.
- Mantener una experiencia coherente en móvil, escritorio y tablet.

### 2. Academia y aprendizaje guiado

- Organizar contenidos por niveles: fundamentos, identificación, documentación, evaluación y mejora.
- Definir objetivos, duración estimada, conceptos clave, ejemplos y actividades por módulo.
- Incorporar casos prácticos con contexto, preguntas de reflexión y soluciones razonadas.
- Crear glosario accesible y recursos descargables.
- Diseñar evaluaciones formativas que expliquen por qué una respuesta es adecuada; no clasificar a las personas por discapacidad.
- Validar los materiales con especialistas y personas con distintas experiencias de acceso.

### 3. Explorador de barreras

- Relacionar cada barrera con una tarea, contexto, impacto y posible alternativa.
- Ampliar categorías sin asumir que todas las personas de un grupo tienen las mismas necesidades.
- Distinguir barrera observada, riesgo potencial, percepción de usuario e hipótesis.
- Proponer preguntas de observación y mejoras, no dictámenes automáticos.
- Añadir filtros y ejemplos para edificios, espacios públicos, centros educativos, servicios y entornos digitales.

### 4. Revisión y evidencias

- Mantener identificadores estables para criterios y registros.
- Registrar fuente, jurisdicción, edición, apartado, método, unidad, condiciones y limitaciones.
- Separar claramente conforme, no conforme, pendiente y no aplicable justificado.
- Hacer visibles el alcance, el denominador y las exclusiones de cada indicador.
- Mejorar la trazabilidad de revisiones, cambios, responsables y recomprobaciones.
- Permitir plantillas por tipo de entorno sin presentarlas como inventarios normativos exhaustivos.

### 5. Plan de mejora

- Priorizar por seguridad, autonomía, impacto, urgencia y frecuencia de uso.
- Convertir hallazgos en acciones con responsable, plazo y resultado esperado.
- Mostrar estados de acción y vencimientos con alternativas accesibles al color.
- Exigir evidencia de recomprobación antes de cerrar una incidencia.
- Permitir comparar la situación anterior y posterior sin borrar el historial.

### 6. Accesibilidad, calidad y confianza

- Revisar la aplicación con WCAG 2.2 AA como objetivo de referencia para la interfaz web.
- Probar teclado, lectores de pantalla, ampliación, contraste, zoom y movimiento reducido.
- Añadir pruebas automatizadas de los flujos críticos y pruebas manuales periódicas.
- Revisar enlaces, fuentes, traducciones y fechas de consulta.
- Establecer un proceso de revisión de contenido técnico por personas competentes.
- Evitar sellos, puntuaciones globales o mensajes que puedan interpretarse como certificación.

### 7. Datos, privacidad y arquitectura

- Documentar qué datos se almacenan, dónde y durante cuánto tiempo.
- Mantener exportación y restauración compatibles con versiones anteriores.
- Validar importaciones, limitar tamaños y no ejecutar contenido importado.
- Diseñar cualquier futura sincronización con autenticación, permisos, cifrado y política de retención antes de implementarla.
- Separar módulos y lógica de negocio gradualmente, con pruebas de regresión y sin una reescritura total innecesaria.

## Secuencia de trabajo recomendada

| Etapa | Prioridad | Resultado esperado |
|---|---|---|
| 1. Base fiable | Alta | Inventario funcional, revisión de errores y pruebas de flujos existentes |
| 2. Claridad del producto | Alta | Navegación, textos, alcance y onboarding coherentes |
| 3. Aprendizaje | Alta | Módulos guiados, actividades, glosario y evaluación formativa |
| 4. Evidencias y mejora | Alta | Registros trazables, acciones y recomprobación clara |
| 5. Calidad y accesibilidad | Continua | Pruebas técnicas y con personas usuarias |
| 6. Evolución técnica | Progresiva | Arquitectura modular y datos compatibles |
| 7. Colaboración | Posterior | Roles y sincronización solo cuando exista un modelo de privacidad y seguridad validado |

## Criterios de aceptación para cada entrega

- No se pierden funcionalidades existentes ni datos de usuario.
- La aplicación carga sin errores y los flujos críticos funcionan.
- Navegación por teclado y foco visible.
- Controles con etiquetas y mensajes accesibles.
- Interfaz adaptable y legible con ampliación.
- Textos en español e inglés coherentes.
- Cálculos y estados documentados y probados con casos límite.
- Exportación e importación probadas con copias de respaldo.
- Fuentes y criterios técnicos contextualizados por jurisdicción.
- No se afirma cumplimiento legal ni certificación sin una evaluación competente.

## Fuera de alcance sin validación adicional

- Certificar edificios, servicios, productos o instituciones.
- Emitir dictámenes legales automáticos.
- Declarar que un espacio es accesible a partir de una puntuación única.
- Recopilar datos médicos o perfiles de discapacidad innecesarios.
- Publicar fotografías, testimonios o evidencias identificables sin base legítima y consentimiento aplicable.
