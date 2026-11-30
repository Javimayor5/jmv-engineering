# JMV Engineering — technical notes v3.0

AI-assisted educational prototypes using synthetic data. Not validated for industrial sizing, safety or control. No connection to Aguas de Alicante systems.

- Biogas: VS = feed × TS fraction × VS/TS fraction; methane = VS × BMP × recovery; biogas = methane / methane fraction. Assumed methane LHV: 9.94 kWh/Nm³.
- First-order reactors: CSTR conversion = kτ/(1+kτ), PFR conversion = 1−exp(−kτ); constant density and temperature.
- Mixing: mass and solute conservation; sensible heat only.
- Distillation: McCabe–Thiele, constant relative volatility and molar overflow, saturated liquid feed, total condenser and ideal reboiler. Whole stages; no azeotropes or tray efficiency. Reflux must exceed minimum.
- Heat exchange: countercurrent, constant Cp and U, Q=mh Cph(Thi−Tho), A=Q/(U LMTD); no fouling or multipass correction.
- Hydraulics: Darcy–Weisbach, laminar 64/Re and turbulent Swamee–Jain, minor losses and static head. Transitional flow uncertain; no pump curves or NPSH.
- PID: first-order unity-gain plant, derivative on measurement, Euler integration of (τ+Kd)dy/dt=Kp(r−y)+Ki∫(r−y)dt−y. Step τ/100, horizon 12τ; no saturation, noise or delay.
- Anaerobic digestion: HRT=V/Q, OLR=Q·VS/V; BMP-based methane estimate, assumed energy recovery efficiencies. No kinetic or inhibition model.
- WWTP dashboard: synthetic data; COD removal and removed load.
- Regression: ordinary least squares, in-sample R², no external validation. Extrapolation warning.
- Statistics: sample standard deviation, exploratory |z|≥2 flags. Local unquoted numeric CSV, comma separated, up to 1 MB and 10,000 observations.
- Optimization: synthetic concave quadratic margin, constrained analytical maximum. Not a real profitability forecast.
- Energy: simple payback, excludes financing and maintenance.
- SCADA: deterministic synthetic signals, manual disturbance, illustrative alarms, latest 60 samples exportable; no actual PLC connection.

Suggested textbooks for further study: McCabe et al., Unit Operations of Chemical Engineering; Fogler, Elements of Chemical Reaction Engineering; Incropera et al., Fundamentals of Heat and Mass Transfer; Seborg et al., Process Dynamics and Control. Not independently checked during development.

Open index.html or en.html with all files in the same folder. Recalculate after editing inputs before exporting the session report. No external API required.
