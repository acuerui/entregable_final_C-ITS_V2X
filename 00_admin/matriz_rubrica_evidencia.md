# Matriz rubrica-evidencia

| Requisito | Como se cubre | Evidencia prevista | Estado |
| --- | --- | --- | --- |
| 14.1. Diseno de un caso de uso real | Se define un Data Space para observabilidad y explotacion de datos C-ITS/V2X derivados de PCAP | `03_caso_uso_espacio_datos/01_definicion_caso_uso.md` | En progreso |
| Problema | Se explica la dificultad de reutilizar capturas PCAP tecnicas entre actores de movilidad | Documento principal, secciones 1 y 2 | Pendiente |
| Actores | Proveedor, consumidor, procesador tecnico, autoridad de gobernanza e intermediario | Documento principal, seccion 3 | En progreso |
| Datos | PCAP/PCAPNG, metadatos, NDJSON, PostgreSQL e indicadores agregados | Documento principal, seccion 4 | En progreso |
| Objetivos y valor esperado | Reutilizacion, trazabilidad, analitica, validacion ITS y soporte a decisiones | Documento principal, secciones 1, 3, 8 y 10 | Pendiente |
| Contexto operativo | Movilidad conectada, ITS, infraestructura C-ITS/V2X | Documento principal, secciones 2 y 8 | Pendiente |
| Alcance | Simulacion conceptual/tecnica, prototipo PCAP y piloto; no despliegue productivo completo | `03_caso_uso_espacio_datos/01_definicion_caso_uso.md` | En progreso |
| 14.2. Desarrollo tecnico o estrategico | Se describe arquitectura de espacio de datos y pipeline PCAP | Documento principal, secciones 5 y 9 | Pendiente |
| Arquitectura | Catalogo, conectores, identidad, politicas, contratos, pipeline y dashboards | Diagrama pendiente + seccion 5 | Pendiente |
| Modelo de datos/pipeline | PCAP -> NDJSON -> PostgreSQL -> vistas analiticas -> dashboards | Proyecto PCAP original + seccion 9 | Pendiente |
| Componentes del espacio de datos | Catalogo, politicas, identidad, negociacion, trazabilidad | OpenAPI DS4MOVEUS + seccion 5 | En progreso |
| Gobernanza | Politicas de acceso, calidad, roles y reglas de participacion | Seccion 7 | Pendiente |
| Seguridad | JWT, Keycloak, DAT, control de acceso, auditoria | `04_evidencias/ds4moveus-openapi.yaml` + seccion 7 | En progreso |
| Interoperabilidad | DCAT-AP, ODRL, estandares de movilidad/ITS, metadatos | Seccion 6 | Pendiente |
| 14.3. Aplicacion a movilidad | Caso centrado en ITS, vehiculo conectado e infraestructura C-ITS/V2X | Seccion 8 | Pendiente |
| Escenarios de uso | Auditoria tecnica, analisis de calidad, validacion de infraestructura, deteccion de incidencias | Secciones 3 y 8 | Pendiente |
| Beneficios | Mejor analitica, reutilizacion, gobernanza, evidencia para decisiones | Secciones 8 y 10 | Pendiente |
| Indicadores de impacto | Calidad, volumen de mensajes, estaciones, eventos, tiempos de procesado, datasets publicados | Secciones 8 y 10 | Pendiente |
| Materiales de apoyo | Repo local, OpenAPI, documentos de evidencias y proyecto PCAP | `04_evidencias/` + futuro enlace GitHub | En progreso |
| Referencias | Modulos de formacion y anexos tecnicos | `02_documentacion_formacion/` + seccion 14 | Pendiente |

