// Guía premium: Módulo 5 - Guía para Congelar y Recalentar (100% en español latino)
export const freezingGuide = [
  {
    id: "introduccion",
    title: "Introducción a la Conservación Inteligente",
    icon: "BookOpen",
    badge: "Inicio",
    summary: "El arte de conservar el sabor original de tus recetas y ahorrar horas de cocina en la semana.",
    sections: [
      {
        title: "¿Por qué congelar de forma inteligente?",
        text: "Congelar alimentos no se trata solo de meter recipientes en el freezer y olvidarse de ellos. Es una herramienta estratégica de organización, ahorro y salud. Cuando congelas correctamente tus recetas con carne molida, detienes el crecimiento de microorganismos sin alterar el valor nutricional ni la frescura del plato. Aprenderás a optimizar tu tiempo, evitar el desperdicio y tener siempre una cena lista en minutos que sabe a recién hecha."
      },
      {
        title: "Beneficios de la Planificación Alimentaria",
        highlights: [
          "Ahorro de hasta 6 horas a la semana al cocinar en lotes (batch cooking).",
          "Cero desperdicio: porciona y congela solo lo que vas a comer.",
          "Salud bajo control: evita caer en comida rápida al tener platos listos y saludables."
        ]
      }
    ]
  },
  {
    id: "como-porcionar",
    title: "Cómo Porcionar Correctamente",
    icon: "Layers",
    badge: "Técnica",
    summary: "Evita congelar bloques gigantescos. Aprende a definir las porciones óptimas.",
    sections: [
      {
        title: "La Regla de Oro del Porcionamiento",
        text: "NUNCA congeles toda la comida en un solo recipiente familiar si planeas comerla individualmente. Una vez descongelado un plato, no se puede volver a congelar a menos que pase por un proceso de cocción a altas temperaturas. Porcionar antes de congelar es vital."
      },
      {
        title: "Métodos Prácticos de Porcionamiento",
        text: "1. **Porciones Individuales**: Usa recipientes pequeños de 300g a 400g (perfecto para un almuerzo personal).\n2. **Porciones en Pareja o Familiares**: Porciona en recipientes de 800g a 1kg.\n3. **Porciones Minis (para ingredientes)**: Usa cubeteras de hielo o moldes de silicona para congelar caldos, salsas o cebollas picadas con carne para usarlas como condimento rápido."
      }
    ]
  },
  {
    id: "que-recetas-congelar-mejor",
    title: "Qué Recetas se Congelan Mejor",
    icon: "CheckCircle",
    badge: "Selección",
    summary: "Descubre cuáles platos mantienen el 100% de su textura y sabor en el frío extremo.",
    sections: [
      {
        title: "Las campeonas del congelador",
        text: "No todas las preparaciones responden igual al frío extremo. Las recetas con carne molida que contienen salsas o purés son ideales porque la humedad protege a la carne de secarse."
      },
      {
        title: "Tabla de compatibilidad con el congelador",
        list: [
          "**Excelente congelación (10/10)**: Albóndigas en salsa, carne boloñesa, escondidinho con puré de papas o mandioca, chili con carne, rellenos de tartas y pasteles.",
          "**Buena congelación (8/10)**: Rollos de carne (sin huevo cocido dentro), kaftas cocidas, hamburguesas crudas (separadas por papel encerado).",
          "**Evitar congelar (Evitar)**: Recetas con huevo duro cocido entero en el centro (la clara se vuelve gomosa y suelta agua), ensaladas frescas, aguacates crudos enteros."
        ]
      }
    ]
  },
  {
    id: "como-almacenar-sin-perder-sabor",
    title: "Cómo Almacenar sin Perder Sabor",
    icon: "ShieldCheck",
    badge: "Calidad",
    summary: "Técnicas esenciales para proteger la comida de la quemadura por frío.",
    sections: [
      {
        title: "El enemigo número uno: El Aire",
        text: "La pérdida de sabor y textura ocurre principalmente por la oxidación y la evaporación del agua superficial de los alimentos, un proceso conocido como 'quemadura por congelación'. Para evitarlo, reduce al mínimo el aire dentro del envase."
      },
      {
        title: "Pasos para un sellado perfecto",
        text: "Deje enfriar la comida por completo a temperatura ambiente y luego refrigérela antes de congelar. Nunca guarde comida caliente en el congelador, ya que esto elevará la temperatura interna del electrodoméstico y dañará otros alimentos. Al usar bolsas de vacío o herméticas, presione suavemente para expulsar todo el aire antes de cerrar."
      }
    ]
  },
  {
    id: "envases-recomendados",
    title: "Envases Recomendados",
    icon: "Package",
    badge: "Equipo",
    summary: "Guía para elegir recipientes adecuados que soporten bajas y altas temperaturas.",
    sections: [
      {
        title: "Los mejores materiales para congelar",
        text: "Invertir en envases correctos marca la diferencia entre una comida deliciosa y una que sabe a plástico o refrigerador."
      },
      {
        title: "Tipos de envases y sus ventajas",
        list: [
          "**Recipientes de vidrio templado (Pyrex)**: Son los más higiénicos. No absorben olores ni manchas, y pueden ir directamente del congelador al horno o microondas.",
          "**Bolsas herméticas de silicona o plástico apto para freezer**: Excelentes para ahorrar espacio. Permiten extraer todo el aire y se pueden congelar en forma plana.",
          "**Envases de plástico libre de BPA**: Ligeros y económicos. Busque siempre el ícono de copo de nieve que certifica resistencia a bajas temperaturas."
        ]
      }
    ]
  },
  {
    id: "como-etiquetar",
    title: "Cómo Etiquetar Correctamente",
    icon: "Tag",
    badge: "Organización",
    summary: "Mantén el control de tu stock. Olvídate de adivinar qué hay dentro de cada táper.",
    sections: [
      {
        title: "La información indispensable en la etiqueta",
        text: "La comida en el congelador puede volverse irreconocible tras unas semanas debido a la escarcha. Una etiqueta clara te ahorrará tiempo y evitará accidentes."
      },
      {
        title: "Plantilla básica de etiquetado",
        highlights: [
          "**Nombre del plato**: Especifica detalladamente (ej. 'Albóndigas en salsa roja' en lugar de solo 'Carne').",
          "**Fecha de preparación**: Día, mes y año de congelación.",
          "**Número de porciones**: Útil para planificar comidas familiares o cenas rápidas."
        ]
      }
    ]
  },
  {
    id: "cuanto-tiempo-conservar",
    title: "Cuánto Tiempo Conservar",
    icon: "Clock",
    badge: "Seguridad",
    summary: "Tiempos límite sugeridos para mantener la máxima frescura culinaria.",
    sections: [
      {
        title: "Límites de tiempo en congelación",
        text: "Aunque el congelador a -18°C previene la proliferación bacteriana indefinidamente, la calidad de los sabores y las texturas decae con el paso de los meses."
      },
      {
        title: "Tiempos recomendados",
        list: [
          "**Carne molida cruda**: Hasta 3 o 4 meses.",
          "**Guisos, salsas y boloñesa de carne**: Hasta 3 meses.",
          "**Albóndigas y escondidinhos cocidos**: Hasta 2 o 3 meses.",
          "**Hamburguesas crudas porcionadas**: Hasta 3 meses."
        ]
      }
    ]
  },
  {
    id: "como-descongelar",
    title: "Cómo Descongelar de Forma Segura",
    icon: "Thermometer",
    badge: "Seguridad",
    summary: "NUNCA descongeles en la encimera. Conoce los tres métodos sanitarios aprobados.",
    sections: [
      {
        title: "La zona de peligro bacteriano",
        text: "Dejar la comida descongelándose en la mesa de la cocina a temperatura ambiente es peligroso. Las bacterias se multiplican rápidamente entre los 4°C y los 60°C. Utiliza siempre uno de estos tres métodos aprobados:"
      },
      {
        title: "Los 3 métodos seguros de descongelación",
        text: "1. **En el refrigerador (El más recomendado)**: Pasa el envase del congelador a la nevera 24 horas antes de consumirlo. Mantiene la textura perfecta y es 100% seguro.\n2. **En agua fría**: Coloca la bolsa hermética cerrada en un tazón con agua fría, cambiando el agua cada 30 minutos. Descongela en 1 o 2 horas.\n3. **En microondas (Función Defrost)**: Úsalo solo si vas a cocinar o recalentar el plato inmediatamente después."
      }
    ]
  },
  {
    id: "como-recalentar-sarten",
    title: "Cómo Recalentar en Sartén",
    icon: "Flame",
    badge: "Recalentado",
    summary: "Devuelve el toque jugoso y crujiente a tus platos salteados y salsas.",
    sections: [
      {
        title: "Ideal para guisos, boloñesa y albóndigas",
        text: "El recalentado en sartén es ideal para comidas con salsas, ya que te permite controlar la humedad y devolverle el brillo al plato."
      },
      {
        title: "Paso a paso en sartén",
        text: "1. Coloque la comida descongelada en la sartén a fuego medio-bajo.\n2. Agregue 2 o 3 cucharadas de agua, caldo de carne o salsa de tomate extra para recuperar la humedad evaporada.\n3. Tape la sartén para que el vapor caliente el centro de la carne uniformemente.\n4. Revuelva de vez en cuando y retire una vez que hierva."
      }
    ]
  },
  {
    id: "como-recalentar-horno",
    title: "Cómo Recalentar en Horno",
    icon: "Utensils",
    badge: "Recalentado",
    summary: "El mejor método para escondidinhos, lasañas, rollos de carne y platos gratinados.",
    sections: [
      {
        title: "Conserva el gratinado perfecto",
        text: "El horno tradicional distribuye el calor de forma seca y envolvente, ideal para mantener la costra dorada de tus pasteles y gratinados."
      },
      {
        title: "Instrucciones de horno",
        text: "1. Precaliente el horno a 180°C.\n2. Coloque el alimento en un recipiente apto para horno.\n3. Cubra con papel de aluminio para evitar que la superficie se queme antes de calentar el centro.\n4. Hornee por 15 a 20 minutos; retire el papel aluminio en los últimos 5 minutos para que el queso vuelva a gratinar de forma crujiente."
      }
    ]
  },
  {
    id: "como-recalentar-microondas",
    title: "Cómo Recalentar en Microondas",
    icon: "Zap",
    badge: "Recalentado",
    summary: "Rápido y eficiente. Aprende a evitar que la carne se vuelva dura como goma.",
    sections: [
      {
        title: "Evita el calentamiento desigual",
        text: "El microondas excita las moléculas de agua de los alimentos. Si no tienes cuidado, puedes evaporar todo el jugo de la carne y dejarla seca."
      },
      {
        title: "Consejos para microondas",
        text: "1. Use siempre recipientes aptos para microondas (evite plásticos delgados o metálicos).\n2. Tape el recipiente con una tapa con válvula o papel film perforado para retener el vapor.\n3. Caliente en intervalos de 1 a 2 minutos a potencia media, revolviendo entre intervalos para distribuir el calor de manera uniforme."
      }
    ]
  },
  {
    id: "errores-a-evitar",
    title: "Errores que Debes Evitar",
    icon: "AlertTriangle",
    badge: "Peligro",
    summary: "Los 5 fallos comunes que arruinan la textura y ponen en riesgo tu salud.",
    sections: [
      {
        title: "Evita estos errores críticos",
        list: [
          "**Volver a congelar comida descongelada**: Esto permite el crecimiento descontrolado de bacterias y arruina la textura de la carne.",
          "**Congelar comida caliente**: Genera condensación de agua en la tapa (que se convierte en escarcha de hielo que daña el sabor) y calienta los alimentos adyacentes del freezer.",
          "**Llenar los envases hasta el borde**: Los líquidos y salsas se expanden al congelarse. Deja al menos 1.5 cm libres para evitar que los frascos o tapas se rompan.",
          "**No extraer el aire de las bolsas**: Causa quemaduras por frío y arruina el color y el sabor de la carne molida rápidamente."
        ]
      }
    ]
  },
  {
    id: "consejos-ahorrar-tiempo",
    title: "Consejos para Ahorrar Tiempo",
    icon: "Lightbulb",
    badge: "Productividad",
    summary: "Hackea tu semana culinaria con estos trucos sencillos de organización.",
    sections: [
      {
        title: "Optimiza tu tiempo en la cocina",
        text: "Aplica estos hábitos de chef profesional para cocinar menos días a la semana:"
      },
      {
        title: "Trucos prácticos",
        list: [
          "**Boloñesa multiusos**: Cocina un lote grande de salsa boloñesa y divídelo en 3 porciones. Usa una porción para lasaña, otra para espaguetis y la última para rellenar pimientos.",
          "**Congelar albóndigas en bandeja**: Coloque las albóndigas crudas separadas en una bandeja y llévelas al congelador por 2 horas. Una vez congeladas e individualmente duras, páselas a una sola bolsa hermética. Así no se pegarán y podrá sacar solo las unidades que necesite.",
          "**Etiquetado rápido**: Mantenga un marcador permanente y cinta de enmascarar (cinta de pintor) pegados en la puerta del refrigerador para marcar todo al instante."
        ]
      }
    ]
  }
];
