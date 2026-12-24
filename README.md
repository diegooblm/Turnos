# Mi Turno · Versión independiente

App web estática de horarios, débito de horas y previsión de nómina. No necesita cuenta de OpenAI, servidor propio, API key ni base de datos. El reconocimiento de la cuadrícula se ejecuta en el navegador; el archivo de imagen no se transmite al hosting.

## Publicación gratuita en Vercel

1. Descomprime el ZIP en una carpeta.
2. Crea un repositorio en GitHub. Sube **los archivos de dentro de la carpeta**, con index.html en la raíz.
3. Entra en https://vercel.com/ y crea un proyecto nuevo importando ese repositorio.
4. Si Vercel te pide configuración:
   - Framework Preset: Other.
   - Root Directory: la carpeta que contiene index.html (normalmente la raíz).
   - Build Command: activa Override y déjalo vacío.
   - Output Directory: .
   - No hace falta configurar variables de entorno ni instalar dependencias.
5. Pulsa Deploy. Abre el enlace que genera Vercel y comprueba la aplicación.

El plan Hobby de Vercel es gratuito para proyectos personales y no comerciales, sujeto a sus condiciones y límites vigentes. La aplicación también puede alojarse en otros servicios de hosting estático.

## Primer uso

- Entra en Ajustes e introduce tu nombre, las horas de contrato, el saldo inicial y los importes de tu nómina.
- En Horarios, sube una captura completa y recta del cuadrante. La app muestra las cabeceras de las columnas de tu propia imagen; selecciona la que contiene tu nombre y comprueba el año y los siete días antes de guardar. Recuerda la última columna en ese navegador.
- El calendario distingue trabajo, descanso, días sin registrar y festivos por colores y letras.
- En Gestionar festivos ya están incluidas las 14 fiestas oficiales de Majadahonda de 2027; puedes añadir las de años posteriores.
- El débito suma las semanas completas de viernes a jueves.
- La previsión de nómina calcula los complementos del mes anterior y estima el neto aplicando 6,5 % más el IRPF configurado sobre el bruto.
- Exporta los turnos a un archivo .ics desde Horarios.

## En iPhone

Abre la dirección de la web alojada en Safari; pulsa Compartir > Añadir a pantalla de inicio. La app se abre mediante su icono.

## Datos personales

La aplicación no incorpora nombres de trabajadores, horarios de ejemplo, imágenes originales ni nóminas personales. Cada persona guarda sus propios horarios y ajustes en el almacenamiento local de su navegador. No hay cuentas ni sincronización automática. La información de cada navegador es independiente, incluso cuando todos utilizan la misma dirección web.

Si ya tenías información en una versión alojada en otro dominio, ve a Ajustes > Guardar copia en la versión anterior; después usa Ajustes > Restaurar copia desde la nueva dirección. Conserva una copia periódica: borrar los datos del navegador puede eliminar registros locales.

## Límites

El reconocimiento óptico está adaptado al formato de cuadrante original (columnas de trabajadores y filas mañana/tarde con viernes como primer día); otros formatos o fotografías borrosas pueden requerir corrección o entrada manual. Confirma los resultados siempre. La nómina neta es una estimación, no una liquidación oficial.

Fuentes de los festivos de 2027: BOCM (24/12/2026, BOCM-20261224-1; 14/12/2026, BOCM-20261214-29).

Documentación de despliegue: https://vercel.com/docs/builds/configure-a-build
