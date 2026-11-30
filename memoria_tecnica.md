# JMV Engineering — memoria técnica v3.0

Prototipos educativos desarrollados con asistencia de IA. No representan datos, instalaciones ni resultados de Aguas de Alicante. No están validados para dimensionamiento, seguridad, control o decisiones industriales.

## Modelos y comprobaciones manuales

- Biogás: SV = alimentación × fracción ST × fracción SV/ST; CH4 = SV × BMP × aprovechamiento; biogás = CH4/fracción CH4. PCI supuesto: 9,94 kWh/Nm³ CH4. Caso: 1000 kg/d, 8% ST, 75% SV/ST, BMP 0,32 y aprovechamiento 75% → 14,4 Nm³ CH4/d.
- CSTR/PFR: reacción irreversible de primer orden, densidad y temperatura constantes. τ=V/Q; X_CSTR=kτ/(1+kτ); X_PFR=1−exp(−kτ). Para kτ=1: 50% y 63,21%.
- Mezcla: conservación de masa y soluto; calor sensible Q=m Cp ΔT, sin cambio de fase.
- Destilación: equilibrio y=αx/[1+(α−1)x], α constante, derrame molar constante, q=1, condensador total y rehervidor ideal. R mínimo calculado en el pinzamiento de alimentación. Escalonamiento entero; rechaza R≤Rmin y limita a 300 etapas. No predice azeótropos ni eficiencias reales.
- Intercambio térmico: Q=mh Cph(Thi−Tho); Tco=Tci+Q/(mc Cpc); A=Q/(U ΔTlm) con unidades coherentes. Caso por defecto: 250,8 kW; salida fría 40 °C; ΔTlm≈44,81 K; A≈11,19 m². No incluye ensuciamiento ni factores de corrección multipaso.
- Hidráulica: Darcy–Weisbach, f=64/Re en laminar y Swamee–Jain en turbulento; pérdidas menores K; potencia de eje=ρgQH/η. Régimen transitorio incierto; no incluye curvas de bomba ni NPSH.
- PID: planta de ganancia unitaria y primer orden; derivada sobre medida. Se integra (τ+Kd)dy/dt=Kp(r−y)+Ki∫(r−y)dt−y por Euler con Δt=τ/100. Sin saturación, ruido, retardo ni anti-windup; horizonte 12τ. No usar para sintonizar instalaciones reales.
- Digestión avanzada: HRT=V/Q; OLR=Q·SV/V; producción CH4 según BMP; reparto energético por eficiencias introducidas. Caso por defecto HRT=25 d, OLR=2,4 kg SV/m³/d, CH4=576 Nm³/d. Sin inhibición, cinética ni consumo parasitario.
- EDAR: 14 días sintéticos; eliminación DQO=1−Cout/Cin; carga eliminada=Q(Cin−Cout)/1000 kg/d.
- Regresión: mínimos cuadrados ordinarios univariantes; R² de ajuste, no validación externa. Advertencia de extrapolación; no presupone causalidad.
- Estadística: desviación típica muestral y alertas exploratorias |z|≥2. CSV local simple, separado por comas, sin campos entrecomillados; máximo 1 MB y 10 000 valores. No es un detector validado.
- Optimización: margen=p(bx−cx²)−coste·x; máximo analítico restringido al intervalo. Modelo ilustrativo, no estimador de rentabilidad real.
- Energía: ahorro=P·horas·fracción ahorro; retorno simple=inversión/ahorro anual. No incluye descuento ni mantenimiento.
- SCADA: señales deterministas sintéticas, perturbación manual, alarmas ilustrativas y hasta 60 muestras exportables. No tiene conexión a PLC ni a instrumentos reales.

## Lecturas de referencia

McCabe, Smith y Harriott, Unit Operations of Chemical Engineering; Fogler, Elements of Chemical Reaction Engineering; Incropera et al., Fundamentals of Heat and Mass Transfer; Seborg et al., Process Dynamics and Control. Estas son referencias de estudio sugeridas, no fuentes verificadas durante el desarrollo.

## Reproducibilidad

Abra index.html o en.html, manteniendo los archivos juntos. Cada formulario permite recalcular; el informe de sesión exporta los valores visibles y resultados del último cálculo (recalcule después de editar). CSV e informes se generan localmente. No requiere servidor ni API.
