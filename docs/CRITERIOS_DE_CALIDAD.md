# Criterios de calidad de ZeroBarreras

Estos criterios orientan el mantenimiento de contenidos y de la aplicación. No constituyen una certificación de conformidad.

## 1. Calidad educativa

- Cada módulo declara objetivos de aprendizaje.
- Los conceptos se explican con lenguaje claro, ejemplos y actividades.
- Se distingue entre información educativa, recomendación técnica y obligación legal.
- Los ejemplos indican país, contexto, fecha y fuente cuando se presentan como casos reales.
- Se evita lenguaje paternalista, estigmatizante o que reduzca a una persona a un diagnóstico.
- Se incluyen distintas experiencias de discapacidad y situaciones temporales, sin asumir que existe una solución única.

## 2. Calidad de los criterios técnicos

Antes de publicar un criterio dimensional o normativo, registrar:

| Campo | Qué debe documentarse |
|---|---|
| Identificador | Código estable del criterio |
| Fuente | Organismo y documento oficial |
| Edición | Año, versión y fecha de consulta |
| Apartado | Cláusula o sección exacta |
| Jurisdicción | País o territorio donde aplica |
| Alcance | Tipo de edificio, servicio, producto o situación |
| Método | Cómo se inspecciona, mide o prueba |
| Unidad | Unidad original y conversión, si procede |
| Excepciones | Límites, exclusiones y condiciones |
| Revisión | Persona responsable y fecha de revisión |

No presentar una medida de una jurisdicción como regla mundial. No resumir una norma protegida como si el resumen sustituyera el texto oficial.

## 3. Resultados y cálculos

- Mantener separados los estados **conforme**, **no conforme**, **pendiente** y **no aplicable justificado**.
- Un dato ausente no es un incumplimiento confirmado ni un resultado conforme.
- Una muestra parcial no demuestra que el inventario esté completo.
- La cobertura de registros no equivale a un índice general de accesibilidad.
- No generar certificaciones, sellos o declaraciones legales automáticas.
- Explicar siempre el denominador, los elementos excluidos y las limitaciones de cualquier porcentaje.
- Probar los cálculos con datos vacíos, completos, contradictorios y extremos.

## 4. Accesibilidad de la propia aplicación

Lista de revisión para cada versión:

- Navegación completa por teclado y orden de foco lógico.
- Indicador de foco visible y no oculto por elementos fijos.
- Estructura semántica de encabezados, regiones, formularios y tablas.
- Etiquetas visibles asociadas a todos los controles.
- Mensajes de estado y errores comprensibles para tecnologías de asistencia.
- Contraste suficiente en todos los estados, incluidos botones, enlaces y controles desactivados.
- Ampliación de texto y zoom sin pérdida de contenido ni desplazamiento horizontal innecesario.
- Diseño adaptable a móvil y escritorio.
- No depender exclusivamente del color, sonido, iconos o animación.
- Respeto a preferencias de movimiento reducido.
- Idioma de página y cambios de idioma correctamente identificados.
- Pruebas con lector de pantalla y usuarios reales, además de validación automática.

WCAG 2.2 es una referencia para el contenido web. No sustituye las normas aplicables al entorno construido.

## 5. Privacidad y seguridad de evidencias

- No recopilar diagnósticos, nombres, rostros ni datos de contacto salvo que exista una necesidad legítima y una base adecuada.
- Usar códigos de participante y consentimiento informado cuando se realicen consultas o pruebas de uso.
- Informar dónde se guardan los datos y cómo hacer una copia de seguridad.
- Tratar las exportaciones como documentos potencialmente sensibles.
- No subir evidencias personales a repositorios públicos.
- Validar importaciones, limitar tamaños y no ejecutar contenido importado como código.

## 6. Mantenimiento del repositorio

- Mantener `index.html` como punto de entrada hasta que exista una migración probada.
- Conservar `App_v2_ANTERIOR.html` como referencia histórica; no editarlo como versión principal.
- Mantener guías y metodología dentro de `docs/`.
- Documentar cada cambio funcional y los datos que pueda afectar.
- No eliminar ni sobrescribir datos de usuarios sin una migración y una copia de seguridad.
- Revisar enlaces y referencias oficiales periódicamente.
- Probar español e inglés después de cada cambio de contenido.

## 7. Lista de aceptación antes de publicar

- [ ] La aplicación carga sin errores de JavaScript.
- [ ] Navegación, filtros y controles funcionan con teclado.
- [ ] El cambio de idioma no pierde datos ni textos introducidos.
- [ ] Auditoría y cálculo distinguen correctamente pendientes y resultados.
- [ ] Exportación e importación conservan los registros.
- [ ] Informes incluyen fecha, alcance y limitaciones.
- [ ] No se exponen datos personales en archivos públicos.
- [ ] Referencias normativas incluyen jurisdicción y edición.
- [ ] Se revisó en móvil, escritorio y al menos un lector de pantalla.
- [ ] Se ha consultado a personas con discapacidad en el proceso de evaluación.

## 8. Política de lenguaje

Preferir “personas con discapacidad”, “personas usuarias”, “barreras del entorno” y “necesidades de acceso”. Evitar expresiones que presenten a las personas como problemas, cargas o fuentes de inspiración por el mero hecho de tener una discapacidad. Respetar la preferencia terminológica de cada comunidad y persona.
