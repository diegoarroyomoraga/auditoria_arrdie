# Resumen Ejecutivo

## Introducción

La presente auditoría de seguridad tiene como finalidad evaluar vulnerabilidades comunes presentes en aplicaciones web y analizar su impacto potencial dentro de una organización del sector salud. El estudio se desarrolla en un entorno controlado de laboratorio utilizando la plataforma DVWA (Damn Vulnerable Web Application), diseñada para demostrar de forma práctica distintos tipos de vulnerabilidades de seguridad informática.

Si bien las pruebas técnicas se realizan sobre una aplicación vulnerable con fines académicos, el análisis se enfoca en la realidad operacional de la empresa asignada, permitiendo relacionar cada hallazgo con los riesgos que podría enfrentar una organización real ante la explotación de dichas vulnerabilidades.

## Descripción de la empresa

La empresa asignada para esta auditoría corresponde a **Clínica Vista Hermosa**, institución perteneciente al rubro de la salud privada. Su actividad principal consiste en la prestación de servicios médicos y clínicos a pacientes, incluyendo consultas médicas, exámenes diagnósticos, procedimientos ambulatorios, hospitalización, gestión de fichas clínicas y administración de información relacionada con la atención de salud.

Debido a la naturaleza de sus operaciones, la organización administra una gran cantidad de información sensible y confidencial. Entre estos datos se encuentran antecedentes personales de pacientes, historiales médicos, diagnósticos, resultados de exámenes, información de contacto, registros administrativos, información financiera y documentación relacionada con convenios y seguros de salud.

La protección de estos activos resulta fundamental para garantizar la continuidad de los servicios médicos, mantener la confianza de los pacientes y cumplir con los principios de confidencialidad, integridad y disponibilidad de la información.

## Portal de clientes auditado

La auditoría considera el contexto de un portal web de clientes utilizado por Clínica Vista Hermosa para facilitar la interacción entre los pacientes y la institución. Este portal constituye uno de los principales puntos de acceso a los servicios digitales de la organización y permite la gestión de diversos procesos relacionados con la atención médica.

A través de esta plataforma, los usuarios podrían acceder a información personal, consultar resultados de exámenes, gestionar reservas de horas médicas, actualizar antecedentes de contacto y realizar diversas solicitudes administrativas. Debido a que el portal procesa y almacena información crítica para la organización, cualquier vulnerabilidad presente en la aplicación podría transformarse en una amenaza significativa para la seguridad de la información.

Los portales de salud suelen ser objetivos atractivos para atacantes debido al alto valor de los datos médicos y personales que contienen. Por este motivo, la identificación temprana de vulnerabilidades y la implementación de controles de seguridad adecuados son elementos esenciales para la protección de los sistemas y de la información de los pacientes.

## Objetivo de la auditoría

El objetivo principal de esta auditoría consiste en identificar y analizar vulnerabilidades de seguridad web mediante la ejecución controlada de pruebas sobre la plataforma DVWA. A partir de los resultados obtenidos, se evaluará el impacto potencial que dichas vulnerabilidades podrían generar sobre Clínica Vista Hermosa en caso de presentarse en un entorno real.

Para el desarrollo de la evaluación se estudiarán tres categorías de vulnerabilidades ampliamente reconocidas dentro de la seguridad informática:

- Inyección SQL (SQL Injection).
- Cross-Site Scripting (XSS).
- Inyección de comandos del sistema operativo (Command Injection).

Cada vulnerabilidad será analizada considerando la evidencia obtenida durante la prueba, su funcionamiento técnico, la gravedad determinada mediante la metodología CVSS, las medidas de prevención recomendadas y los controles de mitigación aplicables al contexto de la organización.

## Importancia de la seguridad en el sector salud

Las organizaciones de salud manejan información altamente sensible cuya exposición puede generar consecuencias significativas tanto para los pacientes como para la institución. Un incidente de seguridad podría provocar accesos no autorizados a fichas clínicas, alteración de registros médicos, interrupción de servicios críticos o filtración de información confidencial.

Además de los impactos operacionales y financieros, una vulneración de seguridad puede afectar gravemente la reputación de la organización y disminuir la confianza de los pacientes en los servicios prestados. Por esta razón, la gestión de riesgos y la implementación de controles de seguridad constituyen elementos fundamentales dentro de la estrategia tecnológica de cualquier institución de salud moderna.

## Alcance de la evaluación

La presente auditoría se desarrolla exclusivamente dentro del entorno controlado y autorizado DVWA, utilizado con fines educativos para la demostración de vulnerabilidades de seguridad informática. En ningún caso se realizan pruebas sobre sistemas reales de Clínica Vista Hermosa ni sobre sistemas externos no autorizados.

Los resultados obtenidos serán utilizados para comprender el funcionamiento de las vulnerabilidades analizadas y para elaborar recomendaciones orientadas a fortalecer la seguridad de la información dentro del contexto de una organización de salud privada.

## Conclusión

La seguridad de las aplicaciones web representa un aspecto crítico para organizaciones que administran información sensible, como es el caso de Clínica Vista Hermosa. La identificación temprana de vulnerabilidades, la evaluación de su impacto y la implementación de controles adecuados permiten reducir significativamente los riesgos asociados a ataques informáticos y contribuir a la protección de los activos de información de la organización.

A través de esta auditoría se busca demostrar la importancia de incorporar prácticas de seguridad durante el desarrollo y operación de sistemas informáticos, promoviendo una cultura de protección de la información alineada con las necesidades del sector salud.