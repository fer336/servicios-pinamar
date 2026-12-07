import { howWeWork } from './partner-copy.ts';

const baseUrl = 'https://www.serviciospinamar.com';

export const serviceAreas = ['Pinamar', 'Cariló', 'Valeria del Mar', 'Ostende'];

export const whatsappNumber = 'https://wa.me/5492254601304';

export const whatsapp = `${whatsappNumber}?text=Hola%2C%20quiero%20pedir%20un%20presupuesto.`;

export const whatsappContact = whatsappNumber;

export const whatsappMessage = (servicio: string) =>
  `Hola, quería hacer una consulta por un trabajo de ${servicio}.`;

export const servicePages = [
  {
    slug: 'pintura',
    shortName: 'Pintura',
    serviceType: 'Pintura interior y exterior',
    title: 'Pintores en Pinamar | Pintura de Casas Interior y Exterior',
    description: 'Pintores en Pinamar para casas, departamentos y locales: pintura interior y exterior, frentes, rejas y mantenimiento. Presupuesto por WhatsApp.',
    h1: 'Pintores en Pinamar para casas, locales y propiedades',
    eyebrow: 'Pintura interior y exterior',
    lead: 'Pintores en Pinamar para pintura interior, exterior, retoques y mantenimiento, con terminaciones prolijas pensadas para el sol, la humedad y el salitre de Pinamar. También trabajamos en Cariló, Valeria del Mar, Ostende y el resto de la costa.',
    image: '/images/servicio-pintura.webp',
    imageAlt: 'Servicio de pintura interior y exterior en una propiedad de Pinamar',
    intent: 'pintura en Pinamar',
    covers: [
      'Pintura interior para ambientes de casas, departamentos y locales.',
      'Pintura exterior para frentes, muros, rejas, aberturas y superficies expuestas.',
      'Preparación de superficies, lijado, limpieza previa y terminaciones.',
      'Pintores para mantenimiento de propiedades de uso permanente o temporario.'
    ],
    situations: [
      'La humedad, el salitre o el sol deterioraron la pintura exterior.',
      'Necesitás dejar una casa o local listo antes de temporada.',
      'Querés renovar ambientes sin encarar una obra grande.',
      'Administrás una propiedad a distancia y necesitás seguimiento claro.'
    ],
    process: howWeWork,
    gallery: {
      eyebrow: 'Trabajos realizados',
      title: 'Algunos de nuestros trabajos de pintura',
      description: 'Pintura interior, exterior y mantenimiento de superficies en propiedades de la costa.'
    },
    faqs: [
      ['¿Trabajan como pintores en Pinamar para casas y locales?', 'Sí. Te conectamos con profesionales que realizan pintura interior y exterior para casas, locales y propiedades en Pinamar, Cariló, Valeria del Mar y Ostende.'],
      ['¿Puedo pedir presupuesto enviando fotos?', 'Sí. Podés mandar fotos o videos por WhatsApp para una primera evaluación y coordinamos visita si hace falta.'],
      ['¿Trabajan en propiedades que no están habitadas todo el año?', 'Sí. Coordinamos el acceso y el seguimiento para propietarios, administradores o inmobiliarias.'],
      ['¿Qué zonas cubre el servicio de pintura?', 'Trabajamos en Pinamar, Cariló, Valeria del Mar y Ostende.']
    ]
  },
  {
    slug: 'hidrolavado',
    shortName: 'Hidrolavado',
    serviceType: 'Hidrolavado de exteriores',
    title: 'Hidrolavado en Pinamar | Limpieza de Techos, Tejas y Fachadas',
    description: 'Hidrolavado en Pinamar para techos, tejas, fachadas, decks, veredas y pisos. Limpieza exterior de casas y locales. Presupuesto por WhatsApp.',
    h1: 'Hidrolavado en Pinamar para techos, fachadas, pisos y decks',
    eyebrow: 'Limpieza exterior de propiedades',
    lead: 'Hidrolavado en Pinamar para recuperar techos, tejas, fachadas, decks y pisos castigados por la arena, la humedad, las hojas de los pinos y el clima de Pinamar. También trabajamos en Cariló, Valeria del Mar, Ostende y el resto de la costa.',
    image: '/images/servicio-hidrolavado.webp',
    imageAlt: 'Hidrolavado de superficies exteriores en una propiedad de Pinamar',
    intent: 'hidrolavado en Pinamar',
    covers: [
      'Hidrolavados de fachadas, muros y frentes de propiedades.',
      'Limpieza de veredas, entradas, patios, pisos exteriores y decks.',
      'Hidrolavado de techos y superficies con suciedad acumulada.',
      'Preparación de exteriores antes de pintar o hacer mantenimiento.'
    ],
    situations: [
      'La arena y la humedad dejaron pisos o paredes opacos.',
      'Querés mejorar el frente de una propiedad antes de recibir visitas o alquilar.',
      'Necesitás limpiar superficies antes de pintar.',
      'Hay zonas exteriores con verdín, manchas o suciedad acumulada.'
    ],
    process: howWeWork,
    gallery: {
      eyebrow: 'Trabajos realizados',
      title: 'Algunos de nuestros trabajos de hidrolavado',
      description: 'Limpieza de fachadas, pisos, techos y exteriores en propiedades de Pinamar y la zona.'
    },
    faqs: [
      ['¿Qué superficies pueden hidrolavar?', 'Fachadas, techos, veredas, pisos, decks, muros y otras superficies exteriores aptas para este tipo de limpieza.'],
      ['¿El hidrolavado sirve para preparar superficies antes de pintar?', 'Sí. En muchos casos los hidrolavados ayudan a preparar superficies exteriores antes de pintar o hacer mantenimiento.'],
      ['¿Atienden casas de alquiler temporario?', 'Sí. Trabajamos con propietarios, inmobiliarias y administradores de propiedades en la zona.'],
      ['¿En qué zonas hacen hidrolavado?', 'En Pinamar, Cariló, Valeria del Mar y Ostende.']
    ]
  },
  {
    slug: 'gas',
    shortName: 'Gasista',
    serviceType: 'Servicio de gas',
    title: 'Gasista Matriculado en Pinamar | Instalaciones y Pérdidas de Gas',
    description: 'Gasista matriculado en Pinamar para instalaciones, revisiones, pérdidas de gas y mantenimiento de artefactos en casas y locales. Presupuesto por WhatsApp.',
    h1: 'Gasista matriculado en Pinamar para instalaciones, revisiones y pérdidas de gas',
    eyebrow: 'Instalaciones y revisión de gas',
    lead: 'Gasista matriculado en Pinamar para instalación, revisión, reparación y mantenimiento de gas, con comunicación clara desde el primer contacto. También trabajamos en Cariló, Valeria del Mar, Ostende y el resto de la costa.',
    image: '/images/servicio-gas.webp',
    imageAlt: 'Trabajo de gas y mantenimiento seguro para una propiedad de Pinamar',
    intent: 'gasista en Pinamar',
    gallery: {
      eyebrow: 'Trabajos realizados',
      title: 'Algunos de nuestros trabajos de gas',
      description: 'Instalaciones, revisiones y reparaciones de gas en casas y locales de la costa, realizadas por matriculados.'
    },
    covers: [
      'Elaboración y presentación de planos de gas para ampliaciones y nuevas viviendas según NAG 200.',
      'Instalaciones de gas para casas, locales y propiedades.',
      'Revisión de conexiones, artefactos y puntos de consumo.',
      'Mantenimiento y reparaciones generales vinculadas al servicio de gas.',
      'Coordinación para propiedades habitadas, cerradas o administradas a distancia.'
    ],
    situations: [
      'Necesitás revisar una instalación antes de usar una propiedad.',
      'Hay que hacer mantenimiento de gas en una casa o local.',
      'Tenés que coordinar un trabajo de gas con acceso limitado o a distancia.',
      'Buscás resolver una reparación sin perder claridad sobre alcance y tiempos.'
    ],
    process: howWeWork,
    faqs: [
      ['¿Realizan instalaciones de gas en Pinamar?', 'Sí. Atendemos instalaciones, revisiones y mantenimiento de gas en Pinamar, Cariló, Valeria del Mar y Ostende.'],
      ['¿Elaboran planos de gas para ampliaciones o viviendas nuevas?', 'Sí. Como gasista matriculado elaboramos y presentamos planos de gas (NAG 200 e IRAM 4504) para ampliaciones y nuevas viviendas, listos para presentar ante Obras Particulares.'],
      ['¿Puedo coordinar si no estoy en la propiedad?', 'Sí. Coordinamos acceso con propietarios, administradores o inmobiliarias cuando corresponde.'],
      ['¿Puedo consultar por un gasista en Pinamar para revisar una instalación existente?', 'Sí. Podés consultar por revisión de conexiones, artefactos y puntos vinculados al servicio de gas.'],
      ['¿Qué zonas cubre el servicio de gas?', 'Pinamar, Cariló, Valeria del Mar y Ostende.']
    ]
  },
  {
    slug: 'electricidad',
    shortName: 'Electricidad',
    serviceType: 'Electricidad domiciliaria y de obras nuevas',
    title: 'Electricista en Pinamar | Electricidad Domiciliaria y Obras Nuevas',
    description: 'Electricista en Pinamar para electricidad domiciliaria y de obras nuevas en casas y propiedades. Presupuesto por WhatsApp.',
    h1: 'Electricista en Pinamar: electricidad domiciliaria y de obras nuevas',
    eyebrow: 'Electricidad',
    lead: 'Electricistas en Pinamar para trabajos de electricidad domiciliaria y de obras nuevas. También trabajamos en Cariló, Valeria del Mar, Ostende y el resto de la costa.',
    image: '/images/home-journey-poster.webp',
    imageAlt: 'Ilustración 3D de una casa de la costa con deck y pérgola de madera entre pinos',
    intent: 'electricista en Pinamar',
    covers: [
      'Electricidad domiciliaria.',
      'Electricidad de obras nuevas.'
    ],
    situations: [
      'Necesitás un electricista para tu casa.',
      'Estás construyendo y necesitás la electricidad de la obra nueva.'
    ],
    process: howWeWork,
    gallery: {
      eyebrow: 'Trabajos realizados',
      title: 'Algunos de nuestros trabajos de electricidad',
      description: 'Trabajos de electricidad en propiedades de Pinamar y la zona.'
    },
    faqs: [
      ['¿Qué trabajos de electricidad hacen?', 'Electricidad domiciliaria y de obras nuevas. Contanos qué necesitás por WhatsApp y te enviamos el presupuesto del profesional.'],
      ['¿Qué zonas cubren?', 'Pinamar, Cariló, Valeria del Mar y Ostende.']
    ]
  },
  {
    slug: 'plomeria',
    shortName: 'Plomería',
    serviceType: 'Plomería general',
    title: 'Plomero en Pinamar | Destapaciones, Pérdidas de Agua y Reparaciones',
    description: 'Plomero en Pinamar: destapaciones de cañerías, inodoros y desagües, pérdidas de agua, filtraciones, reparaciones e instalaciones. Presupuesto por WhatsApp.',
    h1: 'Plomero en Pinamar para destapaciones, pérdidas de agua y reparaciones',
    eyebrow: 'Instalaciones y reparaciones de agua',
    lead: 'Plomero en Pinamar para destapaciones, pérdidas de agua, filtraciones, instalaciones, reparaciones y mantenimiento general en casas y locales de Pinamar. También trabajamos en Cariló, Valeria del Mar, Ostende y el resto de la costa.',
    image: '/images/servicio-plomeria.webp',
    imageAlt: 'Trabajo de plomería y mantenimiento para una casa en Pinamar',
    intent: 'plomería en Pinamar',
    gallery: {
      eyebrow: 'Trabajos realizados',
      title: 'Algunos de nuestros trabajos de plomería',
      description: 'Reparaciones, instalaciones y mantenimiento de plomería en propiedades de Pinamar, Cariló, Valeria del Mar y Ostende.'
    },
    covers: [
      'Presentación de planos sanitarios y bajadas de luz y agua corriente.',
      'Destapaciones de cañerías, inodoros, piletas, rejillas y desagües.',
      'Reparaciones de plomería en baños, cocinas, lavaderos y exteriores.',
      'Instalaciones y mantenimiento de cañerías, griferías y puntos de agua.',
      'Detección inicial de problemas visibles y coordinación del arreglo adecuado.',
      'Trabajos para casas, departamentos, locales y propiedades administradas.'
    ],
    situations: [
      'Se tapó el inodoro, la pileta de la cocina o un desagüe.',
      'Apareció una pérdida, filtración o humedad visible.',
      'Necesitás instalar o cambiar griferías, conexiones o puntos de agua.',
      'Querés revisar la plomería antes de temporada o antes de alquilar.',
      'Administrás una propiedad y necesitás seguimiento con fotos o videos.'
    ],
    process: howWeWork,
    sections: [
      {
        slug: 'destapaciones',
        title: 'Destapaciones',
        eyebrow: 'Cañerías, inodoros y desagües',
        body: [
          'Destapaciones de inodoros, piletas de cocina y lavadero, rejillas, cañerías y desagües en casas, departamentos y locales de Pinamar. Contanos qué se tapó y desde cuándo, y si podés mandá una foto o un video.',
          'En las casas que pasan meses cerradas, la arena, las raíces de los pinos y la grasa acumulada suelen ser la causa. El profesional destapa, revisa por qué pasó y te avisa si conviene hacer algún arreglo para que no se repita.'
        ],
        bullets: [
          'Inodoros, piletas, rejillas y bachas.',
          'Cañerías y desagües internos y externos.',
          'Revisión de la causa para evitar que se vuelva a tapar.'
        ]
      }
    ],
    faqs: [
      ['¿Hacen destapaciones en Pinamar?', 'Sí. Te conectamos con plomeros que destapan inodoros, piletas, rejillas, cañerías y desagües en casas, departamentos y locales de Pinamar.'],
      ['¿Puedo consultar por un plomero en Pinamar si tengo una pérdida?', 'Sí. Atendemos consultas por pérdidas visibles, reparaciones, instalaciones y mantenimiento general de plomería.'],
      ['¿Puedo mandar fotos de una pérdida?', 'Sí. Las fotos o videos ayudan a entender el problema y definir si hace falta una visita.'],
      ['¿Trabajan con propiedades de alquiler o administradas?', 'Sí. Coordinamos con propietarios, administradores e inmobiliarias de la zona.'],
      ['¿Dónde brindan plomería?', 'En Pinamar, Cariló, Valeria del Mar y Ostende.']
    ]
  },
  {
    slug: 'planos',
    shortName: 'Planos',
    serviceType: 'Planos y trámites',
    title: 'Planos de Gas y Sanitarios en Pinamar | Obras Particulares',
    description: 'Planos de gas en Pinamar, planos sanitarios y de agua corriente para ampliaciones y viviendas nuevas, listos para Obras Particulares. Presupuesto por WhatsApp.',
    h1: 'Planos de gas, sanitarios y de agua corriente en Pinamar',
    eyebrow: 'Planos y trámites',
    lead: 'Elaboramos planos de gas, planos sanitarios y planos de agua corriente en Pinamar para ampliaciones y viviendas nuevas, con firma de gasista matriculado y orientación para la presentación ante Obras Particulares de Pinamar. También trabajamos en Cariló, Valeria del Mar, Ostende y el resto de la costa.',
    image: '/images/servicio-planos.svg',
    imageAlt: 'Planos técnicos de gas, sanitarios y agua corriente para una propiedad de Pinamar',
    intent: 'planos en Pinamar',
    gallery: {
      eyebrow: 'Trabajos realizados',
      title: 'Algunos de nuestros trabajos de planos',
      description: 'Planos de gas, planos sanitarios y planos de agua corriente elaborados para propiedades de Pinamar, Cariló, Valeria del Mar y Ostende.'
    },
    covers: [
      'Planos de gas para ampliaciones y nuevas viviendas.',
      'Planos sanitarios para obras, reformas y regularizaciones.',
      'Planos de agua corriente, incluidas las bajadas de luz y agua corriente.',
      'Orientación para la presentación y el seguimiento ante Obras Particulares.',
      'Coordinación remota con propietarios, inmobiliarias y administradores.'
    ],
    situations: [
      'Necesitás planos para una ampliación, reforma o vivienda nueva.',
      'Obras Particulares te pidió regularizar la documentación de una instalación.',
      'Querés dejar la documentación lista antes de iniciar la obra.',
      'Coordinás una obra a distancia y necesitás un responsable técnico matriculado.'
    ],
    process: howWeWork,
    subtypes: [
      { slug: 'planos-de-gas', name: 'Planos de gas', description: 'Elaboración de planos de gas según NAG 200 e IRAM 4504 para ampliaciones y nuevas viviendas, listos para presentar ante Obras Particulares.' },
      { slug: 'planos-sanitarios', name: 'Planos sanitarios', description: 'Planos sanitarios de desagües cloacales y pluviales para obras, reformas y regularizaciones en propiedades de la costa.' },
      { slug: 'planos-agua-corriente', name: 'Planos de agua corriente', description: 'Planos de la instalación de agua corriente, incluidas las bajadas de luz y agua corriente, para viviendas y locales.' }
    ],
    sections: [
      {
        slug: 'planos-de-gas',
        title: 'Planos de gas',
        eyebrow: 'NAG 200 e IRAM 4504',
        body: [
          'El plano de gas documenta la instalación proyectada y la existente, con el trazado de cañerías, artefactos, ventilaciones y la ubicación del medidor. Se elabora según la NAG 200, la norma que regula las instalaciones de gas en edificios y viviendas, y se respetan las especificaciones de IRAM 4504 para conductos y ventilación de los artefactos.',
          'Los planos se dibujan en escala 1:100, la escala habitual para la presentación ante Obras Particulares, con el detalle necesario para que la instalación pueda verificarse durante la obra y en la habilitación final. Como gasista matriculado asumimos la firma y la responsabilidad técnica de la documentación.',
          'Si la propiedad ya tiene instalación de gas y la obra la modifica, el plano incluye el estado existente y el proyectado, que es lo que suele pedir el municipio al aprobar ampliaciones, refacciones o nuevas viviendas.'
        ],
        bullets: [
          'Instalaciones proyectadas de acuerdo con NAG 200.',
          'Conductos y ventilación según IRAM 4504.',
          'Plano en escala 1:100 con estado existente y proyectado.',
          'Firma y responsabilidad técnica de un gasista matriculado.'
        ],
        link: { label: 'Obras Particulares de Pinamar', href: 'https://tramites.pinamar.gob.ar' }
      },
      {
        slug: 'planos-sanitarios',
        title: 'Planos sanitarios',
        eyebrow: 'Desagües cloacales y pluviales',
        body: [
          'El plano sanitario documenta los desagües cloacales y pluviales de la propiedad: el recorrido de las cañerías, las pendientes, los artefactos sanitarios y el punto de conexión con la red. Es uno de los planos que más se piden al ampliar, reformar o construir, porque define cómo se comportan las instalaciones de la casa en el día a día.',
          'Incluye el detalle de cada ambiente con baño, cocina o lavadero, la ventilación de las cañerías y la vinculación con el colector o la cámara de inspección existente. Ese nivel de detalle evita problemas de pendientes, retrolavados y olores cuando la obra está terminada.',
          'También relevamos el estado existente cuando la propiedad ya tiene instalaciones y necesita regularizar su documentación ante el municipio.'
        ],
        bullets: [
          'Desagües cloacales y pluviales con pendientes indicadas.',
          'Artefactos sanitarios y ventilaciones por ambiente.',
          'Conexión con la red o cámara de inspección existente.',
          'Coordinación con plomería para dejar la obra lista.'
        ]
      },
      {
        slug: 'planos-agua-corriente',
        title: 'Planos de agua corriente',
        eyebrow: 'Bajadas de luz y agua corriente',
        body: [
          'El plano de agua corriente documenta la alimentación de la propiedad desde el medidor hasta los puntos de consumo: el recorrido de la bajada de agua corriente, la distribución de cañerías y la ubicación de los artefactos. En propiedades de la costa es común agruparlo con la bajada de luz, porque ambas instalaciones comparten los espacios de paso y la documentación ante Obras Particulares.',
          'El relevamiento distingue el estado existente del proyectado cuando hay reformas, e incluye los diámetros de cañerías según el número de puntos a abastecer, para que la presión y el caudal lleguen bien a pisos superiores y baños alejados.',
          'Este plano suele presentarse junto con el sanitario y el de gas cuando la obra toca varias instalaciones, por eso lo coordinamos como parte de un paquete de planos completo para el trámite municipal.'
        ],
        bullets: [
          'Alimentación desde el medidor y bajada de agua corriente.',
          'Distribución con diámetros según los puntos de consumo.',
          'Estado existente y proyectado para reformas.',
          'Documentación agrupada con la bajada de luz.'
        ]
      }
    ],
    faqs: [
      ['¿Qué incluye un plano de gas?', 'El plano de gas documenta la instalación existente y la proyectada según NAG 200, con conductos y ventilación según IRAM 4504, en escala 1:100, listo para presentar ante Obras Particulares.'],
      ['¿Qué son los planos sanitarios?', 'Son los planos de desagües cloacales y pluviales de la propiedad, con pendientes, artefactos y punto de conexión a la red. Se piden en ampliaciones, reformas y obras nuevas.'],
      ['¿Qué son las bajadas de luz y agua corriente?', 'La bajada de agua corriente alimenta la red interior desde el medidor; la bajada de luz hace lo propio con la instalación eléctrica. Los planos las documentan para la presentación ante Obras Particulares.'],
      ['¿Qué escala usan los planos?', 'Los planos se elaboran en escala 1:100, la escala habitual para la presentación ante Obras Particulares en Pinamar.'],
      ['¿Puedo coordinar el trámite si estoy a distancia?', 'Sí. Coordinamos la elaboración de los planos con fotos, planos previos o visitas puntuales, y te orientamos en la presentación y el seguimiento del trámite.']
    ]
  },
  {
    slug: 'fumigaciones',
    shortName: 'Fumigaciones',
    serviceType: 'Fumigaciones y control de plagas con certificado',
    title: 'Fumigación en Pinamar | Mosquitos, Plagas y Murciélagos',
    description: 'Fumigación en Pinamar con certificado: mosquitos, cucarachas, hormigas, roedores y exclusión de murciélagos en casas y alquileres. Presupuesto por WhatsApp.',
    h1: 'Fumigaciones en Pinamar con certificado: mosquitos, plagas y murciélagos',
    eyebrow: 'Control de plagas',
    lead: 'Fumigación de mosquitos, fumigaciones y control de plagas en Pinamar: un profesional asignado revisa tu propiedad, aplica el tratamiento y entrega un certificado del trabajo realizado. También trabajamos en Cariló, Valeria del Mar, Ostende y el resto de la costa.',
    image: '/images/servicio-fumigaciones.webp',
    imageAlt: 'Técnico instalando una red de exclusión en el alero de una casa de Pinamar mientras los murciélagos salen al atardecer',
    intent: 'fumigaciones en Pinamar',
    covers: [
      'Fumigación de mosquitos en jardines, patios y exteriores.',
      'Control de cucarachas, hormigas, arañas, pulgas y otros insectos en casas, departamentos y locales.',
      'Desratización y control de roedores en patios, depósitos y construcciones.',
      'Exclusión de murciélagos en techos y entretechos, sin dañar a los animales.',
      'Fumigación previa a la temporada para propiedades de alquiler y casas de veraneo.',
      'Certificado del trabajo realizado, emitido por el profesional asignado.'
    ],
    situations: [
      'Cerraste la casa todo el invierno y querés recibirla sin plagas.',
      'Hay muchos mosquitos en el jardín y no se puede estar afuera.',
      'Viste cucarachas, hormigas, pulgas o rastros de roedores.',
      'Hay murciélagos en el techo o el entretecho y no sabés cómo actuar.',
      'Una inmobiliaria o un comercio necesita un certificado de fumigación.'
    ],
    process: howWeWork,
    sections: [
      {
        slug: 'control-de-plagas',
        title: 'Control de plagas',
        eyebrow: 'Insectos y roedores',
        image: '/images/servicio-plagas.webp',
        imageAlt: 'Técnico con mochila pulverizadora tratando el perímetro de una casa en Pinamar',
        body: [
          'Las casas de la costa se cierran por meses, tienen jardines húmedos y reciben viento con arena: un buen escenario para cucarachas, hormigas, pulgas, arañas y roedores. Cada plaga necesita un tratamiento distinto, por eso el profesional inspecciona primero y recién después define el producto y el método.',
          'Te explicamos cuánto tiempo hay que ventilar, qué alimentos y objetos proteger y cuándo se puede volver a usar cada ambiente.'
        ],
        bullets: [
          'Inspección previa de la propiedad y del exterior.',
          'Tratamiento según la plaga detectada.',
          'Indicaciones claras antes y después de la aplicación.',
          'Servicio puntual o previo a la temporada.'
        ]
      },
      {
        slug: 'mosquitos',
        title: 'Fumigación de mosquitos',
        eyebrow: 'Jardines y exteriores',
        body: [
          'Con el calor y las lluvias, los jardines arbolados de Pinamar se llenan de mosquitos. La fumigación de mosquitos trata el jardín, los patios, los cercos y las zonas húmedas donde se refugian, para que puedas volver a disfrutar del exterior.',
          'El profesional también te señala los recipientes, canaletas y rincones donde se acumula agua, porque eliminar esos criaderos es lo que hace que el tratamiento dure más.'
        ],
        bullets: [
          'Tratamiento de jardines, patios y cercos.',
          'Ideal antes de la temporada, de un evento o de recibir inquilinos.',
          'Indicaciones para eliminar criaderos de agua estancada.'
        ]
      },
      {
        slug: 'murcielagos',
        title: 'Murciélagos en techos y entretechos',
        eyebrow: 'Exclusión sin dañar',
        body: [
          'Muchas especies de murciélagos cumplen un rol útil en el ecosistema y su captura o eliminación puede estar restringida. Por eso el abordaje es la exclusión: se localizan los accesos, se sellan una vez que los animales salieron y se limpia la zona afectada.',
          'Si encontrás murciélagos en tu propiedad, escribinos con fotos del lugar. El profesional asignado define el procedimiento y la época adecuada para hacerlo.'
        ],
        bullets: [
          'Localización de accesos en techos, aleros y entretechos.',
          'Exclusión y sellado sin dañar a los animales.',
          'Limpieza y desinfección de la zona afectada.'
        ]
      },
      {
        slug: 'certificado-de-fumigacion',
        title: 'Certificado de fumigación',
        eyebrow: 'Constancia del trabajo',
        body: [
          'Al terminar el servicio, el profesional asignado entrega un certificado del trabajo realizado, útil para inmobiliarias, comercios, administradores y propietarios que necesitan dejar constancia.',
          'Cada profesional emite su propio certificado y es responsable por el servicio. Nosotros te comunicamos su presupuesto y facilitamos la coordinación con vos.'
        ],
        bullets: [
          'Constancia del trabajo realizado.',
          'Emitida por el profesional asignado.',
          'Útil para inmobiliarias, comercios y administradores.'
        ]
      }
    ],
    gallery: {
      eyebrow: 'Trabajos realizados',
      title: 'Algunos de nuestros trabajos de fumigación',
      description: 'Control de plagas en propiedades de Pinamar y la zona.'
    },
    faqs: [
      ['¿Hacen fumigaciones con certificado en Pinamar?', 'Sí. Al finalizar el trabajo, el profesional asignado entrega un certificado de la fumigación realizada.'],
      ['¿Hacen fumigación de mosquitos en Pinamar?', 'Sí. El profesional fumiga jardines, patios y exteriores, y te indica cómo eliminar los lugares con agua estancada donde se crían los mosquitos.'],
      ['¿Qué plagas controlan?', 'Mosquitos, cucarachas, hormigas, arañas, pulgas, roedores y otras plagas comunes en casas, locales y propiedades de la costa. Para murciélagos, el profesional realiza la exclusión.'],
      ['¿Es seguro para mi familia y mis mascotas?', 'El profesional te indica cuánto tiempo ventilar, qué proteger y cuándo volver a usar cada ambiente según el producto aplicado.'],
      ['¿Pueden fumigar antes de la temporada?', 'Sí. Es un servicio habitual para casas de veraneo y propiedades de alquiler que estuvieron cerradas.'],
      ['¿Qué zonas cubren?', 'Pinamar, Cariló, Valeria del Mar y Ostende.']
    ]
  },
  {
    slug: 'jardineria',
    shortName: 'Jardinería',
    serviceType: 'Jardinería, poda y parquización',
    title: 'Poda de Pinos en Pinamar | Tala, Jardinería y Parquización',
    description: 'Poda de pinos y tala de árboles en Pinamar, corte de pasto, parquización y mantenimiento de jardines para casas y propiedades. Presupuesto por WhatsApp.',
    h1: 'Poda de pinos, jardinería y parquización en Pinamar',
    eyebrow: 'Jardines y parques',
    lead: 'Jardineros en Pinamar para podar pinos y árboles, cortar el pasto, parquizar y mantener tu jardín prolijo todo el año, incluso si no vivís en la propiedad. También trabajamos en Cariló, Valeria del Mar, Ostende y el resto de la costa.',
    image: '/images/servicio-jardineria.webp',
    imageAlt: 'Jardinero cortando el pasto con una cortadora roja frente a una casa de madera entre pinos y el mar',
    intent: 'jardinería en Pinamar',
    covers: [
      'Poda de árboles, arbustos, setos y plantas trepadoras.',
      'Poda en altura, tala y extracción de árboles, incluidos los caídos o dañados por temporales.',
      'Corte de pasto y mantenimiento periódico de jardines.',
      'Parquización de terrenos nuevos: nivelación, césped, plantas y canteros.',
      'Limpieza de terrenos, retiro de ramas y restos de poda.',
      'Mantenimiento de jardines de casas de veraneo y propiedades de alquiler.'
    ],
    situations: [
      'El pasto y los árboles crecieron durante el invierno.',
      'Querés parquizar un terreno o renovar el jardín.',
      'Una poda se hizo necesaria por ramas cerca del techo o del tendido eléctrico.',
      'Un temporal dejó un árbol caído o ramas grandes partidas en el terreno.',
      'Administrás una propiedad a distancia y necesitás mantenimiento periódico.'
    ],
    process: howWeWork,
    sections: [
      {
        slug: 'poda',
        title: 'Poda y extracción de árboles',
        eyebrow: 'Poda en la costa',
        image: '/images/servicio-poda-arboles.webp',
        imageAlt: 'Podador profesional con arnés y casco cortando con motosierra un pino caído, con camión y chipeadora al fondo, frente al mar de Pinamar',
        body: [
          'En la costa el viento, la sal y la arena castigan a las plantas. Una poda a tiempo mejora la salud del árbol, despeja techos y aberturas y reduce el riesgo de que una rama caiga durante una tormenta.',
          'Si el temporal ya pasó, el profesional asignado evalúa el árbol caído o las ramas partidas, lo corta de forma segura y retira los restos. En árboles altos trabaja con arnés y equipo de poda en altura.'
        ],
        bullets: [
          'Poda de formación, limpieza y despeje de techos y cables.',
          'Poda en altura y extracción de árboles peligrosos o caídos.',
          'Retiro y chipeado de ramas, troncos y restos.'
        ]
      },
      {
        slug: 'corte-de-pasto',
        title: 'Corte de pasto y mantenimiento',
        eyebrow: 'Jardines al día',
        body: [
          'Corte de pasto, bordeado y perfilado de canteros para que el jardín se vea cuidado. Podemos coordinar una visita única antes de la temporada o un servicio periódico mientras la propiedad está deshabitada.'
        ],
        bullets: [
          'Corte y bordeado de césped.',
          'Visitas periódicas para propiedades a distancia.',
          'Limpieza de hojas, restos y malezas.'
        ]
      },
      {
        slug: 'parquizacion',
        title: 'Parquización',
        eyebrow: 'Diseño y plantación',
        body: [
          'Parquización de terrenos nuevos o renovación de jardines existentes: nivelación, siembra o colocación de césped, plantas adaptadas al clima costero y armado de canteros.',
          'Coordinamos con vos el estilo y el nivel de mantenimiento que querés después, para que el jardín sea fácil de sostener.'
        ],
        bullets: [
          'Nivelación y preparación del terreno.',
          'Césped, plantas y canteros.',
          'Especies adecuadas para viento y salitre.'
        ]
      }
    ],
    gallery: {
      eyebrow: 'Trabajos realizados',
      title: 'Algunos de nuestros trabajos de jardinería',
      description: 'Poda, corte de pasto y parquización en propiedades de Pinamar y la zona.'
    },
    faqs: [
      ['¿Hacen poda de árboles en Pinamar?', 'Sí. El profesional poda árboles, arbustos y setos, y retira los restos. Para ramas cerca de tendidos eléctricos, coordinamos con el profesional asignado.'],
      ['¿Pueden retirar un árbol caído por una tormenta?', 'Sí. Mandanos fotos del árbol y del lugar, y coordinamos con el profesional asignado el corte, la extracción y el retiro de los restos. Si hay cables o riesgo para la casa, avisanos en el mensaje.'],
      ['¿Hace falta autorización para talar un árbol en Pinamar o Cariló?', 'Puede hacer falta. En la zona forestada hay normas municipales que protegen el arbolado y pueden exigir autorización o reposición. Antes de cortar, el profesional asignado te orienta sobre qué corresponde en tu caso.'],
      ['¿Cortan el pasto de casas de veraneo?', 'Sí. Podemos hacerlo una vez antes de la temporada o con una frecuencia fija.'],
      ['¿Qué incluye la parquización?', 'Preparación del terreno, césped, plantas y canteros. Se define según el tamaño del terreno y el mantenimiento que quieras.'],
      ['¿Pueden trabajar si no estoy en la propiedad?', 'Sí. Coordinamos el acceso y te mandamos fotos del antes y el después.'],
      ['¿Qué zonas cubren?', 'Pinamar, Cariló, Valeria del Mar y Ostende.']
    ]
  },
  {
    slug: 'herreria',
    shortName: 'Herrería',
    serviceType: 'Herrería en general',
    title: 'Herrería en Pinamar | Herrero para Rejas, Portones y Estructuras',
    description: 'Herrero en Pinamar: rejas, portones corredizos y elevadizos, estructuras de techo con perfil C, frentes, parrillas y carteles. Presupuesto por WhatsApp.',
    h1: 'Herrería en Pinamar: rejas, portones, estructuras y trabajos a medida',
    eyebrow: 'Herrería y estructuras metálicas',
    lead: 'Herreros en Pinamar para rejas, portones corredizos y elevadizos, estructuras de techo, frentes completos, parrillas, carteles y todo tipo de trabajos de herrería en casas y locales de Pinamar. También trabajamos en Cariló, Valeria del Mar, Ostende y el resto de la costa.',
    image: '/images/home-journey-poster.webp',
    imageAlt: 'Ilustración 3D de una casa de la costa con deck y pérgola de madera entre pinos',
    intent: 'herrería en Pinamar',
    covers: [
      'Rejas para ventanas, puertas, balcones y cerramientos de seguridad.',
      'Estructuras de techo con perfil C o caño estructural.',
      'Frentes completos: rejas, portones y cerramientos de la línea municipal.',
      'Portones corredizos y portones elevadizos a medida.',
      'Parrillas, carteles y trabajos generales de herrería a medida.',
      'Reparación y mantenimiento de herrería castigada por el salitre.'
    ],
    situations: [
      'Querés colocar rejas o cerrar el frente de la propiedad.',
      'Necesitás una estructura de techo para una galería, un quincho o una cochera.',
      'El portón se traba, se oxidó o hay que cambiarlo.',
      'Buscás una parrilla, un cartel o una pieza de herrería hecha a medida.',
      'El salitre deterioró rejas, barandas o estructuras metálicas.'
    ],
    process: howWeWork,
    sections: [
      {
        slug: 'rejas-y-frentes',
        title: 'Rejas y frentes completos',
        eyebrow: 'Seguridad y cerramientos',
        body: [
          'Rejas para ventanas, puertas, balcones y patios, y frentes completos que integran reja, portón y puerta peatonal en un mismo diseño. El profesional releva las medidas, define el perfil adecuado y te propone el acabado.',
          'En la costa el salitre ataca el hierro: por eso se cuida la preparación, el antióxido y la pintura de terminación, para que el trabajo dure más.'
        ],
        bullets: [
          'Rejas de seguridad para aberturas y balcones.',
          'Frentes completos con portón y puerta peatonal.',
          'Tratamiento antióxido y terminación pintada.'
        ]
      },
      {
        slug: 'portones',
        title: 'Portones corredizos y elevadizos',
        eyebrow: 'Entradas y cocheras',
        body: [
          'Portones corredizos y portones elevadizos para cocheras y entradas de vehículos, fabricados a medida del vano.',
          'También se reparan portones existentes: guías, ruedas, bisagras, contrapesos y estructuras dañadas.'
        ],
        bullets: [
          'Portones corredizos a medida.',
          'Portones elevadizos para cocheras.',
          'Reparación de guías, ruedas y estructuras.'
        ]
      },
      {
        slug: 'estructuras-de-techo',
        title: 'Estructuras de techo',
        eyebrow: 'Perfil C y caño estructural',
        body: [
          'Estructuras metálicas de techo con perfil C o caño estructural para galerías, quinchos, cocheras y ampliaciones. El profesional evalúa las luces, las cargas y la fijación para proponerte la estructura adecuada.',
          'Se coordina con vos el tipo de cubierta que va a llevar la estructura, para que quede lista para la colocación.'
        ],
        bullets: [
          'Estructuras con perfil C o caño estructural.',
          'Galerías, quinchos, cocheras y ampliaciones.',
          'Soldadura, fijación y terminación anticorrosiva.'
        ]
      },
      {
        slug: 'parrillas-y-carteles',
        title: 'Parrillas, carteles y trabajos a medida',
        eyebrow: 'Todo en herrería',
        body: [
          'Parrillas, fogoneros, carteles para comercios, barandas, escaleras y piezas a medida. Si tenés una idea o una foto de referencia, mandala por WhatsApp y el profesional te prepara el presupuesto.'
        ],
        bullets: [
          'Parrillas y fogoneros a medida.',
          'Carteles y estructuras para comercios.',
          'Barandas, escaleras y trabajos generales de herrería.'
        ]
      }
    ],
    gallery: {
      eyebrow: 'Trabajos realizados',
      title: 'Algunos de nuestros trabajos de herrería',
      description: 'Rejas, portones, estructuras y trabajos a medida en propiedades de Pinamar y la zona.'
    },
    faqs: [
      ['¿Hacen rejas y portones en Pinamar?', 'Sí. Te conectamos con herreros que fabrican y colocan rejas, frentes completos, portones corredizos y portones elevadizos en Pinamar, Cariló, Valeria del Mar y Ostende.'],
      ['¿Hacen estructuras de techo metálicas?', 'Sí. El profesional arma estructuras de techo con perfil C o caño estructural para galerías, quinchos, cocheras y ampliaciones.'],
      ['¿Pueden reparar un portón que ya tengo?', 'Sí. Mandanos fotos del portón y del vano, y el profesional evalúa si conviene repararlo o fabricar uno nuevo.'],
      ['¿Hacen parrillas y carteles a medida?', 'Sí. Podés enviarnos una idea o una foto de referencia y el profesional te prepara el presupuesto.'],
      ['¿Qué zonas cubren?', 'Pinamar, Cariló, Valeria del Mar y Ostende.']
    ]
  },
  {
    slug: 'durlock',
    shortName: 'Durlock',
    serviceType: 'Construcción en seco con placas de yeso',
    title: 'Durlock en Pinamar | Durlockero, Tabiques y Cielorrasos',
    description: 'Durlock en Pinamar: durlockero para tabiques, cielorrasos, revestimientos y placas de yeso con masilla. Construcción en seco. Presupuesto por WhatsApp.',
    h1: 'Durlock en Pinamar: durlockero para tabiques, cielorrasos y revestimientos',
    eyebrow: 'Construcción en seco',
    lead: 'Durlockeros en Pinamar para dividir ambientes, bajar techos, revestir paredes y dejar las placas terminadas con masilla, listas para pintar: construcción en seco rápida y limpia. También trabajamos en Cariló, Valeria del Mar, Ostende y el resto de la costa.',
    image: '/images/home-journey-poster.webp',
    imageAlt: 'Ilustración 3D de una casa de la costa con deck y pérgola de madera entre pinos',
    intent: 'durlock en Pinamar',
    covers: [
      'Tabiques divisorios para separar o crear ambientes.',
      'Cielorrasos suspendidos y aplicados.',
      'Revestimientos de paredes con placas de yeso.',
      'Colocación de placas sobre estructura metálica.',
      'Terminación de juntas con cinta y masilla, lista para pintar.'
    ],
    situations: [
      'Querés dividir un ambiente sin hacer obra húmeda.',
      'Necesitás un cielorraso nuevo o reparar uno dañado por humedad.',
      'Buscás revestir paredes irregulares antes de pintar.',
      'Tenés que adaptar un local o un departamento rápido y con poca suciedad.'
    ],
    process: howWeWork,
    sections: [
      {
        slug: 'tabiques-y-cielorrasos',
        title: 'Tabiques y cielorrasos',
        eyebrow: 'Ambientes nuevos sin obra húmeda',
        body: [
          'Los tabiques de durlock permiten dividir ambientes, armar un vestidor o separar una oficina en poco tiempo y con poca suciedad. Los cielorrasos sirven para bajar la altura, ocultar instalaciones o renovar un techo dañado.',
          'El profesional arma la estructura metálica, coloca las placas y deja previstos los pasos de instalaciones que necesites.'
        ],
        bullets: [
          'Tabiques divisorios con estructura metálica.',
          'Cielorrasos suspendidos y aplicados.',
          'Previsión para luces e instalaciones.'
        ]
      },
      {
        slug: 'revestimientos-y-terminacion',
        title: 'Revestimientos y terminación con masilla',
        eyebrow: 'Listo para pintar',
        body: [
          'Revestimientos de paredes con placas de yeso para emparejar superficies o mejorar la terminación de un ambiente. Las juntas se tratan con cinta y masilla en varias manos hasta lograr una superficie pareja.',
          'Si después querés pintar, podemos coordinar también el servicio de pintura.'
        ],
        bullets: [
          'Revestimiento de paredes con placas.',
          'Tomado de juntas con cinta y masilla.',
          'Superficie lista para pintar.'
        ]
      }
    ],
    gallery: {
      eyebrow: 'Trabajos realizados',
      title: 'Algunos de nuestros trabajos de durlock',
      description: 'Tabiques, cielorrasos y revestimientos en propiedades de Pinamar y la zona.'
    },
    faqs: [
      ['¿Colocan durlock en Pinamar?', 'Sí. Te conectamos con profesionales que hacen tabiques, cielorrasos y revestimientos de durlock en Pinamar, Cariló, Valeria del Mar y Ostende.'],
      ['¿El trabajo incluye la terminación con masilla?', 'Sí. El profesional coloca las placas y toma las juntas con cinta y masilla para dejar la superficie lista para pintar.'],
      ['¿Se puede usar durlock en ambientes húmedos?', 'Existen placas para ambientes húmedos. El profesional te indica cuál conviene según el lugar donde se coloca.'],
      ['¿Puedo pedir presupuesto con fotos y medidas?', 'Sí. Mandanos fotos y medidas aproximadas por WhatsApp y coordinamos una visita si hace falta.'],
      ['¿Qué zonas cubren?', 'Pinamar, Cariló, Valeria del Mar y Ostende.']
    ]
  },
  {
    slug: 'carpinteria',
    shortName: 'Carpintería',
    serviceType: 'Carpintería en madera',
    title: 'Deck de Madera en Pinamar | Carpintero, Decks y Pérgolas',
    description: 'Decks de madera en Pinamar: carpintero para construcción y colocación de decks, pérgolas y trabajos en madera a medida para casas. Presupuesto por WhatsApp.',
    h1: 'Decks de madera en Pinamar: carpintero para decks, pérgolas y trabajos a medida',
    eyebrow: 'Trabajos en madera',
    lead: 'Carpinteros en Pinamar para construir y colocar decks de madera, pérgolas y trabajos en madera a medida, con maderas aptas para el exterior y el clima de Pinamar. También trabajamos en Cariló, Valeria del Mar, Ostende y el resto de la costa.',
    image: '/images/home-journey-poster.webp',
    imageAlt: 'Ilustración 3D de una casa de la costa con deck y pérgola de madera entre pinos',
    intent: 'carpintería en Pinamar',
    covers: [
      'Decks de madera para patios, galerías y entradas.',
      'Pérgolas y estructuras de madera para exteriores.',
      'Trabajos en madera a medida.',
      'Reparación y mantenimiento de decks y estructuras existentes.'
    ],
    situations: [
      'Querés sumar un deck al patio o a la galería.',
      'Buscás una pérgola para tener sombra en el exterior.',
      'Un deck existente tiene tablas flojas, rotas o gastadas.',
      'Necesitás un trabajo en madera hecho a medida.'
    ],
    process: howWeWork,
    sections: [
      {
        slug: 'decks-de-madera',
        title: 'Decks de madera',
        eyebrow: 'Exteriores en madera',
        body: [
          'Decks de madera para patios, galerías, entradas y alrededores de piletas. El profesional define la estructura, el tipo de madera y la fijación según el uso y la exposición al clima costero.',
          'También se reparan decks existentes: cambio de tablas, refuerzo de la estructura y tratamiento de la madera.'
        ],
        bullets: [
          'Decks nuevos para patios y galerías.',
          'Reparación y cambio de tablas.',
          'Tratamiento de la madera para exteriores.'
        ]
      },
      {
        slug: 'pergolas-y-trabajos-a-medida',
        title: 'Pérgolas y trabajos a medida',
        eyebrow: 'Madera a medida',
        body: [
          'Pérgolas para galerías y patios, y trabajos en madera a medida según lo que necesite tu propiedad. Mandanos una foto del lugar o una referencia y el profesional te prepara el presupuesto.'
        ],
        bullets: [
          'Pérgolas para exteriores.',
          'Trabajos en madera a medida.'
        ]
      }
    ],
    gallery: {
      eyebrow: 'Trabajos realizados',
      title: 'Algunos de nuestros trabajos de carpintería',
      description: 'Decks, pérgolas y trabajos en madera en propiedades de Pinamar y la zona.'
    },
    faqs: [
      ['¿Hacen decks de madera en Pinamar?', 'Sí. Te conectamos con carpinteros que construyen y reparan decks de madera en Pinamar, Cariló, Valeria del Mar y Ostende.'],
      ['¿Hacen pérgolas?', 'Sí. El profesional construye pérgolas de madera para galerías y patios.'],
      ['¿Pueden reparar un deck existente?', 'Sí. Mandanos fotos del deck y el profesional evalúa el cambio de tablas, el refuerzo de la estructura y el tratamiento de la madera.'],
      ['¿Qué zonas cubren?', 'Pinamar, Cariló, Valeria del Mar y Ostende.']
    ]
  },
  {
    slug: 'movimientos-de-suelo',
    shortName: 'Movimientos de suelo',
    serviceType: 'Movimientos de suelo',
    title: 'Movimientos de Suelo en Pinamar | Nivelación y Relleno',
    description: 'Movimientos de suelo en Pinamar: nivelación de terrenos, relleno con tierra o tosca y limpieza de terreno con pala mecánica o tractor. Presupuesto por WhatsApp.',
    h1: 'Movimientos de suelo en Pinamar: nivelación, relleno y limpieza de terreno',
    eyebrow: 'Pala mecánica y tractor',
    lead: 'Movimientos de suelo en Pinamar para nivelar y rellenar terrenos y dejar el lote limpio, con pala mecánica o tractor según el trabajo. También trabajamos en Cariló, Valeria del Mar, Ostende y el resto de la costa.',
    image: '/images/servicio-movimientos-de-suelo-3d.webp',
    imageAlt: 'Ilustración 3D de una pala mecánica con su operario nivelando el terreno detrás de una casa entre pinos',
    intent: 'movimientos de suelo en Pinamar',
    covers: [
      'Nivelación de terrenos y patios.',
      'Relleno de bajos con tierra o tosca.',
      'Limpieza de terreno: malezas, raíces y restos de vegetación.',
      'Trabajo con pala mecánica o tractor según el terreno.'
    ],
    situations: [
      'El terreno tiene bajos donde se junta el agua.',
      'Querés emparejar el patio antes de parquizar o hacer un deck.',
      'Compraste un lote y hay que limpiarlo antes de empezar.',
      'El terreno quedó desparejo después de una obra.'
    ],
    process: howWeWork,
    sections: [
      {
        slug: 'nivelacion-y-relleno',
        title: 'Nivelación y relleno de terrenos',
        eyebrow: 'Terreno parejo',
        body: [
          'Nivelación de terrenos, patios y lotes con pala mecánica o tractor. Los bajos se rellenan con tierra o tosca y después se empareja la superficie.',
          'Mandanos fotos del terreno y una idea de la superficie, y el profesional te prepara el presupuesto.'
        ],
        bullets: [
          'Nivelación de terrenos y patios.',
          'Relleno de bajos con tierra o tosca.',
          'Terreno parejo para parquizar o seguir la obra.'
        ]
      },
      {
        slug: 'limpieza-de-terreno',
        title: 'Limpieza de terreno',
        eyebrow: 'Lote listo',
        body: [
          'Limpieza de lotes y terrenos: se retiran malezas, raíces y restos de vegetación para dejar el terreno listo para nivelar, parquizar o empezar una obra.'
        ],
        bullets: [
          'Limpieza de lotes y terrenos.',
          'Retiro de malezas, raíces y restos de vegetación.'
        ]
      }
    ],
    gallery: {
      eyebrow: 'Trabajos realizados',
      title: 'Algunos de nuestros movimientos de suelo',
      description: 'Nivelación, relleno y limpieza de terrenos en propiedades de Pinamar y la zona.'
    },
    faqs: [
      ['¿Hacen movimientos de suelo en Pinamar?', 'Sí. Te conectamos con profesionales que nivelan, rellenan y limpian terrenos con pala mecánica o tractor en Pinamar, Cariló, Valeria del Mar y Ostende.'],
      ['¿Con qué se rellena un terreno?', 'Los bajos se rellenan con tierra o tosca. El profesional te indica cuál conviene según el terreno y lo que vas a hacer después.'],
      ['¿Hacen limpieza de lotes?', 'Sí. Se retiran malezas, raíces y restos de vegetación para dejar el lote listo para nivelar, parquizar o empezar una obra.'],
      ['¿Puedo pedir presupuesto con fotos?', 'Sí. Mandanos fotos del terreno y una idea de la superficie por WhatsApp y coordinamos una visita si hace falta.'],
      ['¿Qué zonas cubren?', 'Pinamar, Cariló, Valeria del Mar y Ostende.']
    ]
  }
] as const;

export type ServicePage = (typeof servicePages)[number];

export const getServiceUrl = (slug: string) => `${baseUrl}/servicios/${slug}/`;

export const getRelatedServices = (slug: string) => servicePages.filter((service) => service.slug !== slug);

export const getServiceBySlug = (slug: string) => servicePages.find((service) => service.slug === slug);
