# Analisis inicial de rubrica, enunciado y materiales

## Contexto general del entregable

El proyecto final consiste en disenar, documentar y defender un caso de uso real relacionado con espacios de datos aplicados a movilidad inteligente, transporte, logistica o ecosistemas ITS.

La entrega obligatoria se compone de:

- Documento principal en PDF.
- Repositorio de apoyo con demo visual y evidencias ligeras.

Tambien se pueden entregar materiales de apoyo opcionales: repositorio, codigo, HTML, prototipo, datasets, notebooks, diagramas, capturas o demos.

## Requisitos obligatorios detectados

Segun el guion del proyecto final, el PDF debe cubrir claramente estos cuatro bloques:

- 14.1. Diseno de un caso de uso real: problema, actores, datos, objetivos, valor esperado, contexto operativo y alcance.
- 14.2. Desarrollo tecnico o estrategico: arquitectura, modelo de datos, pipeline, componentes del espacio de datos, gobernanza, seguridad, interoperabilidad, modelo de negocio o implantacion.
- 14.3. Aplicacion al ambito de la movilidad: movilidad, transporte, ITS, vehiculo conectado, trafico, infraestructura urbana, MaaS o cadena de suministro.
- El alcance final indicado por el alumno se centra en PDF oficial y repositorio de apoyo.

## Estructura recomendada del PDF

El documento puede seguir casi literalmente la plantilla:

1. Resumen ejecutivo.
2. Contexto y problema de partida.
3. Diseno del caso de uso real.
4. Datos necesarios y fuentes de informacion.
5. Arquitectura o diseno estrategico de la solucion.
6. Interoperabilidad, semantica y estandares.
7. Gobernanza, seguridad y cumplimiento.
8. Aplicacion concreta al ambito de la movilidad.
9. Desarrollo tecnico, prototipo o material de apoyo.
10. Viabilidad, impacto y modelo de valor.
11. Plan de implantacion.
12. Riesgos, limitaciones y decisiones pendientes.
13. Conclusiones.
14. Referencias y anexos.

## Alcance final de entrega

El entregable principal sera el PDF generado desde el documento oficial, complementado con el repositorio GitHub y la demo visual del espacio de datos.

## Encaje del proyecto PCAP/C-ITS/V2X

El proyecto previo encaja bien si se presenta como un caso de uso de espacio de datos para movilidad conectada e ITS. La narrativa mas fuerte seria:

- Problema: las capturas tecnicas PCAP/PCAPNG de entornos C-ITS/V2X contienen informacion valiosa, pero su explotacion es compleja, poco interoperable y dificil de gobernar entre actores.
- Solucion: simular un espacio de datos donde proveedores publican datasets derivados de capturas C-ITS/V2X, consumidores acceden bajo politicas controladas y un pipeline transforma PCAP en datos estructurados, indicadores y dashboards.
- Valor: mejora de analisis, trazabilidad, calidad de datos, reutilizacion, auditoria tecnica, validacion de infraestructura conectada y soporte a decisiones de movilidad.

## Materiales disponibles

### Enunciado y rubricas

- Guion/plantilla del proyecto final: contiene el alcance obligatorio y la estructura recomendada del PDF.

### Documentacion de formacion

Hay modulos de fundamentos, plataformas, ingenieria del dato, semantica, seguridad, gobernanza, modelos de negocio, analitica/IA, movilidad y aspectos legales. Serviran como base para justificar secciones del PDF.

### Evidencias tecnicas

- `ds4moveus-openapi.yaml`: evidencia muy aprovechable. Incluye catalogo de datasets, contratos de acceso, perfil de usuario, metricas de movilidad, JWT con Keycloak, DAT, conectores EDC, politicas ODRL evaluadas con OPA y metadatos DCAT-AP.
- PDFs de brief, requisitos de usuario, ecosistema de actores y guia de taller: utiles como contexto de espacio de datos de movilidad, aunque la extraccion automatica de texto no ha salido limpia con las herramientas locales.

## Enfoque recomendado

Proponer el entregable como:

**Data Space para observabilidad y explotacion de datos C-ITS/V2X a partir de capturas PCAP**

Este titulo permite conectar el proyecto real con conceptos de espacio de datos sin forzar demasiado la historia.

## Decisiones iniciales propuestas

- El PDF sera el entregable principal.
- El repositorio sera material de apoyo opcional.
- El proyecto PCAP sera el prototipo/evidencia tecnica.
- El OpenAPI DS4MOVEUS se puede usar como referencia de arquitectura de espacio de datos de movilidad.
- La demo y el repositorio deben centrarse en problema, valor, arquitectura y piloto, sin depender de una base de datos real.

## Siguiente trabajo recomendado

1. Reescribir la definicion del caso de uso con titulo, problema, actores, datos, arquitectura y valor.
2. Crear el indice del PDF final siguiendo la plantilla.
3. Crear una matriz rubrica-evidencia para asegurar que cada requisito esta cubierto.
4. Preparar un primer diagrama de arquitectura.
5. Generar el PDF oficial y preparar el enlace al repositorio GitHub.


