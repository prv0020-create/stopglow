/* ==========================================
   GLOW STOP - JavaScript Principal
   ========================================== */

/* ====== DATOS DE PRODUCTOS ====== */
const PRODUCTS_DATA = [
  {
    id: 1,
    name: 'Crema Solar Anti-Acné SPF50',
    category: 'solar',
    categoryLabel: 'Protección Solar',
    price: 25.00,
    description: 'Nuestra crema solar estrella. Protección solar de amplio espectro SPF50 con tratamiento activo anti-acné. Disponible en 9 tonos adaptables para un acabado natural y uniforme. Fórmula no comedogénica, ligera y de rápida absorción.',
    ingredients: ['Ácido Salicílico 2%', 'Niacinamida', 'Zinc', 'Filtro UV Mineral', 'Extracto de Aloe Vera'],
    hasTones: true,
    tones: [
      {color:'#FDEBD0', name:'01 · Marfil'},
      {color:'#F5CBA7', name:'02 · Nude Claro'},
      {color:'#EDBB99', name:'03 · Beige Natural'},
      {color:'#E8C4A0', name:'04 · Sand'},
      {color:'#D4A574', name:'05 · Dorado Medio'},
      {color:'#C19A6B', name:'06 · Miel'},
      {color:'#A67B5B', name:'07 · Toffee'},
      {color:'#8B6914', name:'08 · Caoba'},
      {color:'#5D4E37', name:'09 · Ébano'},
    ],
    reviews: [
      {stars:5, text:'"Protección solar que no me irrita el acné. El tono queda perfecto y el acabado es mate."', author:'Laura S., Barcelona'},
      {stars:5, text:'"La uso cada mañana como base y protección. No me causa ningún grano."', author:'Marta P., Valencia'},
      {stars:4, text:'"Excelente producto. Me ha reducido los brotes considerablemente en pocas semanas."', author:'Sofía M., Madrid'},
    ],
    complementary: [2, 3, 5],
    img: 'img_solar_spf50.png',
    imgAlt: 'Crema Solar Anti-Acné SPF50 Glow Stop — tubo verde y rosa',
    rating: 4.8,
  },
  {
    id: 2,
    name: 'Sérum Anti-Acné Concentrado',
    category: 'acne',
    categoryLabel: 'Cuidado Anti-Acné',
    price: 32.00,
    description: 'Sérum de alta concentración con ácido salicílico y niacinamida. Penetra en profundidad para controlar los brotes, reducir la inflamación y minimizar el aspecto de los poros. Uso diario, mañana y noche.',
    ingredients: ['Ácido Salicílico 2%', 'Niacinamida 10%', 'Ácido Hialurónico', 'Pantenol', 'Extracto de Té Verde'],
    hasTones: false,
    tones: [],
    reviews: [
      {stars:5, text:'"Sérum increíble. En 2 semanas noté menos inflamación y los poros más finos."', author:'Carmen R., Sevilla'},
      {stars:5, text:'"Lo combino con la crema solar y la mejora es espectacular."', author:'Ana G., Bilbao'},
      {stars:4, text:'"Ligero, se absorbe rápido y sin residuo. Perfecto para mi piel grasa."', author:'Lucía T., Madrid'},
    ],
    complementary: [1, 3, 6],
    img: 'img_serum_gel.jpg',
    imgAlt: 'Sérum Anti-Acné Concentrado Glow Stop — tarro cristal',
    rating: 4.9,
  },
  {
    id: 3,
    name: 'Limpiador Facial Purificante',
    category: 'acne',
    categoryLabel: 'Cuidado Anti-Acné',
    price: 18.00,
    description: 'Limpiador en espuma suave con arcilla verde y extracto de árbol de té. Elimina el exceso de sebo, las impurezas y los restos de maquillaje sin resecar la piel. Formulado para pieles acneicas y mixtas.',
    ingredients: ['Arcilla Verde', 'Aceite de Árbol de Té', 'Ácido Glicólico', 'Aloe Vera', 'Centella Asiática'],
    hasTones: false,
    tones: [],
    reviews: [
      {stars:5, text:'"El mejor limpiador que he probado. Limpia sin resecar y sin irritar."', author:'Paula F., Zaragoza'},
      {stars:4, text:'"Uso la espuma por las mañanas y noto la piel más limpia y fresca."', author:'Elena S., Barcelona'},
    ],
    complementary: [1, 2, 7],
    img: 'img_productos_marmol.png',
    imgAlt: 'Limpiador Facial Purificante Glow Stop — Clarifying Clay Cleanser',
    rating: 4.7,
  },
  {
    id: 4,
    name: 'Pack Rutina Completa Anti-Acné',
    category: 'packs',
    categoryLabel: 'Pack Completo',
    price: 65.00,
    description: 'Pack completo con los 3 productos esenciales de tu rutina anti-acné: Limpiador Purificante + Sérum Concentrado + Crema Solar SPF50. Ahorra un 15% respecto a la compra individual. Perfecto para empezar la rutina.',
    ingredients: ['Incluye: Limpiador 150ml', 'Sérum 30ml', 'Crema Solar SPF50 50ml', 'Guía de rutina incluida'],
    hasTones: true,
    tones: [
      {color:'#FDEBD0', name:'01 · Marfil'},
      {color:'#F5CBA7', name:'02 · Nude Claro'},
      {color:'#EDBB99', name:'03 · Beige Natural'},
      {color:'#E8C4A0', name:'04 · Sand'},
      {color:'#D4A574', name:'05 · Dorado Medio'},
      {color:'#C19A6B', name:'06 · Miel'},
    ],
    reviews: [
      {stars:5, text:'"El pack es una pasada. Todo en un pedido y el ahorro se nota. Llevo 1 mes y los resultados son increíbles."', author:'Nadia C., Madrid'},
      {stars:5, text:'"Regalo perfecto para mi hermana. Le encantó y ya está viendo cambios."', author:'Irene M., Valencia'},
    ],
    complementary: [5, 7, 8],
    img: 'img_productos_marmol.png',
    imgAlt: 'Pack Rutina Completa Anti-Acné Glow Stop — 3 productos',
    rating: 4.9,
  },
  {
    id: 5,
    name: 'Crema Hidratante Anti-Manchas',
    category: 'acne',
    categoryLabel: 'Cuidado Anti-Acné',
    price: 28.00,
    description: 'Crema hidratante reparadora para la hiperpigmentación post-acné. Con vitamina C estabilizada y ácido kójico para aclarar manchas y unificar el tono. Textura ligera, no grasa, perfecta bajo el maquillaje.',
    ingredients: ['Vitamina C 15%', 'Ácido Kójico', 'Retinol 0.1%', 'Ceramidas', 'Escualeno'],
    hasTones: false,
    tones: [],
    reviews: [
      {stars:5, text:'"Las manchas que me dejó el acné han mejorado muchísimo. ¡La vitamina C funciona!"', author:'Rebeca L., Málaga'},
      {stars:4, text:'"Textura perfecta, se absorbe al instante y no deja brillos."', author:'Claudia V., Murcia'},
    ],
    complementary: [1, 2, 6],
    img: 'img_solar_collection.png',
    imgAlt: 'Crema Hidratante Anti-Manchas Glow Stop — colección',
    rating: 4.6,
  },
  {
    id: 6,
    name: 'Parches Anti-Acné Noche',
    category: 'acne',
    categoryLabel: 'Cuidado Anti-Acné',
    price: 14.00,
    description: 'Parches hidrocoloides de tratamiento nocturno para granos activos. Absorben el exceso de sebo y protegen el grano mientras duermes. Sin dolor, sin marcas. Pack de 72 parches en 3 tamaños.',
    ingredients: ['Hidrocoloide', 'Ácido Salicílico', 'Árbol de Té', 'Niacinamida', 'Sin fragancia'],
    hasTones: false,
    tones: [],
    reviews: [
      {stars:5, text:'"Los mejores parches del mercado. Por la mañana el grano ha reducido a la mitad."', author:'Sara J., Alicante'},
      {stars:5, text:'"Ideales para emergencias. Los tengo siempre en el neceser."', author:'Valentina R., Granada'},
      {stars:4, text:'"Funcionan muy bien. Se adhieren perfectamente y no se caen por la noche."', author:'Pilar O., Bilbao'},
    ],
    complementary: [1, 2, 3],
    img: 'img_productos_marmol.png',
    imgAlt: 'Parches Anti-Acné Noche Glow Stop — Blemish Patches',
    rating: 4.8,
  },
  {
    id: 7,
    name: 'Mascarilla Arcilla Descongestionante',
    category: 'acne',
    categoryLabel: 'Cuidado Anti-Acné',
    price: 24.00,
    description: 'Mascarilla de tratamiento semanal con arcilla caolín y carbón activo. Detox profunda que elimina impurezas, reduce los poros dilatados y controla el brillo. Déjala actuar 10 minutos y notarás la diferencia.',
    ingredients: ['Arcilla Caolín', 'Carbón Activo', 'Aceite de Árbol de Té', 'Sulfato de Zinc', 'Extracto de Hamamelis'],
    hasTones: false,
    tones: [],
    reviews: [
      {stars:5, text:'"Después de usarla los poros parecen invisibles. La uso cada semana sin falta."', author:'Daniela F., Sevilla'},
      {stars:4, text:'"Huele muy bien y la piel queda suavísima. Eso sí, solo para piel grasa o mixta."', author:'Marina P., Córdoba'},
    ],
    complementary: [2, 3, 6],
    img: 'img_serum_gel.jpg',
    imgAlt: 'Mascarilla Arcilla Descongestionante Glow Stop — Calming Gel Mask',
    rating: 4.7,
  },
  {
    id: 8,
    name: 'Pack Holiday Edition 2025',
    category: 'packs',
    categoryLabel: 'Pack Edición Especial',
    price: 79.00,
    description: 'Edición limitada navideña con nuestros 4 productos más vendidos en una caja de regalo de lujo: Crema Solar SPF50 + Sérum Anti-Acné + Parches Noche + Mascarilla Arcilla. El regalo perfecto para quien amas. Stock limitado.',
    ingredients: ['Crema Solar SPF50 50ml', 'Sérum Anti-Acné 30ml', 'Parches Noche ×36', 'Mascarilla Arcilla 100ml', 'Caja regalo premium'],
    hasTones: true,
    tones: [
      {color:'#FDEBD0', name:'01 · Marfil'},{color:'#F5CBA7', name:'02 · Nude Claro'},
      {color:'#EDBB99', name:'03 · Beige Natural'},{color:'#E8C4A0', name:'04 · Sand'},
      {color:'#D4A574', name:'05 · Dorado Medio'},{color:'#C19A6B', name:'06 · Miel'},
    ],
    reviews: [
      {stars:5, text:'"Regalazo. La caja es preciosa y los productos increíbles. Mi amiga lloró de emoción."', author:'Julia M., Madrid'},
      {stars:5, text:'"Perfecto para regalar en Navidad. Presentación de lujo y productos de calidad real."', author:'Andrea B., Barcelona'},
    ],
    complementary: [1, 2, 3],
    img: 'img_holiday_pack.png',
    imgAlt: 'Pack Holiday Edition 2025 Glow Stop — caja regalo navidad',
    rating: 5.0,
    gama: null,
  },

  /* ===== GAMA KOREAN CALM GREEN ===== */
  {
    id: 9,
    name: 'Suero con Centella Asiática',
    category: 'korean',
    categoryLabel: 'Korean Calm Green',
    price: 18.99,
    description: 'Suero botánico de inspiración coreana formulado con Centella Asiática pura. Perfecto para incorporar en tu rutina de cuidado diario para combatir el acné. Calma la irritación, reduce rojeces y repara la barrera cutánea desde la primera aplicación.',
    ingredients: ['Centella Asiática 80%', 'Madecasosido', 'Ácido Asiático', 'Extracto de Té Verde', 'Pantenol'],
    hasTones: false,
    tones: [],
    reviews: [
      {stars:5, text:'"El suero coreano que mi piel necesitaba. Las rojeces desaparecieron en días."', author:'Yolanda S., Madrid'},
      {stars:5, text:'"La centella asiática es mágica. Piel más calmada y uniforme desde la primera semana."', author:'Elena P., Valencia'},
      {stars:4, text:'"Textura ligera y acuosa, se absorbe al instante. Ideal para el verano."', author:'Rosa G., Málaga'},
    ],
    complementary: [10, 11, 2],
    img: 'gama_korean_serum.png',
    imgAlt: 'Suero Glow Stop con Centella Asiática — Korean Calm Green',
    rating: 4.8,
    gama: 'Korean Calm Green',
  },
  {
    id: 10,
    name: 'Mascarilla Glow Stop Patch',
    category: 'korean',
    categoryLabel: 'Korean Calm Green',
    price: 5.98,
    description: 'Mascarilla en lámina de Centella Asiática y extracto de pepino. Brinda calma y frescura inmediata a tu piel, perfecta para añadir a tu rutina semanal. Calma el enrojecimiento, hidrata en profundidad y deja la piel visiblemente más luminosa en 20 minutos.',
    ingredients: ['Centella Asiática', 'Extracto de Pepino', 'Ácido Hialurónico', 'Niacinamida', 'Glicerina Vegetal'],
    hasTones: false,
    tones: [],
    reviews: [
      {stars:5, text:'"La mejor mascarilla que he probado. Piel fresquísima y calmada al instante."', author:'Natalia F., Sevilla'},
      {stars:5, text:'"La uso antes de salir de noche y mi piel queda perfecta. Sin rojeces, sin brillo."', author:'Cristina M., Barcelona'},
    ],
    complementary: [9, 11, 6],
    img: 'gama_korean_patch.png',
    imgAlt: 'Mascarilla Glow Stop Patch Centella Asiática y pepino',
    rating: 4.9,
    gama: 'Korean Calm Green',
  },
  {
    id: 11,
    name: 'Crema Gren Perfect',
    category: 'korean',
    categoryLabel: 'Korean Calm Green',
    price: 15.99,
    description: 'Crema facial antiimperfecciones de última generación en cosmética coreana. Su fórmula innovadora disminuye las rojeces y calma las imperfecciones desde la primera aplicación. Textura ligera tipo gel, se funde con la piel aportando hidratación duradera y efecto calmante visible.',
    ingredients: ['Extracto de Cica', 'Centella Asiática', 'Aloe Vera', 'Té Verde Coreano', 'Ceramidas', 'Bisabolol'],
    hasTones: false,
    tones: [],
    reviews: [
      {stars:5, text:'"Desde la primera aplicación noté mis rojeces más calmadas. Producto increíble."', author:'Paloma R., Madrid'},
      {stars:5, text:'"La crema coreana que buscaba toda la vida. Piel más uniforme y sin imperfecciones."', author:'Inés V., Bilbao'},
      {stars:4, text:'"Funciona muy bien. Tarda un par de semanas en verse el máximo efecto pero vale la pena."', author:'Silvia T., Zaragoza'},
    ],
    complementary: [9, 10, 1],
    img: 'gama_gren_perfect_cream.png',
    imgAlt: 'Crema facial antiimperfecciones Gren Perfect Glow Stop',
    rating: 4.9,
    gama: 'Korean Calm Green',
  },

  /* ===== GAMA PINK IMPERFECTIONS ===== */
  {
    id: 12,
    name: 'Parches Solution Pink',
    category: 'pink',
    categoryLabel: 'Pink Imperfections',
    price: 12.50,
    description: 'Parches hidrocoloides de diferentes tamaños que se adaptan a cada imperfección. Contienen un sérum activo que calma la piel y acelera la recuperación. Lo mejor: puedes aplicar maquillaje encima sin que se noten. Perfectos para el día a día.',
    ingredients: ['Hidrocoloide', 'Sérum Calmante', 'Extracto de Té Verde', 'Centella Asiática', 'Sin fragancia'],
    hasTones: false,
    tones: [],
    reviews: [
      {stars:5, text:'"Los únicos parches con los que puedo poner maquillaje encima. ¡Son invisibles!"', author:'Lucía P., Madrid'},
      {stars:5, text:'"Los tengo en el bolso siempre. En emergencias son una salvación."', author:'Alba C., Valencia'},
      {stars:5, text:'"Diferentes tamaños para diferentes granos. Muy inteligente y efectivo."', author:'Nerea M., Bilbao'},
    ],
    complementary: [13, 14, 15],
    img: 'gama_parches_pink.png',
    imgAlt: 'Parches Solution Pink Glow Stop — Pink Imperfections',
    rating: 5.0,
    gama: 'Pink Imperfections',
  },
  {
    id: 13,
    name: 'Sérum Facial Diurno',
    category: 'pink',
    categoryLabel: 'Pink Imperfections',
    price: 17.50,
    description: 'Sérum facial de día con doble acción: protege tu piel de los factores externos y trata el acné desde lo más profundo. Su fórmula ligera penetra en las capas más profundas de la piel para combatir los brotes activos mientras te protege a lo largo del día.',
    ingredients: ['Ácido Salicílico 1%', 'Niacinamida 5%', 'Filtro UV SPF15', 'Extracto de Algas', 'Vitamina E'],
    hasTones: false,
    tones: [],
    reviews: [
      {stars:5, text:'"Por fin un sérum de día que protege y trata a la vez. Mi piel ha cambiado muchísimo."', author:'Carmen L., Sevilla'},
      {stars:4, text:'"Se nota la diferencia desde la primera semana. Poros más finos y menos brotes."', author:'Teresa G., Granada'},
    ],
    complementary: [12, 14, 15],
    img: 'gama_serum_diurno.png',
    imgAlt: 'Sérum Facial Diurno Glow Stop — Pink Imperfections',
    rating: 4.7,
    gama: 'Pink Imperfections',
  },
  {
    id: 14,
    name: 'Crema de Noche',
    category: 'pink',
    categoryLabel: 'Pink Imperfections',
    price: 23.99,
    description: 'Crema en formato gel para el cuidado nocturno. Su textura ultra ligera se absorbe instantáneamente mientras duermes para reducir la inflamación cutánea. Actúa durante la noche reparando la barrera de la piel y minimizando el aspecto de las imperfecciones.',
    ingredients: ['Retinol 0.05%', 'Ácido Azelaico', 'Extracto de Caléndula', 'Escualeno', 'Ceramidas NP'],
    hasTones: false,
    tones: [],
    reviews: [
      {stars:5, text:'"Me la pongo cada noche y por la mañana la piel está visiblemente más calmada."', author:'Marta H., Madrid'},
      {stars:4, text:'"La textura gel es perfecta para piel grasa. Sin residuo, sin brillos al despertar."', author:'Sandra F., Barcelona'},
    ],
    complementary: [12, 13, 15],
    img: 'gama_crema_noche.png',
    imgAlt: 'Crema de Noche formato gel Glow Stop — Pink Imperfections',
    rating: 4.8,
    gama: 'Pink Imperfections',
  },
  {
    id: 15,
    name: 'Tónico Facial Nocturno',
    category: 'pink',
    categoryLabel: 'Pink Imperfections',
    price: 10.99,
    description: 'Tónico facial de noche ideal para tranquilizar tu piel tras el día. Proporciona una hidratación intensa y recupera el brillo natural de tu piel mientras duermes. Aplícalo tras la limpieza nocturna para preparar la piel para los demás productos de tu rutina.',
    ingredients: ['Agua de Rosa', 'Ácido Hialurónico', 'Extracto de Manzanilla', 'Glicerina Vegetal', 'Zinc PCA'],
    hasTones: false,
    tones: [],
    reviews: [
      {stars:5, text:'"Por la mañana mi piel brilla de una manera increíble. El tónico nocturno funciona."', author:'Patricia N., Valencia'},
      {stars:5, text:'"Es el primer paso de mi rutina de noche y noto que el resto de productos penetran mejor."', author:'Laura D., Córdoba'},
    ],
    complementary: [12, 13, 14],
    img: 'gama_tonico_nocturno.png',
    imgAlt: 'Tónico Facial Nocturno Glow Stop — Pink Imperfections',
    rating: 4.9,
    gama: 'Pink Imperfections',
  },

  /* ===== MASCARILLAS ===== */
  {
    id: 16,
    name: 'Mascarilla Arcilla Rosa & Agua de Rosas',
    category: 'mascarillas',
    categoryLabel: 'Mascarillas',
    price: 8.99,
    description: 'Mascarilla lámina de arcilla rosa combinada con agua de rosas. Purifica los poros en profundidad, calma las rojeces y deja la piel suave y equilibrada. Ideal para pieles sensibles y con tendencia acneica.',
    ingredients: ['Arcilla Rosa', 'Agua de Rosas', 'Extracto de Pétalos', 'Ácido Hialurónico', 'Aloe Vera'],
    hasTones: false,
    tones: [],
    reviews: [
      {stars:5, text:'"Huele increíble y la piel queda muy suave. La uso cada semana sin falta."', author:'Claudia M., Madrid'},
      {stars:4, text:'"Perfecta para pieles sensibles. No irrita y calma las rojeces al instante."', author:'Sara V., Valencia'},
    ],
    complementary: [17, 18, 19],
    img: 'gama_korean_patch.png',
    imgAlt: 'Mascarilla Arcilla Rosa y Agua de Rosas Glow Stop',
    rating: 4.7,
    gama: null,
    maskColor: '#F8BBD9',
  },
  {
    id: 17,
    name: 'Mascarilla Vitamina C',
    category: 'mascarillas',
    categoryLabel: 'Mascarillas',
    price: 8.99,
    description: 'Mascarilla iluminadora con vitamina C estabilizada, extracto de naranja, zanahoria y miel. Unifica el tono, reduce las manchas post-acné y aporta un brillo visible desde la primera aplicación.',
    ingredients: ['Vitamina C 10%', 'Extracto de Naranja', 'Extracto de Zanahoria', 'Miel', 'Niacinamida'],
    hasTones: false,
    tones: [],
    reviews: [
      {stars:5, text:'"Mi piel brilla después de usarla. Las manchas del acné han mejorado notablemente."', author:'Nadia R., Sevilla'},
      {stars:5, text:'"La vitamina C se nota de verdad. Tono más uniforme y luminoso."', author:'Irene P., Barcelona'},
    ],
    complementary: [16, 18, 19],
    img: 'gama_serum_diurno.png',
    imgAlt: 'Mascarilla Vitamina C Glow Stop',
    rating: 4.8,
    gama: null,
    maskColor: '#FF9800',
  },
  {
    id: 18,
    name: 'Mascarilla Cúrcuma, Arcilla & Miel',
    category: 'mascarillas',
    categoryLabel: 'Mascarillas',
    price: 8.99,
    description: 'Mascarilla detox con cúrcuma antiinflamatoria, arcilla purificante y miel humectante. Combate el acné activo, elimina impurezas y nutre la piel dejándola limpia y equilibrada.',
    ingredients: ['Cúrcuma', 'Arcilla Verde', 'Miel de Acacia', 'Extracto de Propóleo', 'Aceite de Árbol de Té'],
    hasTones: false,
    tones: [],
    reviews: [
      {stars:4, text:'"La cúrcuma funciona de verdad contra la inflamación. Mis granos mejoran rápido."', author:'Patricia N., Bilbao'},
      {stars:5, text:'"Olor muy agradable y textura perfecta. La piel queda limpia sin resecarse."', author:'Laura G., Madrid'},
    ],
    complementary: [16, 17, 19],
    img: 'gama_crema_noche.png',
    imgAlt: 'Mascarilla Cúrcuma Arcilla y Miel Glow Stop',
    rating: 4.6,
    gama: null,
    maskColor: '#FDD835',
  },
  {
    id: 19,
    name: 'Mascarilla Arcilla Azul & Agua de Mar',
    category: 'mascarillas',
    categoryLabel: 'Mascarillas',
    price: 8.99,
    description: 'Mascarilla purificante con arcilla azul y agua de mar mineral. Absorbe el exceso de sebo, descongestiona los poros y aporta minerales esenciales para una piel equilibrada y renovada.',
    ingredients: ['Arcilla Azul', 'Agua de Mar', 'Magnesio', 'Sales Minerales', 'Extracto de Algas'],
    hasTones: false,
    tones: [],
    reviews: [
      {stars:5, text:'"Los poros se notan más pequeños después de usarla. Increíble para piel grasa."', author:'Ana B., Zaragoza'},
      {stars:4, text:'"Sensación de frescor inmediata. La uso en verano porque refresca mucho la piel."', author:'Marta C., Alicante'},
    ],
    complementary: [16, 17, 18],
    img: 'gama_tonico_nocturno.png',
    imgAlt: 'Mascarilla Arcilla Azul y Agua de Mar Glow Stop',
    rating: 4.7,
    gama: null,
    maskColor: '#00BCD4',
  },
];

/* ====== Imagen de producto ====== */
function getProductImage(product, small = false) {
  const size = small ? 'style="width:100%;height:100%;object-fit:cover;"' : 'style="width:100%;height:100%;object-fit:cover;border-radius:4px;"';
  return `<img src="${product.img}" alt="${product.imgAlt}" ${size} loading="lazy">`;
}

/* ====== SVG fallback (ya no se usa pero se mantiene por compatibilidad) ====== */
function getProductSVG(type, small = false) {
  const s = small ? 0.6 : 1;
  const w = small ? 80 : 130;
  const h = small ? 110 : 190;

  const svgs = {
    spf: `<svg viewBox="0 0 130 190" width="${w}" height="${h}">
      <defs>
        <linearGradient id="g_spf_${small}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#81C784"/>
          <stop offset="55%" style="stop-color:#4CAF50"/>
          <stop offset="100%" style="stop-color:#F06292"/>
        </linearGradient>
        <linearGradient id="gc_spf_${small}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#D4AF37"/>
          <stop offset="100%" style="stop-color:#B8960C"/>
        </linearGradient>
      </defs>
      <rect x="45" y="5" width="40" height="25" rx="6" fill="url(#gc_spf_${small})"/>
      <rect x="38" y="28" width="54" height="135" rx="10" fill="url(#g_spf_${small})"/>
      <rect x="43" y="35" width="8" height="115" rx="4" fill="white" opacity="0.15"/>
      <rect x="42" y="60" width="46" height="65" rx="5" fill="white" opacity="0.88"/>
      <text x="65" y="82" text-anchor="middle" font-family="Georgia,serif" font-size="6.5" fill="#333" font-weight="bold">GLOW STOP</text>
      <text x="65" y="95" text-anchor="middle" font-family="Georgia,serif" font-size="7" fill="#4CAF50">SPF 50</text>
      <text x="65" y="107" text-anchor="middle" font-family="Georgia,serif" font-size="5" fill="#666">FACIAL SUNSCREEN</text>
      <text x="65" y="117" text-anchor="middle" font-family="Georgia,serif" font-size="5" fill="#F06292">Anti-Acné</text>
      <ellipse cx="65" cy="168" rx="32" ry="6" fill="rgba(0,0,0,0.07)"/>
    </svg>`,
    serum: `<svg viewBox="0 0 130 190" width="${w}" height="${h}">
      <defs>
        <linearGradient id="g_ser_${small}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#F8BBD9"/>
          <stop offset="100%" style="stop-color:#F06292"/>
        </linearGradient>
      </defs>
      <ellipse cx="65" cy="20" rx="10" ry="4" fill="#ccc"/>
      <rect x="60" y="15" width="10" height="12" rx="2" fill="#bbb"/>
      <rect x="55" y="26" width="20" height="8" rx="3" fill="#ddd"/>
      <rect x="48" y="33" width="34" height="120" rx="17" fill="url(#g_ser_${small})"/>
      <rect x="52" y="38" width="6" height="100" rx="3" fill="white" opacity="0.18"/>
      <rect x="51" y="65" width="28" height="55" rx="5" fill="white" opacity="0.85"/>
      <text x="65" y="83" text-anchor="middle" font-family="Georgia,serif" font-size="6" fill="#333" font-weight="bold">GLOW STOP</text>
      <text x="65" y="95" text-anchor="middle" font-family="Georgia,serif" font-size="5.5" fill="#F06292">SÉRUM</text>
      <text x="65" y="107" text-anchor="middle" font-family="Georgia,serif" font-size="4.5" fill="#666">Anti-Acné</text>
      <ellipse cx="65" cy="158" rx="28" ry="5" fill="rgba(0,0,0,0.07)"/>
    </svg>`,
    cleanser: `<svg viewBox="0 0 130 190" width="${w}" height="${h}">
      <defs>
        <linearGradient id="g_cl_${small}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#B2EBF2"/>
          <stop offset="100%" style="stop-color:#4CAF50"/>
        </linearGradient>
        <linearGradient id="gpump_${small}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#D4AF37"/>
          <stop offset="100%" style="stop-color:#B8960C"/>
        </linearGradient>
      </defs>
      <rect x="58" y="5" width="14" height="30" rx="4" fill="url(#gpump_${small})"/>
      <ellipse cx="65" cy="5" rx="7" ry="4" fill="#D4AF37"/>
      <rect x="40" y="33" width="50" height="130" rx="12" fill="url(#g_cl_${small})"/>
      <rect x="44" y="40" width="8" height="110" rx="4" fill="white" opacity="0.15"/>
      <rect x="43" y="65" width="44" height="60" rx="5" fill="white" opacity="0.85"/>
      <text x="65" y="83" text-anchor="middle" font-family="Georgia,serif" font-size="6" fill="#333" font-weight="bold">GLOW STOP</text>
      <text x="65" y="95" text-anchor="middle" font-family="Georgia,serif" font-size="5" fill="#4CAF50">LIMPIADOR</text>
      <text x="65" y="106" text-anchor="middle" font-family="Georgia,serif" font-size="4.5" fill="#666">Purificante</text>
      <ellipse cx="65" cy="168" rx="30" ry="5" fill="rgba(0,0,0,0.07)"/>
    </svg>`,
    moisturizer: `<svg viewBox="0 0 130 190" width="${w}" height="${h}">
      <defs>
        <linearGradient id="g_mo_${small}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#FFF9C4"/>
          <stop offset="100%" style="stop-color:#F9A825"/>
        </linearGradient>
        <linearGradient id="gl_mo_${small}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#D4AF37"/>
          <stop offset="100%" style="stop-color:#B8960C"/>
        </linearGradient>
      </defs>
      <ellipse cx="65" cy="55" rx="35" ry="35" fill="url(#g_mo_${small})"/>
      <ellipse cx="65" cy="50" rx="28" ry="25" fill="url(#gl_mo_${small})"/>
      <rect x="30" y="52" width="70" height="90" rx="10" fill="url(#g_mo_${small})"/>
      <rect x="33" y="58" width="10" height="75" rx="5" fill="white" opacity="0.15"/>
      <rect x="34" y="80" width="62" height="50" rx="5" fill="white" opacity="0.85"/>
      <text x="65" y="97" text-anchor="middle" font-family="Georgia,serif" font-size="5.5" fill="#333" font-weight="bold">GLOW STOP</text>
      <text x="65" y="108" text-anchor="middle" font-family="Georgia,serif" font-size="4.5" fill="#F9A825">HIDRATANTE</text>
      <text x="65" y="119" text-anchor="middle" font-family="Georgia,serif" font-size="4" fill="#666">Anti-Manchas</text>
      <ellipse cx="65" cy="147" rx="35" ry="5" fill="rgba(0,0,0,0.07)"/>
    </svg>`,
    patches: `<svg viewBox="0 0 130 190" width="${w}" height="${h}">
      <defs>
        <linearGradient id="g_pa_${small}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#E8F5E9"/>
          <stop offset="100%" style="stop-color:#C8E6C9"/>
        </linearGradient>
      </defs>
      <rect x="25" y="30" width="80" height="110" rx="8" fill="url(#g_pa_${small})" stroke="#4CAF50" stroke-width="1.5"/>
      <rect x="32" y="50" width="66" height="70" rx="5" fill="white" opacity="0.9"/>
      <text x="65" y="72" text-anchor="middle" font-family="Georgia,serif" font-size="6" fill="#333" font-weight="bold">GLOW STOP</text>
      <text x="65" y="84" text-anchor="middle" font-family="Georgia,serif" font-size="5" fill="#4CAF50">PARCHES</text>
      <text x="65" y="95" text-anchor="middle" font-family="Georgia,serif" font-size="4.5" fill="#666">Anti-Acné Noche</text>
      <text x="65" y="107" text-anchor="middle" font-family="Georgia,serif" font-size="4" fill="#999">72 uds · 3 tamaños</text>
      <circle cx="42" cy="150" r="10" fill="#4CAF50" opacity="0.3"/>
      <circle cx="65" cy="152" r="12" fill="#4CAF50" opacity="0.2"/>
      <circle cx="88" cy="150" r="9" fill="#4CAF50" opacity="0.3"/>
      <ellipse cx="65" cy="145" rx="32" ry="5" fill="rgba(0,0,0,0.07)"/>
    </svg>`,
    mask: `<svg viewBox="0 0 130 190" width="${w}" height="${h}">
      <defs>
        <linearGradient id="g_ma_${small}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#5D4037"/>
          <stop offset="100%" style="stop-color:#4E342E"/>
        </linearGradient>
        <linearGradient id="gcma_${small}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#D4AF37"/>
          <stop offset="100%" style="stop-color:#B8960C"/>
        </linearGradient>
      </defs>
      <ellipse cx="65" cy="55" rx="35" ry="35" fill="url(#g_ma_${small})"/>
      <ellipse cx="65" cy="50" rx="28" ry="25" fill="url(#gcma_${small})"/>
      <rect x="30" y="52" width="70" height="90" rx="10" fill="url(#g_ma_${small})"/>
      <rect x="33" y="60" width="8" height="73" rx="4" fill="rgba(255,255,255,0.1)"/>
      <rect x="34" y="80" width="62" height="48" rx="5" fill="rgba(255,255,255,0.12)"/>
      <text x="65" y="97" text-anchor="middle" font-family="Georgia,serif" font-size="5.5" fill="white" font-weight="bold">GLOW STOP</text>
      <text x="65" y="108" text-anchor="middle" font-family="Georgia,serif" font-size="4.5" fill="#D4AF37">MASCARILLA</text>
      <text x="65" y="119" text-anchor="middle" font-family="Georgia,serif" font-size="4" fill="rgba(255,255,255,0.7)">Arcilla · Carbón</text>
      <ellipse cx="65" cy="147" rx="35" ry="5" fill="rgba(0,0,0,0.07)"/>
    </svg>`,
    pack: `<svg viewBox="0 0 130 190" width="${w}" height="${h}">
      <defs>
        <linearGradient id="g_pk_${small}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#1B5E20"/>
          <stop offset="100%" style="stop-color:#4CAF50"/>
        </linearGradient>
      </defs>
      <rect x="20" y="40" width="90" height="110" rx="8" fill="url(#g_pk_${small})"/>
      <rect x="15" y="30" width="100" height="20" rx="4" fill="#1B5E20"/>
      <line x1="65" y1="15" x2="65" y2="30" stroke="#D4AF37" stroke-width="3"/>
      <path d="M50 15 C50 8 65 5 65 5 C65 5 80 8 80 15Z" fill="#D4AF37"/>
      <rect x="27" y="65" width="76" height="65" rx="5" fill="rgba(255,255,255,0.12)"/>
      <text x="65" y="87" text-anchor="middle" font-family="Georgia,serif" font-size="6.5" fill="white" font-weight="bold">GLOW STOP</text>
      <text x="65" y="100" text-anchor="middle" font-family="Georgia,serif" font-size="5" fill="#D4AF37">PACK RUTINA</text>
      <text x="65" y="111" text-anchor="middle" font-family="Georgia,serif" font-size="4" fill="rgba(255,255,255,0.7)">Completa Anti-Acné</text>
      <text x="65" y="122" text-anchor="middle" font-family="Georgia,serif" font-size="4" fill="rgba(255,255,255,0.5)">3 productos</text>
      <ellipse cx="65" cy="155" rx="38" ry="5" fill="rgba(0,0,0,0.1)"/>
    </svg>`,
    holiday: `<svg viewBox="0 0 130 190" width="${w}" height="${h}">
      <defs>
        <linearGradient id="g_hol_${small}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#1a3a1a"/>
          <stop offset="100%" style="stop-color:#2d5a2d"/>
        </linearGradient>
      </defs>
      <rect x="20" y="38" width="90" height="115" rx="8" fill="url(#g_hol_${small})"/>
      <rect x="17" y="28" width="96" height="18" rx="4" fill="#154215"/>
      <line x1="65" y1="10" x2="65" y2="28" stroke="#D4AF37" stroke-width="3"/>
      <path d="M50 10 C50 3 65 0 65 0 C65 0 80 3 80 10Z" fill="#D4AF37"/>
      <text x="65" y="48" text-anchor="middle" font-family="Georgia,serif" font-size="8" fill="#D4AF37" font-weight="bold">Glow Stop</text>
      <rect x="26" y="60" width="78" height="70" rx="5" fill="rgba(255,255,255,0.08)"/>
      <text x="65" y="82" text-anchor="middle" font-family="Georgia,serif" font-size="5.5" fill="white" font-weight="bold">HOLIDAY</text>
      <text x="65" y="93" text-anchor="middle" font-family="Georgia,serif" font-size="5" fill="#D4AF37">EDITION 2025</text>
      <text x="65" y="105" text-anchor="middle" font-family="Georgia,serif" font-size="4" fill="rgba(255,255,255,0.6)">4 productos · Ed. Limitada</text>
      <circle cx="35" cy="135" r="4" fill="#D4AF37" opacity="0.6"/>
      <circle cx="50" cy="130" r="3" fill="#F06292" opacity="0.5"/>
      <circle cx="80" cy="135" r="4" fill="#D4AF37" opacity="0.6"/>
      <circle cx="95" cy="130" r="3" fill="#F06292" opacity="0.5"/>
      <ellipse cx="65" cy="158" rx="38" ry="5" fill="rgba(0,0,0,0.12)"/>
    </svg>`,
  };
  return svgs[type] || svgs.spf;
}

/* ====== Estado Global ====== */
let cart = JSON.parse(localStorage.getItem('gs_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('gs_wishlist') || '[]');
let currentProductId = null;
let selectedTone = null;

/* ====== INIT ====== */
document.addEventListener('DOMContentLoaded', function () {
  initHeader();
  initMobileMenu();
  initNavigation();
  initSearch();
  initCart();
  initWishlistPanel();
  initLegalTabs();
  initTonoSwatches();
  initCookieBanner();
  updateCartUI();
  updateWishlistUI();

  // Renderizar productos si estamos en products.html
  if (document.getElementById('productsGrid')) {
    renderProducts(PRODUCTS_DATA);
    initProductFilters();
    initURLFilter();
  }
});

/* ====== Header scroll ====== */
function initHeader() {
  const header = document.querySelector('.header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });
}

/* ====== Mobile Menu ====== */
function initMobileMenu() {
  const btn = document.querySelector('.mobile-menu-btn');
  const nav = document.querySelector('.mobile-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    nav.classList.toggle('active');
    document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
  });
  nav.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      btn.classList.remove('active');
      nav.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

/* ====== Navegación activa ====== */
function initNavigation() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  const isProducts = page.includes('products');
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (isProducts && href.includes('products')) link.classList.add('active');
    else if (!isProducts && (href.includes('index') || href === './' || href === '')) link.classList.add('active');
  });
}

/* ====== Renderizar Productos ====== */
function renderProducts(products) {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  if (products.length === 0) {
    grid.innerHTML = '<p style="text-align:center;color:var(--gray-lighter);padding:3rem;font-style:italic;grid-column:1/-1;">No se encontraron productos.</p>';
    return;
  }

  grid.innerHTML = products.map(p => {
    const inWishlist = wishlist.includes(p.id);
    const stars = starsHTML(p.rating, 16);
    return `
    <article class="product-card" data-category="${p.category}" data-id="${p.id}" onclick="openProductModal(${p.id})">
      <div class="product-card-image">
        <div class="product-card-img-wrap">${getProductImage(p, true)}</div>
        <button class="product-wishlist-btn ${inWishlist ? 'active' : ''}" 
          aria-label="Añadir a favoritos" 
          onclick="toggleWishlist(event, ${p.id})">
          <svg class="icon" viewBox="0 0 24 24" style="width:18px;height:18px;">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>
      <div class="product-card-content">
        <span class="product-card-category">${p.categoryLabel}</span>
        ${p.gama ? `<span class="product-card-gama ${p.category}">${p.gama}</span>` : ''}
        <h3 class="product-card-title">${p.name}</h3>
        <div style="display:flex;gap:3px;margin-bottom:6px;">${stars}</div>
        <p class="product-card-description">${p.description.substring(0, 100)}...</p>
        <div class="product-card-footer">
          <span class="product-card-price">${formatPrice(p.price)}</span>
          <button class="btn btn-primary product-card-btn" onclick="quickAddToCart(event, ${p.id})">
            Añadir al Carrito
          </button>
        </div>
      </div>
    </article>`;
  }).join('');
}

/* ====== Filtros ====== */
function initProductFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      filterBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed','false'); });
      this.classList.add('active');
      this.setAttribute('aria-pressed','true');
      filterProducts(this.dataset.filter);
    });
  });
}

function setActiveFilter(filter) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  const btn = document.querySelector(`.filter-btn[data-filter="${filter}"]`);
  if (btn) btn.classList.add('active');
}

function filterProducts(filter) {
  const filtered = filter === 'all' ? PRODUCTS_DATA : PRODUCTS_DATA.filter(p => p.category === filter);
  renderProducts(filtered);
}

function initURLFilter() {
  const params = new URLSearchParams(window.location.search);
  const f = params.get('filter');
  if (f) {
    const btn = document.querySelector(`.filter-btn[data-filter="${f}"]`);
    if (btn) btn.click();
  }
}

/* ====== Modal de Producto ====== */
function openProductModal(productId) {
  const p = PRODUCTS_DATA.find(x => x.id === productId);
  if (!p) return;
  currentProductId = productId;
  selectedTone = null;

  const modal = document.getElementById('productModal');

  // Imagen
  document.getElementById('modalImg').innerHTML = `<img src="${p.img}" alt="${p.imgAlt}" style="width:100%;height:100%;object-fit:contain;border-radius:8px;" loading="lazy">`;

  // Info básica
  document.getElementById('modalCategory').textContent = p.categoryLabel;
  document.getElementById('modalProductTitle').textContent = p.name;
  document.getElementById('modalPrice').textContent = formatPrice(p.price);
  document.getElementById('modalDesc').textContent = p.description;

  // Estrellas
  document.getElementById('modalStars').innerHTML = starsHTML(p.rating, 18) +
    `<span style="font-size:0.85rem;color:var(--gray-lighter);margin-left:6px;">(${p.rating.toFixed(1)})</span>`;

  // Ingredientes
  const ingList = document.getElementById('modalIngredients');
  ingList.innerHTML = p.ingredients.map(i => `<li>${i}</li>`).join('');

  // Tonos
  const toneSection = document.getElementById('modalToneSelector');
  if (p.hasTones && p.tones.length > 0) {
    toneSection.style.display = 'block';
    const tonesContainer = document.getElementById('modalTones');
    tonesContainer.innerHTML = p.tones.map((t, idx) =>
      `<button class="modal-tone-btn" style="background:${t.color};" 
        title="${t.name}" 
        data-tone="${t.name}" 
        aria-label="${t.name}"
        onclick="selectModalTone(this, '${t.name}')">
      </button>`
    ).join('');
    document.getElementById('selectedToneLabel').textContent = 'Selecciona un tono';
  } else {
    toneSection.style.display = 'none';
  }

  // Reseñas
  document.getElementById('modalReviewsList').innerHTML = p.reviews.map(r => `
    <div class="modal-review-item">
      <div class="modal-review-stars">${starsHTML(r.stars, 14)}</div>
      <p class="modal-review-text">${r.text}</p>
      <p class="modal-review-author">— ${r.author}</p>
    </div>
  `).join('');

  // Productos complementarios
  const compGrid = document.getElementById('complementaryGrid');
  const compProducts = PRODUCTS_DATA.filter(x => p.complementary.includes(x.id)).slice(0, 3);
  compGrid.innerHTML = compProducts.map(cp => `
    <div class="complementary-card" onclick="openProductModal(${cp.id})">
      <div class="complementary-card-img">
        <img src="${cp.img}" alt="${cp.imgAlt}" style="width:100%;height:100%;object-fit:cover;" loading="lazy">
      </div>
      <div class="complementary-card-info">
        <p class="complementary-card-name">${cp.name}</p>
        <p class="complementary-card-price">${formatPrice(cp.price)}</p>
        <button class="complementary-add-btn" onclick="quickAddToCart(event, ${cp.id})">+ Añadir al carrito</button>
      </div>
    </div>
  `).join('');

  // Wishlist btn estado
  const wishBtn = document.getElementById('modalWishlist');
  if (wishlist.includes(productId)) {
    wishBtn.classList.add('active');
  } else {
    wishBtn.classList.remove('active');
  }

  // Event del botón añadir carrito
  document.getElementById('modalAddCart').onclick = () => addToCartFromModal();
  document.getElementById('modalWishlist').onclick = () => {
    toggleWishlist(null, productId);
    wishBtn.classList.toggle('active', wishlist.includes(productId));
  };

  // Abrir modal
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function selectModalTone(btn, toneName) {
  document.querySelectorAll('.modal-tone-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  selectedTone = toneName;
  document.getElementById('selectedToneLabel').textContent = '✓ Tono: ' + toneName;
}

function addToCartFromModal() {
  const p = PRODUCTS_DATA.find(x => x.id === currentProductId);
  if (!p) return;
  if (p.hasTones && !selectedTone) {
    showNotification('Por favor, selecciona un tono antes de añadir al carrito', 'warning');
    return;
  }
  addToCart(p.id, p.name, p.price, selectedTone);
  // Animar el botón
  const btn = document.getElementById('modalAddCart');
  const original = btn.innerHTML;
  btn.innerHTML = '✓ ¡Añadido!';
  btn.style.background = '#388E3C';
  setTimeout(() => { btn.innerHTML = original; btn.style.background = ''; }, 1800);
}

// Cerrar modal
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('productModal');
  const closeBtn = document.getElementById('modalClose');
  if (modal && closeBtn) {
    closeBtn.addEventListener('click', closeProductModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProductModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) closeProductModal();
    });
  }
});

function closeProductModal() {
  const modal = document.getElementById('productModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

/* ====== Carrito ====== */
function initCart() {
  const cartBtn = document.getElementById('cartBtn');
  const cartClose = document.getElementById('cartClose');
  const overlayBg = document.getElementById('overlayBg');
  const sidebar = document.getElementById('cartSidebar');
  if (!cartBtn || !sidebar) return;

  cartBtn.addEventListener('click', () => {
    sidebar.classList.add('open');
    overlayBg.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  if (cartClose) cartClose.addEventListener('click', closeCart);
  if (overlayBg) overlayBg.addEventListener('click', () => {
    closeCart();
    closeSearch();
  });
}

function closeCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('overlayBg');
  if (sidebar) sidebar.classList.remove('open');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
}

function addToCart(id, name, price, tone = null) {
  const existing = cart.find(i => i.id === id && i.tone === tone);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, name, price, tone, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showNotification(`${name}${tone ? ' · ' + tone : ''} añadido al carrito`);
  // Abrir el carrito
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('overlayBg');
  if (sidebar) { sidebar.classList.add('open'); overlay.classList.add('active'); document.body.style.overflow = 'hidden'; }
}

function quickAddToCart(e, productId) {
  e.stopPropagation();
  const p = PRODUCTS_DATA.find(x => x.id === productId);
  if (!p) return;
  if (p.hasTones) {
    // Si tiene tonos, abrir modal
    openProductModal(productId);
    showNotification('Selecciona un tono para añadir al carrito', 'info');
    return;
  }
  addToCart(p.id, p.name, p.price);
}

function updateCartQty(id, tone, delta) {
  const item = cart.find(i => i.id === id && i.tone === tone);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => !(i.id === id && i.tone === tone));
  saveCart();
  updateCartUI();
}

function removeFromCart(id, tone) {
  cart = cart.filter(i => !(i.id === id && i.tone === tone));
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('gs_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const countEl = document.getElementById('cartCount');
  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');
  const totalEl = document.getElementById('cartTotal');

  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

  if (countEl) {
    countEl.textContent = totalQty;
    countEl.classList.toggle('visible', totalQty > 0);
  }

  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = '<p class="cart-empty">Tu carrito está vacío</p>';
    if (footerEl) footerEl.style.display = 'none';
  } else {
    itemsEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-info">
          <p class="cart-item-name">${item.name}</p>
          ${item.tone ? `<p style="font-size:0.78rem;color:var(--gray-lighter);">Tono: ${item.tone}</p>` : ''}
          <p class="cart-item-price">${formatPrice(item.price * item.qty)}</p>
          <div class="cart-item-qty">
            <button class="cart-qty-btn" onclick="updateCartQty(${item.id},'${item.tone}',-1)">−</button>
            <span style="font-size:0.9rem;">${item.qty}</span>
            <button class="cart-qty-btn" onclick="updateCartQty(${item.id},'${item.tone}',1)">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id},'${item.tone}')" aria-label="Eliminar">×</button>
      </div>
    `).join('');
    if (footerEl) footerEl.style.display = 'block';
    if (totalEl) totalEl.textContent = formatPrice(totalPrice);
  }
}

/* ====== Wishlist ====== */
function initWishlistPanel() {
  const wishBtn = document.getElementById('wishlistBtn');
  if (!wishBtn) return;
  wishBtn.addEventListener('click', () => {
    if (wishlist.length === 0) {
      showNotification('Tu lista de favoritos está vacía. Añade productos pulsando el corazón ♥', 'info');
    } else {
      const names = wishlist.map(id => {
        const p = PRODUCTS_DATA.find(x => x.id === id);
        return p ? p.name : '';
      }).filter(Boolean);
      showNotification('Favoritos: ' + names.join(', '), 'info');
    }
  });
}

function toggleWishlist(e, productId) {
  if (e) e.stopPropagation();
  const idx = wishlist.indexOf(productId);
  const p = PRODUCTS_DATA.find(x => x.id === productId);
  if (idx >= 0) {
    wishlist.splice(idx, 1);
    if (p) showNotification(`${p.name} eliminado de favoritos`);
  } else {
    wishlist.push(productId);
    if (p) showNotification(`${p.name} añadido a favoritos ♥`);
  }
  localStorage.setItem('gs_wishlist', JSON.stringify(wishlist));
  updateWishlistUI();

  // Actualizar botón en la tarjeta si existe
  document.querySelectorAll(`.product-wishlist-btn`).forEach(btn => {
    const card = btn.closest('[data-id]');
    if (card && parseInt(card.dataset.id) === productId) {
      btn.classList.toggle('active', wishlist.includes(productId));
    }
  });
}

function updateWishlistUI() {
  const countEl = document.getElementById('wishlistCount');
  if (countEl) {
    countEl.textContent = wishlist.length;
    countEl.classList.toggle('visible', wishlist.length > 0);
  }
}

/* ====== Search ====== */
function initSearch() {
  const searchBtn = document.getElementById('searchBtn');
  const overlay = document.getElementById('searchOverlay');
  const closeBtn = document.getElementById('searchClose');
  const input = document.getElementById('searchInput');
  const goBtn = document.getElementById('searchGo');
  if (!searchBtn || !overlay) return;

  searchBtn.addEventListener('click', () => {
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(() => input && input.focus(), 200);
  });

  if (closeBtn) closeBtn.addEventListener('click', closeSearch);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeSearch(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) closeSearch();
  });

  if (input) {
    input.addEventListener('input', debounce(() => doSearch(input.value), 300));
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') doSearch(input.value); });
  }
  if (goBtn) goBtn.addEventListener('click', () => doSearch(input ? input.value : ''));

  document.querySelectorAll('.search-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      if (input) { input.value = tag.dataset.query; doSearch(tag.dataset.query); }
    });
  });
}

function closeSearch() {
  const overlay = document.getElementById('searchOverlay');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
}

function doSearch(query) {
  const resultsEl = document.getElementById('searchResults');
  if (!resultsEl) return;
  const q = query.trim().toLowerCase();
  if (!q) { resultsEl.innerHTML = ''; return; }

  const results = PRODUCTS_DATA.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.categoryLabel.toLowerCase().includes(q) ||
    p.ingredients.some(i => i.toLowerCase().includes(q))
  );

  if (results.length === 0) {
    resultsEl.innerHTML = '<p class="search-no-results">No se encontraron productos para "' + query + '"</p>';
    return;
  }

  resultsEl.innerHTML = results.map(p => `
    <div class="search-result-item" onclick="closeSearch(); ${document.getElementById('productsGrid') ? '' : "window.location='products.html';"} setTimeout(()=>openProductModal(${p.id}),300);">
      <p class="search-result-name">${p.name}</p>
      <p class="search-result-price">${formatPrice(p.price)} · ${p.categoryLabel}</p>
    </div>
  `).join('');
}

/* ====== Tonos en Home ====== */
function initTonoSwatches() {
  const swatches = document.querySelectorAll('.tono-swatch');
  const msg = document.getElementById('tonoSelected');
  swatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      swatches.forEach(s => s.classList.remove('selected'));
      swatch.classList.add('selected');
      if (msg) {
        msg.style.display = 'block';
        msg.textContent = '✓ Tono seleccionado: ' + swatch.dataset.name;
      }
    });
    swatch.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') swatch.click(); });
  });
}

/* ====== Tabs Legales ====== */
function initLegalTabs() {
  document.querySelectorAll('.legal-tab').forEach(tab => {
    tab.addEventListener('click', function () {
      openLegalTab(this.dataset.tab);
    });
  });
}

function openLegalTab(tabId) {
  document.querySelectorAll('.legal-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.legal-content').forEach(c => c.classList.remove('active'));
  const tab = document.querySelector(`.legal-tab[data-tab="${tabId}"]`);
  const content = document.getElementById(`tab-${tabId}`);
  if (tab) tab.classList.add('active');
  if (content) content.classList.add('active');

  // Scroll al section legal
  const legalSection = document.getElementById('legal');
  if (legalSection) {
    setTimeout(() => legalSection.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
  }
}

/* ====== Cookie Banner ====== */
function initCookieBanner() {
  if (localStorage.getItem('gs_cookies_accepted')) return;
  const banner = document.getElementById('cookieBanner');
  if (banner) {
    setTimeout(() => banner.classList.add('visible'), 1500);
  }
}

function acceptCookies() {
  localStorage.setItem('gs_cookies_accepted', '1');
  closeCookieBanner();
}

function manageCookies() {
  openLegalTab('cookies');
  closeCookieBanner();
}

function closeCookieBanner() {
  const banner = document.getElementById('cookieBanner');
  if (banner) banner.classList.remove('visible');
}

/* ====== Notificaciones ====== */
function showNotification(message, type = 'success') {
  // Eliminar notificaciones previas
  document.querySelectorAll('.notification').forEach(n => n.remove());

  const colors = { success: '#4CAF50', warning: '#FF9800', info: '#2196F3' };
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  notification.style.backgroundColor = colors[type] || colors.success;
  document.body.appendChild(notification);

  setTimeout(() => { notification.style.opacity = '1'; notification.style.transform = 'translateY(0)'; }, 10);
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translateY(20px)';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

/* ====== Utilidades ====== */
function formatPrice(price) {
  return price.toFixed(2).replace('.', ',') + ' €';
}

function starsHTML(rating, size = 16) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let html = '';
  for (let i = 0; i < 5; i++) {
    if (i < full) {
      html += `<svg viewBox="0 0 24 24" width="${size}" height="${size}" style="fill:var(--pink-soft);stroke:none;"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`;
    } else if (i === full && half) {
      html += `<svg viewBox="0 0 24 24" width="${size}" height="${size}" style="fill:none;stroke:var(--pink-soft);stroke-width:1.5;"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`;
    } else {
      html += `<svg viewBox="0 0 24 24" width="${size}" height="${size}" style="fill:none;stroke:var(--pink-soft);stroke-width:1.5;opacity:0.4;"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`;
    }
  }
  return html;
}

function debounce(fn, delay) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
}

/* ====== Animaciones al scroll ====== */
document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in-up');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.product-card, .news-card, .review-card, .section-title, .legal-section').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.animationDelay = `${i * 0.05}s`;
    observer.observe(el);
  });
});

/* ====== Smooth scroll ====== */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });
});

console.log('%c🌿 GLOW STOP', 'font-size:22px;font-weight:bold;color:#4CAF50;');
console.log('%c✨ Anti-Acné + Protección Solar', 'font-size:13px;color:#F06292;');

/* ==========================================
   CARRUSEL MASCARILLAS
   ========================================== */
let carouselIndex = 0;

function moveCarousel(dir) {
  const carousel = document.getElementById('mascarillasCarousel');
  if (!carousel) return;
  const cards = carousel.querySelectorAll('.mascarilla-card');
  const total = cards.length;
  const visible = window.innerWidth > 900 ? 4 : window.innerWidth > 600 ? 2 : 1;
  const maxIndex = Math.max(0, total - visible);
  carouselIndex = Math.min(Math.max(carouselIndex + dir, 0), maxIndex);
  const cardWidth = cards[0].offsetWidth + 16; // gap
  carousel.style.transform = `translateX(-${carouselIndex * cardWidth}px)`;
  carousel.style.transition = 'transform 0.4s ease';
}

/* ==========================================
   POP-UP DE BIENVENIDA
   ========================================== */
document.addEventListener('DOMContentLoaded', function () {
  const closeBtn = document.getElementById('popupClose');
  const skipBtn  = document.getElementById('popupSkip');
  const overlay  = document.getElementById('popupOverlay');

  function closePopup() {
    if (overlay) overlay.classList.add('hidden');
    localStorage.setItem('gs_popup_seen', '1');
  }

  if (closeBtn) closeBtn.addEventListener('click', closePopup);
  if (skipBtn)  skipBtn.addEventListener('click', closePopup);
  if (overlay)  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closePopup();
  });
});

function subscribePopup() {
  const email = document.getElementById('popupEmail');
  if (!email) return;
  const val = email.value.trim();
  if (!val || !val.includes('@')) {
    showNotification('Por favor, introduce un correo válido', 'warning');
    return;
  }
  localStorage.setItem('gs_popup_seen', '1');
  localStorage.setItem('gs_subscribed', '1');
  document.getElementById('popupOverlay').classList.remove('active');
  showNotification('¡Bienvenida al Club! Tu código GLOW10 está de camino 💌');
}

/* ==========================================
   CHECKOUT COMPLETO
   ========================================== */
let currentStep = 1;

document.addEventListener('DOMContentLoaded', function () {
  const checkoutBtn  = document.getElementById('checkoutBtn');
  const checkoutClose = document.getElementById('checkoutClose');
  const checkoutModal = document.getElementById('checkoutModal');
  const overlay       = document.getElementById('overlayBg');

  if (checkoutBtn) checkoutBtn.addEventListener('click', openCheckout);
  if (checkoutClose) checkoutClose.addEventListener('click', closeCheckout);

  // Cerrar al hacer click fuera
  if (checkoutModal) {
    checkoutModal.addEventListener('click', function (e) {
      if (e.target === checkoutModal) closeCheckout();
    });
  }

  // Formateo automático número tarjeta
  const cardInput = document.getElementById('fcardnum');
  if (cardInput) {
    cardInput.addEventListener('input', function () {
      let val = this.value.replace(/\D/g, '').substring(0, 16);
      this.value = val.replace(/(.{4})/g, '$1 ').trim();
    });
  }
});

function openCheckout() {
  // Cerrar carrito
  const sidebar = document.getElementById('cartSidebar');
  if (sidebar) sidebar.classList.remove('open');

  // Rellenar resumen
  fillOrderSummary();

  const modal = document.getElementById('checkoutModal');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    goToStep(1);
  }
}

function closeCheckout() {
  const modal = document.getElementById('checkoutModal');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';
  currentStep = 1;
}

function goToStep(n) {
  currentStep = n;
  // Actualizar paneles
  for (let i = 1; i <= 4; i++) {
    const panel = document.getElementById('panel' + i);
    const step  = document.getElementById('step' + i);
    if (panel) panel.classList.toggle('active', i === n);
    if (step) {
      step.classList.toggle('active', i === n);
      step.classList.toggle('done', i < n);
    }
  }
  // Si llegamos al paso 3, actualizar resumen
  if (n === 3) fillOrderSummary();
}

function fillOrderSummary() {
  const container = document.getElementById('orderSummaryItems');
  if (!container) return;

  const subtotal  = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping  = getShippingCost();
  const total     = subtotal + shipping;

  container.innerHTML = `
    <h4 style="font-family:var(--font-lusita);font-size:1rem;margin-bottom:var(--spacing-sm);">Resumen del pedido</h4>
    ${cart.map(item => `
      <div class="order-summary-item">
        <span>${item.name}${item.tone ? ' · ' + item.tone : ''} ×${item.qty}</span>
        <span>${formatPrice(item.price * item.qty)}</span>
      </div>
    `).join('')}
    <div class="order-summary-item" style="color:var(--green-primary);">
      <span>Envío</span>
      <span>${shipping === 0 ? 'Gratis' : formatPrice(shipping)}</span>
    </div>
  `;

  const totalEl = document.getElementById('orderSummaryTotal');
  if (totalEl) totalEl.textContent = formatPrice(total);
}

function getShippingCost() {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const express  = document.querySelector('input[name="shipping"]:checked');
  if (express && express.value === 'express') return 7.95;
  return subtotal >= 50 ? 0 : 3.95;
}

function confirmOrder() {
  if (cart.length === 0) {
    showNotification('Tu carrito está vacío', 'warning');
    return;
  }
  // Generar número de pedido aleatorio
  const orderNum = 'GS-' + Date.now().toString().slice(-6);
  const el = document.getElementById('orderNum');
  if (el) el.textContent = orderNum;

  // Vaciar carrito
  cart = [];
  saveCart();
  updateCartUI();

  goToStep(4);
}

/* ==========================================
   CARRITO — INFO DE ENVÍO DINÁMICA
   ========================================== */
function updateShippingInfo() {
  const infoEl = document.getElementById('cartShippingInfo');
  const subEl  = document.getElementById('cartSubtotal');
  if (!infoEl || !subEl) return;

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  subEl.textContent = formatPrice(subtotal);

  if (subtotal === 0) {
    infoEl.textContent = '';
  } else if (subtotal >= 50) {
    infoEl.innerHTML = '🎉 ¡Envío gratuito desbloqueado!';
  } else {
    const remaining = (50 - subtotal).toFixed(2).replace('.', ',');
    infoEl.innerHTML = `Añade <strong>${remaining} €</strong> más para envío gratuito`;
  }

  // Actualizar total con envío estimado
  const shipping = subtotal >= 50 ? 0 : 3.95;
  const total    = subtotal + shipping;
  const totalEl  = document.getElementById('cartTotal');
  if (totalEl) totalEl.textContent = formatPrice(total);
}

// Sobrescribir updateCartUI para incluir envío
const _originalUpdateCartUI = updateCartUI;
function updateCartUI() {
  _originalUpdateCartUI();
  updateShippingInfo();
}

/* ==========================================
   IMÁGENES MÚLTIPLES POR PRODUCTO EN MODAL
   ========================================== */
// Mapa de imágenes extra por producto (envase, textura, aplicación)
const PRODUCT_EXTRA_IMGS = {
  1:  ['img_solar_spf50.png',         'img_solar_collection.png',    'img_serum_gel.jpg'],
  2:  ['img_serum_gel.jpg',           'img_productos_marmol.png',    'img_solar_collection.png'],
  3:  ['img_productos_marmol.png',    'img_serum_gel.jpg',           'img_solar_spf50.png'],
  4:  ['img_productos_marmol.png',    'img_holiday_pack.png',        'img_solar_collection.png'],
  5:  ['img_solar_collection.png',    'img_solar_spf50.png',         'img_serum_gel.jpg'],
  6:  ['img_productos_marmol.png',    'img_serum_gel.jpg',           'img_solar_spf50.png'],
  7:  ['img_serum_gel.jpg',           'img_productos_marmol.png',    'img_solar_collection.png'],
  8:  ['img_holiday_pack.png',        'img_solar_collection.png',    'img_productos_marmol.png'],
  9:  ['gama_korean_serum.png',       'gama_gren_perfect_cream.png', 'gama_korean_patch.png'],
  10: ['gama_korean_patch.png',       'gama_korean_serum.png',       'gama_gren_perfect_cream.png'],
  11: ['gama_gren_perfect_cream.png', 'gama_korean_serum.png',       'gama_korean_patch.png'],
  12: ['gama_parches_pink.png',       'gama_serum_diurno.png',       'gama_crema_noche.png'],
  13: ['gama_serum_diurno.png',       'gama_parches_pink.png',       'gama_tonico_nocturno.png'],
  14: ['gama_crema_noche.png',        'gama_parches_pink.png',       'gama_tonico_nocturno.png'],
  15: ['gama_tonico_nocturno.png',    'gama_crema_noche.png',        'gama_serum_diurno.png'],
};

let activeThumb = 0;

function buildModalGallery(productId, mainImg, mainAlt) {
  const extras = PRODUCT_EXTRA_IMGS[productId] || [mainImg];
  const allImgs = [mainImg, ...extras.filter(i => i !== mainImg)].slice(0, 3);

  const mainEl = document.getElementById('modalImg');
  if (!mainEl) return;

  mainEl.innerHTML = `
    <div class="modal-gallery">
      <div class="modal-gallery-main">
        <img id="modalMainImg" src="${allImgs[0]}" alt="${mainAlt}" loading="eager">
      </div>
      <div class="modal-gallery-thumbs">
        ${allImgs.map((src, i) => `
          <button class="modal-thumb ${i === 0 ? 'active' : ''}" onclick="setModalThumb(${i}, '${src}', '${mainAlt}')" aria-label="Ver imagen ${i + 1}">
            <img src="${src}" alt="Vista ${i + 1}" loading="lazy">
          </button>
        `).join('')}
      </div>
    </div>
  `;
  activeThumb = 0;
}

function setModalThumb(idx, src, alt) {
  const mainImg = document.getElementById('modalMainImg');
  if (mainImg) {
    mainImg.style.opacity = '0';
    setTimeout(() => {
      mainImg.src = src;
      mainImg.alt = alt;
      mainImg.style.opacity = '1';
    }, 150);
  }
  document.querySelectorAll('.modal-thumb').forEach((t, i) => {
    t.classList.toggle('active', i === idx);
  });
  activeThumb = idx;
}

/* ==========================================
   SOBRESCRIBIR openProductModal PARA GALERÍA
   ========================================== */
const _originalOpenModal = openProductModal;
function openProductModal(productId) {
  _originalOpenModal(productId);
  // Reemplazar imagen simple por galería
  const p = PRODUCTS_DATA.find(x => x.id === productId);
  if (p) buildModalGallery(productId, p.img, p.imgAlt);
}

/* ==========================================
   ESTILOS DE GALERÍA INYECTADOS DINÁMICAMENTE
   ========================================== */
(function injectGalleryStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .modal-gallery { width:100%; }
    .modal-gallery-main { width:100%; height:280px; border-radius:8px; overflow:hidden; background:var(--beige-light); margin-bottom:10px; }
    .modal-gallery-main img { width:100%; height:100%; object-fit:contain; transition:opacity 0.15s ease; }
    .modal-gallery-thumbs { display:flex; gap:8px; justify-content:center; }
    .modal-thumb { width:72px; height:72px; border:2px solid rgba(0,0,0,0.1); border-radius:6px; overflow:hidden; cursor:pointer; background:none; padding:0; transition:border-color 0.2s ease, transform 0.2s ease; flex-shrink:0; }
    .modal-thumb:hover { transform:scale(1.05); border-color:var(--green-light); }
    .modal-thumb.active { border-color:var(--green-primary); }
    .modal-thumb img { width:100%; height:100%; object-fit:cover; }
  `;
  document.head.appendChild(style);
})();

