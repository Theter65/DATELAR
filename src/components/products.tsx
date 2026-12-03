import { APP_LINKS } from "@/config/links";
import { BackgroundSlideshow } from "./background-slideshow";
import {
  MapPin,
  AlertTriangle,
  Wrench,
  Gauge,
  ScanFace,
  Fingerprint,
  QrCode,
  CreditCard,
  Cpu,
  Activity,
  Layers,
} from "lucide-react";

// Imágenes dinámicas para SENTNLDRIVE (buses, camiones de carga, flotas comerciales y telemetría)
const SENTINEL_IMAGES = [
  "/backgrounds/sentnldrive-fleet.jpg",
  "/backgrounds/sentnldrive-fleet-alt.jpg",
  "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1600&q=80", // Camión de carga y logística en autopista (sustituye al Porsche)
  "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1600&q=80",
];

// Imágenes dinámicas para Datelar Access (fiestas, bodas, gimnasios, tiendas y locales)
const ACCESS_IMAGES = [
  "/backgrounds/access-events.jpg",
  "/backgrounds/access-events-alt.jpg",
  "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1600&q=80", // Conciertos y festivales
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80", // Bodas y celebraciones
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=80", // Gimnasios y clubes deportivos
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80", // Tiendas y locales comerciales
];

// Imágenes dinámicas para Hardware & IoT a medida
const HARDWARE_IMAGES = [
  "/backgrounds/hardware-iot.jpg",
  "/backgrounds/hardware-iot-alt.jpg",
  "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1600&q=80", // Automatización industrial
  "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&w=1600&q=80", // Circuitos electrónicos y microcontroladores
  "https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=1600&q=80", // PCB de alta precisión
];

export function Products() {
  return (
    <div className="w-full">
      {/* 1. SENTNLDRIVE (Se desliza hacia la IZQUIERDA) */}
      <section
        id="sentnldrive"
        className="relative isolate flex min-h-0 lg:min-h-[90vh] w-full flex-col justify-center px-4 sm:px-6 md:px-12 py-14 sm:py-24 starlink-border-t overflow-hidden"
      >
        {/* Fondo dinámico deslizándose hacia la izquierda con mayor opacidad/contraste para nitidez de letreros */}
        <BackgroundSlideshow
          images={SENTINEL_IMAGES}
          direction="left"
          speedSeconds={110}
          overlayClassName="bg-gradient-to-b from-white/95 via-white/90 to-white/85 lg:bg-gradient-to-r lg:from-white lg:from-0% lg:via-white lg:via-55% lg:to-white/20 lg:to-100% dark:from-black/95 dark:via-black/90 dark:to-black/80 dark:lg:from-black dark:lg:from-0% dark:lg:via-black/95 dark:lg:via-55% dark:lg:to-black/35 dark:lg:to-100%"
        />

        <div className="grid gap-8 lg:gap-12 lg:grid-cols-12 lg:items-center relative z-10">
          <div className="space-y-5 sm:space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] sm:tracking-[0.25em] text-neutral-500 dark:text-neutral-400 uppercase">
                01 &middot; Telemetría Vehicular
              </span>
              <span className="border border-neutral-300 dark:border-white/20 bg-neutral-100 dark:bg-white/5 px-2 py-0.5 text-[10px] font-mono tracking-wider text-neutral-800 dark:text-white whitespace-nowrap">
                FASE BETA
              </span>
            </div>

            <h2 className="text-3xl font-medium tracking-tight text-neutral-900 dark:text-white sm:text-5xl lg:text-6xl">
              SENTNLDRIVE
            </h2>

            {/* Capacidades reales de SENTNLDRIVE (2x2 compacto en móvil, amplio en escritorio) */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 pt-1 sm:pt-2 max-w-xl">
              <div className="border border-neutral-200 dark:border-white/10 p-3 sm:p-4 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3.5">
                <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-neutral-900 dark:text-white shrink-0" />
                <span className="text-[11px] sm:text-xs font-semibold text-neutral-900 dark:text-white tracking-wide uppercase leading-snug">
                  Monitoreo GPS <span className="hidden sm:inline">en tiempo real</span>
                </span>
              </div>

              <div className="border border-neutral-200 dark:border-white/10 p-3 sm:p-4 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3.5">
                <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-neutral-900 dark:text-white shrink-0" />
                <span className="text-[11px] sm:text-xs font-semibold text-neutral-900 dark:text-white tracking-wide uppercase leading-snug">
                  Eventos de riesgo
                </span>
              </div>

              <div className="border border-neutral-200 dark:border-white/10 p-3 sm:p-4 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3.5">
                <Wrench className="h-4 w-4 sm:h-5 sm:w-5 text-neutral-900 dark:text-white shrink-0" />
                <span className="text-[11px] sm:text-xs font-semibold text-neutral-900 dark:text-white tracking-wide uppercase leading-snug">
                  Gestión de flotas
                </span>
              </div>

              <div className="border border-neutral-200 dark:border-white/10 p-3 sm:p-4 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3.5">
                <Gauge className="h-4 w-4 sm:h-5 sm:w-5 text-neutral-900 dark:text-white shrink-0" />
                <span className="text-[11px] sm:text-xs font-semibold text-neutral-900 dark:text-white tracking-wide uppercase leading-snug">
                  Alertas en ruta
                </span>
              </div>
            </div>

            <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={APP_LINKS.sentnldrive}
                className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center border border-neutral-900 bg-neutral-900 text-white hover:bg-neutral-800 dark:border-white dark:bg-white dark:text-black dark:hover:bg-neutral-200 px-6 sm:px-7 py-3 text-xs font-semibold tracking-[0.18em] transition uppercase"
              >
                INGRESAR A SENTNLDRIVE &rarr;
              </a>
              <a
                href="#contacto"
                className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center border border-neutral-300 dark:border-white/30 bg-white/95 hover:bg-white dark:bg-neutral-950/90 dark:hover:bg-neutral-900 backdrop-blur-sm px-6 sm:px-7 py-3 text-xs font-semibold tracking-[0.18em] text-neutral-900 dark:text-white transition uppercase"
              >
                SOLICITAR ACCESO BETA
              </a>
            </div>
          </div>

          {/* Right: Operational Status Console Compact */}
          <div className="lg:col-span-5">
            <div className="border border-neutral-200 dark:border-white/10 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm p-4 sm:p-6 font-mono text-xs shadow-sm">
              <div className="flex items-center justify-between border-b border-neutral-200 dark:border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-neutral-900 dark:bg-white animate-pulse" />
                  <span className="text-neutral-900 dark:text-white font-semibold tracking-wider">VEHÍCULO MONITOREADO</span>
                </div>
                <span className="text-neutral-600 dark:text-neutral-400 text-[10px] tracking-widest border border-neutral-200 dark:border-white/10 px-2 py-0.5">
                  EN RUTA
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 py-4 border-b border-neutral-200 dark:border-white/10">
                <div>
                  <div className="text-neutral-500 text-[10px] tracking-widest uppercase">VELOCIDAD</div>
                  <div className="text-2xl font-normal text-neutral-900 dark:text-white mt-1">45.0 <span className="text-xs text-neutral-500">KM/H</span></div>
                </div>

                <div>
                  <div className="text-neutral-500 text-[10px] tracking-widest uppercase">EVENTOS DE RIESGO</div>
                  <div className="text-2xl font-normal text-neutral-900 dark:text-white mt-1">0 <span className="text-xs text-neutral-500">NORMAL</span></div>
                </div>
              </div>

              <div className="pt-3 text-neutral-600 dark:text-neutral-400 text-[11px] space-y-1">
                <div>&gt; RASTREO SATELITAL: EN LÍNEA</div>
                <div>&gt; TELEMETRÍA: TRANSMITIENDO POR MQTT</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DATELAR ACCESS (Se desliza hacia la DERECHA) */}
      <section
        id="accesos-qr"
        className="relative isolate flex min-h-0 lg:min-h-[90vh] w-full flex-col justify-center px-4 sm:px-6 md:px-12 py-14 sm:py-24 starlink-border-t overflow-hidden"
      >
        {/* Fondo dinámico deslizándose hacia la derecha con fiestas, bodas, gimnasios y locales */}
        <BackgroundSlideshow
          images={ACCESS_IMAGES}
          direction="right"
          speedSeconds={110}
          overlayClassName="bg-gradient-to-b from-white/95 via-white/90 to-white/85 lg:bg-gradient-to-r lg:from-white lg:from-0% lg:via-white lg:via-55% lg:to-white/20 lg:to-100% dark:from-black/95 dark:via-black/90 dark:to-black/80 dark:lg:from-black dark:lg:from-0% dark:lg:via-black/95 dark:lg:via-55% dark:lg:to-black/35 dark:lg:to-100%"
        />

        <div className="grid gap-8 lg:gap-12 lg:grid-cols-12 lg:items-center relative z-10">
          <div className="space-y-5 sm:space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] sm:tracking-[0.25em] text-neutral-500 dark:text-neutral-400 uppercase">
                02 &middot; Control de Accesos
              </span>
              <span className="border border-neutral-300 dark:border-white/20 bg-neutral-100 dark:bg-white/5 px-2 py-0.5 text-[10px] font-mono tracking-wider text-neutral-800 dark:text-white whitespace-nowrap">
                PRODUCTO DE DATELAR LABS
              </span>
            </div>

            <h2 className="text-3xl font-medium tracking-tight text-neutral-900 dark:text-white sm:text-5xl lg:text-6xl">
              DATELAR ACCESS
            </h2>

            {/* Beneficios directos de Datelar Access (2x2 compacto en móvil, detallado en escritorio) */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 pt-1 sm:pt-2 max-w-xl font-mono text-xs">
              <div className="border border-neutral-200 dark:border-white/10 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm p-3 sm:p-3.5 shadow-sm">
                <div className="text-neutral-900 dark:text-white font-sans text-[11px] sm:text-xs font-semibold sm:mb-0.5 leading-snug">CERO COLAS EN PUERTA</div>
                <div className="hidden sm:block text-neutral-600 dark:text-neutral-400 text-[11px]">Validación inmediata en menos de 1 segundo.</div>
              </div>

              <div className="border border-neutral-200 dark:border-white/10 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm p-3 sm:p-3.5 shadow-sm">
                <div className="text-neutral-900 dark:text-white font-sans text-[11px] sm:text-xs font-semibold sm:mb-0.5 leading-snug">BOLETOS INFALSIFICABLES</div>
                <div className="hidden sm:block text-neutral-600 dark:text-neutral-400 text-[11px]">Códigos únicos con bloqueo anti-reventa.</div>
              </div>

              <div className="border border-neutral-200 dark:border-white/10 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm p-3 sm:p-3.5 shadow-sm">
                <div className="text-neutral-900 dark:text-white font-sans text-[11px] sm:text-xs font-semibold sm:mb-0.5 leading-snug">100% OPERATIVO OFFLINE</div>
                <div className="hidden sm:block text-neutral-600 dark:text-neutral-400 text-[11px]">Funciona sin señal ni conexión a internet.</div>
              </div>

              <div className="border border-neutral-200 dark:border-white/10 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm p-3 sm:p-3.5 shadow-sm">
                <div className="text-neutral-900 dark:text-white font-sans text-[11px] sm:text-xs font-semibold sm:mb-0.5 leading-snug">AFORO EN TIEMPO REAL</div>
                <div className="hidden sm:block text-neutral-600 dark:text-neutral-400 text-[11px]">Conteo exacto de asistentes al instante.</div>
              </div>
            </div>

            <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={APP_LINKS.access}
                className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center border-2 border-neutral-900 bg-neutral-900 text-white hover:bg-neutral-800 dark:border-white dark:bg-white dark:text-black dark:hover:bg-neutral-200 px-6 sm:px-7 py-3 text-xs font-semibold tracking-[0.18em] transition uppercase"
              >
                INGRESAR A DATELAR ACCESS &rarr;
              </a>
              <a
                href="#contacto"
                className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center border border-neutral-300 dark:border-white/30 bg-white/95 hover:bg-white dark:bg-neutral-950/90 dark:hover:bg-neutral-900 backdrop-blur-sm px-6 sm:px-7 py-3 text-xs font-semibold tracking-[0.18em] text-neutral-900 dark:text-white transition uppercase"
              >
                COTIZAR SERVICIO
              </a>
            </div>
          </div>

          {/* Right: Métodos de ingreso (Detección facial, huella digital, QR y tarjeta) */}
          <div className="lg:col-span-5">
            <div className="border border-neutral-200 dark:border-white/10 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm p-4 sm:p-6 space-y-3 sm:space-y-4 shadow-sm">
              <div className="text-[10px] sm:text-[11px] font-mono tracking-widest text-neutral-500 dark:text-neutral-400 uppercase border-b border-neutral-200 dark:border-white/10 pb-2.5 sm:pb-3">
                MÉTODOS DE INGRESO SOPORTADOS
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                <div className="border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-black/60 p-3 sm:p-4 flex flex-col items-center justify-center text-center gap-2">
                  <ScanFace className="h-6 w-6 sm:h-7 sm:w-7 text-neutral-900 dark:text-white" />
                  <span className="text-[11px] sm:text-xs font-medium text-neutral-900 dark:text-white tracking-wider uppercase">
                    Detección Facial
                  </span>
                </div>

                <div className="border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-black/60 p-3 sm:p-4 flex flex-col items-center justify-center text-center gap-2">
                  <Fingerprint className="h-6 w-6 sm:h-7 sm:w-7 text-neutral-900 dark:text-white" />
                  <span className="text-[11px] sm:text-xs font-medium text-neutral-900 dark:text-white tracking-wider uppercase">
                    Huella Digital
                  </span>
                </div>

                <div className="border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-black/60 p-3 sm:p-4 flex flex-col items-center justify-center text-center gap-2">
                  <QrCode className="h-6 w-6 sm:h-7 sm:w-7 text-neutral-900 dark:text-white" />
                  <span className="text-[11px] sm:text-xs font-medium text-neutral-900 dark:text-white tracking-wider uppercase">
                    Código QR
                  </span>
                </div>

                <div className="border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-black/60 p-3 sm:p-4 flex flex-col items-center justify-center text-center gap-2">
                  <CreditCard className="h-6 w-6 sm:h-7 sm:w-7 text-neutral-900 dark:text-white" />
                  <span className="text-[11px] sm:text-xs font-medium text-neutral-900 dark:text-white tracking-wider uppercase">
                    Tarjeta / NFC
                  </span>
                </div>
              </div>

              <div className="text-[9px] sm:text-[10px] font-mono text-neutral-500 text-center pt-1 sm:pt-2">
                FIESTAS &middot; BODAS &middot; GIMNASIOS &middot; TIENDAS &middot; LOCALES
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HARDWARE & IOT (Se desliza hacia la IZQUIERDA) */}
      <section
        id="hardware-iot"
        className="relative isolate flex min-h-0 lg:min-h-[75vh] w-full flex-col justify-center px-4 sm:px-6 md:px-12 py-14 sm:py-24 starlink-border-t overflow-hidden"
      >
        {/* Fondo dinámico deslizándose hacia la izquierda con equipos electrónicos e IoT industrial */}
        <BackgroundSlideshow
          images={HARDWARE_IMAGES}
          direction="left"
          speedSeconds={110}
          overlayClassName="bg-gradient-to-b from-white/95 via-white/90 to-white/85 lg:bg-gradient-to-r lg:from-white lg:from-0% lg:via-white lg:via-55% lg:to-white/20 lg:to-100% dark:from-black/95 dark:via-black/90 dark:to-black/80 dark:lg:from-black dark:lg:from-0% dark:lg:via-black/95 dark:lg:via-55% dark:lg:to-black/35 dark:lg:to-100%"
        />

        <div className="max-w-3xl space-y-3 sm:space-y-4 relative z-10">
          <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] sm:tracking-[0.25em] text-neutral-500 uppercase">
            03 &middot; Dispositivos a Medida
          </span>

          <h2 className="text-3xl font-medium tracking-tight text-neutral-900 dark:text-white sm:text-5xl lg:text-6xl">
            HARDWARE & IOT
          </h2>

          <p className="text-sm text-neutral-600 dark:text-neutral-400 font-normal leading-relaxed">
            Diseño e integración de equipos electrónicos dedicados para la industria.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 pt-6 sm:pt-8 relative z-10">
          <div className="border border-neutral-200 dark:border-white/10 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm p-4 sm:p-5 space-y-1.5 sm:space-y-2 shadow-sm">
            <Cpu className="h-5 w-5 text-neutral-900 dark:text-white" />
            <h3 className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white uppercase tracking-wider">Supervisión Remota</h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Lectura y transmisión de sensores en maquinaria e instalaciones de campo.
            </p>
          </div>

          <div className="border border-neutral-200 dark:border-white/10 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm p-4 sm:p-5 space-y-1.5 sm:space-y-2 shadow-sm">
            <Activity className="h-5 w-5 text-neutral-900 dark:text-white" />
            <h3 className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white uppercase tracking-wider">Alertas Tempranas</h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Detección anticipada de anomalías operativas para prevenir paradas críticas.
            </p>
          </div>

          <div className="border border-neutral-200 dark:border-white/10 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-sm p-4 sm:p-5 space-y-1.5 sm:space-y-2 shadow-sm">
            <Layers className="h-5 w-5 text-neutral-900 dark:text-white" />
            <h3 className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white uppercase tracking-wider">Equipos Autónomos</h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Dispositivos resistentes a ambientes severos con consumo optimizado.
            </p>
          </div>
        </div>

        <div className="pt-6 sm:pt-8 relative z-10">
          <a
            href="#contacto"
            className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center border border-neutral-300 dark:border-white/30 bg-white/95 hover:bg-white dark:bg-neutral-950/90 dark:hover:bg-neutral-900 backdrop-blur-sm px-7 py-3 text-xs font-semibold tracking-[0.18em] text-neutral-900 dark:text-white transition uppercase"
          >
            SOLICITAR EQUIPO A MEDIDA
          </a>
        </div>
      </section>
    </div>
  );
}
