# JMV Engineering 4.0

Portfolio y estudio digital de ingeniería química. Abre `index.html` en un navegador moderno o sirve la carpeta con `python3 -m http.server 8000`. La plataforma V4 está en español; `lab-en.html` conserva el laboratorio V3 en inglés. No necesita dependencias ni API.

## Módulos y límites
- Simulador: tren de equipos en serie, balances simplificados de masa, composición, calor y potencia. No hay equilibrio termodinámico, recirculaciones ni dimensionamiento industrial. El mezclador añade corriente sin A y usa Cp iguales. El compresor usa aire ideal y no actualiza la temperatura de salida.
- EDAR: modelo de eliminación de DQO por etapas y rendimiento estimado de fangos y metano; tendencias sintéticas, no simulación dinámica mecanística. PCI metano 9,94 kWh/Nm³; no incluye energía consumida.
- Economía: VAN, TIR por bisección para flujos convencionales, recuperación simple y sensibilidad de ingresos.
- Calidad: OEE, productividad, rechazo, carta I con rango móvil, capacidad orientativa y Pareto de defectos. No sustituye estudios de estabilidad, normalidad ni validación metrológica.
- Estadística: regresión OLS simple, errores de ajuste, anomalías y CSV numérico de dos columnas. No es un modelo validado fuera de muestra.
- HSE: matriz de riesgo ilustrativa y emisiones parciales mediante factores introducidos por el usuario; no es una certificación ni un HAZOP.
- Asistente: recuperación por palabras clave de fichas locales, no IA generativa. Referencias y propiedades orientativas en biblioteca.
- Proyectos: persistencia localStorage, respaldo JSON, restauración. Exportación XLSX de resultados y parámetros como texto; PDF descargable y opción de impresión del navegador. Los archivos nunca se suben a un servidor.

El laboratorio anterior (V3) se conserva íntegro en lab.html y lab-en.html. Las herramientas de ambas generaciones son educativas y deben validarse independientemente antes de cualquier uso técnico real. No contienen datos de Aguas de Alicante.

## Publicación en GitHub Pages
1. Crea un repositorio público, por ejemplo `jmv-engineering`, en tu cuenta de GitHub.
2. Sube el contenido de esta carpeta a la raíz del repositorio (no la carpeta contenedora).
3. En Settings > Pages, selecciona Deploy from a branch, rama main y raíz /.
4. Cuando GitHub facilite la URL pública, comprueba los módulos y añade el enlace a Destacado de LinkedIn. No se ha creado ni publicado ningún repositorio desde aquí. El botón V3 · EN conduce al laboratorio anterior en inglés.

## Privacidad
Se incluye el nombre, trayectoria y enlace profesional a LinkedIn; no se publica teléfono, correo personal ni CV. No hay analítica externa. Revisa la información antes de hacer público el sitio.
