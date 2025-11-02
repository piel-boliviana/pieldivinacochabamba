const products=[
  {id:1,title:'Skin1004 Limpiador Tea Trica BHA Foam 125ml',brand:'SKIN1004',price:265,old:null,offer:false,category:'Facial',
   desc:'Limpiador con BHA ideal para piel mixta a grasa y con tendencia al acné. Limpia exceso de sebo y desechos mientras calma con Pine Tree Complex y Cica (Centella). Árbol de Té + Cica = Té‑Trica: mezcla natural que ayuda a tratar inflamación e infección; la Centella alivia la piel irritada y sensible.',
   skin:'Mixta a grasa, con tendencia al acné; sensible/irritada.',
   usage:'Aplicar sobre rostro húmedo, masajear suavemente y enjuagar. Usar mañana y/o noche.',
   comp:'BHA (Ácido Salicílico) • Árbol de Té • Pine Tree Complex • Centella Asiática (Cica). 125 ml.',
   img:'assets/products/skin1004-teatrica-bha-foam-125ml.jpg'},
  {id:2,title:'REEDLE SHOT 100/ Microagujas 50ml',brand:'VT',price:380,old:null,offer:false,category:'Facial',
   desc:'Esencia con tecnología de microagujas que estimula la producción de colágeno, mejora la textura y realza el tono. Enriquecido con Centella Asiática para calmar, reducir enrojecimiento y promover una piel saludable y luminosa.',
   skin:'Todo tipo; ideal para textura irregular, poros y piel sensible/irritada.',
   usage:'Aplicar como primer paso tras la limpieza en la noche, 2–3 veces por semana e incrementar según tolerancia. Extender suavemente evitando el contorno de ojos; usar protector solar al día siguiente.',
   comp:'Cica Reedle™ (microagujas) • Centella Asiática • Complejos calmantes.',
   img:'assets/products/vt-reedle-shot-100-50ml.jpg'},
  {id:3,title:'Skin1004 Soothing Cream 75ml',brand:'SKIN1004',price:295,old:null,offer:false,category:'Facial',
   desc:'Crema tipo gel súper calmante con tres lípidos epidérmicos reales para ayudar a reparar la barrera cutánea. Calma y repone hidratación mientras fortalece la piel.',
   skin:'Todo tipo de piel; ideal para piel sensible o con barrera comprometida.',
   usage:'Aplicar como último paso de la rutina (día/noche). Extender sobre rostro y cuello. De día finalizar con protector solar.',
   comp:'Extracto de Centella Asiática • Ceramida • Ácido Graso • Colesterol. 75 ml.',
   img:'assets/products/skin1004-soothing-cream-75ml.jpg'},
  {id:4,title:'MIXSOON Soondy Centella Essence 100ml',brand:'MIXSOON',price:390,old:null,offer:false,category:'Facial',
   desc:'Esencia calmante para pieles sensibles e irritadas. 100% de ingrediente realmente necesario para tu piel, con una formulación tipo agua concentrada que entrega nutrientes rápida y profundamente y ayuda a aliviar el estrés de la piel caliente.',
   skin:'Todo tipo; ideal para piel sensible/irritada y enrojecida.',
   usage:'Aplicar tras el tónico o como tónico/primer paso. Puede usarse en capas (7-skin method) o en compresas en zonas sensibles.',
   comp:'Centella Asiática (Cica) 100% • Textura acuosa concentrada. 100 ml.',
   img:'assets/products/mixsoon-soondy-centella-essence-100ml.jpg'},
  {id:5,title:'APLB Pastillas Suplemento Coreano Glutation',brand:'APLB',price:380,old:null,offer:false,category:'Suplemento',
   desc:'Tabletas con ingredientes de efecto antioxidante para combatir radicales libres. Formuladas con Glutatión que ayuda a disminuir la melanina y aporta luminosidad. Apoya la absorción de nutrientes en el organismo.',
   skin:'Apto para todo tipo de piel. Suplemento de belleza (consumo).',
   usage:'Ingesta según indicación del fabricante. Complementar con una rutina de cuidado facial y protector solar diario.',
   comp:'Glutatión 3% • Niacinamida 15.5% • Vitaminas B2, B6, D, E • Zinc • Selenio.',
   img:'assets/products/aplb-glutathione-tablet.jpg'},
  {id:6,title:'Skin1004 Gel hidratante Poremizing',brand:'SKIN1004',price:300,old:null,offer:false,category:'Facial',
   desc:'Hidratante multifuncional en gel que ayuda a reducir la apariencia de poros mientras repone la piel. Con Sal Rosa del Himalaya rica en minerales que purifica y rejuvenece. Adenosina y Aloe Vera mejoran la elasticidad y, junto con Niacinamida, dejan la piel iluminada y revitalizada. Textura ligera con efecto de enfriamiento e hidratación profunda.',
   skin:'Todo tipo; ideal para piel mixta/grasa con poros visibles.',
   usage:'Aplicar como último paso de la rutina sobre rostro y cuello. Puede usarse mañana y noche. De día finalizar con protector solar.',
   comp:'Sal Rosa del Himalaya • Adenosina • Extracto de Hoja de Aloe Vera • Niacinamida.',
   img:'assets/products/skin1004-poremizing-gel-cream.jpg'},
  {id:7,title:'Arcilla para limpiador poros Skin1004',brand:'SKIN1004',price:280,old:null,offer:false,category:'Facial',
   desc:'Stick de arcillas que purifica e hidrata. Con 18% de caolín + 4 tipos de arcilla y polvo de frijol rojo para absorber sebo y limpiar poros. Calma con Centella, Aloe y Calamina. Aplicación fácil con efecto terapéutico.',
   skin:'Mixta a grasa con poros visibles; adecuada para piel con exceso de sebo.',
   usage:'Aplicar el stick sobre piel limpia y seca en zona T o rostro completo evitando ojos y labios. Dejar actuar 5–10 minutos y enjuagar. Usar 2–3 veces por semana.',
   comp:'Caolín (18%) • Complejo de 4 arcillas • Polvo de frijol rojo • Centella Asiática • Aloe Vera • Calamina.',
   img:'assets/products/skin1004-poremizing-clay-stick.jpg'},
  {id:8,title:'APLB Body Lotion Tranexámico + Niacinamida 300ml',brand:'APLB',price:400,old:null,offer:false,category:'Corporal',
   desc:'Loción corporal coreana que hidrata a profundidad y ayuda a devolver el tono natural de la piel gracias al Ácido Tranexámico y la Niacinamida.',
   skin:'Todo tipo de piel.',
   usage:'Aplicar sobre la piel limpia del cuerpo con masajes hasta su total absorción. Uso diario. Recomendado complementar con protector solar.',
   comp:'Ácido Tranexámico • Niacinamida • Fórmula hipoalergénica nutritiva. 300 ml.',
   img:'assets/products/aplb-body-lotion-tranex-niac-300ml.jpg'},
  {id:9,title:'DR ALTHEA VITC BOOSTER 63%',brand:'DR. ALTHEA',price:380,old:null,offer:false,category:'Facial',
   desc:'Suero potenciador iluminador e hidratante con 63% de agua de Hippophae Rhamnoides (Espino Amarillo) y ácido tranexámico. Ayuda a unificar el tono y mejorar la apariencia de manchas, siendo suave para pieles sensibles.',
   skin:'Apto para todo tipo de piel, incluida piel sensible.',
   usage:'Aplicar 2–3 gotas sobre rostro y cuello después de la limpieza y el tónico. Usar de día y/o noche. De día finalizar con protector solar. Evitar el contorno de ojos.',
   comp:'63% Hippophae Rhamnoides (Sea Buckthorn) Water • Ácido Tranexámico • Derivados de Vitamina C • Humectantes.',
   img:'assets/products/dr-althea-vitc-63.jpg'},
  {id:10,title:'APLB Serúm Niacinamida Glutathione',brand:'APLB',price:250,old:null,offer:false,category:'Facial',
   desc:'Suero que ilumina, hidrata y mejora la elasticidad de la piel. Con Glutatión, Niacinamida y Centella Asiática para un acabado sano y glowy. Ácido Hialurónico y Beta‑Glucanos brindan hidratación profunda. 40 ml.',
   skin:'Todo tipo de piel, incluso sensible.',
   usage:'Aplicar 2–3 gotas sobre rostro limpio después del tónico. Usar mañana y/o noche. De día finalizar con protector solar.',
   comp:'Glutatión • Niacinamida • Centella Asiática • Ácido Hialurónico • Beta‑Glucanos',
   img:'assets/products/aplb-niacinamide-glutathione.jpg'},
  {id:11,title:'Aceite limpiador Skin1004 Centella',brand:'SKIN1004',price:380,old:null,offer:false,category:'Facial',
   desc:'Aceite limpiador multifuncional que elimina completamente el maquillaje e impurezas mientras aporta una rica combinación de nutrientes derivados de la Centella de Madagascar.',
   skin:'Todo tipo de piel, incluida sensible.',
   usage:'Aplicar 2–3 pumps sobre rostro seco y masajear para disolver maquillaje y suciedad. Emulsionar con agua y enjuagar. Continuar con limpiador acuoso.',
   comp:'Aceites ligeros + Extracto de Centella Asiática • Fórmula de enjuague fácil.',
   img:'assets/products/skin1004-centella-cleansing-oil.jpg'}
  ,{id:12,title:'Mixsoon Bean Cleansing Oil 195ml',brand:'MIXSOON',price:370,old:null,offer:false,category:'Facial',
   desc:'Aceite limpiador que hidrata mientras elimina eficazmente maquillaje e impurezas. Elaborado con ingredientes fermentados de la Bean essence (lactobacilos, soja fermentada, filtrado de semilla de cebada) que aportan vitaminas y proteínas. Textura ligera que no deja residuos y brinda sensación fresca e hidratada. Limpieza profunda incluso para maquillaje resistente al agua.',
   skin:'Todo tipo de piel.',
   usage:'Aplicar 2–3 pumps sobre rostro seco, masajear para disolver el maquillaje, emulsionar con agua y enjuagar. Seguir con limpiador acuoso.',
   comp:'Complejo fermentado Bean Essence (Lactobacillus • Soja fermentada • Filtrado de semilla de cebada) • Aceites ligeros.',
   img:'assets/products/mixsoon-bean-cleansing-oil-195ml.jpg'}
  ,{id:13,title:'Skin1004 Tone Brightening 100ml',brand:'SKIN1004',price:430,old:null,offer:false,category:'Facial',
   desc:'Suero concentrado de rápida absorción que ayuda a prevenir y atenuar manchas, dejando la piel radiante e hidratada. Con 77% de extracto de Centella Asiática para calmar e hidratar, MadeWhite (madecassoside encapsulado) para estabilidad e iluminación, y 2% de Ácido Tranexámico que inhibe la producción de melanina por exposición solar.',
   skin:'Todo tipo; ideal para piel con manchas, tono opaco o desigual.',
   usage:'Aplicar 2–3 gotas sobre rostro y cuello después del tónico. Usar mañana y/o noche. De día finalizar con protector solar.',
   comp:'77% Extracto de Centella Asiática • MadeWhite (Madecassoside encapsulado) • 2% Ácido Tranexámico.',
   img:'assets/products/skin1004-tone-brightening-100ml.jpg'}
  ,{id:14,title:'MIXSOON Protector Centella Suncream 50ml',brand:'MIXSOON',price:295,old:null,offer:false,category:'Facial',
   desc:'Protector solar con textura de esencia ligera que hidrata, protege y calma con extracto de Centella Asiática. Acabado glowy natural, sin grasa ni residuo blanco.',
   skin:'Todo tipo; ideal para piel sensible que busca confort diario.',
   usage:'Aplicar como último paso de la rutina por la mañana y reaplicar cada 2–3 horas si hay exposición solar.',
   comp:'SPF50+ PA++++ • Extracto de Centella Asiática • Filtros UV modernos.',
   img:'assets/products/mixsoon-centella-suncream-50ml.jpg'}
  ,{id:15,title:'Dr Althea 345 Relief Cream 50ml',brand:'DR. ALTHEA',price:500,old:null,offer:false,category:'Facial',
   desc:'Crema vegana de textura ligera diseñada para regenerar y desinflamar la piel. Ideal para brotes y manchas post‑acné: hidrata profundamente, reduce la inflamación, regula el sebo y unifica el tono. Sin colorantes ni fragancias, apta para piel sensible.',
   skin:'Mixta a grasa; sensible/irritada; con brotes o hiperpigmentación post‑acné.',
   usage:'Aplicar como último paso de la rutina sobre rostro y cuello. Usar mañana y/o noche. De día finalizar con protector solar.',
   comp:'Niacinamida • Pantenol • Centella Asiática • Complejos calmantes.',
   img:'assets/products/dr-althea-345-relief-cream.jpg'}
  ,{id:16,title:'MIXSOON Hyaluronic Acid Serum 300ml',brand:'MIXSOON',price:430,old:null,offer:false,category:'Facial',
   desc:'Suero con agua de glaciar y ácido hialurónico que aporta un efecto plump y jugoso. Textura ligera de rápida absorción que crea una capa hidratante y ayuda a reparar la barrera sin sensación pegajosa. Por su consistencia ligera puede usarse como tónico o esencia. 300 ml.',
   skin:'Todo tipo; ideal para piel deshidratada o con barrera comprometida.',
   usage:'Aplicar tras la limpieza y/o tónico. Puede usarse en capas o como esencia/tónico. Continuar con crema hidratante. Uso AM/PM.',
   comp:'Agua de glaciar • Ácido Hialurónico (múltiples pesos) • Humectantes.',
   img:'assets/products/mixsoon-hyaluronic-acid-serum-300ml.jpg'}
  ,{id:17,title:'Skin1004 Tóner Poremizing 210ml',brand:'SKIN1004',price:330,old:null,offer:false,category:'Facial',
   desc:'Tónico suave que exfolia el exceso de sebo y células muertas para ayudar a minimizar la apariencia de poros y mejorar la salud de la piel. Controla la producción de sebo a largo plazo y deja una sensación fresca.',
   skin:'Mixta a grasa con poros visibles; adecuada para piel con exceso de sebo.',
   usage:'Aplicar con las manos o con un algodón después de la limpieza, evitando contorno de ojos. Uso diario AM/PM según tolerancia.',
   comp:'Complejo Poremizing con minerales (Sal Rosa) • Ácidos suaves exfoliantes • Centella.',
   img:'assets/products/skin1004-poremizing-toner-210ml.jpg'}
  ,{id:18,title:'ETUDE Sérum de pestañas My Lash Serum 9g',brand:'ETUDE',price:170,old:null,offer:false,category:'Maquillaje',
   desc:'Serum diario que promueve pestañas fuertes y saludables. Fortalece la vitalidad del vello para prevenir la caída y aporta nutrición y confort a pestañas y línea de ojos cansada.',
   skin:'Apto para todo tipo; uso en pestañas.',
   usage:'Antes de dormir, aplicar cepillando desde la raíz hasta las puntas de las pestañas. Usar diariamente.',
   comp:'Pantenol • Extracto de baya de cornejo y otros agentes nutritivos. Contenido: 9 g.',
   img:'assets/products/etude-my-lash-serum-9g.jpg'}
  ,{id:19,title:'Skin1004 Ampoule Foam Limpiador base agua 125ml',brand:'SKIN1004',price:260,old:null,offer:false,category:'Facial',
   desc:'Espuma limpiadora con 84% de Centella Asiática y bicarbonato de sodio para limpiar, calmar y refrescar la piel cansada e irritada. Fórmula con ingredientes de certificación EWG, adecuada para pieles sensibles.',
   skin:'Todo tipo; ideal para piel sensible o irritada.',
   usage:'Emulsionar una pequeña cantidad con agua y masajear suavemente por todo el rostro en movimientos circulares. Aclarar con abundante agua.',
   comp:'84% Extracto de Centella Asiática • Bicarbonato de sodio • Ingredientes EWG.',
   img:'assets/products/skin1004-ampoule-foam-125ml.jpg'}
  ,{id:20,title:'APLB Mascarilla Glutatión + Niacinamida 25ml',brand:'APLB',price:40,old:null,offer:false,category:'Facial',
   desc:'Sheet mask ultra adhesiva con Microfluidizer Glutathione, Niacinamida y Extracto de Centella Asiática. Aporta hidratación fresca y cuidado elástico, mejora la adhesión y absorción de activos en la piel, y protege con pH suave cercano al de una piel saludable.',
   skin:'Todo tipo de piel, incluso sensible.',
   usage:'Aplicar sobre rostro limpio y tonificado. Dejar actuar 10–20 minutos y retirar. Masajear el excedente hasta su absorción.',
   comp:'Microfluidizer Glutathione  • Niacinamida • Extracto de Centella Asiática • Tejido de celulosa ultra adhesivo. 25 ml.',
   img:'assets/products/aplb-gluta-niac-sheet-mask-25ml.jpg'}
  ,{id:21,title:'TOCOBO Cica Cooling Sun Stick 18g',brand:'TOCOBO',price:220,old:null,offer:false,category:'Facial',
   desc:'Protector solar en barra SPF50+ PA++++ ideal para piel sensible y con tendencia al acné. Con Complejo de CICA fermentada para efecto refrescante y antiinflamatorio; Ácido Hialurónico y Menta para mantener la piel fresca e hidratada. Formato en barra fácil de reaplicar.',
   skin:'Todo tipo; especialmente piel sensible/mixta-grasa.',
   usage:'Aplicar uniformemente como último paso de la rutina por la mañana. Reaplicar cada 2–3 horas. Ideal para llevar y retocar sobre maquillaje.',
   comp:'SPF50+ PA++++ • CICA Fermentada (Centella) • Ácido Hialurónico • Extracto de Menta. 18 g.',
   img:'assets/products/tocobo-cica-cooling-sun-stick-18g.jpg'}
  ,{id:22,title:'KSECRET Crema Retinal Seoul1988 50ml',brand:'KSECRET',price:450,old:null,offer:false,category:'Facial',
   desc:'Crema con liposomas de retinal al 1% y filtrado de fermento de arroz para reducir líneas finas y arrugas, mejorar elasticidad y firmeza. Con tres tipos de péptidos, bakuchiol y vitamina C para estimular colágeno, aportar antioxidantes y dar luminosidad. Textura suave, cremosa y de rápida absorción con acabado no graso.',
   skin:'Todo tipo; ideal para piel con signos de envejecimiento. Introducir gradualmente en pieles sensibles.',
   usage:'Aplicar por la noche sobre piel seca después del sérum, evitando contorno de ojos. Usar 2–3 veces por semana y aumentar según tolerancia. De día, imprescindible protector solar.',
   comp:'Retinal liposomado 1% • Fermento de arroz • Péptidos (triple complejo) • Bakuchiol • Vitamina C. 50 ml.',
   img:'assets/products/ksecret-retinal-seoul1988-50ml.jpg'}
  ,{id:23,title:'MEDICUBE Collagen Night Wrapping Mask 75ml',brand:'MEDICUBE',price:425,old:null,offer:false,category:'Facial',
   desc:'Mascarilla nocturna de colágeno que aumenta elasticidad y luminosidad mientras duermes. Reafirma y revitaliza la piel opaca; con niacinamida para mejorar textura, minimizar poros y suavizar líneas finas.',
   skin:'Todo tipo; ideal para piel opaca o con líneas finas.',
   usage:'Como último paso de la rutina nocturna, aplicar una capa uniforme evitando ojos y labios. Dejar actuar toda la noche y enjuagar por la mañana.',
   comp:'Extracto de Colágeno • Niacinamida • Ceramide NP y agentes nutritivos. 75 ml.',
   img:'assets/products/medicube-collagen-wrapping-mask-75ml.jpg'}
  ,{id:24,title:'Skin1004 Tea Trica Ampoule 100ml',brand:'SKIN1004',price:350,old:null,offer:false,category:'Facial',
   desc:'Ampolla con agua de Árbol de Té y extracto de Centella Asiática para calmar brotes e irritación. Con ANTI‑SEBUM (HD) y extracto de flor de onagra para controlar el sebo y minimizar poros. Textura líquida ligera y refrescante de rápida absorción sin pegajosidad.',
   skin:'Mixta a grasa y/o piel con tendencia al acné; sensible/irritada.',
   usage:'Aplicar 2–3 gotas tras el tónico y antes de la crema. Uso AM/PM. De día finalizar con protector solar.',
   comp:'Agua de Árbol de Té • Extracto de Centella Asiática • ANTI‑SEBUM (HD) • Extracto de flor de onagra. 100 ml.',
   img:'assets/products/skin1004-teatrica-ampoule-100ml.jpg'}
  ,{id:25,title:'Skin1004 Protector Tone Brightening 50ml',brand:'SKIN1004',price:275,old:null,offer:false,category:'Facial',
   desc:'Protector solar SPF50+ PA++++ de la línea Tone Brightening. Ayuda a unificar el tono y aportar luminosidad mientras protege de la radiación UV.',
   skin:'Todo tipo de piel.',
   usage:'Aplicar generosamente como último paso de la rutina por la mañana y reaplicar cada 2–3 horas con exposición solar.',
   comp:'Filtros UV + Complejo Tone Brightening con Centella para luminosidad. 50 ml.',
   img:'assets/products/skin1004-tone-brightening-sunscreen-50ml.jpg'}
  ,{id:26,title:'Skin1004 Poremizing Fresh Ampoule 100ml',brand:'SKIN1004',price:370,old:null,offer:false,category:'Facial',
   desc:'Sérum/ampolla que reduce la apariencia de poros y deja la piel suave. Con Sal Rosa del Himalaya rica en minerales para limpiar poros e impurezas y regular el sebo. El extracto de Centella calma, hidrata y ayuda a reparar daños como manchas oscuras, hiperpigmentación y enrojecimiento.',
   skin:'Mixta a grasa con poros dilatados; piel con manchas y enrojecimiento.',
   usage:'Aplicar 2–3 gotas sobre rostro y cuello tras el tónico. Usar mañana y/o noche. De día finalizar con protector solar.',
   comp:'Sal Rosa del Himalaya • Extracto de Centella Asiática • Complejos calmantes.',
   img:'assets/products/skin1004-poremizing-fresh-ampoule-100ml.jpg'}
  ,{id:27,title:'Skin1004 Hyalu‑Cica Water‑Fit Sun Serum 50ml',brand:'SKIN1004',price:255,old:null,offer:false,category:'Facial',
   desc:'#cleanbeauty protector solar nano‑químico SPF50+ PA++++ que bloquea rayos UV mientras hidrata. Aporta beneficios antiedad y acabado hidratado y fresco.',
   skin:'Todo tipo; ideal para piel que busca hidratación ligera.',
   usage:'Aplicar generosamente como último paso de la rutina de día y reaplicar cada 2–3 horas con exposición solar.',
   comp:'Hyalu‑Cica (Ácido Hialurónico + Centella Asiática) • Extracto de Té Verde • Brócoli • Rúcula. 50 ml.',
   img:'assets/products/skin1004-hyalu-cica-sun-serum-50ml.jpg'}
  ,{id:28,title:'APLB Body Lotion Glutatión + Niacinamida 300ml',brand:'APLB',price:400,old:null,offer:false,category:'Corporal',
   desc:'Hidratante corporal coreano que nutre y mejora el tono de la piel con Glutatión y Niacinamida, aportando luminosidad y suavidad en cada aplicación.',
   skin:'Todo tipo de piel.',
   usage:'Aplicar diariamente sobre la piel limpia con masajes circulares hasta su completa absorción. Recomendado complementar con protector solar para el día.',
   comp:'Glutatión • Niacinamida • Complejos hidratantes. 300 ml.',
   img:'assets/products/aplb-body-lotion-gluta-niac-300ml.jpg'}
  ,{id:29,title:'Skin1004 Hyalu‑Cica Water‑Fit Sun Serum 100ml',brand:'SKIN1004',price:430,old:null,offer:false,category:'Facial',
   desc:'Protector solar coreano de textura ligera con SPF50+ PA++++. Hidrata mientras protege de los rayos UV con la sinergia de Ácido Hialurónico y Centella Asiática. Acabado fresco e hidratado apto para uso diario.',
   skin:'Todo tipo de piel.',
   usage:'Aplicar generosamente como último paso de la rutina por la mañana y reaplicar cada 2–3 horas con exposición solar.',
   comp:'Hyalu‑Cica (Ácido Hialurónico + Centella) • Antioxidantes de Té Verde, Brócoli y Rúcula. 100 ml.',
   img:'assets/products/skin1004-hyalu-cica-sun-serum-100ml.jpg'}
  ,{id:30,title:'Skin1004 Tea‑Trica Soothing Sun Milk SPF50+ 50ml',brand:'SKIN1004',price:240,old:null,offer:false,category:'Facial',
   desc:'Protección UV avanzada SPF50+ PA++++ en una fórmula lechosa no comedogénica. Se absorbe suavemente sin rastro blanco ni obstruir poros; ideal para piel sensible y propensa al acné. Testeado dermatológicamente y en pieles sensibles/acnéicas.',
   skin:'Todo tipo; especialmente piel sensible o con tendencia al acné.',
   usage:'Aplicar como último paso de la rutina matutina y reaplicar cada 2–3 horas con exposición solar.',
   comp:'Complejo Tea‑Trica calmante (Centella + Árbol de Té) • Filtros UV modernos. 50 ml.',
   img:'assets/products/skin1004-teatrica-sun-milk-50ml.jpg'}
  ,{id:31,title:'TOCOBO Cica Complex Calming Sun Serum 50ml',brand:'TOCOBO',price:239,old:null,offer:false,category:'Facial',
   desc:'Suero solar que combina protección SPF50+ PA++++ con los beneficios calmantes de CICA. Defiende contra rayos UV mientras calma y revitaliza la piel; fórmula ligera e hidratante.',
   skin:'Todo tipo; ideal para piel sensible o enrojecida.',
   usage:'Aplicar generosamente como último paso de la rutina de día y reaplicar cada 2–3 horas con exposición solar.',
   comp:'Cica Complex (Centella Asiática) • Ácido Hialurónico • Extracto de Aloe • Filtros UV modernos. 50 ml.',
   img:'assets/products/tocobo-cica-complex-sun-serum-50ml.jpg'}
  ,{id:32,title:'Beauty of Joseon Matte Sun Stick 18g',brand:'BEAUTY OF JOSEON',price:220,old:null,offer:false,category:'Facial',
   desc:'Protector solar en barra con acabado mate y suave gracias al polvo de sílica; evita grumos. Con extractos de té verde antioxidante para suavizar y mantener la piel hidratada. SPF50+ PA++++.',
   skin:'Todo tipo; ideal para piel mixta a grasa o quienes buscan acabado mate.',
   usage:'Aplicar como último paso de la rutina por la mañana y reaplicar cada 2–3 horas. Perfecto para retoques sobre maquillaje.',
   comp:'Polvo de Sílica • Extracto de Té Verde • Camelia • Filtros UV modernos. 18 g.',
   img:'assets/products/boj-matte-sun-stick-18g.jpg'}
  ,{id:33,title:'Mixsoon Bean Cream 50ml',brand:'MIXSOON',price:380,old:null,offer:false,category:'Facial',
   desc:'Crema rica y nutritiva con textura cremosa y suave que no deja acabado graso. Basada en el cóctel revitalizante de Bean Essence y activos para barrera/epidermis; hidrata, nutre, revitaliza y mejora la textura de la piel.',
   skin:'Todo tipo; ideal para piel con barrera comprometida o textura irregular.',
   usage:'Aplicar como último paso de la rutina sobre rostro y cuello. Uso AM/PM según necesidad.',
   comp:'Complejo Bean Essence • Soja nutritiva • Activos para fortalecer la barrera cutánea. 50 ml.',
   img:'assets/products/mixsoon-bean-cream-50ml.jpg'}
  ,{id:34,title:'SKIN1004 Niacinamida 10% Shot Ampoule 30ml',brand:'SKIN1004',price:390,old:null,offer:false,category:'Facial',
   desc:'Ampolla con 10% de Niacinamida para refinar poros y mejorar el tono. Incluye Ácido Tranexámico para suavizar textura y fortalecer la barrera, además del sistema Boosting Shot que potencia la absorción para un brillo uniforme y saludable.',
   skin:'Todo tipo; ideal para poros visibles, tono opaco o manchas.',
   usage:'Aplicar 2–3 gotas sobre rostro y cuello tras el tónico. Uso AM/PM. De día finalizar con protector solar.',
   comp:'Niacinamida 10% • Ácido Tranexámico • Boosting Shot System • Centella y humectantes.',
   img:'assets/products/skin1004-niacinamide-10-shot-ampoule-30ml.jpg'}
  ,{id:35,title:'SKIN1004 Tone Brightening Cleansing Gel Foam 125ml',brand:'SKIN1004',price:260,old:null,offer:false,category:'Facial',
   desc:'Limpiador facial coreano de la línea Tone Brightening que ayuda a aportar luminosidad mientras limpia suavemente sin resecar. Con Centella de Madagascar y complejo iluminador para una piel fresca y radiante.',
   skin:'Todo tipo; ideal para piel con tono opaco o manchas.',
   usage:'Emulsionar una pequeña cantidad con agua, masajear sobre rostro húmedo y enjuagar. Usar mañana y/o noche.',
   comp:'Extracto de Centella Asiática • Complejo Tone Brightening • Agentes limpiadores suaves. 125 ml.',
   img:'assets/products/skin1004-tone-brightening-cleanser-125ml.jpg'}
  ,{id:36,title:'Skin1004 Poremizing Light Gel Cream 75ml',brand:'SKIN1004',price:300,old:null,offer:false,category:'Facial',
   desc:'Crema gel que ayuda a reducir la apariencia de poros dilatados mientras repone e hidrata la piel. Con Sal Rosa del Himalaya rica en minerales que purifica y rejuvenece.',
   skin:'Mixta a grasa con poros visibles.',
   usage:'Aplicar como último paso de la rutina en rostro y cuello. Usar mañana y/o noche. De día finalizar con protector solar.',
   comp:'Sal Rosa del Himalaya • Adenosina • Extracto de Aloe Vera • Niacinamida. 75 ml.',
   img:'assets/products/skin1004-poremizing-light-gel-cream-75ml.jpg'}
  ,{id:37,title:'KSECRET Sérum Retinal 2% 30ml',brand:'KSECRET',price:430,old:null,offer:false,category:'Facial',
   desc:'Sérum coreano con 2% de retinal liposomado para reducir signos de envejecimiento, poros y manchas, mejorando elasticidad y firmeza. Enriquecido con 58% de extracto de ginseng negro por sus propiedades antioxidantes, antiinflamatorias y estimulantes de colágeno.',
   skin:'Todo tipo; introducir gradualmente en pieles sensibles.',
   usage:'Aplicar por la noche sobre piel seca después del tónico/sérum acuoso, evitando contorno de ojos. Usar 2–3 veces por semana e incrementar según tolerancia. De día, imprescindible protector solar.',
   comp:'Retinal liposomado 2% • 58% Extracto de Ginseng Negro • Complejos antioxidantes.',
   img:'assets/products/ksecret-retinal-2-serum-30ml.jpg'}
  ,{id:38,title:'TOCOBO Cotton Soft Sun Stick Mineral 19g',brand:'TOCOBO',price:220,old:null,offer:false,category:'Facial',
   desc:'Protector solar en barra mineral SPF50+ PA++++ que hidrata, calma y controla el exceso de sebo. Fórmula con extracto de flor de onagra y aceite de jojoba para confort e hidratación, con acabado suave tipo “algodón”.',
   skin:'Todo tipo; ideal para piel mixta/grasa o con sensibilidad a filtros químicos.',
   usage:'Aplicar uniformemente como último paso de la rutina y reaplicar cada 2–3 horas. Perfecto para retoques durante el día.',
   comp:'Filtros minerales (UV) • Extracto de flor de onagra • Aceite de jojoba • Agentes seborreguladores. 19 g.',
   img:'assets/products/tocobo-cotton-soft-sun-stick-19g.jpg'}
  ,{id:39,title:'APLB Protector Solar Glutathione + Niacinamide 40ml',brand:'APLB',price:220,old:null,offer:false,category:'Facial',
   desc:'Protector solar SPF50+ PA++++ que protege frente a radiación intensa e irritación externa. Enriquecido con Glutatión, Niacinamida y Centella para elasticidad, iluminación y efecto calmante. Hidratación prolongada, sin apelmazar ni dejar capa blanca y con acabado hidratante‑refrescante.',
   skin:'Todo tipo de piel, incluida sensible.',
   usage:'Aplicar generosamente como último paso de la rutina AM y reaplicar cada 2–3 horas con exposición solar.',
   comp:'Glutatión • Niacinamida • Extracto de Centella Asiática • Filtros UV modernos. 40 ml.',
   img:'assets/products/aplb-sunscreen-gluta-niac-40ml.jpg'}
  ,{id:40,title:'MIXSOON Bean Essence 50ml',brand:'MIXSOON',price:400,old:null,offer:false,category:'Facial',
   desc:'Esencia hidratante y nutritiva con soja fermentada, cebada, pera y granada. Aporta aminoácidos esenciales, vitaminas y AHA naturales para un suave efecto exfoliante que mejora la textura y la vitalidad de la piel. Fórmula vegana.',
   skin:'Apta para todo tipo de pieles.',
   usage:'Aplicar tras la limpieza como esencia o sérum. Puede usarse en capas o con la técnica 7-skin. Uso AM/PM.',
   comp:'Soja fermentada • Cebada • Pera • Granada • AHA naturales (suave exfoliación). 50 ml.',
   img:'assets/products/mixsoon-bean-essence-50ml.jpg'}
  ,{id:41,title:'SKIN1004 Poremizing Deep Cleansing Foam 125ml',brand:'SKIN1004',price:265,old:null,offer:false,category:'Facial',
   desc:'Espuma de limpieza profunda que alisa la piel, minimiza la apariencia de poros y regula el sebo sin irritar. Ideal para el cuidado diario.',
   skin:'Mixta a grasa con poros visibles.',
   usage:'Emulsionar con agua, masajear suavemente sobre rostro húmedo y enjuagar. Usar mañana y/o noche.',
   comp:'Agentes limpiadores suaves • Complejo Poremizing • Centella de Madagascar. 125 ml.',
   img:'assets/products/skin1004-poremizing-deep-cleansing-foam-125ml.jpg'}
  ,{id:42,title:'KSECRET Seoul 1988 Eye Cream Retinal Liposome 4% 30ml',brand:'KSECRET',price:400,old:null,offer:false,category:'Facial',
   desc:'Contorno de ojos con 4% de liposomas de retinal y extracto fermentado de Lactobacillus/soja. Efecto antiedad e iluminador: mejora textura, reduce líneas y arrugas con mínima irritación. Con bakuchiol, vitaminas C y E y 3 tipos de péptidos que estimulan colágeno para efecto antiarrugas.',
   skin:'Todo tipo; introducir gradualmente en pieles sensibles.',
   usage:'Aplicar una pequeña cantidad por la noche en el contorno de ojos, evitando el párpado móvil. Usar 2–3 veces por semana e incrementar según tolerancia. De día aplicar protector solar.',
   comp:'Retinal liposomado 4% • Fermento Lactobacillus/Soja • Bakuchiol • Vitaminas C y E • 3 Péptidos. 30 ml.',
   img:'assets/products/ksecret-seoul1988-eye-cream-retinal-4-30ml.jpg'}
  ,{id:43,title:'Celimax Noni Ampoule Calming + Radiance 30ml',brand:'CELIMAX',price:399,old:null,offer:false,category:'Facial',
   desc:'Ampolla hidratante y calmante con 71.77% de extracto de Noni rico en nutrientes. Calma y revitaliza piel irritada, aporta luminosidad con aceite de romero y ayuda a suavizar líneas finas con adenosina. Textura de rápida absorción, sin colorantes artificiales.',
   skin:'Todo tipo de piel; ideal para piel deshidratada o sensibilizada.',
   usage:'Aplicar 2–3 gotas sobre rostro y cuello tras el tónico. Uso AM/PM.',
   comp:'71.77% Extracto de Noni • Ácido Hialurónico • Escualano • Aceite de Romero • Adenosina. 30 ml.',
   img:'assets/products/celimax-noni-ampoule-30ml.jpg'}
  ,{id:44,title:'SKIN1004 Light Cleansing Oil 200ml',brand:'SKIN1004',price:200,old:null,offer:false,category:'Facial',
   desc:'Aceite limpiador multifuncional que elimina completamente maquillaje e impurezas mientras aporta una rica combinación de nutrientes. Elaborado con aceite MCT de coco, Centella Asiática y seis aceites botánicos para un efecto refrescante, calmante y reductor de poros.',
   skin:'Todo tipo; ideal para quienes buscan limpieza suave y eficaz.',
   usage:'Aplicar 1–2 pumps sobre rostro seco y masajear. Emulsionar con agua hasta que se vuelva lechoso y enjuagar. Continuar con limpiador base agua.',
   comp:'Aceite MCT (coco) • Extracto de Centella Asiática • Seis aceites botánicos.',
   img:'assets/products/skin1004-light-cleansing-oil-200ml.jpg'}
  ,{id:45,title:'Mascarilla de Centella Asiática',brand:'BEAUTY OF JOSEON',price:40,old:null,offer:false,category:'Facial',
   desc:'Sheet mask calmante con 15% de Centella Asiática, niacinamida y ácido hialurónico. Ayuda a desinflamar, calmar irritaciones y acelerar la recuperación de la piel con brotes o marcas de acné.',
   skin:'Todo tipo; ideal para piel sensible, irritada o con acné.',
   usage:'Aplicar sobre rostro limpio y tonificado. Dejar actuar 10–20 minutos. Retirar y masajear el sérum restante hasta su absorción. Uso 2–3 veces por semana o según necesidad.',
   comp:'15% Centella Asiática • Niacinamida • Ácido Hialurónico • Agentes humectantes.',
   img:'assets/products/boj-centella-asiatica-calming-mask.jpg'}
  ,{id:46,title:'Skin1004 Kit 4 serums',brand:'SKIN1004',price:480,old:null,offer:false,category:'Facial',
   desc:'Set de viaje con 4 sérums en tamaño portátil; un sérum para cada necesidad. Ideal para probar la línea o llevar en la cosmetiquera.',
   skin:'Todo tipo de piel; apto incluso para piel sensible.',
   usage:'Aplicar 2–3 gotas del sérum elegido sobre rostro y cuello tras el tónico. Usar mañana y/o noche según necesidad.',
   comp:'Incluye: Madagascar Centella Ampoule 30ml (calma, repara e hidrata). Madagascar Centella Poremizing Fresh Ampoule 30ml (control de poros y sebo, acabado fresco y mate). + 2 sérums adicionales de la línea en mini talla.',
   img:'assets/products/skin1004-kit-4-serums.jpg'}
  ,{id:47,title:'Protector en Barra Skin1004 20g',brand:'SKIN1004',price:230,old:null,offer:false,category:'Facial',
   desc:'Protector solar en barra con acabado sedoso y ligero. Formula Hyalu‑Cica que hidrata, calma y protege con SPF50+ PA++++. No deja residuo blanco ni sensación pegajosa; ideal para reaplicar durante el día.',
   skin:'Todo tipo; especialmente piel sensible, mixta o grasa.',
   usage:'Deslizar la barra sobre el rostro como último paso de la rutina AM. Reaplicar cada 2–3 horas o con exposición solar. Puede retocarse sobre maquillaje.',
   comp:'SPF50+ PA++++ • Hyalu‑Cica (Ácido Hialurónico + Centella Asiática) • Textura silky‑fit. 20 g.',
   img:'assets/products/skin1004-silky-fit-sun-stick-20g.jpg'}
  ,{id:48,title:'Heliocare Pigment Fluid 50ml',brand:'HELIOCARE',price:340,old:null,offer:false,category:'Facial',
   desc:'Fluido fotoprotector ultraligero para prevenir y corregir hiperpigmentaciones y unificar el tono. Protección muy alta de amplio espectro frente a UVB, UVA, luz visible (incluida luz azul) e IR-A. Con pigmentos nude que aportan tono uniforme, resistente al agua y al sudor, y no pica en los ojos.',
   skin:'Todo tipo de piel; ideal para piel con manchas o tono desigual.',
   usage:'Agitar y aplicar generosamente sobre rostro y cuello como último paso de la rutina AM. Reaplicar cada 2–3 h o tras sudor/baño/exposición intensa.',
   comp:'SPF50+ PA++++ • Fernblock+ • Sistemas antipolución y despigmentante • Pigmentos nude. 50 ml.',
   img:'assets/products/heliocare-pigment-fluid-50ml.jpg'}
  ,{id:49,title:'Heliocare Gel Oil‑Free 50ml',brand:'HELIOCARE',price:330,old:null,offer:false,category:'Facial',
   desc:'Gel fotoprotector oil‑free para piel grasa o con tendencia acneica. Textura ligera no comedogénica con toque seco; deja la piel suave, lisa y sin brillos desde la aplicación. Cumple las más altas exigencias de fotoprotección y ayuda a prevenir daños solares.',
   skin:'Grasa y mixta; apto para piel con tendencia acneica.',
   usage:'Aplicar generosamente sobre rostro y cuello como último paso AM. Reaplicar cada 2–3 horas o tras sudor, baño o exposición intensa.',
   comp:'SPF50+ PA++++ • Fernblock®+ • Complejo matificante‑seborregulador • Antioxidantes y reparadores. 50 ml.',
   img:'assets/products/heliocare-gel-oil-free-50ml.jpg'}
  ,{id:50,title:'Heliocare Water Gel 50ml',brand:'HELIOCARE',price:340,old:null,offer:false,category:'Facial',
   desc:'Fotoprotector de fórmula acuosa ultraligera y no comedogénica. Se absorbe rápido y mantiene la hidratación de larga duración durante la exposición solar. Resistente al agua y al sudor, no pica en los ojos. Ideal para uso diario.',
   skin:'Todo tipo de piel, incluso sensible.',
   usage:'Aplicar generosamente en rostro y cuello como último paso AM. Reaplicar cada 2–3 horas o tras sudor/baño/exposición intensa.',
   comp:'SPF50+ PA++++ • Fernblock®+ • Sistema hidratante de liberación prolongada • Amplio espectro UVB/UVA/HEVL/IR‑A. 50 ml.',
   img:'assets/products/heliocare-water-gel-50ml.jpg'}
  ,{id:51,title:'Heliocare Mineral Fluid 50ml',brand:'HELIOCARE',price:330,old:null,offer:false,category:'Facial',
   desc:'Fotoprotector fluido 100% mineral con muy alta fotoinmunoprotección. Cobertura de amplio espectro frente a UVB, UVA, luz visible y IR‑A. Textura fluida de rápida absorción con efecto mate, indicada para todo tipo de pieles y especialmente para pieles sensibles o intolerantes.',
   skin:'Todo tipo; ideal para piel sensible e intolerante.',
   usage:'Agitar y aplicar generosamente como último paso AM. Reaplicar cada 2–3 horas o tras sudor/baño/exposición intensa.',
   comp:'SPF50+ PA++++ • 100% filtros minerales avanzados • Fernblock®+ (antioxidante) • Activos reparadores del daño solar. 50 ml.',
   img:'assets/products/heliocare-mineral-fluid-50ml.jpg'}
  ,{id:52,title:'Heliocare Color Gelcream Light SPF50 50ml',brand:'HELIOCARE',price:330,old:null,offer:false,category:'Facial',
   desc:'Gel‑crema con color (tono Light) y alta fotoprotección SPF50. Unifica el tono y atenúa imperfecciones con acabado de maquillaje natural. Textura que se funde con la piel e hidrata. Fórmula antioxidante y reparadora que ayuda a prevenir y contrarrestar los signos del fotoenvejecimiento.',
   skin:'Todo tipo de piel.',
   usage:'Aplicar de forma generosa y uniforme sobre rostro y cuello como último paso AM. Reaplicar cada 2–3 horas o con exposición solar prolongada.',
   comp:'SPF50 • Fernblock® • Filtros UV de amplio espectro • Activos antioxidantes y reparadores. 50 ml.',
   img:'assets/products/heliocare-color-gelcream-light-50ml.jpg'}
  ,{id:53,title:'Heliocare Color Gelcream Brown SPF50 50ml',brand:'HELIOCARE',price:340,old:null,offer:false,category:'Facial',
   desc:'Gel‑crema con color (tono Brown) y alta fotoprotección SPF50. Unifica el tono y atenúa imperfecciones con acabado de maquillaje natural. Textura fundente e hidratante con fórmula antioxidante y reparadora para prevenir y contrarrestar los signos del fotoenvejecimiento.',
   skin:'Todo tipo de piel.',
   usage:'Aplicar de forma generosa y uniforme sobre rostro y cuello como último paso AM. Reaplicar cada 2–3 horas o con exposición solar prolongada.',
   comp:'SPF50 • Fernblock® • Filtros UV de amplio espectro • Antioxidantes y reparadores. 50 ml.',
   img:'assets/products/heliocare-color-gelcream-brown-50ml.jpg'}
  ,{id:54,title:'Heliocare 360 MD A‑R Emulsion 50ml',brand:'HELIOCARE',price:330,old:null,offer:false,category:'Facial',
   desc:'Fotoprotección muy alta para piel sensible con tendencia al enrojecimiento. Con sistema antirojeces y complejo unificador del tono que difumina rojeces y deja un acabado suave y sedoso. Protege frente a UVB, UVA, luz visible (incl. azul) e IR‑A.',
   skin:'Piel sensible con tendencia a rojeces/rosácea.',
   usage:'Aplicar generosamente sobre rostro y cuello como último paso AM. Reaplicar cada 2–3 horas o tras sudor/baño/exposición intensa.',
   comp:'SPF50+ PA++++ • Fernblock®+ • Sistema Antirojeces • Filtros óptimos para piel sensible • Activos reparadores.',
   img:'assets/products/heliocare-ar-emulsion-50ml.jpg'}
  ,{id:55,title:'Heliocare 360° Gel Oil‑Free SPF50 50ml',brand:'HELIOCARE',price:350,old:null,offer:false,category:'Facial',
   desc:'Protección solar matificante para piel mixta, grasa o con acné. Gel facial ligero, sin aceite y no comedogénico. Con Fernblock®+, antioxidantes (vitaminas C y E, té verde) y filtros de amplio espectro que protegen frente a UVA, UVB, luz azul y radiación infrarroja.',
   skin:'Mixta/grasa; tendencia acneica.',
   usage:'Aplicar generosamente sobre rostro y cuello como último paso AM. Reaplicar cada 2–3 horas o tras sudor/baño/exposición intensa.',
   comp:'SPF50 PA++++ • Fernblock®+ • Antioxidantes (Vit C, Vit E, Té verde) • Amplio espectro UVA/UVB/HEVL/IR‑A. 50 ml.',
   img:'assets/products/heliocare-360-gel-oil-free-50ml.jpg'}
  ,{id:56,title:'Cetaphil Crema Hidratante 453g',brand:'CETAPHIL',price:350,old:365,offer:true,category:'Corporal',
   desc:'Crema humectante de alta tolerancia para piel muy seca a seca y sensible. Clínicamente probada para proporcionar hidratación intensa y duradera por 48 horas. Promo: -Bs 15 para seguidores en redes.',
   skin:'Piel muy seca a seca y sensible.',
   usage:'Aplicar generosamente en las zonas secas del cuerpo y/o rostro tantas veces como sea necesario. Apta para uso diario.',
   comp:'Niacinamida (Vitamina B3) • Pantenol (Provitamina B5) • Glicerina hidratante. 453 g.',
   img:'assets/products/cetaphil-crema-hidratante-453g.jpg'}
  ,{id:57,title:'Umbrella Intelligent SPF 100 50g',brand:'UMBRELLA',price:395,old:null,offer:false,category:'Facial',
   desc:'Sistema integral de fotoprotección inteligente que potencia mecanismos de protección, prevención, reparación y reestructuración de la piel frente a los daños solares. Combina nanotecnología, biotecnología y liberación inteligente de moléculas activas.',
   skin:'Todo tipo de piel; ideal para piel afectada por el sol.',
   usage:'Aplicar generosamente en rostro y cuello como último paso AM. Reaplicar cada 2–3 horas o tras sudor/baño/exposición intensa.',
   comp:'SPF 100 • Amplio espectro UVA/UVB/HEVL/IR‑A • DNA Defense • Tecnología de liberación inteligente. 50 g.',
   img:'assets/products/umbrella-intelligent-spf100-50g.jpg'}
  ,{id:58,title:'Umbrella Perfect Skin Tono Claro SPF50 50g',brand:'UMBRELLA',price:390,old:null,offer:false,category:'Facial',
   desc:'Protector solar en emulsión con color tono claro. Cubre e iguala el tono con efecto soft‑focus y acabado mate aterciopelado. Difumina imperfecciones gracias a microesferas de relleno. Protege frente a radiaciones UVA, UVB, luz visible y IR, con cobertura natural para todo el día.',
   skin:'Todo tipo de piel.',
   usage:'Aplicar uniformemente como último paso AM. Reaplicar cada 2–3 horas o con exposición prolongada.',
   comp:'SPF50 • Amplio espectro (UVA/UVB/HEVL/IR) • Microesferas de relleno para efecto mate natural. 50 g.',
   img:'assets/products/umbrella-perfect-skin-claro-spf50-50g.jpg'}
  ,{id:59,title:'Umbrella Perfect Skin Tono Oscuro SPF50 50g',brand:'UMBRELLA',price:390,old:null,offer:false,category:'Facial',
   desc:'Emulsión facial con color diseñada para pieles morenas u oscuras. Unifica el tono, cubre imperfecciones y deja un acabado mate gracias a microesferas de sílice y titanio con efecto soft‑focus. Hipoalergénico, libre de parabenos y alcohol, dermatológicamente testado.',
   skin:'Todo tipo; ideal piel morena u oscura.',
   usage:'Aplicar uniformemente como último paso AM. Reaplicar cada 2–3 horas o con exposición prolongada.',
   comp:'SPF50 • Amplio espectro (UVA/UVB/HEVL/IR) • Microesferas de sílice y titanio para efecto mate natural. 50 g.',
   img:'assets/products/umbrella-perfect-skin-oscuro-spf50-50g.jpg'}
  ,{id:60,title:'Neutrogena Sun Fresh Derm Care FPS 70 Color Claro 40g',brand:'NEUTROGENA',price:180,old:null,offer:false,category:'Facial',
   desc:'Protector solar facial FPS 70 con color tono claro. Textura ligera y toque seco que no se derrite. Tecnología HELIOPLEX XP para protección muy alta y amplia frente a UVB, UVA y luz visible.',
   skin:'Piel mixta a grasa.',
   usage:'Aplicar de forma generosa como último paso AM. Reaplicar cada 2–3 horas o tras sudor/baño/exposición intensa.',
   comp:'HELIOPLEX XP • Niacinamida • Feverfew • Vitamina C. 40 g.',
   img:'assets/products/neutrogena-sun-fresh-derm-care-70-color-claro-40g.jpg'}
  ,{id:61,title:'Neutrogena Hydro Boost Water Gel 50g',brand:'NEUTROGENA',price:180,old:null,offer:false,category:'Facial',
   desc:'Gel hidratante ideal para piel mixta a grasa. Textura súper ligera de rápida absorción que aporta hidratación continua sin dejar sensación pesada. Fórmula original.',
   skin:'Mixta a grasa; también apta para piel sensible.',
   usage:'Aplicar sobre rostro limpio mañana y/o noche. Puede usarse antes del protector solar o maquillaje.',
   comp:'Ácido Hialurónico • Complejo Hydro Boost humectante. 50 g.',
   img:'assets/products/neutrogena-hydro-boost-water-gel-50g.jpg'}
  ,{id:62,title:'Neutrogena Hydro Boost Refill 50g',brand:'NEUTROGENA',price:160,old:null,offer:false,category:'Facial',
   desc:'Refill/recarga sellada y original del Hydro Boost en gel. Hidratante ligero ideal para piel mixta a grasa, repone la recarga del envase para reducir plástico (-77%).',
   skin:'Mixta a grasa; apta para piel sensible.',
   usage:'Usar para recargar el envase Hydro Boost. Aplicar el gel sobre rostro limpio mañana y/o noche.',
   comp:'Ácido Hialurónico • Complejo Hydro Boost humectante. 50 g.',
   img:'assets/products/neutrogena-hydro-boost-refill-50g.jpg'}
  ,{id:63,title:'Neutrogena Sun Fresh Derm Care FPS 70 Sin Color 40g',brand:'NEUTROGENA',price:180,old:null,offer:false,category:'Facial',
   desc:'Protector solar diario sin color con Tecnología HELIOPLEX XP® para protección de amplio espectro frente a UVB, UVA y UVA profundos, además de ayudar contra luz visible/azul, polución y radicales libres. Ayuda a prevenir y corregir fotoenvejecimiento e hiperpigmentación.',
   skin:'Piel mixta a grasa.',
   usage:'Aplicar generosamente como último paso AM. Reaplicar cada 2–3 horas o tras sudor/baño/exposición intensa.',
   comp:'HELIOPLEX XP® • Antioxidantes • Complejos antipolución. 40 g.',
   img:'assets/products/neutrogena-sun-fresh-derm-care-70-sin-color-40g.jpg'}
  ,{id:64,title:'Nivea Sun Facial UV Control Anti‑Brillo SPF50 50ml',brand:'NIVEA',price:180,old:null,offer:false,category:'Facial',
   desc:'Protector solar facial con efecto matificante inmediato y 0% sensación pegajosa. Proporciona protección altamente efectiva frente a UVA/UVB y ayuda a controlar brillos durante el día.',
   skin:'Piel normal a grasa.',
   usage:'Aplicar generosamente como último paso AM. Reaplicar cada 2–3 horas o con exposición solar prolongada.',
   comp:'SPF50 • Control Anti‑Brillo • Antioxidantes. 50 ml.',
   img:'assets/products/nivea-sun-facial-uv-control-anti-brillo-spf50-50ml.jpg'}
  ,{id:65,title:'Nivea Luminous 630 Sérum Anti‑Manchas',brand:'NIVEA',price:200,old:null,offer:false,category:'Facial',
   desc:'Sérum tratamiento avanzado que actúa sobre la pigmentación existente para reducir todo tipo de manchas en 2 semanas y ayuda a prevenir su reaparición, para un rostro más luminoso y uniforme.',
   skin:'Todo tipo de piel, incluso sensible con hiperpigmentación.',
   usage:'Aplicar mañana y noche sobre rostro limpio antes de la crema. De día finalizar con protector solar.',
   comp:'Ingrediente patentado LUMINOUS630® • Ácido Hialurónico. 30 ml.',
   img:'assets/products/nivea-luminous-630-serum.jpg'}
  ,{id:66,title:'Nivea Luminous 630 Sérum Anti‑Imperfecciones',brand:'NIVEA',price:180,old:null,offer:false,category:'Facial',
   desc:'Sérum anti‑imperfecciones y anti‑brillo. Despigmentante ideal para piel mixta a grasa: ayuda a reducir brotes mientras atenúa la pigmentación para un tono más uniforme.',
   skin:'Mixta a grasa; con imperfecciones y manchas.',
   usage:'Aplicar AM/PM sobre rostro limpio antes de la crema. Evitar el contorno de ojos. De día usar protector solar.',
   comp:'LUMINOUS630® • Ácido Salicílico • Agentes seborreguladores. 30 ml.',
   img:'assets/products/nivea-luminous-630-anti-imperfecciones-serum.jpg'}
  ,{id:67,title:'Nivea Luminous 630 Sérum Anti‑Edad',brand:'NIVEA',price:180,old:null,offer:false,category:'Facial',
   desc:'Sérum antiedad y despigmentante que equilibra la pigmentación a nivel celular, hidrata, reafirma y redensifica la piel. Reduce líneas y arrugas profundas en 7 días y ayuda a prevenir la reaparición de manchas.',
   skin:'Todo tipo de piel con signos de edad y manchas.',
   usage:'Aplicar mañana y noche sobre rostro limpio antes de la crema. De día finalizar con protector solar.',
   comp:'LUMINOUS630® • Ácido Hialurónico • Colágeno/booster de elasticidad. 30 ml.',
   img:'assets/products/nivea-luminous-630-serum-anti-edad.jpg'}
  ,{id:68,title:'Nivea Luminous 630 Fluido Anti‑Manchas FPS50 Control de Brillo 40ml',brand:'NIVEA',price:160,old:null,offer:false,category:'Facial',
   desc:'Fluido anti‑manchas con triple protección: ayuda a prevenir reaparición y oscurecimiento de manchas y el fotoenvejecimiento. Con control de brillos para una piel uniforme y luminosa.',
   skin:'Todo tipo; ideal para piel mixta/grasa con manchas.',
   usage:'Aplicar generosamente por la mañana como último paso. Reaplicar cada 2–3 horas con exposición solar.',
   comp:'FPS50 • LUMINOUS630® • 2x Vitamina E (antioxidante). 40 ml.',
   img:'assets/products/nivea-luminous-630-fluido-anti-manchas-fps50-40ml.jpg'}
  ,{id:69,title:'Nivea Crema Corporal Anti‑Manchas y Estrías',brand:'NIVEA',price:260,old:null,offer:false,category:'Corporal',
   desc:'Crema corporal que ayuda a reducir la apariencia de estrías y uniformiza el tono de la piel. Resultados visibles en tan solo 4 semanas y hasta 48 h de humectación.',
   skin:'Todo tipo de piel.',
   usage:'Aplicar diariamente con masajes circulares en las zonas deseadas hasta su completa absorción.',
   comp:'Tecnología Luminous 630® • Agentes hidratantes (48 h).',
   img:'assets/products/nivea-crema-corporal-anti-manchas-y-estrias.jpg'}
  ,{id:70,title:'Eucerin Anti‑Pigment Sérum Corporal Áreas Sensibles 75ml',brand:'EUCERIN',price:390,old:null,offer:false,category:'Corporal',
   desc:'Suero corporal clínicamente probado para reducir manchas oscuras y decoloraciones en áreas íntimas sensibles (axilas, línea del bikini) tras afeitado/depilación y en zonas de fricción. Ilumina y uniformiza el tono de la piel.',
   skin:'Áreas sensibles: axilas, bikini y zonas con fricción; apto para piel sensible.',
   usage:'Aplicar diariamente sobre piel limpia en las zonas específicas. Usar por la mañana y/o noche. Evitar el contacto con ojos y mucosas.',
   comp:'Thiamidol® (reduce manchas) • Licochalcona A (calma) • Ácido Hialurónico (hidrata). 75 ml.',
   img:'assets/products/eucerin-serum-corporal-areas-sensibles-75ml.jpg'}
  ,{id:71,title:'ISDIN FotoUltra Redness SPF50 50ml',brand:'ISDIN',price:260,old:null,offer:false,category:'Facial',
   desc:'Fotoprotector facial para piel sensible con tendencia a enrojecimiento/rosácea. Ayuda a prevenir y corregir rojeces mientras protege de UVB/UVA/HE‑VL. Textura ligera de alta tolerancia.',
   skin:'Sensible con tendencia a rojeces o rosácea.',
   usage:'Aplicar generosamente como último paso AM. Reaplicar cada 2–3 horas o con exposición solar prolongada.',
   comp:'SPF50 PA++++ • Protección UVB/UVA/HE‑VL • Ingredientes calmantes para rojeces. 50 ml.',
   img:'assets/products/isdin-fotoultra-redness-spf50-50ml.jpg'}
  ,{id:72,title:'ISDIN Fotoprotector Invisible Stick SPF50 10g',brand:'ISDIN',price:200,old:null,offer:false,category:'Facial',
   desc:'Protector solar en barra para zonas sensibles y expuestas. Invisible, de fácil aplicación, resistente al agua y sudor. No deja brillos ni sensación pegajosa. No comedogénico, hipoalergénico y dermatológicamente testado.',
   skin:'Todo tipo; ideal para reaplicación y zonas puntuales.',
   usage:'Deslizar directamente sobre la piel en rostro y/o zonas expuestas. Reaplicar cada 2–3 horas o tras sudor/baño.',
   comp:'SPF50 • UVB/UVA • PA++++ • HE‑VL. 10 g.',
   img:'assets/products/isdin-invisible-stick-spf50-10g.jpg'}
  ,{id:73,title:'Eucerin Anti‑Pigment Ultra‑Light Serum 30ml',brand:'EUCERIN',price:430,old:null,offer:false,category:'Facial',
   desc:'Sérum facial ultraligero que aporta luminosidad total a la piel. Ayuda a reducir manchas de pigmentación y previene la aparición de nuevas, dejando la piel más suave y flexible.',
   skin:'Todo tipo; especialmente piel mixta/grasa (efecto anti‑brillo).',
   usage:'Aplicar mañana y/o noche sobre rostro limpio antes de la crema. Usar protector solar durante el día.',
   comp:'Thiamidol® (reduce manchas) • Textura ultra‑ligera con efecto anti‑brillo. 30 ml.',
   img:'assets/products/eucerin-anti-pigment-ultra-light-serum-30ml.jpg'}
  ,{id:74,title:'Eucerin Anti‑Pigment Crema de Noche 50ml',brand:'EUCERIN',price:450,old:null,offer:false,category:'Facial',
   desc:'Crema de noche que reduce eficazmente las manchas y previene su reaparición. Unifica el tono para una piel más brillante y radiante al despertar.',
   skin:'Todo tipo de piel con hiperpigmentación.',
   usage:'Aplicar por la noche sobre rostro, cuello y escote limpios. Usar protector solar al día siguiente.',
   comp:'Thiamidol® (antimanchas) • Activos nutritivos nocturnos. 50 ml.',
   img:'assets/products/eucerin-anti-pigment-crema-de-noche-50ml.jpg'}
  ,{id:75,title:'ISDIN Fotoprotector Gel Cream SPF50+ 250ml',brand:'ISDIN',price:300,old:null,offer:false,category:'Corporal',
   desc:'Gel‑crema corporal de rápida absorción que hidrata como una crema y refresca como un gel. Tecnología Wet Skin para aplicar sobre piel húmeda sin residuo blanco.',
   skin:'Todo tipo, incluso sensible y atópica.',
   usage:'Aplicar generosamente sobre piel seca o húmeda 30 minutos antes de la exposición. Reaplicar cada 2 horas o tras baño/sudor.',
   comp:'SPF50+ • Ginger Cell Protect • Resistente al agua. 250 ml.',
   img:'assets/products/isdin-gel-cream-spf50-plus-250ml.jpg'}
  ,{id:76,title:'Eucerin Sun Fluid Pigment Control SPF50+ 50ml (Sin Color)',brand:'EUCERIN',price:320,old:null,offer:false,category:'Facial',
   desc:'Protección solar muy alta anti‑manchas para el rostro. Previene la hiperpigmentación inducida por el sol y reduce eficazmente las manchas oscuras, evitando su reaparición.',
   skin:'Todos los tipos de piel.',
   usage:'Aplicar generosamente como último paso AM. Reaplicar cada 2 horas o tras sudor/baño/exposición intensa.',
   comp:'SPF50+ • UVA/UVB • Defensa HEVIS ligera • Thiamidol® (antimanchas). 50 ml.',
   img:'assets/products/eucerin-pigment-control-spf50-plus-50ml.jpg'}
  ,{id:77,title:'Eucerin pH5 Crema Corporal 450g',brand:'EUCERIN',price:350,old:null,offer:false,category:'Corporal',
   desc:'Crema corporal para piel muy seca que aporta hidratación duradera, restablece las defensas naturales de la piel y se absorbe rápidamente, aportando bienestar inmediato.',
   skin:'Piel seca a muy seca, incluso sensible.',
   usage:'Aplicar diariamente en todo el cuerpo con suaves masajes hasta su completa absorción.',
   comp:'pH5 Advanced Repair • Ceramidas • Factores Naturales de Hidratación (48 h). 450 g.',
   img:'assets/products/eucerin-ph5-crema-corporal-450g.jpg'}
  ,{id:78,title:'Eucerin Baby Baño & Shampoo 400ml',brand:'EUCERIN',price:350,old:null,offer:false,category:'Corporal',
   desc:'Limpiador 2‑en‑1 ligero y suave para la piel y el cabello delicados del bebé. Limpia sin resecar, no irrita los ojos y es libre de fragancias, parabenos y colorantes.',
   skin:'Piel sensible del bebé.',
   usage:'Aplicar una pequeña cantidad en manos húmedas y masajear sobre piel y cabello del bebé hasta formar espuma. Enjuagar suavemente.',
   comp:'Dexpantenol • Manteca de Karité. 400 ml.',
   img:'assets/products/eucerin-baby-bano-shampoo-400ml.jpg'}
  ,{id:79,title:'Eucerin pH5 Light Gel Cream 200ml',brand:'EUCERIN',price:200,old:null,offer:false,category:'Corporal',
   desc:'Gel‑crema corporal de textura ultraligera que mantiene la hidratación por 24 horas. Ayuda a proteger la barrera natural de la piel y proporciona hidratación profunda. Ideal para piel sensible.',
   skin:'Piel seca y sensible.',
   usage:'Aplicar diariamente sobre la piel limpia con suaves masajes hasta su completa absorción.',
   comp:'pH Balance System • Dexpantenol. 200 ml.',
   img:'assets/products/eucerin-ph5-light-gel-cream-200ml.jpg'}
  ,{id:80,title:'Eucerin Anti‑Pigment Contorno de Ojos 15ml',brand:'EUCERIN',price:450,old:null,offer:false,category:'Facial',
   desc:'Contorno de ojos despigmentante que ayuda a reducir visiblemente todo tipo de ojeras, ilumina al instante y reduce bolsas y líneas finas. Resultados visibles en 2 semanas con uso regular.',
   skin:'Todo tipo de piel.',
   usage:'Aplicar día y noche en el contorno de ojos con el aplicador metálico, realizando suaves toques desde el lagrimal hacia afuera.',
   comp:'Thiamidol® • Licochalcona A • Ácido Hialurónico • Oligopéptidos • Aplicador metálico. 15 ml.',
   img:'assets/products/eucerin-anti-pigment-contorno-ojos-15ml.jpg'}
  ,{id:81,title:'ISDIN FotoUltra 100 Active Unify SPF50+ 50ml',brand:'ISDIN',price:340,old:null,offer:false,category:'Facial',
   desc:'Fotoprotector despigmentante que aclara y unifica el tono. Ayuda a reducir y prevenir manchas y alteraciones pigmentarias debidas al sol con muy alta protección.',
   skin:'Todos los tipos de piel.',
   usage:'Aplicar generosamente como último paso AM. Reaplicar cada 2 horas o tras sudor/baño/exposición intensa.',
   comp:'SPF50+ • UVA/UVB • HE‑VL • Tecnología Fusion Fluid. 50 ml.',
   img:'assets/products/isdin-fotoultra-100-active-unify-spf50-plus-50ml.jpg'}
  ,{id:82,title:'ISDIN Fotoprotector FusionWater Pediatrics SPF50 50ml',brand:'ISDIN',price:240,old:null,offer:false,category:'Facial',
   desc:'Alta protección UVB/UVA SPF50 para niños. Hidrata como crema y se absorbe como gel, con acabado sedoso sin brillos. Formulado con dexpantenol y vitamina E; fragance free.',
   skin:'Piel infantil, incluso sensible.',
   usage:'Aplicar generosamente sobre rostro 30 minutos antes de la exposición. Reaplicar cada 2 horas o tras baño/sudor.',
   comp:'SPF50 • UVA/UVB • PA++++ • HE‑VL • Dexpantenol • Vitamina E • 5 Star Daily Protection. 50 ml.',
   img:'assets/products/isdin-fusionwater-pediatrics-spf50-50ml.jpg'}
  ,{id:83,title:'ISDIN Fotoprotector Fusion Water Magic SPF50 50ml',brand:'ISDIN',price:300,old:null,offer:false,category:'Facial',
   desc:'Protector solar facial ultraligero con tecnología Fusion Water. Al aplicarlo, los filtros UV se transforman en agua para una protección invisible y confortable. Con sello de importación HBDERM y registro sanitario. Acabado sin residuo blanco ni sensación pegajosa.',
   skin:'Todo tipo de piel, incluida sensible; ideal para uso diario.',
   usage:'Aplicar generosamente como último paso de la rutina por la mañana sobre rostro y cuello. Reaplicar cada 2–3 horas con exposición solar, sudor o baño.',
   comp:'SPF50 • Tecnología Fusion Water • Activos antioxidantes y antiaging • Safe‑Eye Tech (no pica en los ojos). 50 ml.',
   img:'assets/products/isdin-fusion-water-magic-spf50-50ml.jpg'}
  ,{id:84,title:'Eucerin Anti‑Pigment Crema de Día FPS30 50ml',brand:'EUCERIN',price:450,old:null,offer:false,category:'Facial',
   desc:'Crema facial de día con protección antimanchas. Fórmula con Thiamidol que ayuda a reducir y desvanecer manchas existentes y previene su reaparición. Protege frente al sol para evitar nuevas manchas.',
   skin:'Todo tipo de piel con manchas o tono desigual.',
   usage:'Aplicar por la mañana sobre rostro, cuello y escote limpios, evitando el contorno de ojos. Usar diariamente. Reaplicar protector solar si hay exposición prolongada.',
   comp:'Thiamidol patentado • FPS30 • Protección UVA/UVB • Hidratación diaria. 50 ml.',
   img:'assets/products/eucerin-anti-pigment-day-cream-fps30-50ml.jpg'}
  ,{id:85,title:'Eucerin Baby Crema Corporal 400ml',brand:'EUCERIN',price:350,old:null,offer:false,category:'Corporal',
   desc:'Crema corporal para bebé que hidrata profundamente, calma y ayuda a regenerar la piel sensible del bebé. Refuerza la barrera natural de la piel y previene sequedad e irritaciones. Textura ligera de rápida absorción.',
   skin:'Piel sensible del bebé.',
   usage:'Aplicar diariamente sobre la piel limpia del bebé con masajes suaves hasta su completa absorción. Reaplicar en zonas secas o irritadas según necesidad.',
   comp:'Dexpantenol • Manteca de Karité • Fórmula libre de fragancia, parabenos y colorantes. 400 ml.',
   img:'assets/products/eucerin-baby-crema-corporal-400ml.jpg'}
  ,{id:86,title:'Eucerin DermoPure Oil Control Gel Limpiador Facial 400ml',brand:'EUCERIN',price:380,old:null,offer:false,category:'Facial',
   desc:'Gel limpiador para piel grasa con imperfecciones. Limpieza suave pero efectiva que elimina el exceso de sebo, suciedad y maquillaje sin resecar. Deja la piel limpia, fresca y flexible.',
   skin:'Piel grasa/mixta con imperfecciones y tendencia acneica.',
   usage:'Usar mañana y noche. Emulsionar una pequeña cantidad con agua, masajear sobre rostro húmedo y enjuagar. Continuar con tónico y tratamiento.',
   comp:'Fórmula sin jabón • 6% anfotensores • No comedogénico. 400 ml.',
   img:'assets/products/eucerin-dermopure-gel-limpiador-400ml.jpg'}
  ,{id:87,title:'ISDIN Fotoprotector UV Mineral Brush SPF50+',brand:'ISDIN',price:250,old:null,offer:false,category:'Facial',
   desc:'Protector solar en polvo con filtros 100% minerales, ideal para pieles sensibles. Formato en brocha que facilita la aplicación y permite reaplicarlo sobre el maquillaje sin alterar el acabado. Protege contra UVB/UVA, con efecto antipolución y control de brillo de acabado mate. Perfecto para llevar y retocar durante el día.',
   skin:'Todo tipo; ideal piel sensible y mixta/grasa.',
   usage:'Aplicar sobre piel seca media hora antes de la exposición. Reaplicar cada 2–3 horas y siempre que sea necesario. Para retoque sobre maquillaje, pasar la brocha en movimientos circulares sobre el rostro.',
   comp:'Filtros 100% minerales • Protección UVB/UVA • Efecto antipolución • Acabado mate.',
   img:'assets/products/isdin-uv-mineral-brush-spf50-plus.jpg'}
  ,{id:88,title:'Eucerin Anti‑Pigment Crema Corporal 200ml',brand:'EUCERIN',price:406,old:409,offer:true,category:'Corporal',
   desc:'Crema corporal aclarante que reduce manchas oscuras y unifica el tono. Con Thiamidol que ayuda a prevenir su reaparición, Ácido Hialurónico para hidratar profundamente y Ácido Láctico para una exfoliación suave. Textura ligera apta para todo tipo de piel. Resultados visibles en 2 semanas con uso diario.',
   skin:'Todo tipo de piel con manchas corporales o tono desigual.',
   usage:'Aplicar diariamente (1–2 veces) sobre áreas localizadas y/o cuerpo, con masajes circulares hasta su absorción. Usar protector solar en el día. Evitar el contacto con ojos.',
   comp:'Thiamidol • Ácido Hialurónico • Ácido Láctico. 200 ml.',
   img:'assets/products/eucerin-anti-pigment-crema-corporal-200ml.jpg'}
  ,{id:89,title:'Eucerin DermoPure Oil Control Gel Limpiador Triple Efecto 2% Ácido Salicílico',brand:'EUCERIN',price:270,old:null,offer:false,category:'Facial',
   desc:'Gel limpiador concentrado con triple acción para rostro y cuerpo: anti‑imperfecciones (acción antibacteriana y desobstrucción de poros), anti‑manchas (exfoliación suave que ayuda a eliminar células muertas y marcas post‑acné) y anti‑brillos (remueve exceso de sebo, suciedad y maquillaje).',
   skin:'Piel grasa/mixta con imperfecciones, tendencia acneica y manchas post‑acné.',
   usage:'Usar mañana y noche. Aplicar sobre piel húmeda, masajear y enjuagar con agua tibia. Evitar el contorno de ojos. Continuar con tratamiento y fotoprotector.',
   comp:'2% Ácido Salicílico • Agentes limpiadores con eficacia antibacteriana • Fórmula para rostro y cuerpo.',
   img:'assets/products/eucerin-dermopure-gel-limpiador-triple-efecto.jpg'}
  ,{id:90,title:'Eucerin DermoPure Oil Control Gel Limpiador Triple Efecto',brand:'EUCERIN',price:400,old:null,offer:false,category:'Facial',
   desc:'Limpiador anti acné y antimanchas con 2% de ácido salicílico. Beneficios clave: antiimperfecciones (desobstruye poros y reduce brotes), anti‑manchas (complejo exfoliante AHA/BHA/PHA que mejora la textura), y anti‑brillos (limpieza profunda que reduce el exceso de grasa). Elimina sebo, impurezas y maquillaje. Apto para rostro y cuerpo.',
   skin:'Piel grasa/mixta con imperfecciones y manchas post‑acné.',
   usage:'Usar día y noche sobre piel húmeda, masajear y enjuagar. Evitar el contorno de ojos. Continuar con tratamiento y fotoprotector.',
   comp:'2% Ácido Salicílico • Complejo AHA/BHA/PHA • No comedogénico • Para rostro y cuerpo.',
   img:'assets/products/eucerin-dermopure-gel-limpiador-triple-efecto-400.jpg'}
  ,{id:91,title:'ISDIN FusionWater Magic Repair Color SPF50 50ml',brand:'ISDIN',price:290,old:null,offer:false,category:'Facial',
   desc:'Fotoprotector anti‑edad con color. Tecnología Fusion Water de textura ultraligera que se transforma en agua para una protección invisible y confortable. Aporta tono uniforme, ayuda a prevenir el fotoenvejecimiento y deja acabado natural sin residuo blanco.',
   skin:'Todo tipo de piel; ideal para piel sensible o mixta/grasa.',
   usage:'Aplicar generosamente por la mañana como último paso de la rutina y reaplicar cada 2–3 horas con exposición solar. Puede usarse como base ligera de maquillaje.',
   comp:'SPF50 • Fusion Water • 5 Star Daily Protection • Oil Control • Activos anti‑edad.',
   img:'assets/products/isdin-fusionwater-magic-repair-color-spf50-50ml.jpg'}
  ,{id:92,title:'ISDIN Fotoprotector FusionFluid Mineral SPF50 50ml',brand:'ISDIN',price:330,old:null,offer:false,category:'Facial',
   desc:'Protector solar mineral facial con filtros 100% físicos y textura fluida. Protege la piel sensible, atópica o intolerante a filtros químicos. Hidrata, es resistente al agua y se absorbe rápidamente para un acabado confortable.',
   skin:'Seca, grasa, mixta, atópica, sensible o intolerante a filtros químicos.',
   usage:'Agitar y aplicar generosamente como último paso de la rutina por la mañana. Reaplicar cada 2–3 horas o tras sudor/baño/exposición solar.',
   comp:'SPF50 • Filtros 100% minerales (UVB/UVA) • Textura Fusion Fluid • Sin fragancia.',
   img:'assets/products/isdin-fusionfluid-mineral-spf50-50ml.jpg'}
  ,{id:93,title:'ISDIN ISDINCEUTICS Glicoisdin 15 Moderate Gel 50g',brand:'ISDIN',price:400,old:null,offer:false,category:'Facial',
   desc:'Gel facial exfoliante con 15% de ácido glicólico libre que promueve la renovación para una piel más suave y luminosa. Ayuda a reducir líneas de expresión, arrugas y manchas mientras estimula la síntesis de colágeno.',
   skin:'Piel con textura irregular, manchas o signos de envejecimiento. Introducir gradualmente en pieles sensibles.',
   usage:'Aplicar por la noche sobre piel limpia y seca, evitando contorno de ojos. Empezar 2–3 veces/semana y aumentar según tolerancia. De día, imprescindible fotoprotección.',
   comp:'Ácido Glicólico 15% • Agentes calmantes y humectantes. 50 g.',
   img:'assets/products/isdin-isdinceutics-glicoisdin-15-moderate-gel-50g.jpg'}
  ,{id:94,title:'ISDIN ISDINCEUTICS Retinal Intense Serum 50ml',brand:'ISDIN',price:600,old:null,offer:false,category:'Facial',
   desc:'Sérum nocturno rejuvenecedor con retinaldehído que favorece la renovación celular, ayuda a reducir arrugas y líneas marcadas y mejora textura y luminosidad.',
   skin:'Todo tipo de piel con signos de envejecimiento; introducir gradualmente en piel sensible.',
   usage:'Aplicar por la noche sobre piel limpia y seca, evitando el contorno de ojos. Empezar 2–3 veces por semana e incrementar según tolerancia. De día, usar protector solar.',
   comp:'Retinaldehído • Agentes calmantes y humectantes. 50 ml.',
   img:'assets/products/isdin-isdinceutics-retinal-intense-50ml.jpg'}
  ,{id:95,title:'ISDIN Fotoprotector Pediatrics Gel Cream SPF50 250ml',brand:'ISDIN',price:300,old:null,offer:false,category:'Corporal',
   desc:'Fotoprotector pediátrico en gel‑crema de rápida absorción. Muy resistente al agua y a la fricción. Apto para todo tipo de piel, incluida sensible y/o atópica. Textura refrescante e hidratante diseñada para el cuidado diario de los niños.',
   skin:'Piel infantil, sensible y/o atópica.',
   usage:'Aplicar generosamente sobre piel seca antes de la exposición solar. Reaplicar cada 2 horas o tras baño/sudor/ secado con toalla.',
   comp:'SPF50 • UVA/UVB • Muy resistente al agua y a la fricción • Testado pediátricamente. 250 ml.',
   img:'assets/products/isdin-pediatrics-gel-cream-spf50-250ml.jpg'}
  ,{id:96,title:'Eucerin Anti‑Pigment Gel Limpiador 400ml',brand:'EUCERIN',price:400,old:null,offer:false,category:'Facial',
   comp:'2% Exfoliating AHA Complex • Limpieza suave y efectiva • 400 ml.',
   img:'assets/products/eucerin-anti-pigment-gel-limpiador-400ml.jpg'}
  ,{id:98,title:'Eucerin Sun Pigment Control Tinted Tono Medio SPF50+ 50ml',brand:'EUCERIN',price:320,old:null,offer:false,category:'Facial',
   desc:'Protector solar facial con color tono medio. Ayuda a reducir y evitar la reaparición de manchas con Thiamidol, ofrece muy alta protección UVA/UVB y defensa HEVIS ligera. Unifica el tono con acabado natural. No comedogénico.',
   skin:'Todo tipo de piel con hiperpigmentación o tono desigual.',
   usage:'Agitar y aplicar generosamente por la mañana como último paso de la rutina. Reaplicar cada 2–3 horas con exposición solar.',
   comp:'SPF50+ UVA/UVB • Thiamidol • Advanced Spectral Technology • Defensa HEVIS ligera • Con color tono medio. 50 ml.',
   img:'assets/products/eucerin-pigment-control-tinted-medio-spf50-plus-50ml.jpg'}
  ,{id:99,title:'Eucerin DermoPure Oil Control Triple Effect Serum 40ml',brand:'EUCERIN',price:350,old:null,offer:false,category:'Facial',
   desc:'Sérum anti‑manchas post‑acné con triple acción: reduce manchas persistentes y previene su aparición, mejora las imperfecciones y aporta acabado seco mate sin brillos.',
   skin:'Piel grasa/mixta con imperfecciones y manchas post‑acné.',
   usage:'Aplicar mañana y/o noche sobre piel limpia antes de la crema. Usar protector solar durante el día.',
   comp:'Thiamidol patentado • Acción anti‑imperfecciones • Anti‑brillo. 40 ml.',
   img:'assets/products/eucerin-dermopure-triple-effect-serum-40ml.jpg'}
  ,{id:100,title:'Eucerin Anti‑Pigment Dual Serum 30ml',brand:'EUCERIN',price:550,old:null,offer:false,category:'Facial',
   desc:'Doble sérum antimanchas con Thiamidol que ayuda a reducir la producción de melanina (inhibiendo la tirosinasa) para disminuir manchas existentes y prevenir su reaparición. Clínica y dermatológicamente probado para un tono más uniforme y luminoso.',
   skin:'Todo tipo de piel con hiperpigmentación y tono desigual.',
   usage:'Aplicar mañana y/o noche sobre rostro limpio antes de la crema. Usar fotoprotección durante el día.',
   comp:'Thiamidol patentado • Doble cámara • Textura ligera. 30 ml.',
   img:'assets/products/eucerin-anti-pigment-dual-serum-30ml.jpg'}
  ,{id:101,title:'CeraVe Hydrating Cleanser 473ml',brand:'CERAVE',price:290,old:null,offer:false,category:'Facial',
   desc:'Limpiadora hidratante que limpia sin alterar la barrera cutánea. Con 3 ceramidas esenciales y ácido hialurónico para ayudar a restaurar y retener la humedad. Fórmula suave, no comedogénica, apta para rostro y cuerpo. Tecnología MVE para hidratación por 24 horas.',
   skin:'Piel normal a seca; apta para piel sensible.',
   usage:'Aplicar sobre piel húmeda de rostro y/o cuerpo, masajear suavemente y enjuagar. Usar mañana y noche.',
   comp:'3 ceramidas esenciales • Ácido Hialurónico • Tecnología MVE • Sin perfume. 473 ml.',
   img:'assets/products/cerave-hydrating-cleanser-473ml.jpg'}
  ,{id:102,title:'ISDIN Fotoprotector Pediatrics FusionFluid Mineral Baby SPF50 50ml',brand:'ISDIN',price:240,old:null,offer:false,category:'Corporal',
   desc:'Fotoprotector pediátrico con filtros 100% minerales para rostro y cuerpo. Especialmente formulado para la piel frágil de niños y bebés. Alta protección UVB/UVA, protección frente a radiación UV indirecta, absorción inmediata y muy resistente al agua. Sin perfume.',
   skin:'Piel infantil (+6 meses), sensible/atópica.',
   usage:'Aplicar generosamente sobre piel seca antes de la exposición. Reaplicar con frecuencia, especialmente tras sudor, baño o secado con toalla.',
   comp:'SPF50 • Filtros 100% minerales • Resistente al agua • Facial y corporal • Sin perfume. 50 ml.',
   img:'assets/products/isdin-pediatrics-fusionfluid-mineral-baby-spf50-50ml.jpg'}
  ,{id:103,title:'Eucerin Hyaluron‑Filler Epigenetic Serum 30ml',brand:'EUCERIN',price:600,old:null,offer:false,category:'Facial',
   desc:'Ultra sérum antiedad que actúa sobre 10 signos del envejecimiento: arrugas, falta de firmeza y luminosidad. Con Epicelline que reactiva genes de juventud, Ácido Hialurónico que hidrata y rellena, y Glycine Saponin que estimula colágeno y elastina. Resultados visibles en 4 semanas.',
   skin:'Todo tipo de piel, incluso sensible.',
   usage:'Aplicar mañana y noche sobre rostro y cuello limpios antes de la crema. Usar fotoprotección de día.',
   comp:'Epicelline • Ácido Hialurónico • Glycine Saponin. 30 ml.',
   img:'assets/products/eucerin-hyaluron-filler-epigenetic-serum-30ml.jpg'}
  ,{id:104,title:'Eucerin Hyaluron‑Filler + Elasticity Crema de Día FPS15 50ml',brand:'EUCERIN',price:380,old:null,offer:false,category:'Facial',
   desc:'Crema de día anti‑edad que mejora la elasticidad y rellena arrugas. Ahora con Thiamidol para ayudar a reducir la aparición de manchas de la edad. Reenergiza la producción de colágeno para una piel más firme y luminosa. Con FPS15.',
   skin:'Piel madura con pérdida de firmeza, arrugas y manchas de la edad.',
   usage:'Aplicar por la mañana sobre rostro, cuello y escote limpios. Usar protección solar adicional si hay exposición prolongada.',
   comp:'Thiamidol • Ácido Hialurónico • Complejo de colágeno y elasticidad • FPS15. 50 ml.',
   img:'assets/products/eucerin-hyaluron-filler-elasticity-day-fps15-50ml.jpg'}
  ,{id:105,title:'ISDIN Nutratopic PRO‑AMP Crema Emoliente Facial 50ml',brand:'ISDIN',price:240,old:null,offer:false,category:'Facial',
   desc:'Crema emoliente facial para piel atópica que ayuda a reducir y aliviar los signos de la piel reactiva. Con L‑Isoleucina PRO‑AMP para ayudar a equilibrar la microflora y reforzar la barrera cutánea. Ideal para bebés y niños; llega sellado.',
   skin:'Piel atópica, sensible y reactiva. Apta para uso pediátrico.',
   usage:'Aplicar a diario sobre rostro limpio, tantas veces como sea necesario. Puede utilizarse como mantenimiento entre brotes.',
   comp:'L‑Isoleucina PRO‑AMP • Sin perfume, colorantes ni parabenos. 50 ml.',
   img:'assets/products/isdin-nutratopic-pro-amp-crema-emoliente-facial-50ml.jpg'}
  ,{id:106,title:'ISDIN FusionWater Magic Light SPF50 50ml',brand:'ISDIN',price:310,old:null,offer:false,category:'Facial',
   desc:'Protector solar facial con color tono Light. Cobertura natural que disimula imperfecciones y unifica el tono. Alta protección SPF50 evaluada clínicamente y en condiciones reales. Textura ultraligera de acabado sedoso, se absorbe al instante sin residuo graso. Con acción antioxidante e hidratante.',
   skin:'Todo tipo de piel; ideal para uso diario y piel mixta/grasa por su control de brillo.',
   usage:'Aplicar generosamente por la mañana como último paso de la rutina. Reaplicar cada 2–3 horas con exposición solar, sudor o baño.',
   comp:'SPF50 • 5 Star Daily Protection • Oil Control • Con color tono Light. 50 ml.',
   img:'assets/products/isdin-fusionwater-magic-light-spf50-50ml.jpg'}
  ,{id:107,title:'Eucerin Sun Photoaging Control Sun Fluid Anti‑Edad SPF50 50ml',brand:'EUCERIN',price:299,old:null,offer:false,category:'Facial',
   desc:'Protector solar facial anti‑edad con Ácido Hialurónico que ayuda a reducir visiblemente las arrugas y mejora la apariencia de la piel. Muy alta protección UVA/UVB con Advanced Spectral Technology. Textura ligera apta para todo tipo de piel.',
   skin:'Todo tipo de piel, incluso sensible y con signos de fotoenvejecimiento.',
   usage:'Aplicar generosamente por la mañana como último paso de la rutina. Reaplicar cada 2–3 horas con exposición solar.',
   comp:'SPF50 • Ácido Hialurónico • Licochalcona A • Advanced Spectral Technology. 50 ml.',
   img:'assets/products/eucerin-photoaging-control-sun-fluid-anti-edad-spf50-50ml.jpg'}
  ,{id:108,title:'ISDIN Protector Labial SPF30 4g',brand:'ISDIN',price:130,old:null,offer:false,category:'Facial',
   desc:'Reparador labial en barra con ácido hialurónico que protege y repara incluso los labios más secos. Hidratante y emoliente, con acción antioxidante y alta protección UVB/UVA.',
   skin:'Labios secos o agrietados; apto para todo tipo de piel.',
   usage:'Aplicar sobre los labios tantas veces como sea necesario, especialmente con exposición solar.',
   comp:'SPF30 • Ácido Hialurónico • Textura en barra • Probado dermatológicamente. 4 g.',
   img:'assets/products/isdin-protector-labial-spf30-4g.jpg'}
  ,{id:109,title:'Eucerin Sun Oil Control Toque Seco Corporal SPF50+ 200ml',brand:'EUCERIN',price:320,old:null,offer:false,category:'Corporal',
   desc:'Fotoprotector corporal gel‑crema ultra‑ligero con toque seco inmediato y 0% residuos. Advanced Spectral Technology frente a UVA/UVB y luz HEVIS. Con Licochalcona A y Ácido Glicirretínico que ayuda a fortalecer el mecanismo de reparación del ADN.',
   skin:'Todo tipo de piel; ideal para piel grasa o con brillo en cuerpo.',
   usage:'Aplicar generosamente antes de la exposición solar y reaplicar con frecuencia, especialmente tras nadar, sudar o secarse con toalla.',
   comp:'SPF50+ • Advanced Spectral Technology • Licochalcona A • Ácido Glicirretínico • Muy resistente al agua. 200 ml.',
   img:'assets/products/eucerin-oil-control-corporal-toque-seco-spf50-plus-200ml.jpg'}
  ,{id:110,title:'La Roche‑Posay Mela B3 Gel Micro‑Peeling 200ml',brand:'LA ROCHE-POSAY',price:270,old:null,offer:false,category:'Facial',
   desc:'Gel limpiador exfoliante anti‑manchas que unifica y mejora la luminosidad. Corrección de manchas y renovación de la piel clínicamente testadas. Alta tolerancia, incluso en piel sensible. No comedogénico.',
   skin:'Todo tipo de piel, incluso sensible y con manchas.',
   usage:'Usar mañana y/o noche sobre piel húmeda. Masajear evitando el contorno de ojos y enjuagar. Continuar con tratamiento antimanchas y fotoprotector.',
   comp:'Melasyl™ • Niacinamida (Vitamina B3) • PHA. 200 ml.',
   img:'assets/products/la-roche-posay-mela-b3-gel-micro-peeling-200ml.jpg'}
  ,{id:111,title:'La Roche‑Posay Pure Vitamin C10 Sérum 30ml',brand:'LA ROCHE-POSAY',price:480,old:null,offer:false,category:'Facial',
   desc:'Sérum antioxidante con 10% de Vitamina C pura que mejora luminosidad y textura, reduce arrugas y líneas de expresión y unifica el tono. Textura ligera, apta para piel sensible.',
   skin:'Todo tipo de piel, incluso sensible; opaca, con arrugas finas y tono irregular.',
   usage:'Aplicar por la mañana sobre rostro y cuello limpios, evitando el contorno de ojos. Complementar con fotoprotector. Puede hormiguear levemente al inicio.',
   comp:'10% Vitamina C pura • Ácido Salicílico • Neurosensina • Agua termal de La Roche‑Posay. 30 ml.',
   img:'assets/products/la-roche-posay-pure-vitamin-c10-serum-30ml.jpg'}
  ,{id:112,title:'CeraVe Blemish Control Cleanser 236ml',brand:'CERAVE',price:270,old:null,offer:false,category:'Facial',
   desc:'Gel limpiador para imperfecciones con ácido salicílico que ayuda a destapar poros, reducir puntos negros y controlar el exceso de grasa sin alterar la barrera cutánea. Textura ligera, suave con la piel.',
   skin:'Piel con tendencia acneica y poros visibles.',
   usage:'Aplicar mañana y noche sobre piel húmeda, masajear evitando el contorno de ojos y enjuagar. Continuar con hidratante y fotoprotección.',
   comp:'3 ceramidas esenciales • Ácido salicílico • Niacinamida • Tecnología absorbente de grasa. 236 ml.',
   img:'assets/products/cerave-blemish-control-cleanser-236ml.jpg'}
  ,{id:113,title:'La Roche‑Posay Hyalu B5 Serum 30ml',brand:'LA ROCHE-POSAY',price:480,old:null,offer:false,category:'Facial',
   desc:'Sérum reparador y rellenador con Ácido Hialurónico puro y Vitamina B5 que ayuda a reducir arrugas, mejorar el volumen y la elasticidad y favorecer la reparación de la barrera. Apto para piel sensible.',
   skin:'Arrugas, pérdida de volumen/elasticidad; pieles sensibles y fatigadas.',
   usage:'Aplicar mañana y/o noche sobre rostro y cuello limpios antes de la crema. Complementar con fotoprotección de día.',
   comp:'Ácido Hialurónico (de alto y bajo peso) • Vitamina B5 • Madecassoside • Agua termal de La Roche‑Posay. 30 ml.',
   img:'assets/products/la-roche-posay-hyalu-b5-serum-30ml.jpg'}
  ,{id:114,title:'La Roche‑Posay Anthelios UVMune 400 Oil Control Gel‑Cream SPF50+ 50ml',brand:'LA ROCHE-POSAY',price:370,old:null,offer:false,category:'Facial',
   desc:'Protector solar facial matificante sin color con la más elevada protección frente a UVA ultra‑largos (340–400 nm). Ayuda a prevenir el daño celular profundo. Efecto mate 12 h, acabado toque seco, formulado para limitar el picor en los ojos. Para piel sensible y grasa.',
   skin:'Piel grasa/mixta y sensible con brillo o tendencia a engrasarse.',
   usage:'Aplicar generosamente por la mañana como último paso de la rutina. Reaplicar cada 2–3 horas con exposición solar o tras sudor/baño.',
   comp:'SPF50+ • UVMune 400 • Oil Control • Acabado toque seco • Muy alta protección UVA/UVB. 50 ml.',
   img:'assets/products/la-roche-posay-anthelios-uvmune-400-oil-control-gel-cream-spf50-plus-50ml.jpg'}
  ,{id:115,title:'CeraVe Moisturising Cream 454g',brand:'CERAVE',price:330,old:null,offer:false,category:'Corporal',
   desc:'Crema hidratante diaria para rostro y cuerpo, ideal para piel seca a muy seca. Con 3 ceramidas esenciales y ácido hialurónico para restaurar la barrera y brindar hidratación continua hasta 24 horas con tecnología MVE. Sin perfume.',
   skin:'Piel seca a muy seca; apta para piel sensible.',
   usage:'Aplicar generosamente sobre rostro y/o cuerpo tantas veces como sea necesario. Reaplicar tras lavado frecuente.',
   comp:'3 ceramidas esenciales • Ácido Hialurónico • Tecnología MVE • Sin perfume. 454 g.',
   img:'assets/products/cerave-moisturising-cream-454g.jpg'}
  ,{id:116,title:'CeraVe SA Smoothing Cream Anti‑Rugosidades 340g',brand:'CERAVE',price:330,old:null,offer:false,category:'Corporal',
   desc:'Crema alisadora anti‑rugosidades con Urea 10% que suaviza, alisa e hidrata la piel seca, irregular y rugosa mientras ayuda a reparar la barrera. Fórmula no grasa con Ácido Salicílico y Ácido Hialurónico. Liberación prolongada MVE.',
   skin:'Piel seca, rugosa o irregular (brazos, piernas, queratosis pilaris).',
   usage:'Aplicar diariamente sobre la piel limpia de cuerpo (y rostro si se desea), evitando el contorno de ojos. No usar en piel lesionada.',
   comp:'Urea 10% • Ácido Salicílico • 3 ceramidas esenciales • Ácido Hialurónico • Tecnología MVE. 340 g.',
   img:'assets/products/cerave-sa-smoothing-cream-anti-rugosidades-340g.jpg'}
  ,{id:117,title:'La Roche‑Posay Effaclar Ultra Concentrated Serum 30ml',brand:'LA ROCHE-POSAY',price:480,old:null,offer:false,category:'Facial',
   desc:'Sérum anti‑imperfecciones y anti‑marcas de efecto peeling diario. Eficacia visible desde la primera mañana: piel más lisa y textura refinada. En 14 días: reduce líneas finas y poros menos visibles. Alta tolerancia.',
   skin:'Piel adulta con tendencia acneica, marcas post‑acné y poros visibles.',
   usage:'Aplicar por la noche sobre rostro limpio, evitando contorno de ojos. Usar fotoprotector de día. Frecuencia según tolerancia.',
   comp:'Ácido Salicílico (BHA) • Ácido Glicólico (AHA) • LHA • Niacinamida calmante. 30 ml.',
   img:'assets/products/la-roche-posay-effaclar-ultra-concentrated-serum-30ml.jpg'}
  ,{id:118,title:'La Roche‑Posay Retinol B3 Serum 30ml',brand:'LA ROCHE-POSAY',price:490,old:null,offer:false,category:'Facial',
   desc:'Sérum anti‑edad con Retinol puro y Vitamina B3 que corrige arrugas profundas y líneas de expresión, unifica el tono y mejora la textura. Ayuda a la regeneración de la piel con alta tolerancia.',
   skin:'Todo tipo de piel, incluida sensible; arrugas y tono irregular.',
   usage:'Aplicar por la noche sobre rostro y cuello, evitando el contorno de ojos. Comenzar 2–3 veces por semana y aumentar según tolerancia. Usar fotoprotección de día.',
   comp:'Retinol puro • Vitamina B3 (Niacinamida) • Agua termal de La Roche‑Posay. 30 ml.',
   img:'assets/products/la-roche-posay-retinol-b3-serum-30ml.jpg'}
  ,{id:119,title:'La Roche‑Posay Cicaplast Baume B5+ 100ml',brand:'LA ROCHE-POSAY',price:320,old:null,offer:false,category:'Corporal',
   desc:'Bálsamo ultra‑reparador que repara, calma y protege la barrera cutánea. Con 5% Pantenol, Madecassoside y complejo Cobre‑Zinc‑Manganeso + Tribioma. Textura rica no grasa, alta tolerancia para toda la familia.',
   skin:'Zonas secas, irritadas o sensibilizadas en bebés, niños y adultos; rostro y cuerpo.',
   usage:'Aplicar una capa fina 1–2 veces al día sobre piel limpia y seca. Evitar el contorno de ojos. Usar fotoprotección en áreas expuestas.',
   comp:'Pantenol 5% • Madecassoside • Cobre‑Zinc‑Manganeso • Tribioma. 100 ml.',
   img:'assets/products/la-roche-posay-cicaplast-baume-b5-plus-100ml.jpg'}
  ,{id:120,title:'CeraVe Foaming Cleanser 473ml',brand:'CERAVE',price:230,old:null,offer:false,category:'Facial',
   desc:'Gel limpiador espumoso que limpia y elimina la grasa sin alterar la barrera protectora de la piel. Adecuado para piel normal a grasa. No comedogénico, no irritante y sin perfume.',
   skin:'Piel normal a grasa; apto para piel sensible.',
   usage:'Aplicar mañana y noche sobre piel húmeda de rostro, masajear y enjuagar. Continuar con hidratante y fotoprotección de día.',
   comp:'3 ceramidas esenciales • Niacinamida • Ácido Hialurónico • Sin perfume. 473 ml.',
   img:'assets/products/cerave-foaming-cleanser-473ml.jpg'}
  ,{id:121,title:'La Roche‑Posay Effaclar Gel Purificante Micro‑Exfoliante 400ml',brand:'LA ROCHE-POSAY',price:330,old:null,offer:false,category:'Facial',
   desc:'Gel purificante micro‑exfoliante que limpia intensamente la piel grasa, desobstruye poros en profundidad y elimina el exceso de sebo. Ayuda a reducir imperfecciones persistentes y marcas y previene su reaparición. Apto rostro y cuerpo.',
   skin:'Piel grasa con tendencia acneica e imperfecciones persistentes.',
   usage:'Aplicar sobre manos húmedas, masajear suavemente rostro y/o cuerpo y enjuagar con abundante agua. Uso diario.',
   comp:'Ácido Salicílico • LHA • Agentes micro‑exfoliantes. 400 ml.',
   img:'assets/products/la-roche-posay-effaclar-gel-micro-exfoliante-400ml.jpg'}
  ,{id:122,title:'La Roche‑Posay Mela B3 Serum 30ml',brand:'LA ROCHE-POSAY',price:480,old:null,offer:false,category:'Facial',
   desc:'Sérum despigmentante de nueva generación con 10% Niacinamida y MELASYL multipatentado. Corrige manchas oscuras persistentes (incluidas post‑acné), unifica visiblemente el tono y previene su reaparición. Alta tolerancia para todos los tonos de piel.',
   skin:'Manchas oscuras, marcas post‑acné y tono irregular en todo tipo de piel.',
   usage:'Aplicar mañana y/o noche sobre rostro y cuello limpios. Usar fotoprotección de día. Puede combinarse con tratamientos anti‑manchas.',
   comp:'Melasyl™ • Niacinamida 10% • Agua termal de La Roche‑Posay. 30 ml.',
   img:'assets/products/la-roche-posay-mela-b3-serum-30ml.jpg'}
  ,{id:123,title:'CeraVe Moisturising Lotion 473ml',brand:'CERAVE',price:290,old:null,offer:false,category:'Corporal',
   desc:'Loción hidratante ultraligera para rostro y cuerpo que restaura y protege la barrera de la piel. Con 3 ceramidas esenciales y ácido hialurónico, mantiene la piel hidratada por 24 horas. Sin perfume.',
   skin:'Piel seca a muy seca; apta para piel sensible.',
   usage:'Aplicar generosamente sobre rostro y/o cuerpo tantas veces como sea necesario. Ideal para uso diario.',
   comp:'3 ceramidas esenciales • Ácido Hialurónico • Tecnología MVE • Sin perfume. 473 ml.',
   img:'assets/products/cerave-moisturising-lotion-473ml.jpg'}
  ,{id:124,title:'La Roche‑Posay Anthelios UVMune 400 Oil Control Gel‑Cream Tinted SPF50+ 50ml',brand:'LA ROCHE-POSAY',price:360,old:null,offer:false,category:'Facial',
   desc:'Protector solar facial con color, fórmula mejorada. Mayor protección frente a UVA ultra‑largos (UV400), resistente al agua. Efecto matificante y acabado anti‑brillo. Apto para piel sensible e intolerante/alérgica al sol. No comedogénico.',
   skin:'Piel sensible, grasa o mixta con brillo.',
   usage:'Aplicar generosamente por la mañana como último paso de la rutina. Reaplicar cada 2–3 horas con exposición solar, sudor o baño.',
   comp:'SPF50+ • UVMune 400 • Oil Control • Con color • Resistente al agua. 50 ml.',
   img:'assets/products/la-roche-posay-anthelios-uvmune-400-oil-control-gel-cream-tinted-spf50-plus-50ml.jpg'}
  ,{id:125,title:'La Roche‑Posay Effaclar Gel Limpiador Purificante 400ml (Fórmula Mejorada)',brand:'LA ROCHE-POSAY',price:300,old:null,offer:false,category:'Facial',
   desc:'Gel limpiador purificante que limpia con suavidad sin desecar. Elimina impurezas y exceso de sebo dejando la piel limpia y fresca. Fórmula mejorada, agentes limpiadores de alta tolerancia.',
   skin:'Piel grasa y sensible; también apto para piel con tendencia acneica.',
   usage:'Usar con agua tibia para desobstruir poros. Espumar en las manos, masajear rostro y cuello con movimientos circulares y aclarar con agua fría.',
   comp:'Agentes limpiadores suaves • pH fisiológico • Sin jabón • Alta tolerancia. 400 ml.',
   img:'assets/products/la-roche-posay-effaclar-gel-purificante-400ml.jpg'}
  ,{id:126,title:'La Roche‑Posay Cicaplast Baume B5+ 40ml',brand:'LA ROCHE-POSAY',price:170,old:null,offer:false,category:'Corporal',
   desc:'Bálsamo multi‑reparador de fórmula mejorada que calma, repara y protege la barrera cutánea. Ideal para la recuperación de la piel irritada o sensibilizada. Textura rica y nutritiva, no grasa.',
   skin:'Piel sensible e irritada en rostro y cuerpo; para toda la familia.',
   usage:'Aplicar una capa fina 1–2 veces al día sobre la zona limpia y seca. Evitar el contorno de ojos. Usar fotoprotección en áreas expuestas.',
   comp:'Pantenol 5% • Madecassoside • Cobre‑Zinc‑Manganeso • Tribioma. 40 ml.',
   img:'assets/products/la-roche-posay-cicaplast-baume-b5-plus-40ml.jpg'}
  ,{id:127,title:'Sesderma C‑VIT 5 Liposomal Serum 30ml',brand:'SESDERMA',price:320,old:null,offer:false,category:'Facial',
   desc:'Sérum iluminador con 5 tipos de Vitamina C estabilizada que aporta luminosidad inmediata y ayuda a frenar signos de la edad. Con activos antienvejecimiento y complejo tensor para una piel más elástica y flexible.',
   skin:'Todo tipo de piel; apagada, con falta de luminosidad y primeros signos de edad.',
   usage:'Aplicar mañana y/o noche sobre rostro y cuello limpios antes de la crema. Usar fotoprotección de día.',
   comp:'5 tipos de Vitamina C • Centella asiática • Ácido Hialurónico • Proteoglicanos • Complejo tensor inmediato. 30 ml.',
   img:'assets/products/sesderma-c-vit-5-liposomal-serum-30ml.jpg'}
  ,{id:128,title:'Sesderma Azelac RU TRX Gel Cream 50ml',brand:'SESDERMA',price:315,old:null,offer:false,category:'Facial',
   desc:'Crema gel despigmentante con complejo TRX (ácido tranexámico) y factores de crecimiento. Ayuda a reducir manchas, disminuir signos de fotoenvejecimiento y pequeñas arrugas, mejorando la luminosidad y textura.',
   skin:'Pieles con hiperpigmentación y fotoenvejecidas; apta para todo tipo de piel.',
   usage:'Aplicar mañana y/o noche sobre rostro limpio. Para mejores resultados, usar fotoprotección diaria.',
   comp:'Ácido Azelaico liposomado • Ácido Tranexámico (TRX) • 4‑Butilresorcinol • Factores de Crecimiento. 50 ml.',
   img:'assets/products/sesderma-azelac-ru-trx-gel-cream-50ml.jpg'}
  ,{id:129,title:'Sesderma Repaskin Silk Touch Tinted SPF50 50ml',brand:'SESDERMA',price:235,old:null,offer:false,category:'Facial',
   desc:'Fotoprotector facial con color y alta protección SPF50. Protege y combate el daño solar con acabado aterciopelado “tacto seda”. Resistente al agua, con sistema reparador del daño solar.',
   skin:'Todo tipo de piel, incluso sensible; ideal para quienes buscan protección con un toque de color.',
   usage:'Aplicar generosamente cada mañana como último paso de la rutina. Reaplicar cada 2–3 horas con exposición solar o tras sudor/baño.',
   comp:'SPF50 • Repaskin Shield‑System • Resistente al agua • Acabado seda con color. 50 ml.',
   img:'assets/products/sesderma-repaskin-silk-touch-tinted-spf50-50ml.jpg'}
  ,{id:130,title:'Sesderma Hidravén Crema Espumosa Sin Jabón 300ml',brand:'SESDERMA',price:200,old:null,offer:false,category:'Facial',
   desc:'Limpiadora en crema espumosa sin jabón con extractos de plantas naturales que limpia en profundidad a la vez que hidrata, calma y protege. Excelente tolerancia para pieles delicadas y sensibles.',
   skin:'Todo tipo de piel, especialmente pieles delicadas y sensibles.',
   usage:'Aplicar sobre piel húmeda, masajear hasta formar espuma y enjuagar. Uso diario mañana y noche.',
   comp:'Camomila • Avena • Mimosa • Aloe • Sin jabón. 300 ml.',
   img:'assets/products/sesderma-hidraven-crema-espumosa-sin-jabon-300ml.jpg'}
  ,{id:131,title:'Sesderma Azelac RU Luminous Fluid Cream SPF50 50ml',brand:'SESDERMA',price:315,old:null,offer:false,category:'Facial',
   desc:'Fluido luminoso con activos despigmentantes liposomados que mejoran la apariencia de las manchas y unifican el tono. Con SPF50 y filtros físicos y químicos que protegen de los daños UV. Triple acción despigmentante y acabado luminoso.',
   skin:'Todo tipo de pieles hiperpigmentadas.',
   usage:'Aplicar generosamente por la mañana como último paso de la rutina. Reaplicar cada 2–3 horas con exposición solar.',
   comp:'Ácido azelaico liposomado • 4‑Butilresorcinol • Pigmentos luminosos • Filtros UV físicos y químicos. 50 ml.',
   img:'assets/products/sesderma-azelac-ru-luminous-fluid-spf50-50ml.jpg'}
  ,{id:132,title:'Sesderma Azelac RU Liposomal Serum 30ml',brand:'SESDERMA',price:300,old:null,offer:false,category:'Facial',
   desc:'Sérum liposomado intensivo despigmentante con alta concentración de activos que actúan en el origen de las manchas gracias a la tecnología Nanotech. Ayuda a unificar el tono y mejorar la luminosidad.',
   skin:'Todo tipo de piel con hiperpigmentación y tono desigual.',
   usage:'Aplicar mañana y/o noche sobre rostro y cuello limpios antes de la crema. Usar fotoprotección de día.',
   comp:'Ácido Azelaico liposomado • Ácido Tranexámico (TRX) • 4‑Butilresorcinol • Tecnología Nanotech. 30 ml.',
   img:'assets/products/sesderma-azelac-ru-liposomal-serum-30ml.jpg'}
  ,{id:133,title:'Sesderma Acglicolic Liposomal Serum 30ml',brand:'SESDERMA',price:310,old:null,offer:false,category:'Facial',
   desc:'Sérum liposomado con Ácido Glicólico que mejora la textura, unifica el tono y reaviva pieles apagadas. Exfolia suavemente, estimula el recambio epidérmico y favorece la síntesis de colágeno para una piel más firme y luminosa.',
   skin:'Todo tipo de piel; ideal para piel opaca, textura irregular y primeras arrugas.',
   usage:'Aplicar por la noche sobre rostro y cuello limpios antes de la crema. Introducir progresivamente según tolerancia. Usar fotoprotección de día.',
   comp:'Ácido Glicólico liposomado • Tecnología Nanotech. 30 ml.',
   img:'assets/products/sesderma-acglicolic-liposomal-serum-30ml.jpg'}
  ,{id:134,title:'Sesderma C‑VIT Radiance Glowing Fluid 50ml',brand:'SESDERMA',price:240,old:null,offer:false,category:'Facial',
   desc:'Fluido luminoso antioxidante que previene y trata el fotoenvejecimiento. Aporta luminosidad inmediata, homogeneiza el tono y mejora textura y elasticidad, ayudando a minimizar arrugas y líneas finas. Coadyuvante en rutinas despigmentantes.',
   skin:'Todo tipo de pieles, especialmente cansadas, apagadas o cetrinas.',
   usage:'Aplicar mañana y/o noche sobre rostro y cuello limpios. Usar fotoprotección de día.',
   comp:'Vitamina C estabilizada liposomada • Antiox Booster System • Extracto de Ginkgo biloba. 50 ml.',
   img:'assets/products/sesderma-c-vit-radiance-glowing-fluid-50ml.jpg'}
  ,{id:135,title:'Sesderma Hidraderm Hyal Liposomal Serum 30ml',brand:'SESDERMA',price:310,old:null,offer:false,category:'Facial',
   desc:'Sérum de triple Ácido Hialurónico para hidratación x3: rellena líneas en superficie e hidrata en profundidad gracias a la tecnología Nanotech. Aporta suavidad y confort diario.',
   skin:'Todo tipo de piel, de todas las edades, incluso las más sensibles.',
   usage:'Aplicar mañana y/o noche sobre rostro y cuello limpios antes de la crema. Puede combinarse con otros activos.',
   comp:'Triple Ácido Hialurónico (alto, bajo y liposomado) • Tecnología Nanotech. 30 ml.',
   img:'assets/products/sesderma-hidraderm-hyal-liposomal-serum-30ml.jpg'}
  ,{id:136,title:'Sesderma Salises Crema Espumosa Sin Jabón 250ml (Fórmula Mejorada)',brand:'SESDERMA',price:200,old:null,offer:false,category:'Facial',
   desc:'Limpiadora en crema espumosa sin jabón para pieles con tendencia acneica. Ayuda a reducir el exceso de sebo, calma sin engrasar y aporta sensación de frescor. Acción queratolítica y exfoliante. No fotosensible ni irritante.',
   skin:'Piel grasa/mixta con tendencia acneica.',
   usage:'Aplicar sobre la piel previamente humedecida, masajear hasta obtener espuma cremosa y aclarar con abundante agua. Evitar el contacto con los ojos.',
   comp:'Ácido Salicílico • Complejo seborregulador • Sin jabón. 250 ml.',
   img:'assets/products/sesderma-salises-crema-espumosa-sin-jabon-250ml.jpg'}
  ,{id:137,title:'Sesderma K‑VIT Anti‑Dark Circle Serum 30ml',brand:'SESDERMA',price:300,old:null,offer:false,category:'Facial',
   desc:'Sérum liposomado con Óxido de Vitamina K para prevenir y tratar ojeras marcadas y signos de envejecimiento del contorno de ojos. Mejora la microcirculación y ayuda a aclarar y desinflamar la zona.',
   skin:'Todo tipo de piel; ojeras pigmentarias o vasculares.',
   usage:'Aplicar mañana y/o noche una pequeña cantidad en el contorno de ojos, con suaves toques hasta su absorción. Evitar contacto directo con el ojo.',
   comp:'Óxido de Vitamina K • Activos antioxidantes y regenerantes • Tecnología Nanotech. 30 ml.',
   img:'assets/products/sesderma-k-vit-anti-dark-circle-serum-30ml.jpg'}
  ,{id:138,title:'Sesderma Azelac Moisturizing Gel 50ml',brand:'SESDERMA',price:250,old:null,offer:false,category:'Facial',
   desc:'Gel hidratante ligero con pH 5.5 y excelente tolerancia. La azeloglicina combina las propiedades del ácido azelaico con la acción hidratante de la glicina. Calma, tiene acción antioxidante y ayuda a combatir enrojecimiento e impurezas asociadas a la couperosis. Seborregulador y unificador del tono, con beneficios antiedad.',
   skin:'Piel mixta/grasa con rojeces o tendencia acneica; también piel con poros visibles y tono irregular.',
   usage:'Aplicar mañana y/o noche sobre rostro limpio con un suave masaje hasta su absorción. Usar fotoprotección de día.',
   comp:'Azeloglicina (ácido azelaico + glicina) • Acción seborreguladora • Antioxidantes. 50 ml.',
   img:'assets/products/sesderma-azelac-moisturizing-gel-50ml.jpg'}
  ,{id:139,title:'Sesderma C‑VIT Liposomal Serum 30ml',brand:'SESDERMA',price:300,old:null,offer:false,category:'Facial',
   desc:'Sérum con Vitamina C de máxima actividad antioxidante, hidratante, antiarrugas e iluminador que devuelve vitalidad y luz natural a la piel. Ayuda a proteger frente a radicales libres, estimula colágeno y elastina y unifica el tono gracias a la nanotecnología.',
   skin:'Todo tipo de piel; ideal para piel apagada, tono desigual y primeras arrugas.',
   usage:'Aplicar mañana y/o noche sobre rostro y cuello limpios antes de la crema. Usar fotoprotección de día.',
   comp:'Vitamina C estabilizada liposomada • Antiox Booster System • Extracto de Ginkgo biloba. 30 ml.',
   img:'assets/products/sesderma-c-vit-liposomal-serum-30ml.jpg'}
  ,{id:140,title:'Heliocare Color Gelcream Light SPF50 50ml',brand:'HELIOCARE',price:330,old:null,offer:false,category:'Facial',
   desc:'Gel‑crema con color y alta fotoprotección SPF50. Atenúa imperfecciones y unifica el tono con textura que se funde e hidrata. Fórmula antioxidante y reparadora con Fernblock y filtros de tecnología avanzada para prevenir y reparar el daño solar y signos de fotoenvejecimiento. Acabado efecto maquillaje tono Light.',
   skin:'Todo tipo de piel.',
   usage:'Aplicar generosamente por la mañana como último paso de la rutina. Reaplicar cada 2–3 horas con exposición solar, sudor o baño.',
   comp:'SPF50 • Fernblock • Filtros UV avanzados • Antioxidantes • Tono Light. 50 ml.',
   img:'assets/products/heliocare-color-gelcream-light-spf50-50ml.jpg'}
  ,{id:141,title:'Sesderma Azelac Loción 100ml',brand:'SESDERMA',price:220,old:null,offer:false,category:'Facial',
   desc:'Loción para pieles con rosácea, rojeces y couperosis. Reduce rubor y enrojecimiento, ayuda en acné/tendencia acneica, foliculitis y pigmentaciones. Alta eficacia por su contenido en ácido salicílico (2%) reforzado con ácido azelaico (5%). Acción comedolítica, bacteriostática, seborreguladora, queratolítica y calmante.',
   skin:'Piel mixta/grasa con rojeces, rosácea, tendencia acneica o foliculitis.',
   usage:'Aplicar con un disco o pulverizar sobre la zona limpia 1–2 veces al día. Evitar el contorno de ojos. Usar fotoprotección de día.',
   comp:'Ácido Salicílico 2% • Ácido Azelaico 5% • Complejo seborregulador. 100 ml.',
   img:'assets/products/sesderma-azelac-locion-100ml.jpg'}
  ,{id:142,title:'Sesderma Repaskin Urban 365 Bleaching SPF50 50ml',brand:'SESDERMA',price:245,old:null,offer:false,category:'Facial',
   desc:'Protector solar despigmentante con muy alta protección SPF50. Combina ácido azelaico y ácido ferúlico con el sistema Shield‑System para prevenir y tratar manchas mientras protege frente a UVB/UVA, IR‑A y HEV y la polución urbana.',
   skin:'Todo tipo de piel con hiperpigmentación o propensa a manchas.',
   usage:'Aplicar generosamente por la mañana como último paso. Reaplicar cada 2–3 horas con exposición solar o tras sudor/baño.',
   comp:'SPF50 • Ácido Azelaico • Ácido Ferúlico • Anti‑polución • Shield‑System. 50 ml.',
   img:'assets/products/sesderma-repaskin-urban-365-bleaching-spf50-50ml.jpg'}
  ,{id:143,title:'Sesderma C‑VIT Moisturizing Facial Cream 50ml',brand:'SESDERMA',price:300,old:null,offer:false,category:'Facial',
   desc:'Crema hidratante facial con Vitamina C de máxima actividad antioxidante, hidratante, antiarrugas e iluminadora. Devuelve vitalidad y luz natural, combate piel apagada y ayuda a unificar el tono gracias a la nanotecnología liposomada.',
   skin:'Todo tipo de piel; ideal para piel apagada, tono desigual o primeras arrugas.',
   usage:'Aplicar mañana y/o noche sobre rostro y cuello limpios. Usar fotoprotección de día.',
   comp:'Vitamina C estabilizada liposomada • Antiox Booster System • Extracto de Ginkgo biloba. 50 ml.',
   img:'assets/products/sesderma-c-vit-moisturizing-facial-cream-50ml.jpg'}
  ,{id:144,title:'Sesderma Repaskin Dry Touch SPF50 50ml',brand:'SESDERMA',price:230,old:null,offer:false,category:'Facial',
   desc:'Protector solar facial de toque seco para piel mixta a grasa. Muy alta protección SPF50 con acabado mate y ligero. Ayuda a controlar brillo mientras protege frente a UVB/UVA, IR‑A y luz azul gracias al Shield‑System.',
   skin:'Piel mixta y grasa, incluso sensible.',
   usage:'Aplicar generosamente cada mañana como último paso. Reaplicar cada 2–3 horas con exposición solar, sudor o baño.',
   comp:'SPF50 • Dry Touch • Shield‑System (antioxidantes y reparadores). 50 ml.',
   img:'assets/products/sesderma-repaskin-dry-touch-spf50-50ml.jpg'}
  ,{id:145,title:'Sesderma Reti Age Anti‑Aging Serum 30ml',brand:'SESDERMA',price:320,old:null,offer:false,category:'Facial',
   desc:'Sérum antiedad con 3‑Retinol System (tres retinoides de liberación sostenida) que actúan en sinergia para reducir arrugas, aumentar firmeza e hidratación y unificar el tono con excelente tolerancia.',
   skin:'Todo tipo de piel, incluso sensible; ideal para pérdida de firmeza, arrugas y tono desigual.',
   usage:'Aplicar por la noche sobre rostro y cuello limpios antes de la crema. Introducir progresivamente según tolerancia. Usar fotoprotección de día.',
   comp:'3‑Retinol System (retinol, retinaldehído y ésteres) • Ácido Hialurónico • Antioxidantes. 30 ml.',
   img:'assets/products/sesderma-reti-age-anti-aging-serum-30ml.jpg'}
];

const blogs=[
  {id:1,slug:'consejos-de-limpieza-facial',title:'Consejos de limpieza facial',img:'assets/blog/limpieza-facial.jpg'},
  {id:2,slug:'tips-de-cuidado-nocturno',title:'5 Tips de cuidado de la piel en la noche',img:'assets/blog/cuidado-noche.jpg'},
  {id:3,slug:'consejos-piel-grasa',title:'Consejos para personas con piel grasa',img:'assets/blog/piel-grasa.jpg'},
  {id:4,slug:'alimentos-para-la-piel',title:'Alimentos que ayudan a mantenerte joven',img:'assets/blog/alimentos-joven.jpg'}
];

const currency=v=>`Bs.${v.toLocaleString('es-BO',{minimumFractionDigits:2,maximumFractionDigits:2})}`;
// Número directo provisto por el usuario (sin '+')
const WHATS_PHONE='59164636450';
const WHATS_BASE='https://wa.me/message/IVJ76WM4JTKIG1';
function buildWaLink(encodedText){
  // Siempre que haya número directo, usarlo porque sí acepta texto prellenado
  if(WHATS_PHONE) return `https://wa.me/${WHATS_PHONE}?text=${encodedText}`;
  // Si no hay número, intentar con el BASE; los short links pueden ignorar 'text'
  const base=String(WHATS_BASE||'');
  if(base.includes('/message/')) return `https://wa.me/?text=${encodedText}`;
  if(base.includes('wa.me')||base.includes('api.whatsapp.com')){
    const sep=base.includes('?')?'&':'?';
    return `${base}${sep}text=${encodedText}`;
  }
  return `https://wa.me/?text=${encodedText}`;
}

let cart=new Map(); // id -> qty
let favs=new Set();

function loadStorage(){
  try{
    const c=JSON.parse(localStorage.getItem('cart')||'[]'); cart=new Map(c);
    const f=JSON.parse(localStorage.getItem('favs')||'[]'); favs=new Set(f);
  }catch{}
}
function saveStorage(){
  try{
    localStorage.setItem('cart', JSON.stringify(Array.from(cart.entries())));
    localStorage.setItem('favs', JSON.stringify(Array.from(favs.values())));
  }catch{}
}
function cartCount(){ let n=0; for(const q of cart.values()) n+=q; return n; }
function updateBadges(){
  const fc=document.getElementById('favoritesCount'); if(fc) fc.textContent=favs.size;
  const cc=document.getElementById('cartCount'); if(cc) cc.textContent=cartCount();
}

// ===== Menú dinámico según productos =====
function mountMenu(){
  const nav=document.querySelector('nav.menu');
  if(!nav) return;
  const listAll=[...products];
  const hasCat=cat=>listAll.some(p=>String(p.category).toLowerCase()===String(cat).toLowerCase());
  // ofertas removidas por pedido del usuario

  function count(cat, pattern){
    const re=new RegExp(pattern, 'i');
    return listAll.filter(p=>String(p.category).toLowerCase()===String(cat).toLowerCase() && re.test(`${p.title} ${p.brand}`)).length;
  }

  const subs={
    Facial:[
      {label:'Limpiadores', q:'Limpiador'},
      {label:'Sérums', q:'Serum|Sérum'},
      {label:'Cremas y geles', q:'Crema|Gel'},
      {label:'Mascarillas', q:'Mascarilla'},
      {label:'Protección solar', q:'SPF|Protector'},
      {label:'Contorno de ojos', q:'Contorno'}
    ],
    Corporal:[
      {label:'Protección solar', q:'Protector'},
      {label:'Cremas y lociones', q:'Crema|Loción|Locion'},
      {label:'Exfoliantes', q:'Exfoliante'},
      {label:'Geles de ducha', q:'Ducha|Gel de ducha'}
    ],
    Maquillaje:[
      {label:'Pestañas y cejas', q:'pestañ|ceja'},
    ],
    Suplemento:[
      {label:'Tabletas y cápsulas', q:'Tableta|Cápsula|Capsula|Suplemento'}
    ]
  };

  function buildDropdown(cat){
    if(!hasCat(cat)) return '';
    const items=(subs[cat]||[]).filter(s=>count(cat,s.q)>0);
    if(!items.length){
      return `<div class="dropdown"><a class="dropbtn" href="products.html?cat=${encodeURIComponent(cat)}">${cat}</a></div>`;
    }
    const links=items.map(s=>`<a href="products.html?cat=${encodeURIComponent(cat)}&q=${encodeURIComponent(s.q)}">${s.label}</a>`).join('');
    const colsClass = items.length>4 ? ' cols' : '';
    return `
      <div class="dropdown">
        <button class="dropbtn">${cat}</button>
        <div class="dropdown-content${colsClass}">
          ${links}
        </div>
      </div>`;
  }

  const parts=[];
  // Solo un botón "Inicio" dentro de Información
  parts.push('<div class="dropdown"><a class="dropbtn" href="index.html#hero">Inicio</a></div>');
  ['Facial','Corporal','Maquillaje','Suplemento'].forEach(cat=>{ const html=buildDropdown(cat); if(html) parts.push(html); });
  nav.innerHTML=parts.join('\n');
}

// Toast utility
function ensureToastBox(){ let b=document.getElementById('toastBox'); if(b) return b; b=document.createElement('div'); b.id='toastBox'; document.body.appendChild(b); return b; }
function toast(msg){ const box=ensureToastBox(); const el=document.createElement('div'); el.className='toast'; el.innerHTML=`<span class="ok">✓</span><span>${msg}</span>`; box.appendChild(el); setTimeout(()=>{ el.style.opacity='0'; el.style.transform='translateY(10px)'; setTimeout(()=>el.remove(),250); },2200); }

loadStorage();

function renderCards(list,container){
  container.innerHTML=list.map(p=>{
    const hasDisc = typeof p.old==='number' && p.old>p.price;
    const percent = hasDisc ? Math.round((1 - (p.price/p.old))*100) : 0;
    const tag=(p.offer||hasDisc)?`<span class="tag">${hasDisc?`-${percent}%`:'OFERTA'}</span>`:'';
    const old=hasDisc?`<span class="old">${currency(p.old)}</span>`:'';
    const favActive=favs.has(p.id)?'active':'';
    return `
      <a class="card" href="product.html?id=${p.id}">
        <div class="thumb" style="position:relative">
          ${tag}
          <button class="fav ${favActive}" data-id="${p.id}" aria-label="Favorito">❤</button>
          <img src="${p.img}" alt="${p.title}">
        </div>
        <div class="title">${p.title}</div>
        <div class="brand">${p.brand}</div>
        <div class="row"><div class="price">${old}${currency(p.price)}</div>
          <button class="mini" title="Añadir al carrito" data-add="${p.id}" aria-label="Añadir al carrito">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 12.39a2 2 0 0 0 2 1.61h7.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
          </button>
        </div>
      </a>
    `;
  }).join('');
}

// offers removed
function renderCollections(){
  const row=document.getElementById('collectionsRow');
  if(!row) return; // sección eliminada, evitar errores
  renderCards(products.slice(0,4),row);
}
function renderProducts(list){
  const grid=document.getElementById('productsGrid');
  if(!grid) return;
  const shown=list.slice(0,9);
  renderCards(shown,grid);
  const rc=document.getElementById('resultsCount'); if(rc) rc.textContent=`${shown.length} productos`;
}
function renderBlogs(){
  const grid=document.getElementById('blogGrid');
  if(!grid) return;
  grid.innerHTML=blogs.map(b=>`
    <a class="card" href="post.html?slug=${b.slug}">
      <div class="thumb"><img src="${b.img}" alt="${b.title}"></div>
      <div class="title">${b.title}</div>
    </a>
  `).join('');
}


// removed: leftover offers page logic

function setupEvents(){
  document.body.addEventListener('click',e=>{
    const fav=e.target.closest('.fav');
    if(fav){
      e.preventDefault();
      const id=Number(fav.dataset.id); if(favs.has(id)) favs.delete(id); else favs.add(id);
      saveStorage(); updateBadges();
      renderCollections(); renderProducts(currentList); renderFavsDrawer();
      return;
    }
    const add=e.target.closest('[data-add]');
    if(add){
      e.preventDefault();
      const id=Number(add.dataset.add); cart.set(id,(cart.get(id)||0)+1); saveStorage(); updateBadges();
      add.classList.add('bounce'); setTimeout(()=>add.classList.remove('bounce'),450);
      const p=products.find(x=>x.id===id); if(p) toast(`Añadido: ${p.title}`);
      renderCartDrawer();
      return;
    }
  });

  const form=document.getElementById('searchForm');
  const input=document.getElementById('searchInput');
  // Enviar a página de resultados completos
  if(form){
    form.addEventListener('submit',e=>{
      e.preventDefault();
      const q=(input && input.value || '').trim();
      if(q){ location.href=`products.html?q=${encodeURIComponent(q)}`; }
      else { location.href='products.html'; }
    });
  }
  // Sugerencias en vivo + refresco de grilla en home
  if(input){
    ensureSearchSuggest();
    input.addEventListener('input',e=>{ applySearch(); renderSearchSuggest(); });
    input.addEventListener('keydown',searchSuggestKeyNav);
    document.addEventListener('click',e=>{
      const s=document.getElementById('searchSuggest');
      if(!s) return;
      if(e.target.closest('#searchForm')) return; // clic dentro del buscador
      s.hidden=true;
    });
  }

  const favBtn=document.getElementById('favoritesBtn');
  const cartBtn=document.getElementById('cartBtn');
  if(favBtn) favBtn.addEventListener('click',()=>toggleDrawer('favs'));
  if(cartBtn) cartBtn.addEventListener('click',()=>toggleDrawer('cart'));

  // Back-to-top button behavior
  const toTop=document.getElementById('toTop');
  if(toTop){
    toTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
    const onScroll=()=>{ if(window.scrollY>300) toTop.classList.add('show'); else toTop.classList.remove('show'); };
    window.addEventListener('scroll',onScroll,{passive:true});
    onScroll();
  }
}

let currentList=products;
function applySearch(){
  const q=document.getElementById('searchInput').value.trim().toLowerCase();
  currentList=products.filter(p=>`${p.title} ${p.brand}`.toLowerCase().includes(q));
  renderProducts(currentList);
}

// ===== Buscador con sugerencias =====
function ensureSearchSuggest(){
  const form=document.getElementById('searchForm'); if(!form) return;
  let box=document.getElementById('searchSuggest');
  if(box) return box;
  box=document.createElement('div');
  box.id='searchSuggest';
  box.setAttribute('role','listbox');
  box.hidden=true;
  form.appendChild(box);
  box.addEventListener('click',e=>{
    const item=e.target.closest('[data-goto]'); if(!item) return;
    const id=Number(item.dataset.goto); if(id) location.href=`product.html?id=${id}`;
  });
  return box;
}

function renderSearchSuggest(){
  const input=document.getElementById('searchInput'); const form=document.getElementById('searchForm');
  if(!input||!form) return;
  const q=(input.value||'').trim().toLowerCase();
  const box=ensureSearchSuggest(); if(!box) return;
  if(!q){ box.hidden=true; box.innerHTML=''; return; }
  const list=products.filter(p=>`${p.title} ${p.brand}`.toLowerCase().includes(q)).slice(0,8);
  if(!list.length){ box.hidden=true; box.innerHTML=''; return; }
  box.innerHTML=list.map(p=>`
    <div class="s-row" data-goto="${p.id}" tabindex="0">
      <img src="${p.img}" alt=""/>
      <div class="s-text">
        <div class="s-title">${p.brand ? `<strong>${p.brand}</strong>` : ''} ${p.title}</div>
      </div>
      <div class="s-price">${currency(p.price)}</div>
    </div>
  `).join('');
  box.hidden=false;
  setActiveSuggestIndex(-1);
}

let suggestActiveIndex=-1;
function setActiveSuggestIndex(i){ suggestActiveIndex=i; const box=document.getElementById('searchSuggest'); if(!box) return; const rows=[...box.querySelectorAll('.s-row')]; rows.forEach((r,idx)=>r.classList.toggle('active',idx===i)); }

function searchSuggestKeyNav(e){
  const box=document.getElementById('searchSuggest'); if(!box || box.hidden) return;
  const rows=[...box.querySelectorAll('.s-row')]; if(!rows.length) return;
  if(e.key==='ArrowDown'){ e.preventDefault(); setActiveSuggestIndex((suggestActiveIndex+1)%rows.length); rows[suggestActiveIndex].focus(); }
  else if(e.key==='ArrowUp'){ e.preventDefault(); setActiveSuggestIndex((suggestActiveIndex-1+rows.length)%rows.length); rows[suggestActiveIndex].focus(); }
  else if(e.key==='Enter'){ e.preventDefault(); const r=rows[suggestActiveIndex]||rows[0]; if(r){ const id=Number(r.dataset.goto); if(id) location.href=`product.html?id=${id}`; } }
  else if(e.key==='Escape'){ box.hidden=true; }
}

// --- Carrusel Héroe ---
// Slides: 1) nueva modelo (model3-processed.png), 2) modelo existente (model2-processed.png)
const heroCandidates=[
  {processed:'assets/models/model3-processed.png', original:'assets/models/model3-processed.png'},
  {processed:'assets/models/model2-processed.png', original:'assets/models/model2-processed.png'}
];
// Ajustes por slide (mismo encuadre para ambas). Puedes afinar zoom/offsets si lo necesitas.
const heroTuning=[
  {zoom:1.12, dx:0, dy:0}, // slide 1 (model2)
  {zoom:1.12, dx:0, dy:0}  // slide 2 (model1) — igual que la segunda, como pediste
];
let heroImages=[]; // URLs definitivas (processed)
let heroProcessed=[]; // no usado ahora
let heroIndex=0; let heroTimer;

// Contenido por slide (título, descripción, CTA)
const heroCopy=[
  {
    title:'¡Vive tu belleza, tu mejor versión!',
    desc:'Somos Piel Divina, tu tienda de productos de belleza, cosmética y cuidado personal. Envíos a nivel nacional.',
    cta:{text:'Ver productos', href:'#productos'}
  },
  {
    title:'¡Aprovecha nuestras ofertas!',
    desc:'Encuentra todas las ofertas por tiempo limitado en tus marcas y categorías favoritas.',
    cta:{text:'Ver ofertas', href:'#ofertas'}
  }
];

function load(src){
  return new Promise((resolve,reject)=>{const i=new Image(); i.crossOrigin='anonymous'; i.onload=()=>resolve(i); i.onerror=reject; i.src=src;});
}

// Sin recorte: usaremos directamente los PNGs procesados para máxima estabilidad del carrusel

async function tryProcessedOrSegment(candidate){
  // 1) Intentar cargar la ruta provista (procesada) y recortarla para garantizar transparencia
  try{
    const img=await load(candidate.processed);
    const t=heroTuning[heroCandidates.indexOf(candidate)]||{zoom:1.12,dx:0,dy:0};
    const url=await removeBgAndNormalize(img,{w:900,h:600,zoom:t.zoom,dx:t.dx,dy:t.dy});
    return {final:url, processed:url};
  }catch{}
  // 2) Intentar con la original
  try{
    const img=await load(candidate.original);
    const t=heroTuning[heroCandidates.indexOf(candidate)]||{zoom:1.12,dx:0,dy:0};
    const url=await removeBgAndNormalize(img,{w:900,h:600,zoom:t.zoom,dx:t.dx,dy:t.dy});
    return {final:url, processed:url};
  }catch{}
  // 3) Fallback: devuelve la ruta existente sin recorte
  try{ await load(candidate.processed); return {final:candidate.processed, processed:null}; }catch{}
  return {final:candidate.original, processed:null};
}

async function prepareHeroImages(){
  // 1) Mostrar de inmediato las rutas provistas (para no frenar la UI)
  heroImages=heroCandidates.map(c=>c.processed);
  // 2) En segundo plano, intentar generar versiones con transparencia real y reemplazar
  try{
    heroCandidates.forEach(async (c,idx)=>{
      try{
        const {final}=await tryProcessedOrSegment(c); // intenta con recorte si es posible
        if(final){
          heroImages[idx]=final; // reemplaza la fuente
          // si estamos viendo este índice ahora, actualiza la imagen activa suavemente
          const img=document.getElementById('heroSlide');
          if(img && heroIndex===idx){
            img.classList.remove('photo-on'); img.classList.add('photo-off');
            setTimeout(()=>{ img.src=final; img.classList.remove('photo-off'); img.classList.add('photo-on'); },120);
          }
        }
      }catch{/* ignorar errores de procesamiento */}
    });
  }catch{/* ignorar errores globales */}
}

async function mountHero(){
  const img=document.getElementById('heroSlide');
  const dots=document.getElementById('heroDots');
  const prev=document.getElementById('heroPrev');
  const next=document.getElementById('heroNext');
  if(!img||!dots||!prev||!next) return;
  try{ await prepareHeroImages(); }catch{}
  // estado inicial de animación
  img.classList.add('photo-on');
  function renderDots(){
    dots.innerHTML=heroImages.map((_,i)=>`<button data-i="${i}" class="${i===heroIndex?'active':''}"></button>`).join('');
  }
  function show(i){
    if(!heroImages.length){ heroImages=heroCandidates.map(c=>c.processed); }
    heroIndex=(i+(heroImages.length||1))%(heroImages.length||1);
    // animación para la foto
    img.classList.remove('photo-on');
    img.classList.add('photo-off');
    setTimeout(()=>{
      img.src=heroImages[heroIndex]||img.src;
      img.classList.remove('photo-off');
      img.classList.add('photo-on');
    },150);
    // sincronizar textos
    const copy=heroCopy[heroIndex%heroCopy.length];
    const titleEl=document.getElementById('heroTitle');
    const descEl=document.getElementById('heroDesc');
    const ctaEl=document.getElementById('heroCta');
    if(copy && titleEl && descEl && ctaEl){
      titleEl.classList.remove('on'); descEl.classList.remove('on'); ctaEl.classList.remove('on');
      titleEl.classList.add('off'); descEl.classList.add('off'); ctaEl.classList.add('off');
      setTimeout(()=>{
        titleEl.textContent=copy.title;
        descEl.textContent=copy.desc;
        ctaEl.textContent=copy.cta.text; ctaEl.href=copy.cta.href;
        titleEl.classList.remove('off'); descEl.classList.remove('off'); ctaEl.classList.remove('off');
        titleEl.classList.add('on'); descEl.classList.add('on'); ctaEl.classList.add('on');
      },150);
    }
    renderDots();
  }
  function start(){ stop(); heroTimer=setInterval(()=>show(heroIndex+1),4000); }
  function stop(){ if(heroTimer) clearInterval(heroTimer); }
  prev.addEventListener('click',()=>{show(heroIndex-1); start();});
  next.addEventListener('click',()=>{show(heroIndex+1); start();});
  dots.addEventListener('click',e=>{const b=e.target.closest('button'); if(b){show(Number(b.dataset.i)); start();}});
  img.addEventListener('mouseenter',stop); img.addEventListener('mouseleave',start);
  show(0); start();
}

// Descargar PNGs procesados
function dataURLToBlob(dataURL){
  if(!dataURL) return null;
  const parts=dataURL.split(',');
  if(parts.length<2) return null;
  const byteString=atob(parts[1]);
  const mime=parts[0].match(/:(.*?);/)[1];
  const ab=new ArrayBuffer(byteString.length);
  const ia=new Uint8Array(ab);
  for(let i=0;i<byteString.length;i++) ia[i]=byteString.charCodeAt(i);
  return new Blob([ab],{type:mime});
}
document.addEventListener('click',e=>{
  if(e.target && e.target.id==='saveProcessed'){
    if(!heroProcessed.length){ alert('Aún procesando imágenes.'); return; }
    heroProcessed.forEach((url,idx)=>{
      const blob=url?dataURLToBlob(url):null; if(!blob) return;
      const a=document.createElement('a');
      a.href=URL.createObjectURL(blob);
      a.download=`model${idx+1}-processed.png`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(()=>URL.revokeObjectURL(a.href),1500);
    });
  }
});

renderCollections();
renderProducts(products);
renderBlogs();
setupEvents();
mountMenu();
mountHero();
mountProductsPage();
updateBadges();

// ===== Drawers (Cart & Favorites) =====
function ensureDrawer(){
  let d=document.getElementById('drawer');
  if(d) return d;
  d=document.createElement('div'); d.id='drawer'; d.innerHTML=`
    <div class="drawer-backdrop" data-close></div>
    <aside class="drawer-panel">
      <header class="drawer-head"><h3 id="drawerTitle"></h3><button class="drawer-close" data-close aria-label="Cerrar">×</button></header>
      <div id="drawerBody" class="drawer-body"></div>
    </aside>`;
  document.body.appendChild(d);
  d.addEventListener('click',e=>{ if(e.target.hasAttribute('data-close')) d.classList.remove('open'); });
  return d;
}
let currentDrawer='';
function toggleDrawer(which){ const d=ensureDrawer(); if(currentDrawer===which && d.classList.contains('open')) { d.classList.remove('open'); return; } currentDrawer=which; if(which==='cart') renderCartDrawer(); else renderFavsDrawer(); d.classList.add('open'); }

function renderCartDrawer(){
  const d=ensureDrawer(); if(!d) return; const title=d.querySelector('#drawerTitle'); const body=d.querySelector('#drawerBody');
  title.textContent='Carrito';
  const items=Array.from(cart.entries()).map(([id,qty])=>{ const p=products.find(x=>x.id===id); if(!p) return null; const line=p.price*qty; return {p,qty,line}; }).filter(Boolean);
  if(!items.length){
    body.innerHTML='<p class="muted">Tu carrito está vacío.</p>';
    const prevs=body.parentElement.querySelectorAll('.drawer-summary'); prevs.forEach(n=>n.remove());
    return;
  }
  const rows=items.map(({p,qty,line})=>`
    <div class="rowItem">
      <img src="${p.img}" alt="${p.title}"/>
      <div class="info"><div class="t">${p.title}</div><div class="b">${currency(p.price)}</div></div>
      <div class="qty">
        <button data-cminus="${p.id}">−</button>
        <span>${qty}</span>
        <button data-cplus="${p.id}">+</button>
      </div>
      <div class="line">${currency(line)}</div>
      <button class="rm" data-cremove="${p.id}" aria-label="Quitar">×</button>
    </div>`).join('');
  const total=items.reduce((s,i)=>s+i.line,0);
  // render rows or empty message
  if(!items.length){
    body.innerHTML='<p class="muted">Tu carrito está vacío.</p>';
    const prevs=body.parentElement.querySelectorAll('.drawer-summary'); prevs.forEach(n=>n.remove());
    return; // stop here when empty
  }
  body.innerHTML=`${rows}`;
  // remove previous summary and render only if there are items
  const prevs2=body.parentElement.querySelectorAll('.drawer-summary'); prevs2.forEach(n=>n.remove());
  if(items.length){
    const summary=document.createElement('div');
    summary.className='drawer-summary';
    summary.innerHTML=`
      <div class="total">Total: <strong>${currency(total)}</strong></div>
      <div class="cta">
        <a id="cartWhats" class="btn" href="#" target="_blank" rel="noopener">Pedir por WhatsApp</a>
      </div>`;
    body.parentElement.appendChild(summary);
  }
  body.onclick=(e)=>{
    const m=e.target.closest('[data-cminus]'); if(m){ const id=Number(m.dataset.cminus); const q=(cart.get(id)||1)-1; if(q>0) cart.set(id,q); else cart.delete(id); saveStorage(); updateBadges(); return renderCartDrawer(); }
    const p=e.target.closest('[data-cplus]'); if(p){ const id=Number(p.dataset.cplus); cart.set(id,(cart.get(id)||0)+1); saveStorage(); updateBadges(); return renderCartDrawer(); }
    const r=e.target.closest('[data-cremove]'); if(r){ const id=Number(r.dataset.cremove); cart.delete(id); saveStorage(); updateBadges(); return renderCartDrawer(); }
  };
  const wa=body.parentElement.querySelector('#cartWhats');
  if(wa){
    const parts=items.map(({p,qty})=>`• ${qty} × ${p.title} — ${currency(p.price)}`).join('\n');
    const pretty=`🧺 Pedido del carrito\n\n${parts}\n\n💰 Total: ${currency(total)}\n✅ Gracias, quedo atent@`;
    const txt=encodeURIComponent(pretty);
    wa.href=buildWaLink(txt);
  }
}

function renderFavsDrawer(){
  const d=ensureDrawer(); if(!d) return; const title=d.querySelector('#drawerTitle'); const body=d.querySelector('#drawerBody');
  title.textContent='Favoritos';
  const favItems=Array.from(favs.values()).map(id=>products.find(p=>p.id===id)).filter(Boolean);
  if(!favItems.length){ body.innerHTML='<p class="muted">Aún no tienes favoritos.</p>'; return; }
  body.innerHTML=favItems.map(p=>`
    <div class="rowItem">
      <img src="${p.img}" alt="${p.title}"/>
      <div class="info"><div class="t">${p.title}</div><div class="b">${p.brand}</div></div>
      <div class="act">
        <button data-add="${p.id}">Añadir</button>
        <button class="rm" data-fremove="${p.id}">×</button>
      </div>
    </div>`).join('');
  body.onclick=(e)=>{
    const add=e.target.closest('[data-add]'); if(add){ const id=Number(add.dataset.add); cart.set(id,(cart.get(id)||0)+1); saveStorage(); updateBadges(); renderCartDrawer(); return; }
    const r=e.target.closest('[data-fremove]'); if(r){ const id=Number(r.dataset.fremove); favs.delete(id); saveStorage(); updateBadges(); renderFavsDrawer(); renderOffers(); renderProducts(currentList); }
  };
}

// --- Página de Tienda (todos los productos) ---
function mountProductsPage(){
  const grid=document.getElementById('productsListingGrid');
  if(!grid) return; // no estamos en products.html
  const listAll=[...products];
  const brands=[...new Set(listAll.map(o=>o.brand))].sort();
  const brandBox=document.getElementById('productsBrands');
  const search=document.getElementById('productsSearch');
  const priceMin=document.getElementById('productsPriceMin');
  const priceMax=document.getElementById('productsPriceMax');
  const priceVal=document.getElementById('productsPriceVal');
  const count=document.getElementById('productsCount');
  const pagination=document.getElementById('productsPagination');
  const chips=document.getElementById('productsChips');
  const sortSel=document.getElementById('productsSort');
  const PAGE_SIZE=12; let page=1;

  // Lee parámetros de URL (?cat=...&q=...)
  const params=new URLSearchParams(location.search);
  const catParam=params.get('cat');
  const qParam=params.get('q');

  // Lista base: por categoría si se pasó ?cat=
  const baseList=catParam ? listAll.filter(p=>String(p.category).toLowerCase()===catParam.toLowerCase()) : listAll;
  if(search && qParam){ search.value=qParam; }

  brandBox.innerHTML=brands.map(b=>`<label><input type="checkbox" value="${b}"><span>${b}</span></label>`).join('');
  const maxPrice=Math.ceil(Math.max(...listAll.map(o=>o.price))||0);
  priceMin.min='0'; priceMin.max=String(maxPrice); priceMin.value='0';
  priceMax.min='0'; priceMax.max=String(maxPrice); priceMax.value=String(maxPrice);
  priceVal.textContent=`${currency(Number(priceMin.value))} - ${currency(Number(priceMax.value))}`;

  function currentFilters(){
    const selected=[...brandBox.querySelectorAll('input:checked')].map(i=>i.value);
    const q=(search.value||'').trim().toLowerCase();
    const pmin=Math.min(Number(priceMin.value||0), Number(priceMax.value||0));
    const pmax=Math.max(Number(priceMin.value||0), Number(priceMax.value||0));
    const sort=(sortSel && sortSel.value) || 'relevance';
    return {selected,q,pmin,pmax,sort};
  }
  function renderPager(total){
    const pages=Math.max(1, Math.ceil(total/PAGE_SIZE));
    if(page>pages) page=pages;
    const items=[]; for(let i=1;i<=pages;i++) items.push(`<a href="#" data-page="${i}" class="${i===page?'active':''}" aria-label="Página ${i}">${i}</a>`);
    const next=`<a href="#" data-next="1" aria-label="Siguiente">Siguiente</a>`;
    pagination.innerHTML=items.join(' ') + (pages>1? ` ${next}`:'');
  }
  function apply(){
    const {selected,q,pmin,pmax,sort}=currentFilters();
    const tokens=q.split('|').filter(Boolean); // permite 'a|b'
    const all=baseList.filter(o=>{
      const inBrand=!selected.length || selected.includes(o.brand);
      const hay=`${o.title} ${o.brand}`.toLowerCase();
      const inQuery = tokens.length ? tokens.some(t=>hay.includes(t)) : hay.includes(q);
      const priceNum=Number(o.price);
      const inPrice=priceNum>=pmin && priceNum<=pmax;
      return inBrand && inQuery && inPrice;
    });
    const sorted=[...all].sort((a,b)=>{
      switch(sort){
        case 'price_asc': return a.price - b.price;
        case 'price_desc': return b.price - a.price;
        case 'alpha_asc': return a.title.localeCompare(b.title,'es');
        case 'alpha_desc': return b.title.localeCompare(a.title,'es');
        default: return 0;
      }
    });
    renderPager(all.length);
    const start=(page-1)*PAGE_SIZE; const pageItems=sorted.slice(start,start+PAGE_SIZE);
    renderCards(pageItems,grid);
    count.textContent=`${all.length} resultados`;
    priceVal.textContent=`${currency(pmin)} - ${currency(pmax)}`;
    chips.innerHTML=selected.map(b=>`<span class="chip">${b}<button data-chip="${b}" aria-label="Quitar ${b}">×</button></span>`).join('');
  }
  brandBox.addEventListener('change',()=>{page=1; apply();});
  if(search) search.addEventListener('input',apply);
  if(priceMin) priceMin.addEventListener('input',()=>{ if(Number(priceMin.value)>Number(priceMax.value)) priceMin.value=priceMax.value; page=1; apply(); });
  if(priceMax) priceMax.addEventListener('input',()=>{ if(Number(priceMax.value)<Number(priceMin.value)) priceMax.value=priceMin.value; page=1; apply(); });
  if(sortSel) sortSel.addEventListener('change',()=>{ page=1; apply(); });
  if(chips){ chips.addEventListener('click',e=>{ const btn=e.target.closest('button[data-chip]'); if(!btn) return; const val=btn.dataset.chip; const input=[...brandBox.querySelectorAll('input')].find(i=>i.value===val); if(input){ input.checked=false; page=1; apply(); }}); }
  if(pagination){ pagination.addEventListener('click',e=>{ const a=e.target.closest('a'); if(!a) return; e.preventDefault(); if(a.dataset.page){ page=Number(a.dataset.page);} if(a.dataset.next){ page=page+1;} apply(); grid.scrollIntoView({behavior:'smooth',block:'start'}); }); }
  apply();
}

mountProductsPage();

// --- Página de Detalle de Producto ---
function mountProductPage(){
  const detail=document.getElementById('productDetail');
  if(!detail) return;
  const params=new URLSearchParams(location.search);
  const id=Number(params.get('id'));
  const p=products.find(x=>x.id===id) || products[0];
  const img=document.getElementById('pdImg');
  const title=document.getElementById('pdTitle');
  const brand=document.getElementById('pdBrand');
  const old=document.getElementById('pdOld');
  const price=document.getElementById('pdPrice');
  const qty=document.getElementById('pdQty');
  const whats=document.getElementById('pdWhatsapp');
  const addBtn=document.getElementById('pdAdd');
  const meta=document.getElementById('pdMeta');
  const tSobre=document.getElementById('tab-sobre');
  const tPiel=document.getElementById('tab-piel');
  const tUso=document.getElementById('tab-uso');
  const tComp=document.getElementById('tab-comp');
  const tabs=document.getElementById('pdTabs');
  const related=document.getElementById('pdRelated');
  if(!p||!img||!title||!brand||!price||!qty||!whats) return;
  img.src=p.img; img.alt=p.title;
  title.textContent=p.title;
  brand.textContent=p.brand;
  old.textContent=p.old? currency(p.old)+' ': '';
  price.textContent=currency(p.price);
  function updateLink(){
    const q=Math.max(1, Number(qty.value||1));
    const subtotal = p.price * q;
    const pretty=`🛍️ Pedido de producto\n\n📦 Producto: ${p.title}\n🏷️ Marca: ${p.brand}\n💲 Precio: ${currency(p.price)}\n🔢 Cantidad: ${q}\n🧮 Subtotal: ${currency(subtotal)}\n🔗 Enlace: ${location.href}`;
    const text=encodeURIComponent(pretty);
    const href=buildWaLink(text);
    whats.href=href;
    const floatWa=document.querySelector('a.whatsapp');
    if(floatWa) floatWa.href=href;
  }
  qty.addEventListener('input',updateLink);
  updateLink();

  // Meta info
  if(meta){
    meta.innerHTML=`<span>Categoria: <strong>${p.category||''}</strong></span> · <span>Marca: <strong>${p.brand||''}</strong></span>`;
  }

  // Add to cart
  if(addBtn){
    addBtn.addEventListener('click',()=>{
      const q=Math.max(1, Number(qty.value||1));
      const current=(cart.get(p.id)||0)+q;
      cart.set(p.id,current);
      saveStorage();
      updateBadges();
      toggleDrawer('cart');
    });
  }

  // Contenido real desde el objeto producto
  if(tSobre) tSobre.textContent=p.desc||'';
  if(tPiel) tPiel.textContent=p.skin||'';
  if(tUso) tUso.textContent=p.usage||'';
  if(tComp) tComp.textContent=p.comp||'';

  // Tabs switching
  if(tabs){
    tabs.addEventListener('click',e=>{
      const b=e.target.closest('button[data-tab]'); if(!b) return;
      [...tabs.querySelectorAll('button')].forEach(x=>x.classList.toggle('active',x===b));
      const map={sobre:tSobre,piel:tPiel,uso:tUso,comp:tComp};
      Object.entries(map).forEach(([k,el])=>{ if(!el) return; el.hidden=(k!==b.dataset.tab); });
    });
  }

  // Magnifier lens on product image
  const media=detail.querySelector('.media');
  if(media && img){
    const lens=document.createElement('div');
    lens.className='magnifier-lens';
    media.appendChild(lens);

    let zoom=40; // zoom base alto
    const ZMIN=10, ZMAX=60; // rango amplio
    let ratioX=1, ratioY=1;
    let lastPos=null;

    function computeRatios(){
      const rect=img.getBoundingClientRect();
      if(rect.width>0 && rect.height>0){
        ratioX=img.naturalWidth/rect.width;
        ratioY=img.naturalHeight/rect.height;
      }
    }

    function setBg(){
      lens.style.backgroundImage=`url(${img.src})`;
      lens.style.backgroundSize=`${img.naturalWidth*zoom}px ${img.naturalHeight*zoom}px`;
      lens.style.backgroundRepeat='no-repeat';
    }

    function move(e){
      const mediaRect=media.getBoundingClientRect();
      const imgRect=img.getBoundingClientRect();
      const lx=lens.offsetWidth||130, ly=lens.offsetHeight||130;
      let x=e.clientX - imgRect.left;
      let y=e.clientY - imgRect.top;
      // clamp within image
      x=Math.max(0, Math.min(imgRect.width, x));
      y=Math.max(0, Math.min(imgRect.height, y));
      // remember last position
      lastPos={ x, y };
      // position lens relative to media container
      const left=(imgRect.left - mediaRect.left) + x - lx/2;
      const top=(imgRect.top - mediaRect.top) + y - ly/2;
      lens.style.left=left+"px";
      lens.style.top=top+"px";
      // background position
      const bx=-(x*ratioX*zoom - lx/2);
      const by=-(y*ratioY*zoom - ly/2);
      lens.style.backgroundPosition=`${bx}px ${by}px`;
    }

    function show(){ lens.style.display='block'; }
    function hide(){ lens.style.display='none'; }

    // Initialize after image is loaded
    if(img.complete){ computeRatios(); setBg(); }
    else img.addEventListener('load',()=>{ computeRatios(); setBg(); });
    window.addEventListener('resize', computeRatios);

    media.addEventListener('mouseenter', ()=>{ computeRatios(); setBg(); show(); });
    media.addEventListener('mousemove', move);
    media.addEventListener('mouseleave', hide);

    // Mouse wheel: ajustar zoom dinámicamente para que se note más o menos
    media.addEventListener('wheel',(e)=>{
      e.preventDefault();
      const delta = Math.sign(e.deltaY); // -1 arriba (zoom in), 1 abajo (zoom out)
      const step = 2;
      zoom = Math.min(ZMAX, Math.max(ZMIN, zoom + (delta<0? step : -step)));
      setBg();
      if(lastPos){
        const fakeEvent={ clientX: e.clientX, clientY: e.clientY };
        move(fakeEvent);
      }
    }, { passive:false });
  }

  // Relacionados por marca y categoría (fallback: otros)
  if(related){
    let rel=products.filter(x=>x.id!==p.id && x.brand===p.brand && x.category===p.category);
    if(rel.length<8){
      const extra=products.filter(x=>x.id!==p.id && (x.brand===p.brand || x.category===p.category));
      rel=[...new Set([...rel, ...extra])];
    }
    const items=(rel.length? rel : products.filter(x=>x.id!==p.id)).slice(0,8);
    renderCards(items,related);
  }

  // Stepper +/- para cantidad
  const minus=document.getElementById('pdMinus');
  const plus=document.getElementById('pdPlus');
  if(minus) minus.addEventListener('click',()=>{ qty.value=Math.max(1, (Number(qty.value)||1)-1); updateLink(); });
  if(plus) plus.addEventListener('click',()=>{ qty.value=(Number(qty.value)||1)+1; updateLink(); });
}

mountProductPage();
