# Políticas de prevención y controles de mitigación

## Introducción

Como resultado del análisis de vulnerabilidades efectuado sobre el portal de clientes de Clínica Vista Hermosa, se establecen las siguientes políticas de prevención y controles de mitigación orientados a disminuir la probabilidad de explotación de las vulnerabilidades identificadas y reducir su impacto sobre los activos críticos de información.

Las medidas propuestas consideran la naturaleza del rubro de la salud, donde la confidencialidad de la información clínica, la integridad de los registros médicos y la disponibilidad de los servicios tecnológicos constituyen elementos fundamentales para garantizar la continuidad operacional y el cumplimiento de las obligaciones asociadas a la protección de datos sensibles.

---

# Inyección SQL (SQL Injection)

## Política de prevención

Clínica Vista Hermosa deberá adoptar una política de desarrollo seguro que establezca como requisito obligatorio el uso de consultas parametrizadas (Prepared Statements) o procedimientos almacenados en todas las operaciones que interactúen con bases de datos. Bajo ninguna circunstancia se permitirá la construcción de consultas SQL mediante concatenación directa de datos ingresados por los usuarios.

Adicionalmente, toda información recibida por la aplicación deberá ser sometida a procesos de validación conforme al tipo de dato, longitud, formato y rango esperado antes de ser procesada por el sistema. Estas validaciones deberán implementarse tanto en el lado del cliente como en el servidor, considerando este último como el mecanismo de control principal.

Como parte de la política institucional de desarrollo seguro, el personal responsable del mantenimiento del software deberá recibir capacitación periódica en técnicas de programación segura y prevención de vulnerabilidades de inyección.

## Control de mitigación

En caso de que una vulnerabilidad de Inyección SQL llegue a ser explotada, la organización deberá disponer de controles técnicos que permitan limitar el alcance del incidente y facilitar su detección temprana.

Las cuentas utilizadas por las aplicaciones para acceder a la base de datos deberán operar bajo el principio de mínimo privilegio, restringiendo únicamente a las operaciones indispensables para el funcionamiento del sistema. Asimismo, deberán mantenerse registros de auditoría sobre las consultas ejecutadas, habilitar mecanismos de monitoreo continuo y configurar alertas automáticas frente a patrones de acceso anómalos o intentos reiterados de explotación.

Como medida complementaria, deberá implementarse un Web Application Firewall (WAF) capaz de inspeccionar y bloquear solicitudes que presenten patrones compatibles con ataques de Inyección SQL.

Los controles descritos se encuentran alineados con las recomendaciones establecidas por **OWASP Top 10** para la gestión de riesgos asociados a vulnerabilidades de inyección.

---

# Cross-Site Scripting (XSS)

## Política de prevención

Clínica Vista Hermosa deberá establecer una política de validación y tratamiento seguro de toda la información proporcionada por los usuarios antes de ser incorporada al contenido generado por las aplicaciones web.

Todo dato destinado a visualizarse en el navegador deberá ser correctamente codificado o escapado de acuerdo con el contexto en el cual será presentado, evitando que sea interpretado como código ejecutable. De igual forma, deberá implementarse una política de seguridad de contenidos (Content Security Policy - CSP) que restrinja la ejecución de scripts únicamente a fuentes previamente autorizadas.

El desarrollo de nuevas funcionalidades deberá considerar revisiones de código orientadas específicamente a detectar vulnerabilidades relacionadas con la ejecución de contenido dinámico.

## Control de mitigación

Con el propósito de reducir el impacto de un eventual ataque Cross-Site Scripting, la organización deberá implementar mecanismos de protección complementarios, tales como encabezados HTTP de seguridad, utilización de cookies con los atributos **HttpOnly**, **Secure** y **SameSite**, así como sistemas de monitoreo capaces de identificar intentos de inyección de código malicioso.

Adicionalmente, deberán ejecutarse pruebas periódicas de seguridad sobre las aplicaciones web, incorporando actividades de análisis estático y dinámico que permitan identificar nuevas vulnerabilidades antes de su explotación.

Estas medidas se encuentran alineadas con las recomendaciones publicadas por **OWASP Top 10** para la prevención y mitigación de vulnerabilidades Cross-Site Scripting.

---

# Inyección de comandos (Command Injection)

## Política de prevención

Clínica Vista Hermosa deberá establecer como política de desarrollo que ninguna aplicación ejecute comandos del sistema operativo utilizando información proporcionada directamente por los usuarios.

Cuando exista la necesidad de interactuar con funcionalidades del sistema operativo, deberán utilizarse interfaces o bibliotecas propias del lenguaje de programación, evitando la invocación directa de intérpretes de comandos. En aquellos casos donde la ejecución de comandos resulte estrictamente necesaria, únicamente podrán aceptarse valores previamente definidos mediante listas blancas y sujetos a procesos de validación exhaustivos.

Las aplicaciones deberán ejecutarse utilizando cuentas de servicio con privilegios limitados, evitando el uso de cuentas administrativas durante la operación normal del sistema.

## Control de mitigación

Con el propósito de contener el impacto derivado de una eventual explotación de vulnerabilidades de Inyección de Comandos, la infraestructura tecnológica deberá incorporar mecanismos de monitoreo sobre la ejecución de procesos, registros de auditoría centralizados y procedimientos de análisis continuo de eventos de seguridad.

Asimismo, se deberá aplicar segmentación de red entre los servidores de aplicaciones y los sistemas que almacenan información crítica, limitando el movimiento lateral de un atacante en caso de compromiso del servidor web.

Como medida adicional, deberán implementarse soluciones de protección para servidores, políticas de endurecimiento del sistema operativo y procesos permanentes de actualización de componentes de software.

Los controles propuestos se encuentran alineados con las buenas prácticas definidas por **OWASP Top 10** y los **CIS Controls**, orientadas a reducir el riesgo asociado a la ejecución de comandos no autorizados.