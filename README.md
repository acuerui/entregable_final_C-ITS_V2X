# Data Space C-ITS/V2X - Entregable final

Repositorio de apoyo para el proyecto final del Programa Ejecutivo en Data Spaces para la Movilidad Inteligente y Conectada.

El caso de uso simula un espacio de datos para observabilidad y explotacion de datos C-ITS/V2X a partir de capturas PCAP/PCAPNG. La propuesta se apoya en un proyecto tecnico previo de automatizacion, transformacion e ingesta de capturas, pero la demo incluida trabaja con datos sinteticos y no escribe en ninguna base de datos real.

## Entrega oficial

El artefacto principal para entregar es el PDF generado a partir de:

```text
05_entregables/documento_principal_bueno.html
```

Este repositorio se enlaza como material complementario para consultar la demo, el codigo y las evidencias ligeras.

## Contenido principal del repositorio

- `05_entregables/documento_principal_bueno.html`: version HTML del documento oficial usado para generar el PDF.
- `05_entregables/demo_data_space.html`: demo visual del espacio de datos.
- `05_entregables/demo_data_space.js`: logica local de la demo.
- `04_evidencias/ds4moveus-openapi.yaml`: especificacion tecnica usada como referencia de catalogo, politicas, contratos y metricas.
- `03_caso_uso_espacio_datos/`: definicion e indice de trabajo del caso de uso.
- `00_admin/`: analisis de rubrica, checklist y matriz rubrica-evidencia.

## Demo

La demo permite simular el ciclo principal de un espacio de datos:

- Catalogo de datasets C-ITS/V2X.
- Publicacion de nuevos datasets en el navegador mediante `localStorage`.
- Ficha de dataset con metadatos, politica de uso, calidad y riesgo.
- Descarga de muestra sintetica en JSON.
- Solicitud de acceso con reglas de politica explicables.
- Contrato de acceso simulado.
- Pipeline PCAP -> pcap2db -> NDJSON -> PostgreSQL simulado -> indicadores.
- Dashboard de indicadores.
- Exportacion de evidencia JSON.

La demo es estatica y puede abrirse directamente en navegador. No requiere backend, no descarga datos reales y no conecta con la BBDD real.

## Material local no publicado

Por tamano, derechos de los materiales del curso y limpieza del repositorio, quedan ignorados en Git:

- `01_enunciado_y_rubricas/`
- `02_documentacion_formacion/`
- PDFs grandes dentro de `04_evidencias/`
- exports auxiliares generados por Office o navegador
- borradores y archivos no utilizados en la entrega final

Estos ficheros se conservan localmente como contexto de trabajo, pero no son necesarios para ejecutar la demo ni revisar el entregable publico.

## Uso rapido

Abrir la demo:

```text
05_entregables/demo_data_space.html
```

Abrir el documento fuente del PDF:

```text
05_entregables/documento_principal_bueno.html
```

