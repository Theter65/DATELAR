# 🛡️ Auditoría Legal y de Buenas Prácticas — DATELAR
**Proyecto:** Web Oficial & Landing Page Corporativa  
**Ubicación:** `C:\Users\TheterAlien\Desktop\Proyectos\DATELAR`  
**Tipo de Aplicación:** Portal Institucional B2B & Showcase Tecnológico (Next.js 15, React 19)

---

## 📋 Diagnóstico de Aplicabilidad (20 Apartados)

| N° | Salvaguarda | Aplica | Prioridad | Justificación Técnica & Legal |
| :- | :--- | :---: | :---: | :--- |
| **1** | **Política de Privacidad** | **SÍ** | 🔴 Alta | Captura de prospectos corporativos y formularios de contacto comercial. |
| **2** | **Términos y Condiciones** | **SÍ** | 🟡 Media | Protección de marca, propiedad intelectual de Datelar Labs y marcas registradas. |
| **3** | Política de Reembolsos | **NO** | ⚪ N/A | No procesa transacciones e-commerce directas en la web; las ventas son por contrato B2B. |
| **4** | **Política de Cookies** | **SÍ** | 🟡 Media | Si se instalan scripts de análisis de tráfico web (Google Analytics / Vercel Analytics). |
| **5** | **Banner Consent Cookies** | **SÍ** | 🟡 Media | Obligatorio si se activan píxeles o rastreadores de marketing de terceros. |
| **6** | **Consentimiento en Formularios**| **SÍ** | 🔴 Alta | Casilla obligatoria `[ ] Acepto la Política de Privacidad` en formularios de cotización de hardware. |
| **7** | **Minimización de Datos** | **SÍ** | 🟢 Preventiva | Solicitar únicamente nombre, empresa y correo corporativo (evitar pedir cédulas/DNI). |
| **8** | **Auditoría SDKs Terceros** | **SÍ** | 🟢 Preventiva | Auditar scripts npm de analítica y librerías externas para evitar fugas de telemetría. |
| **9** | **Eliminar Patrones Oscuros** | **SÍ** | 🟢 Preventiva | Navegación honesta sin falsos popups de urgencia comercial. |
| **10**| Eliminar Cobros Ocultos | **NO** | ⚪ N/A | No hay pasarela de cobro directo ni suscripciones automatizadas en esta landing. |
| **11**| **Eliminar Reseñas Falsas** | **SÍ** | 🔴 Alta | Testimonios de clientes de flotas y hardware deben ser de empresas reales y verificables. |
| **12**| **Afirmaciones Respaldadas** | **SÍ** | 🔴 Alta | No asegurar "100% infalible" en rastreo satelital o apagado remoto; especificar condiciones de cobertura celular/GPS. |
| **13**| **Texto Alternativo (Alt Text)**| **SÍ** | 🟡 Media | Atributo `alt` descriptivo en diagramas de arquitectura IoT y fotos de hardware. |
| **14**| **Corrección de Colores** | **SÍ** | 🟡 Media | Verificar contraste de textos técnicos y paletas de acento (WCAG 2.1 AA ratio > 4.5:1). |
| **15**| **Navegación con Teclado** | **SÍ** | 🟡 Media | Enfoque visible en enlaces del menú de navegación y botón de contacto por WhatsApp. |
| **16**| **Datos Fiscales del Negocio** | **SÍ** | 🔴 Alta | Razón social, RUC/NIF, ciudad de operación y correo corporativo oficial en el footer. |
| **17**| Consentimiento Parental | **NO** | ⚪ N/A | Plataforma de ingeniería y servicios industriales dirigida exclusivamente a empresas y adultos. |
| **18**| **Link de Baja** | **SÍ** | 🟢 Preventiva | Si se envían correos automáticos de confirmación o newsletters informativas. |
| **19**| **Licencia de Imágenes** | **SÍ** | 🔴 Alta | Fotografías de maquinaria, flotas y servidores deben tener licencia comercial o ser autoría propia. |
| **20**| Eliminación de Datos | **NO** | ⚪ N/A | No existe registro de cuentas de usuario en la landing; solo aplica a los leads que soliciten baja de base de datos. |

---

## 🛠️ Plan de Implementación Recomendado (No Aplicado)

1. **Footer Corporativo**: Incluir pie legal con Razón Social, RUC, ciudad y enlace a `/privacidad` y `/terminos`.
2. **Formulario de Contacto**: Añadir casilla de verificación de consentimiento de datos personales antes del botón de envío.
3. **Revisión de Claims de Marketing**: Ajustar frases absolutas en la sección de telemetría (*"monitoreo continuo bajo cobertura de red celular"* en lugar de *"cobertura infinita garantizada"*).
