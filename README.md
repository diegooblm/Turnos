# Mi Turno · Versión independiente

App web estática de horarios, débito de horas, previsión de nómina según convenio y archivo personal de nóminas. No necesita cuenta de OpenAI, servidor propio, API key ni base de datos remota. El reconocimiento de la cuadrícula se ejecuta en el navegador; el archivo de imagen no se transmite al hosting.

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

- Entra en Ajustes e introduce tu nombre, las horas de contrato, el saldo inicial, las horas semanales de referencia para jornada completa (36 h 40 min por defecto (36,67 h en el campo), editable), categoría, tipo de pagas extra e IRPF. Se calculan las tarifas de convenio automáticamente, o puedes elegir el modo manual.
- En Horarios, sube una captura completa y recta del cuadrante. La app muestra las cabeceras de las columnas de tu propia imagen; selecciona la que contiene tu nombre y comprueba el año y los siete días antes de guardar. Recuerda la última columna en ese navegador.
- El calendario distingue trabajo, descanso, días sin registrar y festivos por colores y letras.
- En Gestionar festivos ya están incluidas las 14 fiestas oficiales de Majadahonda de 2027; puedes añadir las de años posteriores.
- El débito suma las semanas completas de viernes a jueves.
- La previsión de nómina calcula los complementos del mes anterior y estima el neto aplicando 6,5 % (editable) más el IRPF configurado sobre el bruto.
- En Archivo, añade las nóminas en PDF o imagen, asigna un mes de cobro, consúltalas, descárgalas y exporta una copia de seguridad independiente.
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

## Actualización desde Mi Turno anterior

Antes de actualizar, exporta la copia de turnos desde Ajustes. Sustituye todos los archivos del repositorio de GitHub por los de este ZIP en la misma ubicación. Vercel volverá a desplegar automáticamente. Si no cambia el dominio, el almacenamiento local anterior se conserva: los usuarios con importes manuales guardados mantienen el modo manual hasta elegir Convenio. Los nuevos usuarios empiezan en modo Convenio con Taquillero/a o dependiente/a (Grupo II, Nivel 1), referencia inicial editable de 36 h 40 min y complementos de quebranto y festivo proporcionales a jornada; se mantienen las categorías restantes, incluidas las de supervisión, gestión y categorías a extinguir. La referencia anterior de 33,85 h se actualiza automáticamente a 36 h 40 min; otras referencias personalizadas se mantienen. Si cambias de dominio, importa la copia de ajustes/turnos y, separadamente, la copia del archivo de nóminas.

## Cálculo del convenio de cines de la Comunidad de Madrid 2026–2028

Fuente: BOCM núm. 205, de 28 de agosto de 2026, BOCM-20260828-7, artículos 20, 22, 38, 39 y 43 y anexos salariales (págs. 53–58). Se incluyen las categorías actuales y las antiguas categorías a extinguir, con las tarifas de cada año. El límite es 1.760 h anuales: el documento no fija una equivalencia semanal universal. En este centro, 20 horas semanales corresponden al 54,545 % de la jornada. Por tanto, la referencia se establece en 36 horas y 40 minutos semanales (110/3 horas, mostradas como 36,67 en Ajustes), y el cálculo utiliza la fracción exacta. Se puede ajustar la referencia según el contrato o el porcentaje de jornada que conste en la nómina. No se presume que esta equivalencia sea universal para todos los centros.

- Salario base mensual: tabla del año de cobro × porcentaje de jornada.
- Pagas extra: dos completas (julio y diciembre) y dos medias (marzo y octubre). Se pueden prorratear todas, cobrarlas por separado o escoger individualmente cuáles prorratear. Incluyen base y antigüedad reconocida. La previsión supone un mes completo y derecho íntegro a las pagas.
- Quebranto: cuantía anual del art. 43 repartida en 12 meses. Por defecto, proporcional a jornada y aplicable al grupo de taquilla/dependientes; puede configurarse completo o desactivarse individualmente.
- Festivo trabajado: tarifa 175 % de la tabla (por turno o día, configurable). Por defecto, se ajusta al porcentaje de jornada; puede aplicarse completa si así se paga en el centro. Los festivos compensados con descanso deben descontarse de las cantidades. Los festivos coincidentes con descanso semanal pueden añadirse manualmente.
- Nocturnidad: tarifa por hora de la tabla y franja configurada 22:00–06:00. Matinales: tarifa de sesión y, si exceden 2 h 15 min, estimación de las horas adicionales sobre las primeras 2 h; posible plus de almuerzo si se prolongan después de las 14:00. Solo marca matinales especiales fuera de la jornada habitual. Puedes corregir los importes y cantidades si el cómputo efectivo difiere.
- Complementos de actividad: se aplican las tarifas del año del mes trabajado, aunque se cobren en enero del siguiente año. Fuera de 2026–2028 se requiere modo manual.
- La previsión utiliza la configuración contractual actual para todos los meses. No calcula atrasos, pagas proporcionales por incorporación, bajas, cabina, quinquenios adquiridos u otros conceptos especiales. El 6,5 % es una aproximación editable; las cotizaciones reales pueden tener bases distintas al bruto pagado (especialmente con pagas no prorrateadas).

## Archivo privado

Las nóminas se almacenan en IndexedDB, localmente, separadas de los horarios. Acepta PDF/JPEG/PNG/WebP/HEIC/HEIF/GIF de hasta 20 MB cada uno. La vista previa puede depender del navegador; la opción Abrir/Descargar conserva el archivo original. Exporta una copia de seguridad del archivo desde esta pestaña; no se incluye en la copia general de Ajustes. Las copias contienen documentos sin cifrar: mantenlas privadas. La eliminación de datos del sitio o el cambio de dominio/dispositivo puede causar pérdida de información. No hay sincronización automática ni datos de empleados incorporados al ZIP.


### Actualización segura de una instalación existente

1. En la web antigua, abre Ajustes → Guardar copia. Guarda el JSON privado en Archivos.
2. Si tienes nóminas guardadas, abre Archivo → Exportar archivo y conserva ese segundo JSON privado. No subas ninguno de estos JSON a GitHub.
3. En el repositorio de GitHub que ya está conectado a Vercel, sustituye los archivos por los del ZIP descomprimido en la misma ubicación. Conserva el repositorio, la rama de producción y el proyecto de Vercel; no crees uno nuevo. Haz el commit en la rama de producción (normalmente main).
4. Espera a que el despliegue de producción aparezca como Ready en Vercel. Abre la misma dirección de producción de siempre, en el mismo navegador o desde el mismo icono del iPhone. No uses la URL de una vista previa.
5. Comprueba horarios, débito, nóminas y Ajustes. En modo Convenio, un contrato de 20 horas mostrará 54,545 % aproximadamente. Si aún ves los cambios antiguos, vuelve a cargar la página; no borres los datos del navegador.
6. Si no aparecen los datos, comprueba primero que la dirección y el navegador sean los mismos. Solo si faltan, restaura la copia de horarios/ajustes y, en Archivo, importa la copia separada de nóminas. Restaurar los ajustes reemplaza los datos actuales.

La actualización mantiene el identificador de almacenamiento local miturno-v1 y la base de datos de documentos miturno-paydocs-v1. Como no hay sincronización, conserva las copias de cada navegador, perfil o dispositivo que utilices.


### Recuperar una copia de una versión antigua

La restauración permite elegir **Mantener la configuración actual**, **Usar el convenio actualizado** o **Restaurar también los ajustes de la copia**. Selecciona la primera opción si ya has configurado el nuevo cálculo; selecciona la segunda si tu aplicación quedó en modo manual. Las dos opciones recuperan el perfil, las horas de contrato, el saldo inicial, los horarios y los festivos sin importar los antiguos importes salariales. El IRPF y los ajustes de nómina actuales se mantienen; revisa esos valores si fuese la primera vez que configuras la app. Por defecto también se conservan los turnos y festivos existentes, y ante una coincidencia prevalece el registro local. Puedes desmarcarlo para sustituir los registros (se pedirá confirmación).
Los ajustes manuales de cantidades mensuales que estaban en una unidad incompatible (por ejemplo, horas frente a turnos) se recalculan a partir de los horarios. El archivo de documentos de nómina no se altera.


## Vacaciones y asuntos propios

En Horarios, edita cualquier día y selecciona su tipo: Trabajo, Libre, Vacaciones o Asuntos propios. Para registrar varios días naturales seguidos, pulsa Registrar ausencia en la semana; se pide confirmación si se sustituyen fechas ya guardadas. Se conserva el contrato de cada semana. El importador intenta reconocer el texto VAC en las imágenes; revisa siempre los tipos de día y las fechas. Asuntos propios se pueden seleccionar durante la revisión y se introducen las horas y minutos previstos de ese turno.

- Vacaciones: según el cuadrante facilitado, cada día natural acredita 1/7 de las horas de contrato semanal. Se redondea una vez al minuto para el conjunto de días de vacaciones de la semana. Ejemplo: contrato 20 h, 1 día VAC y 17 h 30 min de trabajo = 17 h 30 min + 2 h 51 min - 20 h = +21 min. Siete días VAC = 20 h de crédito y saldo cero.
- Asuntos propios: acredita las horas previstas introducidas por el usuario, como si hubiese asistido al turno.
- El débito diferencia las horas efectivamente trabajadas de las acreditadas. Las vacaciones y asuntos propios no generan complementos de trabajo efectivo, como nocturnidad, festivo trabajado y matinal. Las ausencias se exportan como eventos de día completo al calendario.
- La fórmula de vacaciones es la inferida del ejemplo, no una confirmación general de todas las reglas de la empresa. Se mantiene la regla de sumar solamente semanas completas (viernes a jueves). El reconocimiento de enfermedad o baja avisa para su revisión, pero no se aplica una fórmula de baja no confirmada.
- Los datos antiguos siguen funcionando; un día con turnos se considera Trabajo y un día sin turnos, Libre. Las ausencias nuevas quedan en la misma copia de seguridad de horarios y están separadas de las nóminas PDF.
