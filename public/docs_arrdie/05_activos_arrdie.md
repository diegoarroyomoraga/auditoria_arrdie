# Identificación, Clasificación y Vinculación de Activos de Información

El éxito operacional y la continuidad asistencial de **Clínica Vista Hermosa** dependen críticamente de la seguridad, integridad y disponibilidad de sus plataformas tecnológicas. Al operar en el rubro de la salud privada, la gestión de la información no solo responde a necesidades operativas y comerciales, sino al estricto cumplimiento normativo de la legislación nacional sobre derechos de los pacientes y la protección de datos sensibles.

A continuación, se presenta el inventario y la clasificación de los activos de información más críticos del entorno institucional. Cada elemento ha sido evaluado bajo los estándares de seguridad de la información y vinculado directamente con los hallazgos técnicos evidenciados en el portal web auditado:

## 1. Sistema de Ficha Clínica Electrónica

* **Descripción y Vinculación con el Rubro:** Este activo constituye el núcleo operativo y clínico de la institución, consolidando de forma digital el historial médico, diagnósticos, alergias, recetas y tratamientos de cada paciente. Su resguardo es de carácter mandatorio; un acceso no autorizado viola directamente el secreto médico, mientras que una alteración de los datos (pérdida de integridad) compromete la vida de las personas al inducir a errores de prescripción en hospitalizaciones o pabellones quirúrgicos.

* **Clasificación de Seguridad:**
    * **Confidencialidad:** Crítica (Alta)
    * **Integridad:** Crítica (Alta)
    * **Disponibilidad:** Crítica (Alta)

* **Asociación de Riesgo y Vulnerabilidad:** **Inyección SQL**. Al estar interconectada indirectamente con las solicitudes de datos del portal web, un atacante que logre eludir los mecanismos de autenticación mediante el payload `' OR '1'='1` (como se detalla en el archivo `sqli_arrdie.png`) podría escalar privilegios hacia las bases de datos relacionales, comprometiendo la confidencialidad de los expedientes médicos.

## 2. Base de Datos del Sistema de Agendamiento y Reserva de Horas

* **Descripción y Vinculación con el Rubro:** Plataforma orientada al cliente web que gestiona de manera centralizada la disponibilidad de los especialistas, las citas médicas y los cupos de atención ambulatoria de la clínica. La degradación de este activo impacta de forma inmediata en los ingresos financieros de la institución y genera un colapso reputacional en los canales de atención al público. La integridad y disponibilidad son fundamentales para evitar la duplicidad de reservas y asegurar la fluidez de la agenda médica diaria.

* **Clasificación de Seguridad:**
    * **Confidencialidad:** Media
    * **Integridad:** Alta
    * **Disponibilidad:** Alta

* **Asociación de Riesgo y Vulnerabilidad:** **Inyección SQL**. El formulario de búsqueda de especialistas o fechas en el portal web interactúa de forma directa con este motor de datos. Una explotación de SQLi permitiría a un tercero malintencionado manipular las consultas en el backend para alterar o borrar la agenda de un bloque completo, paralizando la atención de consultas médicas programadas.

## 3. Core Financiero, Sistema de Recaudación y Convenios

* **Descripción y Vinculación con el Rubro:** Infraestructura transaccional encargada de procesar los pagos de las prestaciones de salud, emitir boletas, facturas y, crucialmente, conectarse con los validadores externos para aplicar bonos y coberturas de previsión de salud en tiempo real. Una vulnerabilidad en este componente permitiría fraudes financieros mediante la alteración de precios, o la fuga de información financiera de los clientes. Su disponibilidad previene la paralización de las cajas de recaudación y asegura los flujos de caja de la empresa.

* **Clasificación de Seguridad:**
    * **Confidencialidad:** Alta
    * **Integridad:** Crítica (Alta)
    * **Disponibilidad:** Alta

* **Asociación de Riesgo y Vulnerabilidad:** **Inyección de Comandos / SQLi**. Si el portal de pagos de la clínica procesa las validaciones de bonos ejecutando scripts de sistema o consultas directas sin la debida sanitización de caracteres especiales, un atacante podría concatenar directivas para comprometer el servidor financiero que conecta con las Isapres y Fonasa, alterando los montos de copago cobrados a los pacientes.

## 4. Sistema PACS y Servidor de Almacenamiento de Imágenes Médicas

* **Descripción y Vinculación con el Rubro:** Repositorio digital de alta capacidad dedicado al almacenamiento, distribución y visualización de exámenes imagenológicos como radiografías, resonancias magnéticas y tomografías. Los médicos y especialistas dependen por completo de la fidelidad de este sistema para emitir diagnósticos certeros. Una pérdida de disponibilidad o una alteración lógica de los archivos detiene los comités oncológicos y las planificaciones preoperatorias de urgencia.

* **Clasificación de Seguridad:**
    * **Confidencialidad:** Alta
    * **Integridad:** Crítica (Alta)
    * **Disponibilidad:** Alta

* **Asociación de Riesgo y Vulnerabilidad:** **Inyección de Comandos**. Si el backend del portal de la clínica utiliza utilidades nativas del sistema operativo para procesar o comprimir las solicitudes de imágenes (archivos DICOM) hechas por los usuarios, la falta de validación de entradas expuesta en el laboratorio (referenciado en el archivo `comandos_arrdie.png`) permitiría la ejecución remota de comandos como `; cat /etc/passwd`. El riesgo latente es la toma de control del servidor, abriendo la puerta al cifrado malicioso (Ransomware) de todo el repositorio histórico de exámenes.

## 5. API y Portal Web de Resultados de Exámenes de Laboratorio

* **Descripción y Vinculación con el Rubro:** Interfaz y servicio expuesto a redes públicas que permite a los pacientes y a médicos externos consultar de forma remota los análisis de sangre, biopsias y muestras clínicas desde internet. Al ser la cara visible de la clínica en la red, su exposición a ataques es elevada. La confidencialidad y la integridad de las respuestas de la API deben ser infalibles para evitar la exposición masiva de patologías sensibles o la entrega de resultados alterados al usuario.

* **Clasificación de Seguridad:**
    * **Confidencialidad:** Crítica (Alta)
    * **Integridad:** Crítica (Alta)
    * **Disponibilidad:** Media

* **Asociación de Riesgo y Vulnerabilidad:** **XSS Reflejado (Cross-Site Scripting)**. Debido a que el portal web requiere la interacción constante de pacientes autenticados, la falta de filtrado en los campos de entrada (como la inserción del payload `<script>alert('XSS')</script>` evidenciada en el archivo `XSS_arrdie.png`) permitiría a un atacante inyectar scripts maliciosos. Esto pone en riesgo directo las identidades de los usuarios, posibilitando el robo de cookies de sesión activa para suplantar a los pacientes y acceder ilegítimamente a sus resultados médicos confidenciales.

## 6. Sistema de Gestión de Abastecimiento, Farmacia Clínica y Trazabilidad de Medicamentos

* **Descripción y Vinculación con el Rubro:** Software especializado encargado del control de inventario, stock crítico y dispensación automatizada de fármacos, insumos quirúrgicos y narcóticos controlados dentro de los recintos de la clínica. La falta de integridad o disponibilidad en este sistema puede provocar desabastecimiento severo en cirugías programadas o errores en la trazabilidad de sustancias restringidas por la autoridad sanitaria, garantizando que cada fármaco corresponda exactamente al lote y dosis requeridos en bodega.

* **Clasificación de Seguridad:**
    * **Confidencialidad:** Media
    * **Integridad:** Alta
    * **Disponibilidad:** Alta

* **Asociación de Riesgo y Vulnerabilidad:** **Inyección de Comandos / SQLi**. Si los paneles internos de control de stock interactúan con peticiones web mal sanitizadas, una inyección permitiría alterar los registros de inventario de medicamentos restringidos o bloquear las alertas de reabastecimiento crítico para pabellón, imitando los fallos de inyección de código y comandos identificados en las pruebas técnicas de los archivos de evidencias (`sqli_arrdie.png` y `comandos_arrdie.png`).