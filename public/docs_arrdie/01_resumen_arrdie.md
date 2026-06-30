# Resumen Ejecutivo

## Introducción

La presente auditoría de seguridad tiene como finalidad identificar y analizar vulnerabilidades comunes presentes en aplicaciones web, evaluando su impacto potencial sobre una organización perteneciente al sector de la salud. El estudio se desarrolla en un entorno de laboratorio controlado utilizando la plataforma DVWA (Damn Vulnerable Web Application), diseñada para demostrar de manera práctica distintas vulnerabilidades de seguridad informática.

Si bien las pruebas técnicas se ejecutan sobre una aplicación vulnerable con fines académicos, el análisis se contextualiza en la realidad operacional de la empresa asignada, permitiendo relacionar cada hallazgo con los riesgos que podrían afectar a una organización real ante la explotación de este tipo de vulnerabilidades.

## Descripción de la empresa

La empresa asignada para esta auditoría corresponde a **Clínica Vista Hermosa**, institución perteneciente al rubro de la salud privada. Su actividad principal consiste en la prestación de servicios médicos y clínicos, incluyendo consultas médicas, exámenes diagnósticos, procedimientos ambulatorios, hospitalización, gestión de fichas clínicas y administración de la información asociada a la atención de pacientes.

Debido a la naturaleza de sus operaciones, la organización administra un volumen significativo de información sensible y confidencial. Entre estos datos se incluyen antecedentes personales de los pacientes, historiales clínicos, diagnósticos, resultados de exámenes, información de contacto, registros administrativos, información financiera y documentación relacionada con convenios y seguros de salud.

La protección de estos activos resulta esencial para garantizar la continuidad de los servicios médicos, mantener la confianza de los pacientes y preservar los principios de confidencialidad, integridad y disponibilidad de la información.

## Portal de clientes auditado

La auditoría considera el contexto de un portal web de clientes utilizado por Clínica Vista Hermosa para facilitar la interacción entre los pacientes y la institución. Este portal constituye uno de los principales puntos de acceso a los servicios digitales de la organización y permite la gestión de diversos procesos relacionados con la atención médica.

A través de esta plataforma, los usuarios pueden acceder a información personal, consultar resultados de exámenes, gestionar la reserva de horas médicas, actualizar antecedentes de contacto y realizar distintas solicitudes administrativas. Debido a que el portal procesa y almacena información crítica para la organización, cualquier vulnerabilidad presente en la aplicación podría representar una amenaza significativa para la seguridad de la información.

Los portales del sector salud constituyen objetivos de alto interés para los atacantes debido al valor de la información clínica y personal que administran. Por este motivo, la identificación temprana de vulnerabilidades y la implementación de controles de seguridad adecuados representan elementos fundamentales para la protección de los sistemas y de la información de los pacientes.

## Objetivo de la auditoría

El objetivo principal de esta auditoría consiste en identificar y analizar vulnerabilidades de seguridad web mediante la ejecución controlada de pruebas sobre la plataforma DVWA. A partir de los resultados obtenidos, se evaluará el impacto potencial que dichas vulnerabilidades podrían generar sobre Clínica Vista Hermosa en caso de presentarse en un entorno de producción.

Para el desarrollo de la evaluación se analizarán las siguientes categorías de vulnerabilidades ampliamente reconocidas en el ámbito de la ciberseguridad:

- Inyección SQL (SQL Injection).
- Cross-Site Scripting (XSS).
- Inyección de comandos del sistema operativo (Command Injection).

Cada vulnerabilidad será evaluada considerando la evidencia obtenida durante las pruebas, su funcionamiento técnico, la criticidad determinada mediante la metodología CVSS, así como las políticas de prevención y los controles de mitigación propuestos para reducir el riesgo dentro del contexto de la organización.

## Importancia de la seguridad en el sector salud

Las instituciones de salud administran información altamente sensible cuya exposición puede generar consecuencias significativas tanto para los pacientes como para la organización. Un incidente de seguridad puede provocar accesos no autorizados a fichas clínicas, alteración de registros médicos, interrupción de servicios críticos o filtración de información confidencial.

Además de los impactos operacionales y financieros, una vulneración de seguridad puede afectar gravemente la reputación institucional y disminuir la confianza de los pacientes en los servicios prestados. Por esta razón, la gestión de riesgos y la implementación de controles de seguridad constituyen componentes esenciales dentro de la estrategia de ciberseguridad de cualquier institución de salud.

## Alcance de la evaluación

La presente auditoría se desarrolla exclusivamente dentro del entorno controlado y autorizado proporcionado por DVWA, utilizado con fines académicos para la demostración de vulnerabilidades de seguridad web.

Los resultados obtenidos son posteriormente contextualizados a la realidad de Clínica Vista Hermosa, permitiendo analizar el impacto que este tipo de vulnerabilidades podría generar sobre sus activos críticos de información y establecer medidas de prevención, mitigación y recuperación acordes con las necesidades de una organización del sector salud.