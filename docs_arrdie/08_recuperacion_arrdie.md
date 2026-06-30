# Plan de recuperación ante desastres

## Introducción

El presente Plan de Recuperación ante Desastres (Disaster Recovery Plan - DRP) establece las acciones que deberá ejecutar Clínica Vista Hermosa para restablecer la continuidad operacional de sus servicios tecnológicos frente a incidentes de ciberseguridad derivados de la explotación de vulnerabilidades como Inyección SQL, Cross-Site Scripting (XSS) e Inyección de Comandos.

El objetivo principal del plan es minimizar el impacto sobre la atención de los pacientes, preservar la confidencialidad, integridad y disponibilidad de la información clínica y asegurar una recuperación controlada de la infraestructura tecnológica.

---

# Procedimiento de respaldo

Como parte de la estrategia de continuidad operacional, la organización deberá mantener un esquema de respaldos periódico que garantice la disponibilidad de la información crítica en caso de pérdida, alteración o compromiso de los sistemas.

Las bases de datos clínicas, registros médicos electrónicos, información administrativa y configuraciones de los servidores deberán respaldarse diariamente mediante procesos automatizados.

Los respaldos deberán almacenarse cifrados, verificarse periódicamente mediante pruebas de integridad y mantenerse tanto en un repositorio local como en una ubicación externa que permita su recuperación ante eventos que afecten la infraestructura principal.

Asimismo, deberá definirse una política de retención que permita conservar distintas versiones históricas de los respaldos para facilitar la recuperación frente a incidentes como modificaciones maliciosas o eliminación de información.

---

# Procedimiento de restauración

Una vez contenido el incidente de seguridad, el equipo responsable deberá evaluar el alcance del compromiso y determinar cuáles sistemas requieren ser restaurados.

La restauración deberá realizarse utilizando únicamente respaldos previamente validados como íntegros y libres de alteraciones, evitando reincorporar información potencialmente comprometida al ambiente de producción.

Antes de reanudar la operación normal, deberán ejecutarse pruebas funcionales y de seguridad que verifiquen el correcto funcionamiento de las aplicaciones, la integridad de las bases de datos y la eliminación de las vulnerabilidades que originaron el incidente.

La restauración será considerada finalizada únicamente cuando los servicios críticos de la organización se encuentren completamente operativos y se confirme la disponibilidad de la información necesaria para la continuidad de las actividades clínicas.

---

# Procedimiento de notificación

Ante la detección de un incidente de seguridad, deberá activarse el procedimiento interno de gestión de incidentes, notificando inmediatamente al responsable de seguridad de la información y al equipo encargado de la infraestructura tecnológica.

Cuando el incidente comprometa información clínica o datos personales de pacientes, la dirección de la organización deberá evaluar la necesidad de informar a las autoridades competentes, organismos reguladores y personas afectadas, conforme a la normativa vigente y a las políticas institucionales.

Todas las acciones ejecutadas durante la atención del incidente deberán documentarse mediante registros de auditoría que permitan analizar posteriormente las causas del evento y fortalecer las medidas de protección existentes.

---

# Mejoras tecnológicas posteriores al incidente

Una vez finalizado el proceso de recuperación, Clínica Vista Hermosa deberá implementar un proceso de mejora continua orientado a reducir la probabilidad de que incidentes similares vuelvan a producirse.

Entre las principales mejoras tecnológicas se consideran:

- Implementación de un Web Application Firewall (WAF) para proteger las aplicaciones web frente a ataques de inyección.
- Actualización permanente de sistemas operativos, aplicaciones y componentes de software.
- Incorporación de herramientas de monitoreo y correlación de eventos de seguridad (SIEM).
- Segmentación de la infraestructura de red para limitar el movimiento lateral de posibles atacantes.
- Implementación de autenticación multifactor (MFA) para el acceso a sistemas críticos.
- Ejecución periódica de análisis de vulnerabilidades y pruebas de penetración.
- Capacitación continua del personal técnico en desarrollo seguro y respuesta ante incidentes.

La aplicación de estas medidas permitirá fortalecer la resiliencia de la infraestructura tecnológica y mejorar la capacidad institucional para responder de manera oportuna frente a futuras amenazas de ciberseguridad.

---

# Conclusión

La implementación de un Plan de Recuperación ante Desastres constituye un componente esencial dentro de la estrategia de ciberseguridad de Clínica Vista Hermosa. La correcta ejecución de los procedimientos de respaldo, restauración, notificación y mejora continua permitirá reducir los tiempos de recuperación, proteger la información clínica de los pacientes y asegurar la continuidad de los servicios de salud frente a incidentes de seguridad informática.