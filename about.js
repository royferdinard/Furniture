/**header link responsive design */
function displayMenu(){
   document.querySelector('.menu').classList.toggle('show');

   if (document.querySelector('.menu').classList.contains('show')){
    document.querySelector('.links-container button').innerHTML = '<i class="fas fa-times"></i>';
    document.body.style.opacity = '0.9';
     document.querySelector('.links-container button').style.color = "rgb(255, 204, 0)";
   } else {
    document.querySelector('.links-container button').innerHTML = '<i class="fas fa-bars"></i>';
    document.body.style.opacity = '1.0';
    document.querySelector('.links-container button').style.color = "white";
   }

}
document.querySelector('.links-container button').addEventListener('click', displayMenu);


/*language drop down */


function displayLanguage(){
    document.querySelector('#language-select').classList.toggle('show');

     if (document.querySelector('#language-select').classList.contains('show')){
  document.querySelector('.language-btn').style.color = "rgb(255, 204, 0)";
    document.body.style.opacity = '0.9';
   } else {
   document.querySelector('.language-btn').style.color = "white";
    document.body.style.opacity = '1.0';
   }
}
document.querySelector('.language-btn').addEventListener("click", displayLanguage);


const translations = {
  en: {
    title: "Luxury Furnitures",
    logo: "Luxury Furnitures",
    menu_home: "Home",
    menu_products: "Products",
    menu_about: "About",
    menu_contact: "Contact",
    language_btn: "Lang",
    lang_en: "English",
    lang_kis: "Kiswahili",
    lang_fr: "French",
    lang_es: "Spanish",
    lang_chi: "Chinese",
    lang_jpn: "Japanese",

    hero_title: "About Us",
    hero_text: "Discover exquisite furniture crafted with premium materials, refined design, and unmatched comfort to elevate your living spaces.",
    hero_button: "Shop Now",

    history_title: "Our Story",
    history_text1: "At Luxury Furnitures, we redefine living spaces through timeless design, exceptional craftsmanship, and uncompromising quality. We are a luxury furniture company dedicated to creating and curating pieces that blend comfort, sophistication, and lasting beauty.",
    history_text2: "Each item in our collection is crafted using premium materials such as solid hardwoods, fine fabrics, Italian leather, and hand-finished metals. Our furniture is designed not only to elevate interiors but to become enduring statements of style and refinement.",
    history_text3: "We believe luxury lies in the details. From hand-applied finishes to carefully selected textures and forms, every piece reflects our commitment to excellence and artistry. Whether furnishing a private residence, a corporate space, or a hospitality project, we offer furniture that enhances both function and aesthetic appeal.",
    history_text4: "With a passion for design and a deep understanding of modern and classic interiors, Luxury Furnitures provides personalized service, bespoke options, and expert guidance to help our clients create spaces that truly feel exceptional.",

    why_title: "Why Choose Us",
    card1_title: "Hand-Crafted Excellence",
    card1_text: "Every piece is meticulously handcrafted by skilled artisans. Attention to detail ensures durability and refinement. Experience furniture that blends artistry with functionality.",
    card2_title: "Premium Materials",
    card2_text: "We use only the finest woods, fabrics, and metals. Each material is carefully selected for quality and longevity. Luxury is present in every finish and texture.",
    card3_title: "Timeless Design",
    card3_text: "Our designs combine classic elegance with modern style. Each piece enhances interiors for years to come. Furniture that never goes out of fashion.",
    card4_title: "Bespoke Furniture",
    card4_text: "Custom-made furniture designed to suit your space. Choose finishes, fabrics, and dimensions. We bring your vision to life with precision.",
    card5_title: "Expert Craftsmanship",
    card5_text: "Built by experienced craftsmen with passion and skill. Every detail reflects excellence and care. Quality you can see and feel.",
    card6_title: "Personalized Service",
    card6_text: "Dedicated support from selection to delivery. Professional consultation tailored to your needs. Luxury service beyond the product.",

    value_head_title: "Our Mission, Vision and Values",
    mission_title: "Our Mission",
    mission_text: "To create exceptional furniture that combines craftsmanship, comfort, and timeless design. We are committed to using premium materials and delivering personalized service that transforms spaces into refined living experiences.",
    vision_title: "Our Vision",
    vision_text: "To become a leading luxury furniture brand recognized for innovation, quality, and elegance. We envision inspiring homes and spaces worldwide through furniture that reflects style, durability, and enduring value.",
    values_title: "Our Values",
    values_list: [
      "Craftsmanship – honoring skilled artistry and attention to detail.",
      "Quality – premium materials and finishes for lasting beauty.",
      "Elegance – timeless designs that enhance interiors.",
      "Integrity – honesty and transparency in all we do.",
      "Customer Commitment – personalized service and long-term relationships."
    ],

    lasttext_title: "Shop with us",
    lasttext_text: "Get your luxury furniture today at a pocket friendly price",
    lasttext_button: "Shop now",

    footer_quicklinks: "Quick links",
    footer_findus: "Find us",
    footer_subscribe: "Subscribe",
    footer_subscribe_text: "Subscribe to our newsletter to get updated with the latest product that we offer.",
    footer_copy: "©2026 Luxury Furnitures. All Rights Reserved"
  },

  kis: {
    title: "Samani za Kifahari",
    logo: "Samani za Kifahari",
    menu_home: "Nyumbani",
    menu_products: "Bidhaa",
    menu_about: "Kuhusu",
    menu_contact: "Mawasiliano",
    language_btn: "Lugha",
    lang_en: "Kiingereza",
    lang_kis: "Kiswahili",
    lang_fr: "Kifaransa",
    lang_es: "Kihispania",
    lang_chi: "Kichina",
    lang_jpn: "Kijapani",

    hero_title: "Kuhusu Sisi",
    hero_text: "Gundua samani za kifahari zilizotengenezwa kwa vifaa vya hali ya juu, muundo wa kisasa, na faraja isiyo na kifani ili kuinua nafasi zako za kuishi.",
    hero_button: "Nunua Sasa",

    history_title: "Hadithi Yetu",
    history_text1: "Kwa Samani za Kifahari, tunaboresha nafasi za kuishi kupitia muundo wa kudumu, ufundi bora, na ubora usiopingika. Sisi ni kampuni ya samani za kifahari iliyojitolea kuunda na kuchagua vipande vinavyounganisha faraja, ustadi, na uzuri wa kudumu.",
    history_text2: "Kila kipande katika mkusanyiko wetu kimeundwa kwa kutumia vifaa vya hali ya juu kama mbao za kudumu, vitambaa vya hali ya juu, ngozi ya Kiitaliano, na chuma kilichokamilishwa kwa mikono. Samani zetu zimeundwa si tu kuinua ndani ya nyumba, bali pia kuwa ishara ya kudumu ya mtindo na ustadi.",
    history_text3: "Tunaamini kifahari kiko kwenye undani. Kutoka kwenye kumaliza kwa mikono hadi muundo na textures zilizochaguliwa kwa uangalifu, kila kipande kinaonyesha dhamira yetu kwa ubora na ufundi. Iwapo unapandisha nyumba binafsi, nafasi ya kampuni, au mradi wa wageni, tunatoa samani zinazoongeza kazi na mvuto wa kuona.",
    history_text4: "Kwa shauku ya muundo na uelewa wa kina wa nyumbani za kisasa na za kitamaduni, Samani za Kifahari zinatoa huduma binafsi, chaguo maalumu, na mwongozo wa wataalamu kusaidia wateja wetu kuunda nafasi ambazo zinahisi za kipekee.",

    why_title: "Kwa Nini Utuchague",
    card1_title: "Ustadi wa Mikono",
    card1_text: "Kila kipande kimeundwa kwa mikono na mafundi wenye ujuzi. Umakini kwa undani una hakikisha uimara na ubora. Pata samani zinazounganisha sanaa na utendaji.",
    card2_title: "Vifaa vya Hali ya Juu",
    card2_text: "Tunatumia tu mbao, vitambaa, na chuma bora. Kila kifaa kimechaguliwa kwa ubora na kudumu. Kifahari kiko kila mahali kwenye kumalizia na texture.",
    card3_title: "Muundo wa Kudumu",
    card3_text: "Miundo yetu inachanganya urembo wa kale na mtindo wa kisasa. Kila kipande kinaongeza thamani ndani ya nyumba kwa miaka mingi. Samani ambazo hazipiti mitindo.",
    card4_title: "Samani Maalumu",
    card4_text: "Samani zilizotengenezwa mahususi kwa nafasi yako. Chagua kumalizia, vitambaa, na vipimo. Tunatimia maono yako kwa usahihi.",
    card5_title: "Ufundi Bora",
    card5_text: "Zimeundwa na mafundi wenye ujuzi na shauku. Kila undani unaonyesha ubora na uangalifu. Ubora unaoonekana na kuhisiwa.",
    card6_title: "Huduma Binafsi",
    card6_text: "Msaada wa kujitolea kutoka uchaguzi hadi utoaji. Ushauri wa kitaalamu unaolingana na mahitaji yako. Huduma ya kifahari zaidi ya bidhaa.",

    value_head_title: "Dhamira, Maono na Thamani Zetu",
    mission_title: "Dhamira Yetu",
    mission_text: "Kuunda samani za kipekee zinazounganisha ufundi, faraja, na muundo wa kudumu. Tumejitolea kutumia vifaa vya hali ya juu na kutoa huduma binafsi inayobadilisha nafasi kuwa za kipekee.",
    vision_title: "Maono Yetu",
    vision_text: "Kuwa chapa inayoongoza ya samani za kifahari inayotambulika kwa ubunifu, ubora, na urembo. Tunaona nyumba na nafasi zinazohamasisha duniani kote kupitia samani zinazojumuisha mtindo, kudumu, na thamani isiyopitwa na wakati.",
    values_title: "Thamani Zetu",
    values_list: [
      "Ustadi – kuheshimu ufundi wa kitaalamu na undani.",
      "Ubora – vifaa vya hali ya juu na kumalizia kwa uzuri wa kudumu.",
      "Urembo – miundo ya kudumu inayoongeza thamani ndani ya nyumba.",
      "Uadilifu – uaminifu na uwazi katika yote tunayofanya.",
      "Huduma kwa Mteja – huduma binafsi na uhusiano wa muda mrefu."
    ],

    lasttext_title: "Nunua Nasi",
    lasttext_text: "Pata samani zako za kifahari leo kwa bei rafiki",
    lasttext_button: "Nunua Sasa",

    footer_quicklinks: "Viungo vya Haraka",
    footer_findus: "Tupate",
    footer_subscribe: "Jisajili",
    footer_subscribe_text: "Jisajili kwenye jarida letu kupata taarifa za bidhaa mpya tunazotoa.",
    footer_copy: "©2026 Samani za Kifahari. Haki Zote Zimehifadhiwa"
  },

  fr: {
    title: "Meubles de Luxe",
    logo: "Meubles de Luxe",
    menu_home: "Accueil",
    menu_products: "Produits",
    menu_about: "À propos",
    menu_contact: "Contact",
    language_btn: "Langue",
    lang_en: "Anglais",
    lang_kis: "Swahili",
    lang_fr: "Français",
    lang_es: "Espagnol",
    lang_chi: "Chinois",
    lang_jpn: "Japonais",

    hero_title: "À propos de nous",
    hero_text: "Découvrez des meubles exquis fabriqués avec des matériaux de qualité, un design raffiné et un confort inégalé pour sublimer vos espaces de vie.",
    hero_button: "Acheter Maintenant",

    history_title: "Notre Histoire",
    history_text1: "Chez Meubles de Luxe, nous redéfinissons les espaces de vie grâce à un design intemporel, un savoir-faire exceptionnel et une qualité irréprochable. Nous sommes une entreprise de meubles de luxe dédiée à créer et à sélectionner des pièces qui allient confort, sophistication et beauté durable.",
    history_text2: "Chaque article de notre collection est fabriqué à partir de matériaux de qualité tels que des bois massifs, des tissus fins, du cuir italien et des métaux finis à la main. Nos meubles sont conçus non seulement pour sublimer les intérieurs, mais aussi pour devenir des témoignages durables de style et de raffinement.",
    history_text3: "Nous croyons que le luxe réside dans les détails. Des finitions appliquées à la main aux textures et formes soigneusement sélectionnées, chaque pièce reflète notre engagement envers l'excellence et l'artisanat. Que ce soit pour un logement privé, un espace d'entreprise ou un projet hôtelier, nous proposons des meubles qui améliorent à la fois la fonctionnalité et l'esthétique.",
    history_text4: "Avec une passion pour le design et une compréhension approfondie des intérieurs modernes et classiques, Meubles de Luxe offre un service personnalisé, des options sur mesure et des conseils d'experts pour aider nos clients à créer des espaces véritablement exceptionnels.",

    why_title: "Pourquoi Nous Choisir",
    card1_title: "Excellence Artisanale",
    card1_text: "Chaque pièce est méticuleusement fabriquée à la main par des artisans qualifiés. L'attention aux détails garantit durabilité et raffinement. Découvrez des meubles alliant art et fonctionnalité.",
    card2_title: "Matériaux de Qualité",
    card2_text: "Nous n'utilisons que les meilleurs bois, tissus et métaux. Chaque matériau est soigneusement sélectionné pour sa qualité et sa longévité. Le luxe est présent dans chaque finition et texture.",
    card3_title: "Design Intemporel",
    card3_text: "Nos designs combinent élégance classique et style moderne. Chaque pièce sublime les intérieurs pour les années à venir. Des meubles qui ne se démodent jamais.",
    card4_title: "Meubles Sur Mesure",
    card4_text: "Meubles personnalisés conçus pour s'adapter à votre espace. Choisissez les finitions, les tissus et les dimensions. Nous donnons vie à vos idées avec précision.",
    card5_title: "Savoir-Faire Expert",
    card5_text: "Conçus par des artisans expérimentés avec passion et compétence. Chaque détail reflète l'excellence et le soin. Une qualité que vous pouvez voir et ressentir.",
    card6_title: "Service Personnalisé",
    card6_text: "Support dédié de la sélection à la livraison. Consultation professionnelle adaptée à vos besoins. Un service de luxe au-delà du produit.",

    value_head_title: "Notre mission, vision et valeurs",
    mission_title: "Notre Mission",
    mission_text: "Créer des meubles exceptionnels alliant savoir-faire, confort et design intemporel. Nous nous engageons à utiliser des matériaux de qualité et à offrir un service personnalisé transformant les espaces de vie.",
    vision_title: "Notre Vision",
    vision_text: "Devenir une marque de meubles de luxe reconnue pour l'innovation, la qualité et l'élégance. Nous envisageons d'inspirer des maisons et des espaces dans le monde entier avec des meubles reflétant style, durabilité et valeur durable.",
    values_title: "Nos Valeurs",
    values_list: [
      "Savoir-Faire – honorer l'artisanat et l'attention aux détails.",
      "Qualité – matériaux et finitions de qualité pour une beauté durable.",
      "Élégance – designs intemporels qui subliment les intérieurs.",
      "Intégrité – honnêteté et transparence dans tout ce que nous faisons.",
      "Engagement Client – service personnalisé et relations à long terme."
    ],

    lasttext_title: "Achetez avec nous",
    lasttext_text: "Obtenez vos meubles de luxe dès aujourd'hui à un prix abordable",
    lasttext_button: "Acheter Maintenant",

    footer_quicklinks: "Liens Rapides",
    footer_findus: "Nous Trouver",
    footer_subscribe: "S'abonner",
    footer_subscribe_text: "Abonnez-vous à notre newsletter pour être informé des derniers produits que nous proposons.",
    footer_copy: "©2026 Meubles de Luxe. Tous droits réservés"
  },

  es: {
    title: "Muebles de Lujo",
    logo: "Muebles de Lujo",
    menu_home: "Inicio",
    menu_products: "Productos",
    menu_about: "Nosotros",
    menu_contact: "Contacto",
    language_btn: "Idioma",
    lang_en: "Inglés",
    lang_kis: "Suajili",
    lang_fr: "Francés",
    lang_es: "Español",
    lang_chi: "Chino",
    lang_jpn: "Japonés",

    hero_title: "Sobre Nosotros",
    hero_text: "Descubre muebles exquisitos elaborados con materiales de primera calidad, diseño refinado y comodidad inigualable para elevar tus espacios.",
    hero_button: "Comprar Ahora",

    history_title: "Nuestra Historia",
    history_text1: "En Muebles de Lujo, redefinimos los espacios a través de un diseño atemporal, artesanía excepcional y calidad inigualable. Somos una empresa de muebles de lujo dedicada a crear y seleccionar piezas que combinan confort, sofisticación y belleza duradera.",
    history_text2: "Cada pieza de nuestra colección está hecha con materiales premium como maderas macizas, telas finas, cuero italiano y metales terminados a mano. Nuestros muebles no solo elevan los interiores, sino que también se convierten en declaraciones duraderas de estilo y refinamiento.",
    history_text3: "Creemos que el lujo está en los detalles. Desde acabados hechos a mano hasta texturas y formas cuidadosamente seleccionadas, cada pieza refleja nuestro compromiso con la excelencia y la artesanía. Ya sea para una residencia privada, un espacio corporativo o un proyecto de hospitalidad, ofrecemos muebles que mejoran tanto la función como la estética.",
    history_text4: "Con pasión por el diseño y profundo conocimiento de interiores modernos y clásicos, Muebles de Lujo ofrece servicio personalizado, opciones a medida y orientación experta para ayudar a nuestros clientes a crear espacios realmente excepcionales.",

    why_title: "Por Qué Elegirnos",
    card1_title: "Excelencia Artesanal",
    card1_text: "Cada pieza es meticulosamente hecha a mano por artesanos expertos. La atención al detalle garantiza durabilidad y refinamiento. Experimenta muebles que combinan arte y funcionalidad.",
    card2_title: "Materiales Premium",
    card2_text: "Usamos solo las mejores maderas, telas y metales. Cada material es cuidadosamente seleccionado por su calidad y durabilidad. El lujo está presente en cada acabado y textura.",
    card3_title: "Diseño Atemporal",
    card3_text: "Nuestros diseños combinan elegancia clásica con estilo moderno. Cada pieza mejora los interiores durante años. Muebles que nunca pasan de moda.",
    card4_title: "Muebles a Medida",
    card4_text: "Muebles personalizados diseñados para tu espacio. Elige acabados, telas y dimensiones. Hacemos realidad tu visión con precisión.",
    card5_title: "Artesanía Experta",
    card5_text: "Construidos por artesanos experimentados con pasión y habilidad. Cada detalle refleja excelencia y cuidado. Calidad que puedes ver y sentir.",
    card6_title: "Servicio Personalizado",
    card6_text: "Soporte dedicado desde la selección hasta la entrega. Consultoría profesional adaptada a tus necesidades. Servicio de lujo más allá del producto.",

    value_head_title: "Nuestra Misión, Visión y Valores",
    mission_title: "Nuestra Misión",
    mission_text: "Crear muebles excepcionales que combinen artesanía, confort y diseño atemporal. Estamos comprometidos con materiales premium y un servicio personalizado que transforma los espacios en experiencias refinadas.",
    vision_title: "Nuestra Visión",
    vision_text: "Convertirnos en una marca líder de muebles de lujo reconocida por innovación, calidad y elegancia. Visualizamos inspirar hogares y espacios en todo el mundo con muebles que reflejen estilo, durabilidad y valor duradero.",
    values_title: "Nuestros Valores",
    values_list: [
        "Artesanía – honrar la habilidad y atención al detalle.",
        "Calidad – materiales y acabados premium para una belleza duradera.",
        "Elegancia – diseños atemporales que mejoran los interiores.",
        "Integridad – honestidad y transparencia en todo lo que hacemos.",
        "Compromiso con el Cliente – servicio personalizado y relaciones a largo plazo."
    ],

    lasttext_title: "Compra con nosotros",
    lasttext_text: "Obtén tus muebles de lujo hoy a un precio accesible",
    lasttext_button: "Comprar Ahora",

    footer_quicklinks: "Enlaces Rápidos",
    footer_findus: "Encuéntranos",
    footer_subscribe: "Suscribirse",
    footer_subscribe_text: "Suscríbete a nuestro boletín para recibir actualizaciones de los últimos productos que ofrecemos.",
    footer_copy: "©2026 Muebles de Lujo. Todos los derechos reservados"
  },

  chi: {
    title: "奢华家具",
    logo: "奢华家具",
    menu_home: "首页",
    menu_products: "产品",
    menu_about: "关于我们",
    menu_contact: "联系",
    language_btn: "语言",
    lang_en: "英语",
    lang_kis: "斯瓦西里语",
    lang_fr: "法语",
    lang_es: "西班牙语",
    lang_chi: "中文",
    lang_jpn: "日语",

    hero_title: "关于我们",
    hero_text: "发现由优质材料、精美设计和无与伦比舒适感打造的精致家具，提升您的居住空间。",
    hero_button: "立即购买",

    history_title: "我们的故事",
    history_text1: "在奢华家具，我们通过永恒的设计、卓越的工艺和无可挑剔的品质重新定义生活空间。我们是一家奢华家具公司，致力于创造和挑选兼具舒适性、精致感和持久美感的作品。",
    history_text2: "我们的每一件作品都采用优质材料制作，如实木、高档面料、意大利皮革和手工精制金属。我们的家具不仅提升室内环境，更成为持久的风格和精致象征。",
    history_text3: "我们相信奢华存在于细节中。从手工涂饰到精心挑选的纹理和造型，每件作品都体现了我们对卓越与艺术的承诺。无论是私人住宅、企业空间还是酒店项目，我们提供提升功能性和美感的家具。",
    history_text4: "凭借对设计的热情以及对现代与经典室内的深刻理解，奢华家具提供个性化服务、定制选项及专业指导，帮助客户打造真正卓越的空间。",

    why_title: "选择我们的理由",
    card1_title: "手工卓越",
    card1_text: "每件作品均由经验丰富的工匠精心手工制作。注重细节确保耐用与精致。体验艺术与功能融合的家具。",
    card2_title: "优质材料",
    card2_text: "我们只使用最优质的木材、面料和金属。每种材料都经过精心挑选以保证质量与耐久性。每一处纹理与饰面都体现奢华。",
    card3_title: "永恒设计",
    card3_text: "我们的设计结合经典优雅与现代风格。每件作品多年如新。家具永不过时。",
    card4_title: "定制家具",
    card4_text: "为您的空间量身定制的家具。选择饰面、面料和尺寸。我们精确实现您的愿景。",
    card5_title: "专业工艺",
    card5_text: "由经验丰富的工匠以热情与技艺打造。每个细节体现卓越与用心。品质可见可感。",
    card6_title: "个性化服务",
    card6_text: "从挑选到交付的专属支持。根据您的��求提供专业咨询。超越产品的奢华服务。",

    value_head_title: "我们的使命、愿景与价值观",
    mission_title: "我们的使命",
    mission_text: "打造融合工艺、舒适与永恒设计的卓越家具。我们致力于使用优质材料并提供个性化服务，将空间转化为精致体验。",
    vision_title: "我们的愿景",
    vision_text: "成为以创新、品质与优雅闻名的领先奢华家具品牌。我们希望通过反映风格、耐久性和持久价值的家具，激励全球的家居与空间。",
    values_title: "我们的价值观",
    values_list: [
        "工艺 – 尊重熟练技艺和细节。",
        "质量 – 优质材料与饰面，持久美观。",
        "优雅 – 永恒设计，提升室内品质。",
        "诚信 – 所有行为均诚实透明。",
        "客户承诺 – 个性化服务与长期关系。"
    ],

    lasttext_title: "与我们购物",
    lasttext_text: "立即以实惠价格获得奢华家具",
    lasttext_button: "立即购买",

    footer_quicklinks: "快速链接",
    footer_findus: "联系我们",
    footer_subscribe: "订阅",
    footer_subscribe_text: "订阅我们的通讯，获取最新产品更新。",
    footer_copy: "©2026 奢华家具。版权所有"
  },

  jpn: {
    title: "高級家具",
    logo: "高級家具",
    menu_home: "ホーム",
    menu_products: "商品",
    menu_about: "私たちについて",
    menu_contact: "お問い合わせ",
    language_btn: "言語",
    lang_en: "英語",
    lang_kis: "スワヒリ語",
    lang_fr: "フランス語",
    lang_es: "スペイン語",
    lang_chi: "中国語",
    lang_jpn: "日本語",

    hero_title: "私たちについて",
    hero_text: "高品質な素材、洗練されたデザイン、比類なき快適さで作られた精巧な家具をご覧ください。あなたの生活空間を格上げします。",
    hero_button: "今すぐ購入",

    history_title: "私たちのストーリー",
    history_text1: "高級家具では、時代を超えたデザイン、卓越した職人技、妥協のない品質で生活空間を��定義します。快適さ、洗練、永続的な美を融合した家具を創造・厳選することに専念する高級家具会社です。",
    history_text2: "コレクションの各アイテムは、無垢材、高級ファブリック、イタリアンレザー、手仕上げの金属などのプレミアム素材を使用して作られています。家具はインテリアを向上させるだけでなく、スタイルと洗練の永続的な象徴となります。",
    history_text3: "贅沢は細部に宿ると考えています。手仕上げの仕上げから、慎重に選ばれたテクスチャーや形状まで、すべてのアイテムは卓越性と芸術性へのこだわりを反映しています。住宅、企業スペース、ホスピタリティプロジェクトのいずれの場合でも、機能性と美的価値を高める家具を提供しています。",
    history_text4: "デザインへの情熱と現代的・クラシックなインテリアに関する深い理解を持ち、高級家具はパーソナライズされたサービス、特注オプション、専門的なガイダンスを提供し、お客様が本当に特別な空間を作り出せるようサポートします。",

    why_title: "私たちを選ぶ理由",
    card1_title: "手作りの卓越性",
    card1_text: "すべての���イテムは熟練の職人によって丁寧に手作りされています。細部への注意が耐久性と精緻さを保証します。芸術性と機能性を兼ね備えた家具を体験してください。",
    card2_title: "高品質素材",
    card2_text: "最高級の木材、ファブリック、金属のみを使用しています。各素材は品質と耐久性のために厳選されています。すべての仕上げとテクスチャーに贅沢が感じられます。",
    card3_title: "時代を超えたデザイン",
    card3_text: "私たちのデザインはクラシックな優雅さと現代的スタイルを融合しています。各アイテムは長年にわたりインテリアを引き立てます。時代を超えた家具です。",
    card4_title: "オーダーメイド家具",
    card4_text: "お客様のスペースに合わせたカスタム家具。仕上げ、ファブリック、サイズを選択可能。正確にお客様のビジョンを実現します。",
    card5_title: "専門的職人技",
    card5_text: "経験豊富な職人が情熱と技術で作り上げています。すべてのディテールに卓越性と配慮が表れています。目に見え、手で感じられる品質。",
    card6_title: "パーソナライズサービス",
    card6_text: "選定から配���まで専属サポート。お客様のニーズに合わせた専門的相談。製品を超えるラグジュアリーなサービス。",

    value_head_title: "私たちの使命・ビジョン・価値観",
    mission_title: "私たちの使命",
    mission_text: "卓越した工芸、快適さ、時代を超えたデザインを融合した家具を創造します。プレミアム素材とパーソナライズサービスを提供し、空間を洗練された体験に変えます。",
    vision_title: "私たちのビジョン",
    vision_text: "革新、品質、優雅さで認知される高級家具ブランドのリーディングカンパニーになること。スタイル、耐久性、永続的価値を反映した家具を通じて、世界中の家庭や空間にインスピレーションを与えます。",
    values_title: "私たちの価値観",
    values_list: [
        "職人技 – 熟練の技術と細部へのこだわりを尊重します。",
        "品質 – 長持ちする美しさのためのプレミアム素材と仕上げ。",
        "優雅さ – インテリアを高める時代を超えたデザイン。",
        "誠実 – すべての行動において正直さと透明性。",
        "顧客への約束 – パーソナライズサービスと長期的な関係。"
    ],

    lasttext_title: "私たちと一緒に購入",
    lasttext_text: "お手頃価格で高級家具を今すぐ入手",
    lasttext_button: "今すぐ購入",

    footer_quicklinks: "クイックリンク",
    footer_findus: "見つける",
    footer_subscribe: "購読",
    footer_subscribe_text: "最新の製品情報を受け取るためにニュースレターに登録してください。",
    footer_copy: "©2026 高級家具。全著作権所有"
  }
};


function changeLanguage(lang) {
  const elements = document.querySelectorAll("[data-lang]");
  elements.forEach(el => {
    const key = el.getAttribute("data-lang");
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
}
