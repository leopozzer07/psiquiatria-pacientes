/* Contenido para pacientes y familiares. Lenguaje claro, basado en DSM-5-TR (APA, 2022). */
window.TRAT_NOTA = '<div class="callout info"><div class="ct">Importante sobre el tratamiento</div>Lo que se describe acá es orientativo. El tratamiento de cada persona lo indica su psiquiatra según el diagnóstico, la gravedad, otros problemas de salud, la medicación que ya toma, embarazo o lactancia, preferencias y experiencias previas. <b>No empieces, cambies ni suspendas medicación por tu cuenta.</b></div>';

window.PAC_TRASTORNOS = [
{
 id:'depresion', nombre:'Depresión', sub:'Trastorno depresivo mayor', resumen:'Mucho más que estar triste: afecta el ánimo, el cuerpo, el sueño y las ganas de hacer cosas.',
 secciones:[
 {t:'¿Qué es?', h:`<p>La depresión es una enfermedad frecuente y tratable. No es debilidad ni falta de voluntad. Se produce por una combinación de factores biológicos (genética, funcionamiento cerebral), psicológicos y sociales (pérdidas, estrés, soledad).</p><p>Se habla de depresión cuando durante <b>al menos dos semanas</b>, casi todos los días, hay tristeza o vacío y/o pérdida del interés o del placer en las cosas, junto con otros síntomas que interfieren con la vida diaria.</p>`},
 {t:'Cómo se puede manifestar', h:`<ul><li>Tristeza, vacío, irritabilidad o ganas de llorar.</li><li>No disfrutar lo que antes gustaba.</li><li>Dormir mucho más o mucho menos.</li><li>Cambios en el apetito o el peso.</li><li>Cansancio, falta de energía, sensación de lentitud.</li><li>Dificultad para concentrarse o decidir.</li><li>Culpa excesiva o sentirse sin valor.</li><li>Pensamientos de muerte o de no querer vivir.</li></ul>`},
 {t:'Mitos y verdades', h:`<p><b>"Es cuestión de ponerle ganas."</b> Falso. La depresión cambia cómo funciona el cerebro; la fuerza de voluntad sola no alcanza.</p><p><b>"Los antidepresivos generan adicción."</b> Falso. No producen adicción, aunque no deben suspenderse de golpe porque pueden dar síntomas de discontinuación.</p><p><b>"Si hablo de suicidio le doy la idea."</b> Falso. Preguntar con respeto alivia y abre la puerta a pedir ayuda.</p>`},
 {t:'¿Cómo se trata?', h:`<p>Según la intensidad, puede incluir <b>psicoterapia</b> (por ejemplo terapia cognitivo conductual, interpersonal o de activación conductual), <b>medicación antidepresiva</b>, o ambas. Los antidepresivos suelen tardar <b>2 a 6 semanas</b> en mostrar beneficio, y en general se mantienen varios meses después de sentirse bien para evitar recaídas. En casos graves o que no responden existen otras opciones (estimulación magnética transcraneal, terapia electroconvulsiva, entre otras).</p>{{NOTA}}`},
 {t:'Qué podés hacer vos', h:`<ul><li>Sostener horarios regulares de sueño y comidas.</li><li>Moverte un poco cada día: caminar 20-30 minutos ayuda.</li><li>Planificar actividades pequeñas y posibles, aunque no tengas ganas ("primero la acción, después las ganas").</li><li>Evitar el alcohol y otras sustancias.</li><li>Contarle a alguien de confianza cómo estás.</li></ul>`},
 {t:'Consultá con urgencia si…', h:`<ul><li>Aparecen pensamientos de quitarte la vida, un plan o intención.</li><li>Dejás de comer o tomar líquidos.</li><li>Escuchás voces o tenés ideas muy extrañas.</li></ul><a class="btn danger block" href="#/sos">Ver ayuda urgente</a>`}
 ]},
{
 id:'bipolar', nombre:'Trastorno bipolar', sub:'Tipo I y tipo II', resumen:'Episodios de ánimo muy elevado o irritable (manía o hipomanía) que alternan con depresión.',
 secciones:[
 {t:'¿Qué es?', h:`<p>Es una enfermedad del estado de ánimo en la que aparecen <b>episodios</b> bien diferenciados: períodos de euforia, energía o irritabilidad excesivas (<b>manía</b> o su forma más leve, <b>hipomanía</b>) y períodos de <b>depresión</b>. Entre episodios muchas personas están bien. Tiene un componente genético importante.</p><p>En el <b>tipo I</b> hubo al menos un episodio de manía. En el <b>tipo II</b> hubo hipomanías y depresiones, pero nunca una manía completa.</p>`},
 {t:'Cómo se reconoce una manía o hipomanía', h:`<ul><li>Necesitar dormir muy poco sin sentirse cansado.</li><li>Hablar mucho y muy rápido; ideas que se aceleran.</li><li>Sentirse superior, con poderes o planes grandiosos.</li><li>Gastos excesivos, decisiones impulsivas o riesgosas.</li><li>Irritabilidad, discusiones, menos filtro social.</li></ul><p>La persona muchas veces <b>no percibe</b> que está cambiada; suelen notarlo antes la familia o los amigos.</p>`},
 {t:'¿Cómo se trata?', h:`<p>El pilar son los <b>estabilizadores del ánimo</b> (por ejemplo litio o algunos anticonvulsivantes) y/o <b>antipsicóticos</b> de nueva generación, que se usan tanto para los episodios como para prevenir recaídas. Suele requerir tratamiento prolongado. La <b>psicoeducación</b>, la terapia y el cuidado de los ritmos de sueño son fundamentales. Algunos fármacos requieren análisis de sangre periódicos.</p><p>Los antidepresivos solos pueden desencadenar manía en algunas personas, por eso su uso lo decide el psiquiatra.</p>{{NOTA}}`},
 {t:'Qué podés hacer vos', h:`<ul><li><b>Proteger el sueño</b>: dormir poco puede disparar un episodio.</li><li>Llevar un registro de ánimo y sueño.</li><li>Identificar tus "señales tempranas" junto con tu familia y tu equipo.</li><li>Evitar alcohol, cannabis y estimulantes.</li><li>No suspender la medicación aunque te sientas bien.</li></ul>`},
 {t:'Consultá con urgencia si…', h:`<ul><li>Varias noches casi sin dormir con euforia o irritabilidad.</li><li>Conductas de riesgo, agresividad o ideas muy fuera de lo habitual.</li><li>Depresión con ideas de muerte.</li><li>Si tomás litio: vómitos, diarrea, temblor intenso, torpeza o confusión (puede ser intoxicación).</li></ul><a class="btn danger block" href="#/sos">Ver ayuda urgente</a>`}
 ]},
{
 id:'ansiedad', nombre:'Ansiedad generalizada', sub:'Trastorno de ansiedad generalizada', resumen:'Preocupación excesiva y difícil de controlar sobre muchas cosas, la mayor parte de los días.',
 secciones:[
 {t:'¿Qué es?', h:`<p>Todos sentimos ansiedad: es una alarma natural que nos prepara frente a un peligro. En el trastorno de ansiedad generalizada esa alarma queda "encendida": hay <b>preocupación excesiva</b> por temas cotidianos (trabajo, salud, familia, dinero) durante <b>meses</b>, difícil de controlar y que genera malestar.</p>`},
 {t:'Cómo se puede manifestar', h:`<ul><li>Inquietud, sentirse "con los nervios de punta".</li><li>Cansancio fácil.</li><li>Dificultad para concentrarse o mente en blanco.</li><li>Irritabilidad.</li><li>Tensión muscular, contracturas, dolores.</li><li>Problemas para dormir.</li></ul>`},
 {t:'¿Cómo se trata?', h:`<p>La <b>terapia cognitivo conductual</b> es muy eficaz. Cuando hace falta medicación, se usan sobre todo <b>antidepresivos</b> (que también funcionan para la ansiedad) y algunos otros fármacos. Las <b>benzodiacepinas</b> (por ejemplo clonazepam o alprazolam) pueden aliviar rápido, pero generan tolerancia y dependencia, por eso se indican por períodos cortos y con control médico.</p>{{NOTA}}`},
 {t:'Qué podés hacer vos', h:`<ul><li>Practicar respiración lenta y relajación todos los días, no solo en la crisis (ver <a href="#/p/calma">Calmarte ahora</a>).</li><li>Actividad física regular.</li><li>Reducir cafeína, energizantes y alcohol.</li><li>Reservar un "rato de preocupación" acotado y anotar lo que te preocupa.</li><li>Limitar el consumo de noticias y redes antes de dormir.</li></ul>`}
 ]},
{
 id:'panico', nombre:'Ataques de pánico', sub:'Trastorno de pánico', resumen:'Crisis repentinas de miedo intenso con síntomas físicos muy fuertes que llegan al máximo en minutos.',
 secciones:[
 {t:'¿Qué es un ataque de pánico?', h:`<p>Es una oleada súbita de miedo o malestar intenso que alcanza su pico en pocos minutos, con síntomas como palpitaciones, falta de aire, opresión en el pecho, mareo, temblor, sudor, hormigueos, sensación de irrealidad o miedo a morir o "volverse loco".</p><p>Se habla de <b>trastorno de pánico</b> cuando los ataques se repiten de manera inesperada y la persona queda con miedo a que vuelvan o cambia su vida para evitarlos.</p>`},
 {t:'Lo más importante para saber', h:`<div class="callout ok"><div class="ct">Un ataque de pánico no es peligroso</div>Es muy intenso y asusta mucho, pero no produce un infarto, no te hace perder el control ni "volverte loco". Suele pasar en 10 a 30 minutos.</div><div class="callout warn"><div class="ct">Pero ojo</div>Si es la <b>primera vez</b> que tenés dolor de pecho, falta de aire o palpitaciones, o si los síntomas son distintos a los habituales, <b>consultá a una guardia</b> para descartar causas médicas (cardíacas, respiratorias, tiroideas, entre otras).</div>`},
 {t:'¿Cómo se trata?', h:`<p>La <b>terapia cognitivo conductual</b> (con exposición gradual a las sensaciones y situaciones temidas) es el tratamiento de mayor evidencia. También se usan <b>antidepresivos</b>, que se inician en dosis bajas. Las benzodiacepinas no son el tratamiento de fondo.</p>{{NOTA}}`},
 {t:'Durante el ataque', h:`<a class="btn primary block" href="#/p/calma/panico">Abrir guía para ataque de pánico</a>`}
 ]},
{
 id:'toc', nombre:'TOC', sub:'Trastorno obsesivo compulsivo', resumen:'Pensamientos intrusivos que generan angustia y rituales repetitivos para calmarla.',
 secciones:[
 {t:'¿Qué es?', h:`<p>Las <b>obsesiones</b> son pensamientos, imágenes o impulsos que aparecen sin querer, se viven como molestos y generan angustia (por ejemplo miedo a contaminarse, a hacer daño, a que algo no esté "bien"). Las <b>compulsiones</b> son conductas o actos mentales repetitivos (lavarse, chequear, ordenar, contar, rezar) que la persona siente que tiene que hacer para calmar esa angustia.</p><p>No es "ser ordenado": en el TOC esto lleva mucho tiempo (a veces más de una hora por día) o causa sufrimiento importante.</p>`},
 {t:'¿Cómo se trata?', h:`<p>El tratamiento psicológico de elección es la <b>terapia cognitivo conductual con exposición y prevención de respuesta</b>: aprender, de a poco, a enfrentar el miedo sin hacer el ritual. La medicación más usada son los <b>antidepresivos ISRS</b>, que en el TOC suelen requerir dosis más altas y más tiempo (8 a 12 semanas) para ver efecto.</p>{{NOTA}}`},
 {t:'Qué podés hacer vos', h:`<ul><li>Entender que el pensamiento intrusivo <b>no te define</b> ni significa que vas a actuarlo.</li><li>Pedirle a la familia que no participe de los rituales ni dé reaseguros repetidos (con acompañamiento del terapeuta).</li><li>Tener paciencia: la mejoría es gradual.</li></ul>`}
 ]},
{
 id:'tept', nombre:'Estrés postraumático', sub:'TEPT', resumen:'Después de un hecho traumático, recuerdos que invaden, evitación y estado de alerta permanente.',
 secciones:[
 {t:'¿Qué es?', h:`<p>Puede aparecer después de vivir o presenciar situaciones de amenaza grave: accidentes, violencia, abuso, catástrofes, muerte inesperada de alguien cercano. Muchas personas tienen síntomas las primeras semanas y mejoran solas; cuando duran <b>más de un mes</b> y afectan la vida, se habla de TEPT.</p>`},
 {t:'Cómo se puede manifestar', h:`<ul><li>Recuerdos involuntarios, pesadillas, sensación de revivir el hecho (flashbacks).</li><li>Evitar lugares, personas o conversaciones que lo recuerden.</li><li>Culpa, vergüenza, miedo, desconexión de los demás.</li><li>Estar siempre en alerta, sobresaltarse fácil, irritabilidad, insomnio.</li></ul>`},
 {t:'¿Cómo se trata?', h:`<p>Las <b>psicoterapias centradas en el trauma</b> (terapia de procesamiento cognitivo, exposición prolongada, EMDR) son el tratamiento de primera elección. Algunos <b>antidepresivos</b> también tienen eficacia. Las benzodiacepinas no se recomiendan para el TEPT.</p>{{NOTA}}`},
 {t:'Qué podés hacer vos', h:`<ul><li>Recordar que tus reacciones son una respuesta comprensible a algo anormal.</li><li>Usar técnicas de anclaje al presente (ver <a href="#/p/calma/anclaje">5-4-3-2-1</a>).</li><li>Evitar el alcohol para "dormir mejor": empeora el cuadro.</li><li>Buscar apoyo en personas de confianza.</li></ul>`}
 ]},
{
 id:'esquizofrenia', nombre:'Esquizofrenia y psicosis', sub:'Espectro de la esquizofrenia', resumen:'Alteraciones en la percepción y el pensamiento, como escuchar voces o tener creencias que no se ajustan a la realidad.',
 secciones:[
 {t:'¿Qué es la psicosis?', h:`<p>La psicosis es un estado en el que se altera el contacto con la realidad. Puede incluir <b>alucinaciones</b> (escuchar voces, ver cosas que otros no ven), <b>delirios</b> (creencias firmes que no se corresponden con la realidad, como sentirse perseguido o vigilado) y <b>desorganización</b> del pensamiento o la conducta.</p><p>La <b>esquizofrenia</b> es una de las enfermedades que pueden causar psicosis. Además pueden aparecer síntomas "negativos": menos motivación, aislamiento, menos expresión emocional. No es "doble personalidad".</p>`},
 {t:'Mitos y verdades', h:`<p><b>"Las personas con esquizofrenia son peligrosas."</b> Falso: tienen más probabilidad de ser víctimas que agresores.</p><p><b>"No se pueden recuperar."</b> Falso: con tratamiento temprano y sostenido muchas personas estudian, trabajan y tienen vínculos.</p><p>El consumo de <b>cannabis</b>, sobre todo en la adolescencia y en variedades potentes, aumenta el riesgo de psicosis.</p>`},
 {t:'¿Cómo se trata?', h:`<p>Con <b>medicación antipsicótica</b> (oral o inyectable de larga duración), <b>psicoeducación</b>, terapia, acompañamiento a la familia y apoyo para estudiar o trabajar. Intervenir rápido en el primer episodio mejora el pronóstico. Algunos antipsicóticos requieren controles de peso, glucemia y análisis.</p>{{NOTA}}`},
 {t:'Para la familia', h:`<ul><li>No discutas el contenido de un delirio; validá la emoción ("entiendo que esto te asusta").</li><li>Mantené un ambiente tranquilo y una comunicación simple.</li><li>Prestá atención a señales de recaída: insomnio, aislamiento, desconfianza, abandono de la medicación.</li></ul>`},
 {t:'Consultá con urgencia si…', h:`<ul><li>Voces que ordenan hacerse daño o dañar a otros.</li><li>Agitación, agresividad o conductas peligrosas.</li><li>Deja de comer, beber o cuidarse.</li><li>Fiebre alta con rigidez muscular o confusión al tomar antipsicóticos.</li></ul><a class="btn danger block" href="#/sos">Ver ayuda urgente</a>`}
 ]},
{
 id:'tdah', nombre:'TDAH en adultos', sub:'Déficit de atención e hiperactividad', resumen:'Dificultades persistentes de atención, organización e impulsividad que vienen desde la infancia.',
 secciones:[
 {t:'¿Qué es?', h:`<p>Es una condición del neurodesarrollo que <b>empieza en la infancia</b> (antes de los 12 años) y en muchas personas continúa en la adultez. En adultos la hiperactividad suele verse como inquietud interna; predominan la distracción, la desorganización, olvidos, postergación e impulsividad.</p><p>No es falta de inteligencia ni de voluntad. El diagnóstico lo hace un profesional con una evaluación cuidadosa, porque la ansiedad, la depresión, el mal descanso o el consumo de sustancias pueden dar síntomas parecidos.</p>`},
 {t:'¿Cómo se trata?', h:`<p>Combinando <b>psicoeducación</b>, estrategias de organización, terapia cognitivo conductual y, cuando corresponde, <b>medicación</b> (estimulantes como metilfenidato o lisdexanfetamina, u otras opciones). Antes de indicar estimulantes se evalúan presión arterial, frecuencia cardíaca y antecedentes cardíacos.</p>{{NOTA}}`},
 {t:'Qué podés hacer vos', h:`<ul><li>Usar agenda, alarmas y listas; dividir tareas grandes en pasos chicos.</li><li>Un lugar fijo para llaves, documentos y billetera.</li><li>Dormir bien y hacer ejercicio mejoran la atención.</li><li>No compartir tu medicación con nadie.</li></ul>`}
 ]},
{
 id:'alcohol', nombre:'Consumo de alcohol y sustancias', sub:'Trastornos por consumo', resumen:'Cuando el consumo se vuelve difícil de controlar y trae problemas en la salud, los vínculos o el trabajo.',
 secciones:[
 {t:'¿Qué es?', h:`<p>Un trastorno por consumo es una <b>enfermedad</b>, no un defecto moral. Se caracteriza por pérdida de control (consumir más de lo planeado, no poder reducir), deseo intenso (craving), seguir consumiendo pese a los problemas, tolerancia y abstinencia. Puede ser leve, moderado o grave.</p>`},
 {t:'¿Cómo se trata?', h:`<p>Existen tratamientos eficaces: <b>entrevista motivacional</b>, terapia cognitivo conductual, grupos de ayuda mutua, abordaje familiar y <b>medicaciones</b> que reducen el deseo de consumir o las recaídas. La desintoxicación del alcohol en personas con consumo intenso debe hacerse <b>con control médico</b>, porque la abstinencia puede ser grave.</p>{{NOTA}}`},
 {t:'Señales de alarma', h:`<div class="callout danger"><div class="ct">Andá a la guardia o llamá al 107 / 911 si hay:</div><ul><li>Temblores intensos, sudoración, confusión, alucinaciones o convulsiones al dejar de tomar alcohol.</li><li>Confusión, marcha inestable o visión doble en una persona que bebe mucho.</li><li>Sospecha de sobredosis o intoxicación: somnolencia profunda, respiración lenta, vómitos con baja conciencia.</li><li>Dolor de pecho o palpitaciones después de consumir cocaína u otros estimulantes.</li></ul></div>`}
 ]},
{
 id:'tlp', nombre:'Trastorno límite de la personalidad', sub:'TLP', resumen:'Emociones muy intensas y cambiantes, vínculos inestables, impulsividad y miedo al abandono.',
 secciones:[
 {t:'¿Qué es?', h:`<p>Es un patrón persistente de <b>inestabilidad emocional</b>: emociones que se disparan rápido, son muy intensas y tardan en bajar. Suele acompañarse de miedo intenso al abandono, relaciones con altibajos, sensación de vacío, impulsividad y a veces conductas autolesivas.</p><p>Tiene mucho estigma, pero es un diagnóstico <b>con buen pronóstico</b>: la mayoría de las personas mejora significativamente con el tiempo y el tratamiento adecuado.</p>`},
 {t:'¿Cómo se trata?', h:`<p>El tratamiento principal es la <b>psicoterapia</b> específica, como la terapia dialéctico conductual (DBT) o la terapia basada en la mentalización. La medicación no "cura" el TLP; se usa en algunos casos para síntomas puntuales o para otros trastornos asociados.</p>{{NOTA}}`},
 {t:'Qué podés hacer vos', h:`<ul><li>Aprender a ponerle nombre a la emoción y a esperar antes de actuar.</li><li>Técnicas de tolerancia al malestar: agua fría en la cara, ejercicio intenso breve, respiración lenta (habilidades TIP de DBT).</li><li>Armar tu <a href="#/p/plan">plan de seguridad</a> para los momentos de crisis.</li></ul>`}
 ]},
{
 id:'tca', nombre:'Trastornos de la conducta alimentaria', sub:'Anorexia, bulimia y atracones', resumen:'Relación con la comida, el peso y el cuerpo que genera sufrimiento y riesgos para la salud.',
 secciones:[
 {t:'¿Qué son?', h:`<p>Son enfermedades serias que afectan la salud física y emocional. Las más frecuentes son la <b>anorexia nerviosa</b> (restricción de la alimentación con miedo intenso a aumentar de peso y alteración de la imagen corporal), la <b>bulimia nerviosa</b> (atracones seguidos de conductas para compensar, como vómitos o laxantes) y el <b>trastorno por atracones</b> (episodios de comer mucho con sensación de pérdida de control, sin conductas compensatorias).</p><p>Pueden afectar a personas de cualquier edad, género y peso corporal.</p>`},
 {t:'¿Cómo se trata?', h:`<p>Con un <b>equipo interdisciplinario</b>: psiquiatría, psicología, nutrición y clínica médica. Se usan psicoterapias específicas (como la terapia cognitivo conductual mejorada) y, en algunos casos, medicación. A veces se necesita internación para cuidar la salud física.</p>{{NOTA}}`},
 {t:'Consultá con urgencia si…', h:`<ul><li>Desmayos, mareos intensos, palpitaciones o dolor de pecho.</li><li>Vómitos frecuentes con debilidad o calambres.</li><li>Rechazo total de alimentos o líquidos.</li><li>Pensamientos de hacerte daño.</li></ul><a class="btn danger block" href="#/sos">Ver ayuda urgente</a>`}
 ]},
{
 id:'insomnio', nombre:'Insomnio', sub:'Trastorno de insomnio', resumen:'Dificultad para conciliar o mantener el sueño, o despertar temprano, con impacto durante el día.',
 secciones:[
 {t:'¿Qué es?', h:`<p>Se habla de trastorno de insomnio cuando la dificultad para dormir ocurre <b>al menos 3 noches por semana durante 3 meses</b>, pese a tener la oportunidad de dormir, y causa cansancio, irritabilidad o problemas de concentración durante el día.</p>`},
 {t:'¿Cómo se trata?', h:`<p>El tratamiento de primera elección es la <b>terapia cognitivo conductual para el insomnio</b> (TCC-I), que es más eficaz a largo plazo que las pastillas. Los hipnóticos pueden usarse por períodos cortos y con indicación médica. Es importante buscar y tratar causas como depresión, ansiedad, apneas del sueño, dolor o consumo de sustancias.</p>{{NOTA}}`},
 {t:'Hábitos que ayudan', h:`<ul><li>Levantarte siempre a la misma hora, incluso fines de semana.</li><li>Usar la cama solo para dormir (y la intimidad).</li><li>Si no te dormís en unos 20 minutos, levantate, hacé algo tranquilo con luz tenue y volvé cuando tengas sueño.</li><li>Evitar siestas largas, cafeína después del mediodía y alcohol a la noche.</li><li>Dejar pantallas al menos 1 hora antes de acostarte.</li><li>Exponerte a luz natural a la mañana.</li></ul>`}
 ]},
{
 id:'duelo', nombre:'Duelo prolongado', sub:'Trastorno de duelo prolongado (nuevo en DSM-5-TR)', resumen:'Cuando, más de un año después de una muerte, el dolor sigue siendo tan intenso que impide seguir viviendo.',
 secciones:[
 {t:'¿Qué es?', h:`<p>El duelo es una reacción natural y no tiene un tiempo "correcto". En algunas personas, sin embargo, <b>después de al menos 12 meses</b> de la pérdida, persiste un anhelo intenso por la persona fallecida o pensamientos constantes sobre ella, junto con un dolor que impide retomar la vida: sentir que una parte propia murió, no poder aceptar la muerte, evitar todo lo que la recuerde, soledad intensa, sentir que la vida no tiene sentido.</p><p>El DSM-5-TR incorporó este diagnóstico en 2022 para que esas personas puedan recibir ayuda específica.</p>`},
 {t:'¿Cómo se trata?', h:`<p>Existen <b>psicoterapias específicas para el duelo prolongado</b> con buenos resultados. Si además hay depresión u otros trastornos, se tratan también.</p>{{NOTA}}`},
 {t:'Qué podés hacer vos', h:`<ul><li>Permitirte hablar de la persona y de lo que sentís.</li><li>Mantener rutinas básicas de sueño y alimentación.</li><li>Sostener algún vínculo y alguna actividad, aunque cueste.</li><li>Pedir ayuda si el dolor no cede o aparecen ideas de "irte con esa persona".</li></ul>`}
 ]}
];

/* Señales de alarma: cuándo ir a la guardia */
window.PAC_ALARMA = `
<div class="dh"><span class="tag">Guía rápida</span><h2>¿Cuándo ir a la guardia?</h2><p>Basado en recomendaciones actuales de evaluación y manejo del riesgo (VA/DoD 2024, NICE) y en la red de atención de Argentina.</p></div>
<div class="callout danger"><div class="ct">Emergencia: llamá al 107 (SAME) o 911, o andá a la guardia más cercana</div>
<ul>
<li>Alguien <b>intentó</b> quitarse la vida o se hizo daño de forma importante.</li>
<li>Hay <b>pensamientos de suicidio con plan o intención</b>, o acceso a medios para hacerlo.</li>
<li>La persona se está <b>despidiendo</b>, regalando sus cosas o escribiendo cartas de despedida.</li>
<li><b>Agitación o agresividad</b> con riesgo para sí o para otros.</li>
<li>Escucha <b>voces que le ordenan</b> hacerse daño o dañar a alguien.</li>
<li><b>Confusión</b>, desorientación o somnolencia profunda (puede ser una causa médica o una intoxicación).</li>
<li>Sospecha de <b>sobredosis</b> de medicamentos, alcohol u otras sustancias.</li>
</ul></div>
<div class="callout warn"><div class="ct">Consultá en el día (guardia o tu equipo tratante)</div>
<ul>
<li>Ideas de muerte o de "no querer estar" sin plan, pero que aumentan.</li>
<li>Varias noches casi sin dormir con euforia, aceleración o irritabilidad.</li>
<li>Dejar de comer o de tomar líquidos.</li>
<li>Abstinencia de alcohol con temblores, sudoración o alucinaciones.</li>
<li>Aparición de ideas de persecución o conductas muy extrañas.</li>
<li>Crisis de angustia que no ceden o que son distintas a las habituales.</li>
</ul></div>
<div class="callout orange"><div class="ct">Efectos de la medicación que requieren consulta urgente</div>
<ul>
<li><b>Fiebre alta con rigidez muscular</b>, sudoración y confusión (con antipsicóticos).</li>
<li><b>Agitación, temblor, diarrea, fiebre y sacudidas musculares</b> al combinar o aumentar antidepresivos.</li>
<li><b>Litio</b>: vómitos, diarrea, temblor grueso, torpeza, dificultad para hablar o confusión.</li>
<li><b>Lamotrigina</b>: erupción en la piel, sobre todo con fiebre o lesiones en boca u ojos.</li>
<li><b>Clozapina</b>: fiebre, dolor de garganta, dolor de pecho, falta de aire o constipación severa.</li>
<li>Primer episodio de dolor de pecho, palpitaciones o falta de aire, aunque creas que es ansiedad.</li>
</ul></div>
<h3>Si es otra persona la que está en riesgo</h3>
<ol class="steps">
<li><b>Preguntá directamente</b>: "¿Estás pensando en quitarte la vida?". Preguntar no aumenta el riesgo.</li>
<li><b>Escuchá sin juzgar</b>, sin discutir ni minimizar.</li>
<li><b>No la dejes sola</b> si el riesgo es alto.</li>
<li><b>Retirá o alejá</b> medicamentos acumulados, armas, sogas u otros medios.</li>
<li><b>Acompañala</b> a la guardia o llamá a emergencias.</li>
</ol>
<a class="btn danger block" href="#/sos">Ver teléfonos de ayuda</a>
`;

/* Sobre el tratamiento en general */
window.PAC_TRATAMIENTO = `
<div class="dh"><span class="tag">Para entender</span><h2>¿Cómo es un tratamiento en salud mental?</h2><p>Cada plan es personal. Esto es una guía general para que sepas qué esperar.</p></div>
{{NOTA}}
<details class="acc" open><summary><span class="dot"></span>La consulta psiquiátrica</summary><div class="acc-b"><p>El psiquiatra es un médico especializado en salud mental. En la primera consulta va a preguntarte sobre tus síntomas, tu historia, tu salud física, la medicación que tomás y el consumo de sustancias. A veces pide análisis u otros estudios para descartar causas médicas. El diagnóstico puede requerir más de una entrevista.</p></div></details>
<details class="acc"><summary><span class="dot"></span>Psicoterapia</summary><div class="acc-b"><p>Es un tratamiento con evidencia científica, no "solo charlar". Hay distintos tipos: cognitivo conductual, interpersonal, dialéctico conductual, centrada en el trauma, psicodinámica, familiar, entre otras. Muchas veces se combina con medicación.</p></div></details>
<details class="acc"><summary><span class="dot"></span>Medicación: lo que conviene saber</summary><div class="acc-b"><ul><li><b>Tiempo</b>: muchos fármacos (como los antidepresivos) tardan semanas en hacer efecto. Los efectos adversos leves suelen aparecer antes y muchas veces disminuyen.</li><li><b>No suspender de golpe</b>: aunque te sientas bien, hablalo antes con tu psiquiatra.</li><li><b>Adicción</b>: los antidepresivos, antipsicóticos y estabilizadores no generan adicción. Las benzodiacepinas sí pueden generar dependencia.</li><li><b>Alcohol</b>: interfiere con casi todos los tratamientos.</li><li><b>Embarazo</b>: si buscás o tenés un embarazo, avisá antes de hacer cambios; no suspendas sin consultar.</li><li><b>Contale a tu equipo</b> cualquier efecto que te moleste: casi siempre hay alternativas.</li></ul></div></details>
<details class="acc"><summary><span class="dot"></span>Otros tratamientos</summary><div class="acc-b"><p>En situaciones específicas se usan la <b>estimulación magnética transcraneal</b> o la <b>terapia electroconvulsiva</b> (segura y eficaz, realizada con anestesia). También hay dispositivos de atención como hospital de día, acompañamiento terapéutico e internación cuando hay riesgo.</p></div></details>
<details class="acc"><summary><span class="dot"></span>Tus derechos</summary><div class="acc-b"><p>En Argentina la Ley Nacional de Salud Mental 26.657 y la Ley de Derechos del Paciente 26.529 garantizan, entre otros, el derecho a recibir información sobre tu diagnóstico y tratamiento, a la confidencialidad, a dar tu consentimiento informado y a ser tratado con dignidad. La internación es un recurso excepcional.</p></div></details>
<details class="acc"><summary><span class="dot"></span>Hábitos que suman en cualquier tratamiento</summary><div class="acc-b"><ul><li>Sueño regular.</li><li>Actividad física.</li><li>Alimentación variada y horarios estables.</li><li>Evitar alcohol y otras drogas.</li><li>Vínculos y actividades con sentido.</li></ul></div></details>
`;
