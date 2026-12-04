// Páginas de señales (senales/*.html, build/generar-senales.js). Solo entran señales con imagen
// propia en img/aprendizaje/senales/ y con el significado contrastado con el Reglamento General de
// Circulación (RD 1428/2003). El código solo se pone cuando está comprobado: si dudas, déjalo vacío.
// Cada señal enlaza su tema del temario (tema) y otras señales (relacionadas, por slug).
// `revisado` es la fecha de la última revisión de esa señal: sale en la página, en dateModified y en el sitemap.
module.exports = [
  {
    slug: 'stop', revisado: '2026-12-03', codigo: 'R-2', nombre: 'Señal de STOP', tipo: 'Prioridad', imagen: 'senal-stop.png',
    titulo: 'Señal de STOP (R-2): qué significa y qué hacer | Bali AI',
    descripcion: 'La señal de STOP obliga a detenerte por completo, aunque no venga nadie, y a ceder el paso. Qué hacer, errores típicos y una pregunta de test.',
    resumen: 'Para del todo, siempre, y cede el paso.',
    forma: 'Octógono rojo con la palabra STOP en blanco. Es la única señal con esta forma, así que la reconoces incluso por detrás.',
    significa: 'Es la señal de detención obligatoria. Te obliga a parar el vehículo por completo ante la línea de detención o, si no la hay, justo antes de la intersección, y a ceder el paso a los vehículos que circulan por la vía a la que te incorporas.',
    hacer: ['Reduce la velocidad con tiempo y detén el coche del todo en la línea de detención, aunque no venga nadie.', 'Si no hay línea pintada, para justo antes de la intersección, en un punto desde el que veas bien.', 'Mira a ambos lados y cede el paso a quien circula por la vía a la que te incorporas.', 'Arranca solo cuando puedas hacerlo sin obligar a nadie a frenar o a cambiar de trayectoria.'],
    errores: ['Pasar «rodando» muy despacio: si las ruedas no llegan a pararse, no te has detenido.', 'Pensar que, si no viene nadie, no hace falta parar. En el STOP se para siempre.', 'Detenerse pasada la línea, ya dentro del cruce.'],
    extra: { titulo: '¿Y si un agente te indica que pases?', texto: 'Las indicaciones de los agentes de tráfico prevalecen sobre las señales. Si un agente te hace pasar, obedece al agente aunque haya un STOP.' },
    tema: 'intersecciones', relacionadas: ['ceda-el-paso', 'entrada-prohibida', 'paso-de-peatones'],
    pregunta: { enunciado: 'Llegas a una señal de STOP y no se acerca ningún vehículo. ¿Qué debes hacer?', opciones: ['Seguir sin detenerme, porque no viene nadie', 'Detenerme por completo y después continuar', 'Reducir mucho la velocidad y pasar'], correcta: 1, explicacion: 'El STOP obliga a detenerse siempre, venga o no venga alguien. Reducir la velocidad sin llegar a parar no cumple la señal.' }
  },
  {
    slug: 'ceda-el-paso', revisado: '2026-12-03', codigo: 'R-1', nombre: 'Señal de ceda el paso', tipo: 'Prioridad', imagen: 'senal-ceda-el-paso.png',
    titulo: 'Señal de ceda el paso (R-1): qué significa | Bali AI',
    descripcion: 'La señal de ceda el paso te obliga a dejar pasar a quien circula por la vía a la que llegas, pero solo a parar si viene alguien. Errores típicos y test.',
    resumen: 'Deja pasar; para solo si viene alguien.',
    forma: 'Triángulo con un vértice hacia abajo, borde rojo y fondo blanco.',
    significa: 'Te obliga a ceder el paso en la próxima intersección a los vehículos que circulan por la vía a la que te aproximas o por el carril al que te quieres incorporar. A diferencia del STOP, no te obliga a detenerte si no viene nadie.',
    hacer: ['Reduce la velocidad al acercarte y mira bien a ambos lados.', 'Si viene alguien, déjale pasar: detente si hace falta.', 'Si no viene nadie, puedes continuar sin detenerte.', 'Ceder el paso es no obligar al otro a frenar ni a cambiar de trayectoria. Si tiene que hacerlo, no has cedido el paso.'],
    errores: ['Creer que hay que parar siempre, como en el STOP.', 'Incorporarte confiando en que el otro frenará.', 'No reconocerla pintada en el suelo: un triángulo y una línea transversal discontinua significan lo mismo.'],
    extra: { titulo: 'Ceda el paso o STOP: la diferencia', texto: 'Las dos te obligan a dejar pasar a los demás. La diferencia es la detención: con STOP paras siempre; con ceda el paso, solo si viene alguien.' },
    tema: 'intersecciones', relacionadas: ['stop', 'sentido-obligatorio', 'paso-de-peatones'],
    pregunta: { enunciado: 'Ante una señal de ceda el paso, sin ningún vehículo a la vista, ¿estás obligado a detenerte?', opciones: ['Sí, siempre', 'No: si no viene nadie, puedo continuar', 'Solo si es de noche'], correcta: 1, explicacion: 'Ceda el paso obliga a dejar pasar a los demás, no a parar. Si nadie se acerca, puedes continuar con precaución.' }
  },
  {
    slug: 'entrada-prohibida', revisado: '2026-12-03', codigo: 'R-101', nombre: 'Señal de entrada prohibida', tipo: 'Prohibición', imagen: 'senal-entrada-prohibida.png',
    titulo: 'Señal de entrada prohibida (R-101): qué significa | Bali AI',
    descripcion: 'La señal de entrada prohibida impide el acceso a toda clase de vehículos. Cómo distinguirla de la de circulación prohibida y una pregunta de test.',
    resumen: 'Ningún vehículo puede entrar por ahí.',
    forma: 'Círculo rojo con una franja blanca horizontal en el centro.',
    significa: 'Prohíbe el acceso a toda clase de vehículos por ese lado de la vía. La verás sobre todo a la salida de las calles de sentido único, para que nadie entre a contramano.',
    hacer: ['No entres, aunque sea un tramo corto o vayas a dar la vuelta enseguida.', 'Busca otra ruta: esa vía se usa, pero en el otro sentido.', 'Mira si hay un panel debajo: puede hacer excepciones, por ejemplo «excepto bicicletas».'],
    errores: ['Confundirla con la de circulación prohibida, que es un círculo blanco con borde rojo y prohíbe circular en ambos sentidos.', 'Pensar que no afecta a las bicicletas: también son vehículos, salvo que un panel diga lo contrario.'],
    extra: { titulo: 'Entrada prohibida o circulación prohibida', texto: 'Entrada prohibida (círculo rojo con franja blanca): no puedes entrar por ahí, pero la vía tiene circulación en el otro sentido. Circulación prohibida (círculo blanco con borde rojo): no puede circular ningún vehículo en ningún sentido.' },
    tema: 'senales-verticales', relacionadas: ['sentido-obligatorio', 'prohibido-estacionar', 'stop'],
    pregunta: { enunciado: '¿A quién prohíbe el acceso la señal de entrada prohibida?', opciones: ['Solo a camiones y autobuses', 'A toda clase de vehículos', 'Solo a motocicletas'], correcta: 1, explicacion: 'La señal de entrada prohibida impide el acceso a toda clase de vehículos. Solo un panel complementario puede hacer excepciones.' }
  },
  {
    slug: 'velocidad-maxima', revisado: '2026-12-03', codigo: 'R-301', nombre: 'Señal de velocidad máxima', tipo: 'Prohibición', imagen: 'senal-velocidad-maxima-90.png',
    titulo: 'Señal de velocidad máxima (R-301): hasta dónde rige | Bali AI',
    descripcion: 'La señal de velocidad máxima prohíbe superar la cifra que marca. Hasta dónde rige, la excepción con señales de peligro y los límites genéricos.',
    resumen: 'No superes esa velocidad hasta que otra señal la cambie.',
    forma: 'Círculo blanco con borde rojo y una cifra en negro: la velocidad en kilómetros por hora.',
    significa: 'Prohíbe circular a más velocidad de la que indica la cifra, en kilómetros por hora. Es un máximo, no una velocidad recomendada: si llueve, hay niebla o mucho tráfico, tienes que ir más despacio.',
    hacer: ['Ajusta la velocidad antes de llegar a la señal, no después.', 'Respeta el límite hasta que otra señal lo cambie o lo anule: otra de velocidad máxima, una de fin de limitación o una de fin de prohibiciones.', 'Si la señal está en el mismo poste que una de peligro, el límite termina cuando termina ese peligro.'],
    errores: ['Tomarla como la velocidad a la que hay que ir, llueva o no.', 'Olvidar la excepción: junto a una señal de peligro, el límite dura lo que dura el peligro.'],
    extra: { titulo: 'Límites genéricos para turismos', texto: 'Cuando no hay señal, rigen los límites genéricos de cada vía. Si hay señal, manda la señal.', tabla: [['Autopista y autovía', '120 km/h'], ['Carretera convencional', '90 km/h'], ['Vía urbana con dos o más carriles por sentido', '50 km/h'], ['Vía urbana con un carril por sentido', '30 km/h'], ['Vía urbana de plataforma única (calzada y acera al mismo nivel)', '20 km/h']] },
    tema: 'velocidad-distancias', relacionadas: ['prohibido-adelantar', 'curvas-peligrosas', 'autovia'],
    pregunta: { enunciado: 'Una señal de 60 está en el mismo poste que una de curvas peligrosas. ¿Hasta dónde dura el límite?', opciones: ['Hasta la próxima señal de fin de prohibiciones', 'Hasta que terminan las curvas peligrosas', 'Hasta la siguiente población'], correcta: 1, explicacion: 'Cuando el límite acompaña a una señal de peligro, rige mientras dura ese peligro: al acabar las curvas, termina la limitación.' }
  },
  {
    slug: 'prohibido-adelantar', revisado: '2026-12-03', codigo: 'R-305', nombre: 'Señal de prohibido adelantar', tipo: 'Prohibición', imagen: 'senal-prohibido-adelantar.png',
    titulo: 'Señal de prohibido adelantar (R-305): qué significa | Bali AI',
    descripcion: 'La señal de adelantamiento prohibido impide adelantar a otros vehículos de motor desde ese punto. Hasta dónde dura, sitios sin señal y test.',
    resumen: 'No adelantes a vehículos de motor desde aquí.',
    forma: 'Círculo blanco con borde rojo y dos turismos vistos desde atrás: el de la izquierda, rojo, y el de la derecha, negro.',
    significa: 'Es la señal de adelantamiento prohibido. Desde el punto donde está, no puedes adelantar a los vehículos de motor que circulan por la calzada. Suele colocarse donde adelantar es peligroso porque falta visibilidad o espacio.',
    hacer: ['No empieces ningún adelantamiento a un vehículo de motor desde la señal.', 'La prohibición se mantiene hasta que otra señal la termina, como la de fin de la prohibición de adelantar o la de fin de prohibiciones.', 'Si vas detrás de un vehículo lento, mantén la distancia de seguridad y espera a un tramo donde se pueda adelantar.'],
    errores: ['Pensar que sin señal se puede adelantar en cualquier sitio: en curvas y cambios de rasante sin visibilidad o en pasos de peatones señalizados está prohibido aunque no haya señal.', 'Leerla al revés: el coche rojo es el que adelanta, y eso es lo que se prohíbe.'],
    extra: { titulo: '¿Y la versión con un camión rojo?', texto: 'Existe una variante con un camión rojo en lugar del turismo. Esa prohibición va dirigida a los camiones, no a los turismos.' },
    tema: 'adelantamientos', relacionadas: ['velocidad-maxima', 'curvas-peligrosas', 'paso-de-peatones'],
    pregunta: { enunciado: '¿Qué indica esta señal?', opciones: ['Prohibido adelantar a otros vehículos de motor', 'Calzada con dos carriles por sentido', 'Prohibida la circulación de turismos'], correcta: 0, explicacion: 'Es la señal de adelantamiento prohibido: desde ese punto no puedes adelantar a los vehículos de motor que circulan por la calzada.' }
  },
  {
    slug: 'prohibido-estacionar', revisado: '2026-12-03', codigo: 'R-308', nombre: 'Señal de prohibido estacionar', tipo: 'Prohibición', imagen: 'senal-prohibido-estacionar.png',
    titulo: 'Señal de prohibido estacionar (R-308): ¿puedo parar? | Bali AI',
    descripcion: 'La señal de estacionamiento prohibido no impide parar un momento. Diferencia entre parar y estacionar, la señal con aspa y una pregunta de test.',
    resumen: 'Puedes parar un momento, pero no estacionar.',
    forma: 'Círculo azul con borde rojo y una franja roja en diagonal. A veces lleva debajo un panel como «Prohibido aparcar».',
    significa: 'Prohíbe estacionar en el lado de la vía donde está colocada. No prohíbe la parada: puedes detenerte un momento, por ejemplo para que suba o baje alguien.',
    hacer: ['Puedes parar: menos de dos minutos y sin dejar el vehículo.', 'No lo dejes estacionado, aunque sea un rato corto o con las luces de emergencia puestas.', 'Fíjate en los paneles: pueden limitar la prohibición a ciertos días, horas o tramos.'],
    errores: ['Confundirla con la de parada y estacionamiento prohibidos, que lleva un aspa roja: con esa, tampoco puedes parar.', 'Creer que poner las luces de emergencia convierte el estacionamiento en una parada.'],
    extra: { titulo: 'Parar o estacionar: la diferencia', texto: 'Parar es inmovilizar el vehículo menos de dos minutos sin que el conductor lo abandone. Si te bajas o pasas de ese tiempo, ya estás estacionando.' },
    tema: 'normas-generales', relacionadas: ['entrada-prohibida', 'paso-de-peatones', 'velocidad-maxima'],
    pregunta: { enunciado: 'Con esta señal, ¿puedes parar un momento para que baje un pasajero?', opciones: ['Sí: prohíbe estacionar, no parar', 'No: prohíbe parar y estacionar', 'Solo con las luces de emergencia puestas'], correcta: 0, explicacion: 'La señal de estacionamiento prohibido permite la parada. La que prohíbe también parar es la que lleva un aspa roja.' }
  },
  {
    slug: 'sentido-obligatorio', revisado: '2026-12-03', codigo: 'R-400', nombre: 'Señal de sentido obligatorio', tipo: 'Obligación', imagen: 'senal-sentido-obligatorio.png',
    titulo: 'Señal de sentido obligatorio (R-400): qué significa | Bali AI',
    descripcion: 'La señal de sentido obligatorio te obliga a seguir la dirección de la flecha. Cómo distinguirla de las señales de indicación y una pregunta de test.',
    resumen: 'Solo puedes ir hacia donde apunta la flecha.',
    forma: 'Círculo azul con una flecha blanca. Hay varias versiones según hacia dónde apunta la flecha.',
    significa: 'Es una señal de obligación: tienes que seguir la dirección y el sentido que marca la flecha. Si apunta a la derecha, solo puedes ir hacia la derecha.',
    hacer: ['Sigue la dirección de la flecha: las demás direcciones están prohibidas.', 'Colócate a tiempo en el carril adecuado para girar sin maniobras bruscas.', 'Si te equivocas de camino, no lo arregles con una maniobra prohibida: sigue y busca otra ruta.'],
    errores: ['Confundirla con una señal de indicación: las de obligación son redondas y azules; las de indicación, cuadradas o rectangulares.', 'Tomarla como una simple recomendación de ruta.'],
    extra: { titulo: 'Formas y colores: la clave para no fallar', texto: 'Círculo azul, obliga. Círculo con borde rojo, prohíbe. Triángulo con borde rojo, avisa de un peligro. Cuadrado o rectángulo, informa.' },
    tema: 'senales-verticales', relacionadas: ['entrada-prohibida', 'ceda-el-paso', 'autovia'],
    pregunta: { enunciado: '¿Qué tipo de señal es un círculo azul con una flecha blanca?', opciones: ['De obligación', 'De indicación', 'De advertencia de peligro'], correcta: 0, explicacion: 'Las señales redondas de fondo azul son de obligación: mandan hacer algo concreto, en este caso seguir la flecha.' }
  },
  {
    slug: 'curvas-peligrosas', revisado: '2026-12-03', codigo: '', nombre: 'Señal de curvas peligrosas', tipo: 'Peligro', imagen: 'senal-curva-peligrosa.png',
    titulo: 'Señal de curvas peligrosas: qué hacer al verla | Bali AI',
    descripcion: 'La señal de curvas peligrosas avisa de varias curvas seguidas. Cuándo reducir la velocidad, por qué no adelantar y una pregunta de test.',
    resumen: 'Se acercan varias curvas: reduce antes.',
    forma: 'Triángulo con borde rojo y una línea negra que dibuja varias curvas seguidas. Si se trata de una sola curva, la señal dibuja solo una.',
    significa: 'Es una señal de advertencia de peligro: avisa de que se acerca un tramo con varias curvas peligrosas seguidas, en las que la velocidad que traías puede ser excesiva.',
    hacer: ['Reduce la velocidad antes de entrar en la primera curva, no en mitad de ella.', 'Mantente en tu carril y mira lo más lejos que puedas.', 'No adelantes donde no veas el tramo libre: en curvas sin visibilidad está prohibido aunque no haya señal.'],
    errores: ['Frenar fuerte dentro de la curva, que es donde el coche tiene menos agarre.', 'Confundirla con la de una sola curva: fíjate en cuántas veces gira el dibujo.'],
    extra: { titulo: 'Señales de peligro: avisan, no mandan', texto: 'Los triángulos con borde rojo no prohíben ni obligan: te avisan de un peligro para que adaptes la velocidad y la conducción. Si además hay un límite que respetar, va en una señal redonda, a menudo en el mismo poste.' },
    tema: 'senales-verticales', relacionadas: ['pavimento-deslizante', 'velocidad-maxima', 'prohibido-adelantar'],
    pregunta: { enunciado: '¿Cuándo debes reducir la velocidad ante esta señal?', opciones: ['Antes de entrar en la primera curva', 'Dentro de cada curva', 'Solo si viene un vehículo de frente'], correcta: 0, explicacion: 'La velocidad se ajusta antes de la curva. Frenar dentro de ella es cuando más fácil resulta perder el control.' }
  },
  {
    slug: 'pavimento-deslizante', revisado: '2026-12-03', codigo: 'P-19', nombre: 'Señal de pavimento deslizante', tipo: 'Peligro', imagen: 'senal-pavimento-deslizante.png',
    titulo: 'Señal de pavimento deslizante (P-19): qué hacer | Bali AI',
    descripcion: 'La señal de pavimento deslizante avisa de un tramo donde el coche puede derrapar. Cómo conducir en él, sobre todo con lluvia, y una pregunta de test.',
    resumen: 'El suelo puede resbalar: más despacio y más distancia.',
    forma: 'Triángulo con borde rojo y un coche derrapando, con las huellas de las ruedas en zigzag.',
    significa: 'Es una señal de advertencia de peligro: avisa de un tramo en el que el firme puede ser deslizante, por ejemplo por lluvia, hielo, gravilla o barro.',
    hacer: ['Reduce la velocidad antes de entrar en el tramo.', 'Aumenta la distancia de seguridad: en suelo deslizante, frenar cuesta más metros.', 'Evita los movimientos bruscos: frenazos, acelerones y giros rápidos de volante.'],
    errores: ['Pensar que solo importa cuando llueve: también puede haber gravilla, barro o hielo.', 'Mantener la misma distancia que en seco: con el suelo mojado, la distancia de frenado aumenta.'],
    extra: { titulo: 'Con lluvia, más distancia', texto: 'Con el suelo mojado la distancia de frenado aumenta. Por eso, además de ir más despacio, deja más espacio con el vehículo de delante.' },
    tema: 'velocidad-distancias', relacionadas: ['curvas-peligrosas', 'velocidad-maxima', 'paso-de-peatones'],
    pregunta: { enunciado: 'Ves esta señal y está lloviendo. ¿Qué es lo más adecuado?', opciones: ['Mantener la velocidad y frenar si patina', 'Reducir la velocidad y aumentar la distancia de seguridad', 'Circular por el arcén'], correcta: 1, explicacion: 'En un tramo deslizante, y más con lluvia, la frenada se alarga: ve más despacio y deja más distancia con el de delante.' }
  },
  {
    slug: 'paso-de-peatones', revisado: '2026-12-03', codigo: '', nombre: 'Señal de paso de peatones', tipo: 'Indicación', imagen: 'senal-paso-peatones.png',
    titulo: 'Señal de paso de peatones: prioridad y qué hacer | Bali AI',
    descripcion: 'La señal de paso de peatones marca dónde cruzan los peatones. Quién tiene prioridad, por qué no se adelanta ahí y una pregunta de test.',
    resumen: 'Aquí cruzan peatones: tienen prioridad.',
    forma: 'Cuadrado azul con un triángulo blanco y un peatón cruzando sobre las franjas del paso.',
    significa: 'Es una señal de indicación: marca el lugar de un paso para peatones. En un paso señalizado sin semáforo ni agente, los peatones que cruzan por él tienen prioridad.',
    hacer: ['Reduce la velocidad al acercarte y mira si alguien va a cruzar.', 'Si un peatón está cruzando, detente y déjale pasar.', 'No adelantes en el paso de peatones.', 'No pares ni estaciones sobre el paso.'],
    errores: ['Adelantar a un vehículo detenido antes del paso: puede haber parado para dejar cruzar a alguien que tú no ves.', 'Quedarte encima de las franjas en un atasco: deja el paso libre.'],
    extra: { titulo: 'Dos señales para lo mismo', texto: 'La señal triangular de peligro de peatones (P-20) avisa con antelación de que se acerca un paso. La cuadrada azul marca dónde está. En el suelo, el paso se pinta con franjas blancas paralelas al eje de la calzada.' },
    tema: 'casos-especiales', relacionadas: ['stop', 'ceda-el-paso', 'prohibido-estacionar'],
    pregunta: { enunciado: 'En un paso de peatones señalizado, sin semáforo, un peatón empieza a cruzar. ¿Qué haces?', opciones: ['Paso antes que él si voy rápido', 'Me detengo y le dejo cruzar', 'Toco el claxon para avisarle'], correcta: 1, explicacion: 'En un paso de peatones señalizado sin semáforo ni agente, el peatón tiene prioridad. Detente y deja que termine de cruzar.' }
  },
  {
    slug: 'autovia', revisado: '2026-12-03', codigo: 'S-1a', nombre: 'Señal de autovía', tipo: 'Indicación', imagen: 'senal-autopista.png',
    titulo: 'Señal de autovía (S-1a): normas que cambian al entrar | Bali AI',
    descripcion: 'La señal de autovía marca dónde empiezan sus normas: 120 km/h para turismos, sin marcha atrás y quién no puede entrar. Diferencias con la autopista.',
    resumen: 'Empieza la autovía y sus normas.',
    forma: 'Rectángulo azul con la palabra AUTOVÍA y el dibujo de una calzada con varios carriles.',
    significa: 'Es una señal de indicación: marca el principio de una autovía. Desde ese punto se aplican las normas de autopistas y autovías. La señal de autopista (S-1) es muy parecida.',
    hacer: ['El límite genérico para turismos es de 120 km/h, salvo que una señal marque otro.', 'Circula por el carril de la derecha y usa los de la izquierda para adelantar.', 'No circules marcha atrás ni cambies de sentido cruzando la mediana.', 'Incorpórate por el carril de aceleración, adaptando tu velocidad a la de la autovía.'],
    errores: ['Pensar que en una autovía no puede ir ninguna bicicleta: como norma general, los ciclistas mayores de 14 años pueden ir por el arcén, salvo que una señal lo prohíba. En autopista, no.', 'Creer que un ciclomotor puede ir por el arcén: en autopistas y autovías está prohibido.'],
    extra: { titulo: 'Autovía y autopista, ¿qué cambia?', texto: 'Para conducir un turismo, las normas son prácticamente las mismas. La diferencia más preguntada es la de las bicicletas: en autovía pueden ir por el arcén con condiciones; en autopista, nunca.' },
    tema: 'autopistas', relacionadas: ['velocidad-maxima', 'sentido-obligatorio', 'prohibido-adelantar'],
    pregunta: { enunciado: '¿Cuál es el límite genérico de velocidad para un turismo en autovía?', opciones: ['100 km/h', '120 km/h', '130 km/h'], correcta: 1, explicacion: 'En autopistas y autovías, el límite genérico para turismos es de 120 km/h, salvo que una señal marque otro.' }
  }
];
