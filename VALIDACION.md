# Verificación técnica de JMV Engineering 4.0

## Pruebas ejecutadas
- Sintaxis JavaScript comprobada con Node.js.
- Casos numéricos de referencia de los seis módulos de cálculo: cierre de balance de masa 0 kg/h, DQO efluente 52,5 mg/L, VAN y TIR 0 para un flujo de referencia, OEE 72 %, regresión y=2x con R²=1 y emisiones parciales 0,5 t CO₂e/año. Resultados esperados reproducidos.
- Interfaz renderizada en Chromium mediante carga directa del HTML/CSS/JS local, con seis módulos de cálculo sin errores JavaScript detectados; vista móvil de 390 px sin desbordamiento horizontal en inicio.
- Adición/eliminación de equipos, inicio/detención de tendencia EDAR, consulta técnica y Pareto comprobados.
- Guardado, recuperación y respaldo/importación JSON probados mediante almacenamiento en memoria que emula localStorage. La persistencia real de archivos locales deberá verificarse en el navegador de destino.
- Exportación XLSX abierta correctamente como libro de Excel; exportación PDF A4 generada, extraída y revisada visualmente en un caso EDAR.

## Límites de la verificación
El entorno de pruebas bloquea la navegación directa a archivos locales y servidores localhost. La interfaz se probó cargando su código directamente en el navegador. No se verificó un despliegue público ni todas las combinaciones posibles de datos. No hay validación industrial, certificación de modelos ni conexión a sistemas reales. El asistente local recupera fichas, no utiliza un modelo de lenguaje generativo. El laboratorio V3 anterior se conserva; las pruebas principales se centraron en V4.

## Reproducción de los cálculos
Con Node.js 18 o posterior, ejecuta `node tests/check-models.cjs` desde la carpeta raíz. Los seis casos de referencia no requieren instalar dependencias.
