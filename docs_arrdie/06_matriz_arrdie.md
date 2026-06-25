# Matriz de Riesgo y Priorización de Incidentes

## 1. Metodología de Evaluación de Riesgos

Para cuantificar el nivel de exposición de los activos de información de **Clínica Vista Hermosa** frente a las vulnerabilidades identificadas en el portal web, se ha implementado un proceso de análisis cualitativo y quantitative basado en dos variables fundamentales: **Probabilidad de Ocurrencia** e **Impacto Operacional**.

Cada variable se calcula utilizando una escala discreta del uno al cinco. El Riesgo Inherente resultante se determina mediante el producto algorítmico de ambos factores:

$$\text{Riesgo Inherente} = \text{Probabilidad de Ocurrencia} \times \text{Impacto Operacional}$$

Esta operación establece cuatro rangos de criticidad institucional perfectamente delimitados para la toma de decisiones: **Bajo (1 a 4)**, **Medio (5 a 12)**, **Alto (13 a 19)** y **Crítico (20 a 25)**.

### Criterios de Probabilidad de Ocurrencia:
* **Muy Baja:** Evento teórico; requiere la convergencia de múltiples factores externos excepcionales y una complejidad extrema para que el escenario se materialice.
* **Baja:** Factible pero improbable en el corto plazo; el vector de ataque exige alta sofisticación técnica, condiciones específicas del entorno o privilegios internos.
* **Media:** Posible; la vulnerabilidad está expuesta públicamente en la aplicación y requiere una explotación manual de nivel básico o intermedio por parte del atacante.
* **Alta:** Altamente probable; el fallo es explotable de forma trivial en la plataforma y existen metodologías públicas junto a herramientas automatizadas para su ejecución.
* **Muy Alta:** Inminente; la vulnerabilidad se encuentra completamente expuesta de manera permanente en los componentes públicos y su explotación no requiere conocimientos avanzados ni autenticación previa.

### Criterios de Impacto Operacional:
* **Insignificante:** Nivel de impacto nulo o despreciable; no se registran consecuencias perceptibles sobre la operación asistencial, los estados financieros o el marco legal de la institución.
* **Menor:** Nivel de impacto secundario; provoca una degradación marginal de sistemas auxiliares o administrativos internos sin afectar de forma directa la atención médica de los pacientes.
* **Moderado:** Nivel de impacto acotado; genera una interrupción temporal de plataformas no críticas, provocando retrasos corregibles en la atención y una afectación reputacional local de carácter reversible.
* **Mayor:** Nivel de impacto severo; produce la filtración masiva de datos sensibles, la alteración de registros operativos o la indisponibilidad prolongada de servicios médicos esenciales en unidades de urgencia.
* **Catastrófico:** Nivel de impacto total y destructivo; causa el compromiso de la infraestructura tecnológica base mediante secuestros lógicos; la alteración de registros clínicos con riesgo vital directo para los pacientes; o sanciones penales irreversibles bajo la legislación de delitos informáticos.

---

## 2. Tabla de Clasificación de Riesgos Inherentes

A través de la correlación entre los activos críticos analizados en la sección anterior y los hallazgos de los laboratorios técnicos, se determinan los siguientes escenarios de riesgo para la institución, ordenados mediante su respectivo código identificador:

| Código de Riesgo | Escenario de Riesgo y Activo Afectado | Vulnerabilidad de Origen | Probabilidad de Ocurrencia | Impacto Operacional | Severidad del Riesgo | Clasificación de Criticidad |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **Riesgo-01** | Acceso no autorizado, exfiltración y exposición masiva de expedientes en el **Sistema de Ficha Clínica Electrónica**. | Inyección de Lenguaje de Consulta Estructurado | Alta | Catastrófico | **20** | **Crítico** |
| **Riesgo-02** | Manipulación, borrado o supresión maliciosa de citas médicas en la **Base de Datos del Sistema de Agendamiento**. | Inyección de Lenguaje de Consulta Estructurado | Alta | Mayor | **16** | **Alto** |
| **Riesgo-03** | Compromiso total del sistema operativo y despliegue de software malicioso persistente en el **Servidor de Aplicaciones Web**. | Inyección de Comandos | Media | Catastrófico | **15** | **Alto** |
| **Riesgo-04** | Exclusión, secuestro criptográfico o destrucción de exámenes de diagnóstico en el **Sistema de Archivo y Comunicación de Imágenes**. | Inyección de Comandos | Media | Catastrófico | **15** | **Alto** |
| **Riesgo-05** | Intercepción de identidades y secuestro de fichas de sesión en el **Portal Web de Resultados de Laboratorio**. | Secuestro de Sitios de Formato Cruzado Reflejado | Muy Alta | Moderado | **15** | **Alto** |
| **Riesgo-06** | Alteración de existencias, quiebre de inventario u ocultamiento de desvíos en el **Sistema de Farmacia Clínica**. | Inyección de Comandos / Inyección de Lenguaje de Consulta Estructurado | Media | Mayor | **12** | **Medio** |

---

## 3. Representación Estructurada (Mapa de Calor)

La distribución del nivel de riesgo se visualiza en la siguiente matriz bidimensional. Este mapa de calor discrimina los escenarios identificados, permitiendo a la alta dirección priorizar las acciones inmediatas de mitigación:

| Probabilidad \ Impacto | Insignificante | Menor | Moderado | Mayor | Catastrófico |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Muy Alta** | Bajo | Medio | **Alto (Riesgo-05)** | Alto | Crítico |
| **Alta** | Bajo | Medio | Medio | **Alto (Riesgo-02)** | **Crítico (Riesgo-01)** |
| **Media** | Bajo | Bajo | Medio | **Medio (Riesgo-06)**| **Alto (Riesgo-03, Riesgo-04)** |
| **Baja** | Bajo | Bajo | Bajo | Medio | Medio |
| **Muy Baja** | Bajo | Bajo | Bajo | Bajo | Medio |

---

## 4. Priorización y Justificación de Escenarios de Riesgo

Basado en la severidad ponderada y las implicancias directas en el entorno de salud privada, se establece el siguiente orden jerárquico profesional para el tratamiento de los riesgos:

1. **Prioridad 1 - Escenario Riesgo-01 (Severidad 20 - Crítico):** Explotación de Inyección de Lenguaje de Consulta Estructurado contra el Sistema de Ficha Clínica Electrónica. Este escenario exige mitigación inmediata debido a que la vulnerabilidad permite la omisión completa de la lógica de autenticación (evidenciado técnicamente mediante el archivo `resultado sqli.png`). En el rubro de la salud privada, la fuga masiva de historias clínicas constituye una infracción institucional gravísima, destruye de forma irreversible la confianza pública en la clínica y expone a la organización a severas sanciones administrativas, sanitarias y legales.
2. **Prioridad 2 - Escenarios Riesgo-03 y Riesgo-04 (Severidad 15 - Alto):** Inyección de Comandos sobre el Servidor de Aplicaciones Web and el Sistema de Archivo y Comunicación de Imágenes. El análisis técnico demuestra que la falta de validación permite interactuar de forma directa con el sistema operativo subyacente (evidenciado en el archivo `comandos_arrdie.png`). El impacto en este sector es destructivo, ya que dota al atacante de la capacidad para inhabilitar los servidores base e implementar ataques de secuestro de datos por cifrado, forzando la paralización de cirugías programadas por falta de imágenes diagnósticas.
3. **Prioridad 3 - Escenario Riesgo-05 (Severidad 15 - Alto):** Secuestro de Sitios de Formato Cruzado Reflejado en el Portal Web de Resultados de Laboratorio. Registra el índice de probabilidad más elevado debido a que la falta de filtrado en el backend (evidenciada en el archivo `XSS_arrdie.png`) permite la ejecución de código ejecutable arbitrario en el navegador del usuario final mediante interacciones sencillas. El riesgo directo es el robo de credenciales temporales, facilitando la suplantación de pacientes para el acceso ilegítimo a diagnósticos médicos privados.
4. **Prioridad 4 - Escenario Riesgo-02 (Severidad 16 - Alto):** Inyección de Lenguaje de Consulta Estructurado sobre el Sistema de Agendamiento y Reserva de Horas. Compromete de forma directa el flujo financiero y comercial ambulatorio de la clínica. Una alteración de este motor de datos provocaría la superposición de citas médicas y la denegación del servicio, colapsando la atención presencial en los centros de atención.
5. **Prioridad 5 - Escenario Riesgo-06 (Severidad 12 - Medio):** Ataques contra el Sistema de Gestión de Abastecimiento, Farmacia Clínica y Trazabilidad de Medicamentos. El impacto se focaliza en la alteración del control logístico de insumos médicos y fármacos restringidos por la autoridad sanitaria. Aunque su criticidad es evidente para la auditoría interna, se sitúa en el último lugar de prioridad operativa al no comprometer de forma directa e inmediata la vida del paciente o su identidad digital expuesta a redes públicas en el corto plazo.