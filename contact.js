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


const translations = {
  en: {
    logo: "Luxury Furnitures",
    menu_home: "Home",
    menu_products: "Products",
    menu_about: "About",
    menu_contact: "Contact",
    language_btn: "Lang",

    contact_hero_title: "Contact Us",
    contact_hero_text: "Get in touch with us for bespoke furniture, showroom visits, or inquiries.",
    hero_button: "Shop Now",

    get_in_touch: "Get in Touch",
    contact_details: "Contact Details",

    address_label: "Address:",
    phone_label: "Phone:",
    email_label: "Email:",
    hours_label: "Business Hours:",
    sunday_label: "Business Hours:",

    send_message: "Send a Message",
    full_name: "Full Name",
    email_address: "Email Address",
    phone_number: "Phone Number",
    subject: "Subject",
    your_message: "Your Message",
    send_btn: "Send Message",

    our_location: "Our Location",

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
    logo: "Samani za Kifahari",
    menu_home: "Nyumbani",
    menu_products: "Bidhaa",
    menu_about: "Kuhusu",
    menu_contact: "Mawasiliano",
    language_btn: "Lugha",

    contact_hero_title: "Wasiliana Nasi",
    contact_hero_text: "Wasiliana nasi kwa samani maalum, ziara za maonyesho, au maswali.",
    hero_button: "Nunua Sasa",

    get_in_touch: "Wasiliana Nasi",
    contact_details: "Maelezo ya Mawasiliano",

    address_label: "Anwani:",
    phone_label: "Simu:",
    email_label: "Barua pepe:",
    hours_label: "Saa za Kazi:",
    sunday_label: "Saa za Kazi:",

    send_message: "Tuma Ujumbe",
    full_name: "Jina Kamili",
    email_address: "Anwani ya Barua Pepe",
    phone_number: "Nambari ya Simu",
    subject: "Mada",
    your_message: "Ujumbe Wako",
    send_btn: "Tuma Ujumbe",

    our_location: "Mahali Tulipo",

    lasttext_title: "Nunua Nasi",
    lasttext_text: "Pata samani za kifahari kwa bei nafuu leo",
    lasttext_button: "Nunua Sasa"
  },

  fr: {
    logo: "Meubles de Luxe",
    menu_home: "Accueil",
    menu_products: "Produits",
    menu_about: "À propos",
    menu_contact: "Contact",
    language_btn: "Langue",

    contact_hero_title: "Contactez-nous",
    contact_hero_text: "Contactez-nous pour des meubles sur mesure, des visites de showroom ou des demandes.",
    hero_button: "Acheter Maintenant",

    get_in_touch: "Entrer en Contact",
    contact_details: "Coordonnées",

    address_label: "Adresse:",
    phone_label: "Téléphone:",
    email_label: "Email:",
    hours_label: "Heures d'ouverture:",
    sunday_label: "Heures d'ouverture:",

    send_message: "Envoyer un Message",
    full_name: "Nom Complet",
    email_address: "Adresse Email",
    phone_number: "Numéro de Téléphone",
    subject: "Sujet",
    your_message: "Votre Message",
    send_btn: "Envoyer",

    our_location: "Notre Emplacement",

    lasttext_title: "Achetez avec nous",
    lasttext_text: "Obtenez vos meubles de luxe aujourd'hui à un prix abordable",
    lasttext_button: "Acheter Maintenant"
  }
};

// text content
function changeLanguage(lang) {
  document.querySelectorAll("[data-lang]").forEach(el => {
    const key = el.getAttribute("data-lang");
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });

  // placeholders
  document.querySelectorAll("[data-lang-placeholder]").forEach(el => {
    const key = el.getAttribute("data-lang-placeholder");
    if (translations[lang][key]) el.placeholder = translations[lang][key];
  });
}
