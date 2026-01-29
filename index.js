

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


function displaylanguange(){
    document.querySelector('#language-select').classList.toggle('show');

     if (document.querySelector('#language-select').classList.contains('show')){
  document.querySelector('.language-btn').style.color = "rgb(255, 204, 0)";
    document.body.style.opacity = '0.9';
   } else {
   document.querySelector('.language-btn').style.color = "white";
    document.body.style.opacity = '1.0';
   }
}
document.querySelector('.language-btn').addEventListener("click", displaylanguange);




/*slide on hero section */

  const slides = document.querySelectorAll('.slide');
  const nextBtn = document.querySelector('.next');
  const prevBtn = document.querySelector('.prev');

  let currentIndex = 0;

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    if (slides[index]) {
      slides[index].classList.add('active');
    }
  }

  if (nextBtn && slides.length) {
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % slides.length;
      showSlide(currentIndex);
    });
  }

  if (prevBtn && slides.length) {
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      showSlide(currentIndex);
    });
  }

  let slider;
  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }

  if (slides.length) {
    slider = setInterval(nextSlide, 4000);

    const heroContainer = document.querySelector('.hero-container');
    if (heroContainer) {
      heroContainer.addEventListener('mouseenter', () => clearInterval(slider));
      heroContainer.addEventListener('mouseleave', () => {
        slider = setInterval(nextSlide, 4000);
      });
    }
  }




  /**product slide */
  // Select all product containers
const sliders = document.querySelectorAll('.product-container');

sliders.forEach(slider => {
  const slides = slider.querySelectorAll('.goods, .good, .office'); // works for both classes
  let current = 0;

  // Show first slide
  slides[current].classList.add('active');

  function showSlide(index) {
    slides.forEach(s => s.classList.remove('active'));
    slides[index].classList.add('active');
  }

  function nextSlide() {
    current = (current + 1) % slides.length;
    showSlide(current);
  }

  setInterval(nextSlide, 3000); // auto-slide every 3 seconds
});





/* change language*/

  // index.js

// index.js

// 1. Translation dictionary
const translations = {
  en: {
    title: "Luxury Furnitures",
    logo: "Luxury Furnitures",
    menu_toggle: "Menu",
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
    hero_1_alt: "Elegant Living Room Furniture",
    hero_1_title: "Elegant Living Room Sets",
    hero_1_text: "Discover our exquisite collection of living room furniture that combines comfort and style.",
    hero_1_shop: "Shop Now",
    hero_1_learn: "Learn More",
    hero_2_alt: "Modern Bedroom Furniture",
    hero_2_title: "Modern Bedroom Designs",
    hero_2_text: "Transform your bedroom into a sanctuary with our modern and luxurious furniture pieces.",
    hero_2_shop: "Shop Now",
    hero_2_learn: "Learn More",
    hero_3_alt: "Stylish Dining Room Furniture",
    hero_3_title: "Stylish Dining Room Sets",
    hero_3_text: "Elevate your dining experience with our stylish and functional dining room furniture.",
    hero_3_shop: "Shop Now",
    hero_3_learn: "Learn More",
    core_values_title: "Our Core Values",
    core_values_text: "At Luxury Furnitures, we are committed to delivering exceptional quality, unparalleled customer service, and innovative designs that enhance your living spaces. Explore our values.",
    about_title: "About Us",
    about_text: "We specialize in offering high-end, stylish furniture designed to elevate the look and feel of your living spaces. Our dedication to quality craftsmanship and customer satisfaction sets us apart.",
    products_title: "Our Products",
    products_description: "Explore our wide range of luxury furniture for every room in your home.",
    footer_copy: "&copy;2026 Luxury Furnitures. All Rights Reserved",
    contact_us: "Contact Us",
    contact_info: "Phone: +123-456-7890 | Email: info@luxuryfurnitures.com",
    social_media: "Follow us on Social Media",
  },

  kis: {
    title: "Samani za Luksuri",
    logo: "Samani za Luksuri",
    menu_toggle: "Menyu",
    menu_home: "Nyumbani",
    menu_products: "Bidhaa",
    menu_about: "Kuhusu",
    menu_contact: "Wasiliana",
    language_btn: "Lugha",
    lang_en: "Kiingereza",
    lang_kis: "Kiswahili",
    lang_fr: "Kifaransa",
    lang_es: "Kihispania",
    lang_chi: "Kichina",
    lang_jpn: "Kijapani",
    hero_1_alt: "Samani za Sebule za Luksuri",
    hero_1_title: "Seti za Sebule za Luksuri",
    hero_1_text: "Gundua mkusanyiko wetu wa samani za sebule unaochanganya faraja na mtindo.",
    hero_1_shop: "Nunua Sasa",
    hero_1_learn: "Jifunze Zaidi",
    hero_2_alt: "Samani za Chumba cha Kulala za Kisasa",
    hero_2_title: "Mikeka ya Kisasa ya Chumba cha Kulala",
    hero_2_text: "Badilisha chumba chako cha kulala kuwa patakatifu na samani zetu za kisasa na za luksuri.",
    hero_2_shop: "Nunua Sasa",
    hero_2_learn: "Jifunze Zaidi",
    hero_3_alt: "Samani za Chumba cha Kulia za Kisasa",
    hero_3_title: "Seti za Samani za Chumba cha Kulia za Kisasa",
    hero_3_text: "Inua uzoefu wako wa kula na samani zetu za kisasa na za kazi kwa chumba cha kula.",
    hero_3_shop: "Nunua Sasa",
    hero_3_learn: "Jifunze Zaidi",
    core_values_title: "Thamani Zetu za Msingi",
    core_values_text: "Katika Samani za Luksuri, tumejizatiti kutoa ubora wa kipekee, huduma ya wateja isiyo na kifani, na miundo ya ubunifu inayoimarisha nafasi zako za kuishi. Chunguza thamani zetu.",
    about_title: "Kuhusu Sisi",
    about_text: "Tuna mtaalamu katika kutoa samani za juu za kisasa zilizoundwa kuboresha muonekano na hisia za nafasi zako za kuishi. Kujitolea kwetu kwa ufundi wa hali ya juu na kuridhika kwa wateja kututofautisha.",
    products_title: "Bidhaa Zetu",
    products_description: "Gundua anuwai yetu ya samani za luksuri kwa kila chumba nyumbani kwako.",
    footer_copy: "&copy;2026 Samani za Luksuri. Haki zote zimehifadhiwa.",
    contact_us: "Wasiliana Nasi",
    contact_info: "Simu: +123-456-7890 | Barua pepe: info@luxuryfurnitures.com",
    social_media: "Tufuate kwenye Mitandao ya Kijamii",
  },

  fr: {
    title: "Meubles de Luxe",
    logo: "Meubles de Luxe",
    menu_toggle: "Menu",
    menu_home: "Accueil",
    menu_products: "Produits",
    menu_about: "À propos",
    menu_contact: "Contact",
    language_btn: "Langue",
    lang_en: "Anglais",
    lang_kis: "Kiswahili",
    lang_fr: "Français",
    lang_es: "Espagnol",
    lang_chi: "Chinois",
    lang_jpn: "Japonais",
    hero_1_alt: "Mobilier de Salon Élégant",
    hero_1_title: "Ensembles de Salon Élégants",
    hero_1_text: "Découvrez notre collection exquise de meubles pour le salon qui allie confort et style.",
    hero_1_shop: "Achetez maintenant",
    hero_1_learn: "En savoir plus",
    hero_2_alt: "Mobilier de Chambre Moderne",
    hero_2_title: "Designs de Chambre Moderne",
    hero_2_text: "Transformez votre chambre en un sanctuaire avec nos meubles modernes et luxueux.",
    hero_2_shop: "Achetez maintenant",
    hero_2_learn: "En savoir plus",
    hero_3_alt: "Mobilier de Salle à Manger Élégant",
    hero_3_title: "Ensembles de Salle à Manger Stylés",
    hero_3_text: "Élevez votre expérience culinaire avec notre mobilier élégant et fonctionnel.",
    hero_3_shop: "Achetez maintenant",
    hero_3_learn: "En savoir plus",
    core_values_title: "Nos Valeurs Fondamentales",
    core_values_text: "Chez Meubles de Luxe, nous nous engageons à offrir une qualité exceptionnelle, un service client incomparable et des designs innovants qui améliorent vos espaces de vie. Explorez nos valeurs.",
    about_title: "À Propos de Nous",
    about_text: "Nous sommes spécialisés dans l'offre de meubles haut de gamme et stylés conçus pour améliorer l'apparence et l'atmosphère de vos espaces de vie.",
    products_title: "Nos Produits",
    products_description: "Explorez notre large gamme de meubles de luxe pour chaque pièce de votre maison.",
    footer_copy: "&copy;2026 Meubles de Luxe. Tous droits réservés.",
    contact_us: "Contactez-nous",
    contact_info: "Téléphone: +123-456-7890 | Email: info@luxuryfurnitures.com",
    social_media: "Suivez-nous sur les réseaux sociaux",
  },

  es: {
    title: "Muebles de Lujo",
    logo: "Muebles de Lujo",
    menu_toggle: "Menú",
    menu_home: "Inicio",
    menu_products: "Productos",
    menu_about: "Acerca de",
    menu_contact: "Contacto",
    language_btn: "Idioma",
    lang_en: "Inglés",
    lang_kis: "Kiswahili",
    lang_fr: "Francés",
    lang_es: "Español",
    lang_chi: "Chino",
    lang_jpn: "Japonés",
    hero_1_alt: "Muebles Elegantes para la Sala de Estar",
    hero_1_title: "Conjuntos Elegantes para la Sala",
    hero_1_text: "Descubre nuestra exquisita colección de muebles para la sala de estar que combinan confort y estilo.",
    hero_1_shop: "Comprar Ahora",
    hero_1_learn: "Aprender Más",
    hero_2_alt: "Muebles Modernos para el Dormitorio",
    hero_2_title: "Diseños Modernos para el Dormitorio",
    hero_2_text: "Transforma tu dormitorio en un santuario con nuestros muebles modernos y lujosos.",
    hero_2_shop: "Comprar Ahora",
    hero_2_learn: "Aprender Más",
    hero_3_alt: "Muebles Elegantes para el Comedor",
    hero_3_title: "Conjuntos Elegantes para el Comedor",
    hero_3_text: "Eleva tu experiencia culinaria con nuestros muebles elegantes y funcionales para el comedor.",
    hero_3_shop: "Comprar Ahora",
    hero_3_learn: "Aprender Más",
    core_values_title: "Nuestros Valores Fundamentales",
    core_values_text: "En Muebles de Lujo, estamos comprometidos a ofrecer una calidad excepcional, un servicio al cliente incomparable y diseños innovadores que mejoren tus espacios de vida. Explora nuestros valores.",
    about_title: "Acerca de Nosotros",
    about_text: "Nos especializamos en ofrecer muebles de lujo y con estilo diseñados para mejorar la apariencia y el ambiente de tus espacios.",
    products_title: "Nuestros Productos",
    products_description: "Explora nuestra amplia gama de muebles de lujo para cada habitación de tu hogar.",
    footer_copy: "&copy;2026 Muebles de Lujo. Todos los derechos reservados.",
    contact_us: "Contáctanos",
    contact_info: "Teléfono: +123-456-7890 | Correo Electrónico: info@luxuryfurnitures.com",
    social_media: "Síguenos en las redes sociales",
  },

  chi: {
    title: "奢华家具",
    logo: "奢华家具",
    menu_toggle: "菜单",
    menu_home: "主页",
    menu_products: "产品",
    menu_about: "关于我们",
    menu_contact: "联系方式",
    language_btn: "语言",
    lang_en: "英语",
    lang_kis: "斯瓦希里语",
    lang_fr: "法语",
    lang_es: "西班牙语",
    lang_chi: "中文",
    lang_jpn: "日语",
    hero_1_alt: "优雅的客厅家具",
    hero_1_title: "优雅的客厅套件",
    hero_1_text: "探索我们精美的客厅家具系列，舒适与风格兼具。",
    hero_1_shop: "立即购买",
    hero_1_learn: "了解更多",
    hero_2_alt: "现代卧室家具",
    hero_2_title: "现代卧室设计",
    hero_2_text: "用我们的现代豪华家具将你的卧室转变为一个避风港。",
    hero_2_shop: "立即购买",
    hero_2_learn: "了解更多",
    hero_3_alt: "时尚餐厅家具",
    hero_3_title: "时尚餐厅套件",
    hero_3_text: "通过我们的时尚且实用的餐厅家具，提升你的用餐体验。",
    hero_3_shop: "立即购买",
    hero_3_learn: "了解更多",
    core_values_title: "我们的核心价值观",
    core_values_text: "在奢华家具，我们致力于提供卓越的质量、无与伦比的客户服务以及创新设计，提升你的居住空间。探索我们的价值观。",
    about_title: "关于我们",
    about_text: "我们专注于提供高端、时尚的家具，旨在提升您居住空间的外观和感觉。",
    products_title: "我们的产品",
    products_description: "探索我们为您家中每个房间提供的豪华家具。",
    footer_copy: "&copy;2026 奢华家具。版权所有",
    contact_us: "联系我们",
    contact_info: "电话: +123-456-7890 | 邮箱: info@luxuryfurnitures.com",
    social_media: "在社交媒体上关注我们",
  },

  jpn: {
    title: "ラグジュアリーファニチャー",
    logo: "ラグジュアリーファニチャー",
    menu_toggle: "メニュー",
    menu_home: "ホーム",
    menu_products: "製品",
    menu_about: "私たちについて",
    menu_contact: "お問い合わせ",
    language_btn: "言語",
    lang_en: "英語",
    lang_kis: "スワヒリ語",
    lang_fr: "フランス語",
    lang_es: "スペイン語",
    lang_chi: "中国語",
    lang_jpn: "日本語",
    hero_1_alt: "エレガントなリビングルーム家具",
    hero_1_title: "エレガントなリビングルームセット",
    hero_1_text: "快適さとスタイルを融合させたリビングルーム家具の素晴らしいコレクションをご覧ください。",
    hero_1_shop: "今すぐ購入",
    hero_1_learn: "さらに学ぶ",
    hero_2_alt: "現代的な寝室家具",
    hero_2_title: "現代的な寝室デザイン",
    hero_2_text: "私たちの現代的で豪華な家具で、寝室を聖域に変えましょう。",
    hero_2_shop: "今すぐ購入",
    hero_2_learn: "さらに学ぶ",
    hero_3_alt: "スタイリッシュなダイニングルーム家具",
    hero_3_title: "スタイリッシュなダイニングセット",
    hero_3_text: "スタイリッシュで機能的なダイニングルーム家具で食事の体験を高めましょう。",
    hero_3_shop: "今すぐ購入",
    hero_3_learn: "さらに学ぶ",
    core_values_title: "私たちの核心的価値観",
    core_values_text: "ラグジュアリーファニチャーでは、卓越した品質、比類のないカスタマーサービス、そして居住空間を向上させる革新的なデザインを提供することをお約束します。私たちの価値観を探ってください。",
    about_title: "私たちについて",
    about_text: "私たちは、居住空間の外観と感覚を高めるためにデザインされた高級でスタイリッシュな家具を提供することに特化しています。",
    products_title: "製品一覧",
    products_description: "ご自宅の各部屋に合わせた豪華な家具を取り揃えています。",
    footer_copy: "&copy;2026 ラグジュアリーファニチャー。全著作権所有",
    contact_us: "お問い合わせ",
    contact_info: "電話: +123-456-7890 | メール: info@luxuryfurnitures.com",
    social_media: "ソーシャルメディアでフォローする",
  },
};

function changeLanguage(lang) {
  document.querySelectorAll("[data-lang]").forEach(el => {
    const key = el.getAttribute("data-lang");
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
}

