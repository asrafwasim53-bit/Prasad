/* ════════════════════════════════════════════════════════════════════
   ECO PAPERS (PVT) LTD — MAIN SCRIPT v2
   Features: Trilingual (EN/TA/SI), Canvas hero, Counters, FAQ,
   Form validation, Product filters, Scroll reveal, Sustainability
   ════════════════════════════════════════════════════════════════════ */

'use strict';

/* ════════════════════════════════════════════════════════════════════
   TRANSLATIONS — English · தமிழ் · සිංහල
   ════════════════════════════════════════════════════════════════════ */
const TRANSLATIONS = {
  en: {
    /* Nav */
    nav_home: 'Home',
    nav_company: 'Company',
    nav_story: 'Our Story',
    nav_process: 'Manufacturing Process',
    nav_sus: 'Sustainability Pledge',
    nav_value: 'Value Prop',
    nav_products: 'Products',
    nav_why: 'Why Us',
    nav_faq: 'FAQ',
    nav_quote: 'Get a Quote',

    /* Announce */
    announce: '🌿 Now accepting B2B bulk orders for Q3 2024 — <a href="#contact">Request a quote today →</a>',

    /* Hero */
    hero_eyebrow: 'BOI Industrial Estate · Horana, Sri Lanka',
    hero_eye_est: 'Est. 2010',
    hero_h1_1: 'Eco Papers',
    hero_h1_2: 'Sustainable',
    hero_h1_3: 'Packaging,',
    hero_h1_4: 'Perfected.',
    hero_desc: 'Transforming 100% recycled Kraft paper into high-demand finished solutions — shopping bags, mailers, food pouches & more — with <strong>zero-waste</strong> manufacturing at the Horana BOI Industrial Estate.',
    hero_cta1: 'Request Bulk Quote',
    hero_cta2: 'View Products',
    hero_m1_key: 'Value Multiplier',
    hero_m2_key: 'Net Profit Uplift',
    hero_m3_key: 'Years Operating',
    hero_m4_key: 'Production Waste',
    hero_chip1: '24h Quote Turnaround',
    hero_chip2: 'BOI Certified Facility',
    hero_chip3: '5 Product Lines',
    hero_chip4: '100% Recycled Kraft',

    /* About */
    tag_story: 'Our Story',
    about_h2a: 'From Kraft Sheets to',
    about_h2b: 'Finished Masterpieces',
    about_lead: 'Founded at the Horana BOI Industrial Estate, Eco Papers (Pvt) Ltd began as a raw Kraft paper mill supplying bulk reels to converters across Sri Lanka. Today, we are making a decisive strategic pivot.',
    about_body: 'Recognizing that 83–92% of the total value chain resides in <em>finished packaging products</em> rather than raw material, our leadership team has engineered a full-scale transformation — investing in precision cutting, high-fidelity printing, lamination, and molded-pulp manufacturing lines to capture that value in-house.',
    pillar1_h: 'Vertically Integrated',
    pillar1_p: 'Raw material to finished product under one roof — total quality control at every stage.',
    pillar2_h: 'Circular Manufacturing',
    pillar2_p: 'Every gram of process waste is converted into a revenue-generating product — true zero-landfill operations.',
    pillar3_h: 'B2B Precision Focus',
    pillar3_p: 'Dedicated account management for Sri Lanka\'s major retailers, exporters, and hospitality groups.',

    /* Process */
    tag_mfg: 'Manufacturing Excellence',
    process_h2: 'From Pulp to Premium Product',
    process_sub: 'Our end-to-end, closed-loop manufacturing process — engineered for quality, speed, and zero waste.',
    step1_h: 'Recycled Pulp Sourcing',
    step1_p: 'We source 100% post-consumer and post-industrial recycled paper waste, graded and sorted by our quality team. The pulp is processed in our on-site beater units to achieve precise fibre consistency.',
    step2_h: 'Kraft Sheet Formation',
    step2_p: 'The prepared pulp is fed through our Fourdrinier wire machines, forming uniform kraft sheets at controlled GSM (80–200g). Calendering rolls ensure surface smoothness for superior print adhesion.',
    step3_h: 'Precision Cutting & Printing',
    step3_p: 'Sheets are die-cut to exact specifications using CNC-guided cutting tables. Multi-colour flexographic and digital printing units apply custom brand graphics with up to 6-colour process.',
    step4_h: 'Finishing, Assembly & QC',
    step4_p: 'Bags are folded, glued, and handle-attached by our automated line — then 100% inline quality inspected. Rejects feed directly into the molded pulp press, ensuring zero material enters landfill.',

    /* Value Prop */
    tag_strategic: 'Strategic Transformation',
    vp_h2a: 'The Shift That Changes',
    vp_h2b: 'Everything',
    vp_sub: 'A decisive move from commodity supplier to premium B2B manufacturer — unlocking 3× the value.',
    vp_before: 'Before',
    vp_old_h: 'Raw Material Sales',
    vp_old_tag: 'Selling Kraft paper reels at commodity price',
    vp_now: 'Now & Future',
    vp_new_h: 'Value-Added Finished Products',
    vp_new_tag: 'Premium packaging sold direct to Sri Lankan retailers',

    /* Products */
    tag_portfolio: 'Product Portfolio',
    prod_h2a: 'Five High-Demand',
    prod_h2b: 'Finished Lines',
    prod_sub: 'Manufactured in-house, custom-printed, and delivered direct — all from a single BOI-certified facility in Horana.',
    filt_all: 'All Products',
    filt_retail: 'Retail',
    filt_ecom: 'E-Commerce',
    filt_food: 'Food',
    filt_agri: 'Agriculture',
    filt_bakery: 'Bakery',
    enquire: 'Quick Enquiry →',
    get_quote: 'Get a Quote',

    /* Sustainability */
    tag_pledge: 'Our Pledge',
    sus_h2a: 'Sustainability at Our',
    sus_h2b: 'Core, Not Our Margin',
    sus_lead: 'Eco Papers is not just named for sustainability — it is structurally engineered to be the cleanest packaging mill in Sri Lanka.',

    /* Advantage */
    tag_edge: 'Competitive Edge',
    adv_h2a: 'The "Unfair"',
    adv_h2b: 'Advantage',
    adv_sub: 'Three structural benefits baked into our operations that no competitor can replicate quickly or cheaply.',

    /* Testimonials */
    tag_clients: 'What Clients Say',
    testi_h2a: 'Trusted by Sri Lanka\'s',
    testi_h2b: 'Leading Brands',

    /* FAQ */
    tag_faq: 'FAQ',
    faq_h2a: 'Frequently Asked',
    faq_h2b: 'Questions',
    faq_sub: 'Can\'t find what you\'re looking for?',
    faq_link: 'Send us a direct inquiry →',

    /* CTA Banner */
    cta_h2a: 'Ready to Make the',
    cta_h2b: 'Sustainable Switch?',
    cta_p: 'Join Sri Lanka\'s leading retailers and exporters in choosing locally manufactured, zero-waste packaging. Our team responds within 24 business hours.',
    cta_meta1: '✓ 24h response guarantee',
    cta_meta2: '✓ Itemized quotation',
    cta_meta3: '✓ Free sample on request',

    /* Contact */
    tag_b2b: 'B2B Inquiry Portal',
    contact_h2a: 'Let\'s Talk',
    contact_h2b: 'Business',
    contact_intro: 'Our dedicated B2B sales team provides itemized quotations within 24 business hours. Fill in the form or reach us directly.',
    form_h: 'Request a Bulk Quote',
    form_req: 'All fields marked * are required.',
    f_company: 'Company Name',
    f_contact: 'Contact Person',
    f_email: 'Email Address',
    f_phone: 'Phone / WhatsApp',
    f_product: 'Product of Interest',
    f_volume: 'Monthly Order Volume',
    f_printing: 'Custom Printing Required?',
    f_yes: 'Yes — Custom Branding & Logo',
    f_no: 'No — Standard Plain Finish',
    f_message: 'Additional Requirements',
    f_submit: 'Submit Inquiry',
    f_success_h: 'Inquiry Received!',
    f_success_p: 'Our B2B team will respond within 24 business hours with a detailed quotation tailored to your volume.',

    /* Footer */
    footer_about: 'Transforming recycled Kraft paper into sustainable, high-value finished packaging for Sri Lanka\'s leading retailers, exporters, and hospitality groups.',
    footer_copy: '© 2024 Eco Papers (Pvt) Ltd. All rights reserved. Registered at BOI Industrial Estate, Horana, Sri Lanka.',
    scroll_txt: 'Scroll',
  },

  /* ── TAMIL ────────────────────────────────────────────────────── */
  ta: {
    nav_home: 'முகப்பு',
    nav_company: 'நிறுவனம்',
    nav_story: 'எங்கள் கதை',
    nav_process: 'உற்பத்தி செயல்முறை',
    nav_sus: 'நிலைத்தன்மை உறுதிமொழி',
    nav_value: 'மதிப்பு முன்மொழிவு',
    nav_products: 'தயாரிப்புகள்',
    nav_why: 'ஏன் நாங்கள்',
    nav_faq: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
    nav_quote: 'மேற்கோள் பெறுக',
    announce: '🌿 Q3 2026 க்கான B2B மொத்த ஆர்டர்களை இப்போது ஏற்கிறோம் — <a href="#contact">இன்றே மேற்கோள் கோரவும் →</a>',
    hero_eyebrow: 'BOI தொழில் வளாகம் · ஹொரண, இலங்கை',
    hero_eye_est: 'நிறுவப்பட்டது 2010',
    hero_h1_1: 'Eco Papers',
    hero_h1_2: 'நிலையான',
    hero_h1_3: 'பேக்கேஜிங்,',
    hero_h1_4: 'முழுமையாக்கப்பட்டது.',
    hero_desc: '100% மறுசுழற்சி Kraft காகிதத்தை அதிக தேவையுள்ள முடிக்கப்பட்ட தீர்வுகளாக மாற்றுகிறோம் — <strong>பூஜ்ய-கழிவு</strong> உற்பத்தியுடன்.',
    hero_cta1: 'மொத்த மேற்கோள் கோரவும்',
    hero_cta2: 'தயாரிப்புகளை காணவும்',
    hero_m1_key: 'மதிப்பு பெருக்கி',
    hero_m2_key: 'நிகர லாப உயர்வு',
    hero_m3_key: 'ஆண்டுகள் செயல்பாடு',
    hero_m4_key: 'உற்பத்தி கழிவு',
    hero_chip1: '24 மணி நேர மேற்கோள்',
    hero_chip2: 'BOI சான்றளிக்கப்பட்டது',
    hero_chip3: '5 தயாரிப்பு வரிகள்',
    hero_chip4: '100% மறுசுழற்சி Kraft',
    tag_story: 'எங்கள் கதை',
    about_h2a: 'Kraft தாள்களிலிருந்து',
    about_h2b: 'முடிக்கப்பட்ட படைப்புகளுக்கு',
    about_lead: 'ஹொரண BOI தொழில் வளாகத்தில் நிறுவப்பட்ட Eco Papers (Pvt) Ltd, இலங்கை முழுவதும் மாற்றியமைப்பாளர்களுக்கு மொத்த Kraft காகித ரீல்களை வழங்கும் மூலப்பொருள் ஆலையாக தொடங்கியது.',
    about_body: 'மொத்த மதிப்பு சங்கிலியின் 83–92% <em>முடிக்கப்பட்ட பேக்கேஜிங் தயாரிப்புகளில்</em> உள்ளது என்பதை உணர்ந்து, எங்கள் தலைமைக்குழு முழு அளவிலான மாற்றத்தை செயல்படுத்தியுள்ளது.',
    pillar1_h: 'செங்குத்தாக ஒருங்கிணைக்கப்பட்டது',
    pillar1_p: 'மூலப்பொருளிலிருந்து முடிக்கப்பட்ட தயாரிப்பு வரை ஒரே கூரையின் கீழ்.',
    pillar2_h: 'வட்ட உற்பத்தி',
    pillar2_p: 'ஒவ்வொரு கிராம் செயல்முறை கழிவும் வருவாய்-ஈட்டும் தயாரிப்பாக மாற்றப்படுகிறது.',
    pillar3_h: 'B2B துல்லிய கவனம்',
    pillar3_p: 'இலங்கையின் முக்கிய சில்லறை விற்பனையாளர்கள், ஏற்றுமதியாளர்கள் மற்றும் விருந்தோம்பல் குழுக்களுக்கான அர்ப்பணிக்கப்பட்ட கண்டு நிர்வாகம்.',
    tag_mfg: 'உற்பத்தி சிறப்பு',
    process_h2: 'கூழிலிருந்து உயர்தர தயாரிப்பு வரை',
    process_sub: 'எங்கள் முழு-முனை, மூடிய-சுழற்சி உற்பத்தி செயல்முறை.',
    step1_h: 'மறுசுழற்சி கூழ் சேகரிப்பு',
    step1_p: 'நாங்கள் 100% நுகர்வுக்கு பிந்தைய மற்றும் தொழில்துறை மறுசுழற்சி காகித கழிவை சேகரிக்கிறோம்.',
    step2_h: 'Kraft தாள் உருவாக்கம்',
    step2_p: 'தயாரிக்கப்பட்ட கூழ் எங்கள் Fourdrinier கம்பி இயந்திரங்கள் மூலம் செலுத்தப்படுகிறது.',
    step3_h: 'துல்லிய வெட்டல் மற்றும் அச்சிடல்',
    step3_p: 'தாள்கள் CNC வழிகாட்டப்பட்ட வெட்டு மேஜைகளைப் பயன்படுத்தி சரியான விவரக்குறிப்புகளுக்கு வெட்டப்படுகின்றன.',
    step4_h: 'முடித்தல், அசெம்பிளி மற்றும் QC',
    step4_p: 'பைகள் மடிக்கப்பட்டு, ஒட்டப்பட்டு, எங்கள் தானியங்கி வரியால் கைப்பிடி இணைக்கப்படுகின்றன.',
    tag_strategic: 'மூலோபாய மாற்றம்',
    vp_h2a: 'எல்லாவற்றையும் மாற்றும்',
    vp_h2b: 'மாற்றம்',
    vp_sub: 'சரக்கு சப்ளையரிலிருந்து பிரீமியம் B2B உற்பத்தியாளராக ஒரு தீர்க்கமான நகர்வு.',
    vp_before: 'முன்பு',
    vp_old_h: 'மூலப்பொருள் விற்பனை',
    vp_old_tag: 'சரக்கு விலையில் Kraft காகித ரீல்களை விற்பனை செய்தல்',
    vp_now: 'இப்போது மற்றும் எதிர்காலம்',
    vp_new_h: 'மதிப்பு கூட்டப்பட்ட முடிக்கப்பட்ட தயாரிப்புகள்',
    vp_new_tag: 'இலங்கை சில்லறை விற்பனையாளர்களுக்கு நேரடியாக விற்கப்படும் பிரீமியம் பேக்கேஜிங்',
    tag_portfolio: 'தயாரிப்பு போர்ட்ஃபோலியோ',
    prod_h2a: 'ஐந்து அதிக-தேவையுள்ள',
    prod_h2b: 'முடிக்கப்பட்ட வரிகள்',
    prod_sub: 'உள்-வீட்டில் உற்பத்தி செய்யப்பட்டு, தனிப்பயன் அச்சிடப்பட்டு, நேரடியாக வழங்கப்படுகிறது.',
    filt_all: 'அனைத்து தயாரிப்புகள்',
    filt_retail: 'சில்லறை',
    filt_ecom: 'இ-காமர்ஸ்',
    filt_food: 'உணவு',
    filt_agri: 'விவசாயம்',
    filt_bakery: 'பேக்கரி',
    enquire: 'விரைவு விசாரணை →',
    get_quote: 'மேற்கோள் பெறுக',
    tag_pledge: 'எங்கள் உறுதிமொழி',
    sus_h2a: 'நிலைத்தன்மை எங்கள்',
    sus_h2b: 'அடிப்படையில் உள்ளது',
    sus_lead: 'Eco Papers நிலைத்தன்மைக்காக மட்டும் பெயரிடப்பட்டதல்ல — இது கட்டமைப்பு ரீதியாக இலங்கையின் சுத்தமான பேக்கேஜிங் ஆலையாக வடிவமைக்கப்பட்டுள்ளது.',
    tag_edge: 'போட்டி நன்மை',
    adv_h2a: '"நியாயமற்ற"',
    adv_h2b: 'நன்மை',
    adv_sub: 'எந்த போட்டியாளரும் விரைவில் அல்லது மலிவாக நகலெடுக்க முடியாத மூன்று கட்டமைப்பு நன்மைகள்.',
    tag_clients: 'வாடிக்கையாளர்கள் கூறுவது',
    testi_h2a: 'இலங்கையின் முன்னணியால்',
    testi_h2b: 'நம்பப்படுகிறது',
    tag_faq: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
    faq_h2a: 'அடிக்கடி கேட்கப்படும்',
    faq_h2b: 'கேள்விகள்',
    faq_sub: 'நீங்கள் தேடுவதை கண்டுபிடிக்கவில்லையா?',
    faq_link: 'நேரடி விசாரணை அனுப்பவும் →',
    cta_h2a: 'நிலையான மாற்றத்திற்கு',
    cta_h2b: 'தயாரா?',
    cta_p: 'உள்நாட்டில் உற்பத்திக்கப்பட்ட, பூஜ்ய-கழிவு பேக்கேஜிங் தேர்ந்தெடுக்கும் இலங்கையின் முன்னணி சில்லறை விற்பனையாளர்கள் மற்றும் ஏற்றுமதியாளர்களுடன் சேரவும்.',
    cta_meta1: '✓ 24 மணி நேர பதில் உத்தரவாதம்',
    cta_meta2: '✓ விரிவான மேற்கோள்',
    cta_meta3: '✓ கோரிக்கையின் பேரில் இலவச மாதிரி',
    tag_b2b: 'B2B விசாரணை போர்டல்',
    contact_h2a: 'வணிகம்',
    contact_h2b: 'பேசுவோம்',
    contact_intro: 'எங்கள் அர்ப்பணிக்கப்பட்ட B2B விற்பனை குழு 24 வணிக மணி நேரத்திற்குள் விரிவான மேற்கோள்களை வழங்குகிறது.',
    form_h: 'மொத்த மேற்கோள் கோரவும்',
    form_req: '* குறிக்கப்பட்ட அனைத்து புலங்களும் தேவை.',
    f_company: 'நிறுவன பெயர்',
    f_contact: 'தொடர்பு நபர்',
    f_email: 'மின்னஞ்சல் முகவரி',
    f_phone: 'தொலைபேசி / வாட்ஸ்அப்',
    f_product: 'ஆர்வமுள்ள தயாரிப்பு',
    f_volume: 'மாதாந்திர ஆர்டர் அளவு',
    f_printing: 'தனிப்பயன் அச்சிடல் தேவையா?',
    f_yes: 'ஆம் — தனிப்பயன் பிராண்டிங்',
    f_no: 'இல்லை — நிலையான முடிவு',
    f_message: 'கூடுதல் தேவைகள்',
    f_submit: 'விசாரணை சமர்ப்பிக்கவும்',
    f_success_h: 'விசாரணை பெறப்பட்டது!',
    f_success_p: 'எங்கள் B2B குழு 24 வணிக மணி நேரத்திற்குள் விரிவான மேற்கோளுடன் பதிலளிக்கும்.',
    footer_about: 'இலங்கையின் முன்னணி சில்லறை விற்பனையாளர்கள், ஏற்றுமதியாளர்கள் மற்றும் விருந்தோம்பல் குழுக்களுக்கான நிலையான, உயர்-மதிப்பு முடிக்கப்பட்ட பேக்கேஜிங்கிற்கு மறுசுழற்சி Kraft காகிதத்தை மாற்றுகிறோம்.',
    footer_copy: '© 2024 Eco Papers (Pvt) Ltd. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டன. BOI தொழில் வளாகம், ஹொரண, இலங்கையில் பதிவு செய்யப்பட்டது.',
    scroll_txt: 'உருட்டவும்',
  },

  /* ── SINHALA ──────────────────────────────────────────────────── */
  si: {
    nav_home: 'මුල් පිටුව',
    nav_company: 'සමාගම',
    nav_story: 'අපේ කතාව',
    nav_process: 'නිෂ්පාදන ක්‍රියාවලිය',
    nav_sus: 'තිරසාරත්ව ප්‍රතිඥාව',
    nav_value: 'වටිනාකම් යෝජනාව',
    nav_products: 'නිෂ්පාදන',
    nav_why: 'අප ඇයි',
    nav_faq: 'නිතර අසන ප්‍රශ්න',
    nav_quote: 'මිල ගණනක් ලබා ගන්න',
    announce: '🌿 2026 Q3 සඳහා B2B තොග ඇණවුම් දැන් ලබා ගනිමු — <a href="#contact">අද මිල ගණනක් ඉල්ලන්න →</a>',
    hero_eyebrow: 'BOI කාර්මික කලාපය · හොරණ, ශ්‍රී ලංකාව',
    hero_eye_est: 'ස්ථාපිත 2010',
    hero_h1_1: 'Eco Papers',
    hero_h1_2: 'තිරසාර',
    hero_h1_3: 'ඇසුරුම්කරණය,',
    hero_h1_4: 'සම්පූර්ණ කළා.',
    hero_desc: '100% ප්‍රතිචක්‍රීකරණය කළ Kraft කඩදාසි ඉහළ ඉල්ලුමක් ඇති නිමි නිෂ්පාදනවලට පරිවර්තනය කිරීම — <strong>ශූන්‍ය-අපද්‍රව්‍ය</strong> නිෂ්පාදනයක් සමඟ.',
    hero_cta1: 'තොග මිල ගණනක් ඉල්ලන්න',
    hero_cta2: 'නිෂ්පාදන බලන්න',
    hero_m1_key: 'වටිනාකම් ගුණකය',
    hero_m2_key: 'ශුද්ධ ලාභ ඉහළ යාම',
    hero_m3_key: 'ක්‍රියාත්මක වසර',
    hero_m4_key: 'නිෂ්පාදන අපද්‍රව්‍ය',
    hero_chip1: '24 පැය මිල ගණන',
    hero_chip2: 'BOI සහතික කළ',
    hero_chip3: 'නිෂ්පාදන රේඛා 5',
    hero_chip4: '100% ප්‍රතිචක්‍රීකරණ Kraft',
    tag_story: 'අපේ කතාව',
    about_h2a: 'Kraft පත්‍රවලින්',
    about_h2b: 'නිමි කලාකෘතිවලට',
    about_lead: 'හොරණ BOI කාර්මික කලාපයේ ස්ථාපිත කළ Eco Papers (Pvt) Ltd, ශ්‍රී ලංකාව පුරා පරිවර්තකයින්ට තොග Kraft කඩදාසි රීල් සැපයූ අමු Kraft කඩදාසි මෝලක් ලෙස ආරම්භ විය.',
    about_body: 'සමස්ත වටිනාකම් දාමයෙන් 83–92% <em>නිමි ඇසුරුම්කරණ නිෂ්පාදනවල</em> ඇති බව හඳුනාගෙන, අපගේ නායකත්ව කණ්ඩායම සම්පූර්ණ ශ්‍රේණියේ පරිවර්තනයක් ඉංජිනේරු කර ඇත.',
    pillar1_h: 'සිරස් ඒකාබද්ධව',
    pillar1_p: 'අමු ද්‍රව්‍ය සිට නිමි නිෂ්පාදන දක්වා එකම වහලෙකින් — සෑම අදියරකදීම මුළු ගුණාත්මකභාවය පාලනය.',
    pillar2_h: 'චක්‍රීය නිෂ්පාදන',
    pillar2_p: 'ක්‍රියාවලි අපද්‍රව්‍යවල සෑම ග්‍රෑමයක්ම ආදායම් උත්පාදනය කරන නිෂ්පාදනයක් බවට පරිවර්තනය වේ.',
    pillar3_h: 'B2B නිශ්චිත අවධානය',
    pillar3_p: 'ශ්‍රී ලංකාවේ ප්‍රධාන සිල්ලර වෙළෙන්දන්, අපනයනකරුවන් සහ ආගන්තුක සේවා කණ්ඩායම් සඳහා කැපවූ ගිණුම් කළමනාකරණය.',
    tag_mfg: 'නිෂ්පාදන විශිෂ්ටත්වය',
    process_h2: 'පල්ප් සිට ඉහළ ගුණාත්මක නිෂ්පාදනය දක්වා',
    process_sub: 'අපගේ අන්ත-සිට-අන්ත, ශූන්‍ය-අපද්‍රව්‍ය නිෂ්පාදන ක්‍රියාවලිය.',
    step1_h: 'ප්‍රතිචක්‍රීකරණ පල්ප් මූලාශ්‍ර කිරීම',
    step1_p: 'අපි 100% පාරිභෝගික-පසු සහ කාර්මික-පසු ප්‍රතිචක්‍රීකරණ කඩදාසි අපද්‍රව්‍ය ලබා ගනිමු.',
    step2_h: 'Kraft තහඩු සෑදීම',
    step2_p: 'සකස් කළ පල්ප් අපගේ Fourdrinier රැහැන් යන්ත්‍ර හරහා ගෙන යයි.',
    step3_h: 'නිශ්චිත කැපීම සහ මුද්‍රණය',
    step3_p: 'CNC-මෙහෙයවන කැපුම් මේස භාවිතා කරමින් තහඩු සිය ගණනකට නිශ්චිත ලෙස කපා ඇත.',
    step4_h: 'නිම කිරීම, එකලස් කිරීම සහ QC',
    step4_p: 'බෑග් නැවිලා, ගොනු කර, අපගේ ස්වයංක්‍රීය රේඛාව මගින් හසුරුව සවි කෙරේ.',
    tag_strategic: 'උපාය මාර්ගික පරිවර්තනය',
    vp_h2a: 'සියල්ල වෙනස් කරන',
    vp_h2b: 'මාරුව',
    vp_sub: 'ගෘහ භාණ්ඩ සැපයුම්කරුවෙකුගේ සිට ශ්‍රේෂ්ඨ B2B නිෂ්පාදකයෙකු දක්වා — 3× වටිනාකමක් විවෘත කිරීම.',
    vp_before: 'කලින්',
    vp_old_h: 'අමු ද්‍රව්‍ය විකිණීම',
    vp_old_tag: 'භාණ්ඩ මිලකදී Kraft කඩදාසි රීල් විකිණීම',
    vp_now: 'දැන් සහ අනාගතය',
    vp_new_h: 'අගය-එකතු කළ නිමි නිෂ්පාදන',
    vp_new_tag: 'ශ්‍රී ලාංකේය සිල්ලර වෙළෙන්දන්ට කෙලින්ම විකිණෙන ශ්‍රේෂ්ඨ ඇසුරුම්කරණය',
    tag_portfolio: 'නිෂ්පාදන කළඹ',
    prod_h2a: 'ඉහළ ඉල්ලුමක් ඇති',
    prod_h2b: 'නිමි රේඛා පහ',
    prod_sub: 'ගෙදර-නිෂ්පාදිත, අභිරුචි-මුද්‍රිත, සහ කෙලින්ම බෙදා හරින ලදී.',
    filt_all: 'සියලු නිෂ්පාදන',
    filt_retail: 'සිල්ලර',
    filt_ecom: 'ඊ-වාණිජ්‍ය',
    filt_food: 'ආහාර',
    filt_agri: 'කෘෂිකාර්මික',
    filt_bakery: 'බේකරි',
    enquire: 'ඉක්මන් විමසීම →',
    get_quote: 'මිල ගණනක් ලබා ගන්න',
    tag_pledge: 'අපේ ප්‍රතිඥාව',
    sus_h2a: 'තිරසාරත්වය අපේ',
    sus_h2b: 'කේන්ද්‍රයේ ඇත',
    sus_lead: 'Eco Papers හුදෙක් නමට පමණක් නිෂ්පාදිත නොවේ — ශ්‍රී ලංකාවේ ශුද්ධතම ඇසුරුම්කරණ මෝලය ලෙස ව්‍යුහාත්මකව ඉංජිනේරු කර ඇත.',
    tag_edge: 'තරඟකාරී ශ්‍රේෂ්ඨත්වය',
    adv_h2a: '"අසාධාරණ"',
    adv_h2b: 'ශ්‍රේෂ්ඨත්වය',
    adv_sub: 'කිසිදු තරඟකරුවෙකුට ඉක්මනින් හෝ ලාබදායී ලෙස අනුකරණය කළ නොහැකි ව්‍යුහාත්මක ප්‍රතිලාභ තුනක්.',
    tag_clients: 'ගනුදෙනුකරුවන් කියන දේ',
    testi_h2a: 'ශ්‍රී ලංකාවේ ප්‍රමුඛ',
    testi_h2b: 'වෙළෙඳ නාමවලින් විශ්වාසකරිකරු',
    tag_faq: 'නිතර අසන ප්‍රශ්න',
    faq_h2a: 'නිතර',
    faq_h2b: 'අසන ප්‍රශ්න',
    faq_sub: 'ඔබ සොයන දේ හමු නොවේ ද?',
    faq_link: 'සෘජු විමසීමක් යොමු කරන්න →',
    cta_h2a: 'තිරසාර',
    cta_h2b: 'මාරුවට සූදානම්ද?',
    cta_p: 'ශ්‍රී ලංකාවේ ප්‍රමුඛ සිල්ලර වෙළෙන්දන් සහ අපනයනකරුවන් සමඟ ශූන්‍ය-අපද්‍රව්‍ය ඇසුරුම්කරණය තෝරා ගන්න.',
    cta_meta1: '✓ 24 පැය ප්‍රතිචාර ඇති බව',
    cta_meta2: '✓ විස්තරාත්මක මිල ගණනක්',
    cta_meta3: '✓ ඉල්ලීම මත නොමිලේ නියැදිය',
    tag_b2b: 'B2B විමසුම් ද්වාරය',
    contact_h2a: 'ව්‍යාපාරය ගැන',
    contact_h2b: 'කතා කරමු',
    contact_intro: 'අපේ කැපවූ B2B විකුණුම් කණ්ඩායම ව්‍යාපාරික පැය 24 ක් ඇතුළත විස්තරාත්මක මිල ගණන් ලබා දෙයි.',
    form_h: 'තොග මිල ගණනක් ඉල්ලන්න',
    form_req: '* ලකුණු කළ සියලු ක්ෂේත්‍ර අවශ්‍යයි.',
    f_company: 'සමාගමේ නම',
    f_contact: 'සම්බන්ධ කෙනා',
    f_email: 'විද්‍යුත් තැපෑල',
    f_phone: 'දුරකථන / WhatsApp',
    f_product: 'කැමති නිෂ්පාදනය',
    f_volume: 'මාසික ඇණවුම් ප්‍රමාණය',
    f_printing: 'අභිරුචි මුද්‍රණය අවශ්‍යද?',
    f_yes: 'ඔව් — අභිරුචි බ්‍රෑන්ඩිං',
    f_no: 'නැහැ — සාමාන්‍ය නිම',
    f_message: 'අමතර අවශ්‍යතා',
    f_submit: 'විමසීම ඉදිරිපත් කරන්න',
    f_success_h: 'විමසීම ලැබෙන ලදී!',
    f_success_p: 'අපේ B2B කණ්ඩායම ව්‍යාපාරික පැය 24 ක් ඇතුළත ඔබේ ප්‍රමාණයට ගැළපෙන විස්තරාත්මක මිල ගණනකින් ප්‍රතිචාර දක්වයි.',
    footer_about: 'ශ්‍රී ලංකාවේ ප්‍රමුඛ සිල්ලර වෙළෙන්දන්, අපනයනකරුවන් සහ ආගන්තුක සේවා කණ්ඩායම් සඳහා ප්‍රතිචක්‍රීකරණ Kraft කඩදාසි ශ්‍රේෂ්ඨ, ඉහළ-වටිනාකමක් ඇති නිමි ඇසුරුම්කරණයට පරිවර්තනය කිරීම.',
    footer_copy: '© 2024 Eco Papers (Pvt) Ltd. සියලු හිමිකම් ඇවිරිණි. BOI කාර්මික කලාපය, හොරණ, ශ්‍රී ලංකාවේ ලියාපදිංචි.',
    scroll_txt: 'අනුචලනය',
  }
};

/* ════════════════════════════════════════════════════════════════════
   LANGUAGE ENGINE
   ════════════════════════════════════════════════════════════════════ */
let currentLang = localStorage.getItem('ecoLang') || 'en';

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('ecoLang', lang);
  const t = TRANSLATIONS[lang];

  /* Update body class for font adjustments */
  document.body.classList.remove('lang-en', 'lang-ta', 'lang-si');
  document.body.classList.add(`lang-${lang}`);

  /* Update html lang attribute */
  document.documentElement.lang = lang === 'ta' ? 'ta' : lang === 'si' ? 'si' : 'en';

  /* Update all [data-i18n] elements */
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) {
      el.innerHTML = t[key];
    }
  });

  /* Active button highlight */
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

/* ════════════════════════════════════════════════════════════════════
   DOM READY
   ════════════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  patchI18nAttributes();
  applyLanguage(currentLang);
  initLangSwitcher();
  initAnnounceBar();
  initNavbar();
  initHeroCanvas();
  initShowcaseSwitcher();
  initScrollProgress();
  initReveal();
  initHeroCounters();
  initStatCounters();
  initSusBars();
  initSusRing();
  initProductFilters();
  initFAQ();
  initForm();
  initBackToTop();
  initSmoothScroll();
});

/* ── Add data-i18n attributes to HTML elements ─────────────────── */
function patchI18nAttributes() {
  const map = [
    /* Nav links */
    ['[href="#home"].nav-link', 'nav_home'],
    ['.has-dropdown > .nav-link', 'nav_company'],
    ['.dropdown-item[href="#about"]', 'nav_story'],
    ['.dropdown-item[href="#process"]', 'nav_process'],
    ['.dropdown-item[href="#sustainability"]', 'nav_sus'],
    ['[href="#value-prop"].nav-link', 'nav_value'],
    ['[href="#products"].nav-link', 'nav_products'],
    ['[href="#advantage"].nav-link', 'nav_why'],
    ['[href="#faq"].nav-link', 'nav_faq'],
    ['#nav-quote-btn', 'nav_quote'],
    /* Hero */
    ['.hero-ctas .cta-primary span', 'hero_cta1'],
    ['.hero-ctas .cta-ghost', null], // handled separately
    ['#hero-quote span', 'hero_cta1'],
    /* CTA banner button */
    ['#banner-quote-btn span', 'hero_cta1'],
    /* Scroll */
    ['.hero-scroll-cue span', 'scroll_txt'],
  ];
  // We handle translations via innerHTML updates in applyLanguage
  // The below is a simpler approach — directly set data-i18n on key elements
  setI18n('.announce-inner p', 'announce');

  /* Hero */
  setI18n('.h1-line:nth-child(1)', 'hero_h1_1');
  setI18n('.h1-italic', 'hero_h1_2');
  setI18n('.h1-outline', 'hero_h1_3');
  setI18n('.h1-accent', 'hero_h1_4');
  setI18n('.hero-desc', 'hero_desc');

  /* Section tags & titles */
  setI18n('[data-reveal] .section-tag', 'tag_story', '#about');
  setI18n('.about-lead', 'about_lead');
  setI18n('.about-body', 'about_body');

  /* Product filter buttons */
  const pf = document.querySelectorAll('.pf-btn');
  const pfKeys = ['filt_all', 'filt_retail', 'filt_ecom', 'filt_food', 'filt_agri', 'filt_bakery'];
  pf.forEach((b, i) => { if (pfKeys[i]) b.dataset.i18n = pfKeys[i]; });

  /* Form */
  setI18n('.form-header h3', 'form_h');
  setI18n('#submitBtn .btn-label', 'f_submit');
  setI18n('.form-success-msg strong', 'f_success_h');
  setI18n('.form-success-msg p', 'f_success_p');

  /* CTA banner */
  setI18n('.cta-banner-text p', 'cta_p');
  const metas = document.querySelectorAll('.cta-banner-meta span');
  const metaKeys = ['cta_meta1', 'cta_meta2', 'cta_meta3'];
  metas.forEach((m, i) => { if (metaKeys[i]) m.dataset.i18n = metaKeys[i]; });

  /* Footer */
  setI18n('.footer-about', 'footer_about');
  setI18n('.footer-bottom-inner p', 'footer_copy');
  setI18n('.hero-scroll-cue span:last-child', 'scroll_txt');
}

function setI18n(selector, key, scopeSelector) {
  const scope = scopeSelector ? document.querySelector(scopeSelector) : document;
  if (!scope) return;
  const el = scope.querySelector ? scope.querySelector(selector) : document.querySelector(selector);
  if (el) el.dataset.i18n = key;
}

/* ════════════════════════════════════════════════════════════════════
   LANGUAGE SWITCHER
   ════════════════════════════════════════════════════════════════════ */
function initLangSwitcher() {
  /* Insert switcher into navbar */
  const navRight = document.querySelector('.nav-right');
  if (!navRight) return;

  const sw = document.createElement('div');
  sw.className = 'lang-switcher';
  sw.innerHTML = `
    <button class="lang-btn${currentLang === 'en' ? ' active' : ''}" data-lang="en" aria-label="English">EN</button>
    <button class="lang-btn${currentLang === 'ta' ? ' active' : ''}" data-lang="ta" aria-label="Tamil">தமிழ்</button>
    <button class="lang-btn${currentLang === 'si' ? ' active' : ''}" data-lang="si" aria-label="Sinhala">සිං</button>
  `;
  navRight.insertBefore(sw, navRight.querySelector('.btn-nav-cta'));

  sw.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  /* Mobile: add switcher below nav-menu */
  const navCenter = document.querySelector('.nav-center');
  if (navCenter) {
    const mSw = document.createElement('div');
    mSw.className = 'lang-switcher lang-switcher-mobile';
    mSw.style.cssText = 'display:none;justify-content:center;gap:.5rem;margin-top:1.5rem;padding:0 1rem';
    mSw.innerHTML = `
      <button class="lang-btn${currentLang === 'en' ? ' active' : ''}" data-lang="en">EN</button>
      <button class="lang-btn${currentLang === 'ta' ? ' active' : ''}" data-lang="ta">தமிழ்</button>
      <button class="lang-btn${currentLang === 'si' ? ' active' : ''}" data-lang="si">සිංහල</button>
    `;
    navCenter.appendChild(mSw);
    mSw.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.dataset.lang);
        sw.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === btn.dataset.lang));
      });
    });
  }
}

/* ════════════════════════════════════════════════════════════════════
   ANNOUNCE BAR
   ════════════════════════════════════════════════════════════════════ */
function initAnnounceBar() {
  const bar = document.getElementById('announceBar');
  const close = document.getElementById('announceClose');
  const nav = document.getElementById('navbar');
  if (!bar || !close) return;

  const barH = bar.offsetHeight;
  nav.classList.add('announce-open');
  nav.style.top = barH + 'px';

  close.addEventListener('click', () => {
    bar.classList.add('hidden');
    nav.style.top = '0';
    nav.classList.remove('announce-open');
  });
}

/* ════════════════════════════════════════════════════════════════════
   NAVBAR — scroll + mobile
   ════════════════════════════════════════════════════════════════════ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navCenter = document.querySelector('.nav-center');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  if (hamburger && navCenter) {
    hamburger.addEventListener('click', () => {
      const open = navCenter.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
      /* Show mobile lang switcher */
      const mSw = navCenter.querySelector('.lang-switcher-mobile');
      if (mSw) mSw.style.display = open ? 'flex' : 'none';
    });

    navCenter.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navCenter.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }
}

/* ════════════════════════════════════════════════════════════════════
   SCROLL PROGRESS BAR
   ════════════════════════════════════════════════════════════════════ */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
  }, { passive: true });
}

/* ════════════════════════════════════════════════════════════════════
   HERO CANVAS — animated fiber/kraft texture
   ════════════════════════════════════════════════════════════════════ */
function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let fibers = [];
  let raf;

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function createFibers() {
    fibers = [];
    const n = Math.floor((canvas.width * canvas.height) / 12000);
    for (let i = 0; i < n; i++) {
      fibers.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        len: Math.random() * 60 + 20,
        ang: Math.random() * Math.PI,
        spd: (Math.random() * 0.3 + 0.1) * (Math.random() < .5 ? 1 : -1),
        op: Math.random() * 0.18 + 0.04,
        w: Math.random() * 1.2 + 0.3,
        col: Math.random() < .6 ? '#D4A373' : '#40916C',
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    fibers.forEach(f => {
      f.ang += f.spd * 0.004;
      ctx.save();
      ctx.globalAlpha = f.op;
      ctx.strokeStyle = f.col;
      ctx.lineWidth = f.w;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(f.x, f.y);
      ctx.lineTo(
        f.x + Math.cos(f.ang) * f.len,
        f.y + Math.sin(f.ang) * f.len
      );
      ctx.stroke();
      ctx.restore();
    });
    raf = requestAnimationFrame(draw);
  }

  resize();
  createFibers();
  draw();

  const ro = new ResizeObserver(() => { resize(); createFibers(); });
  ro.observe(canvas.parentElement);
}

/* ════════════════════════════════════════════════════════════════════
   HERO PRODUCT SHOWCASE SWITCHER
   ════════════════════════════════════════════════════════════════════ */
function initShowcaseSwitcher() {
  const imgs = document.querySelectorAll('.showcase-img');
  const dots = document.querySelectorAll('.sdot');
  if (!imgs.length) return;

  let current = 0;
  let timer;

  function go(idx) {
    imgs[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = idx;
    imgs[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function next() { go((current + 1) % imgs.length); }

  function startAuto() { timer = setInterval(next, 3200); }
  function stopAuto() { clearInterval(timer); }

  dots.forEach((d, i) => {
    d.addEventListener('click', () => { stopAuto(); go(i); startAuto(); });
  });

  startAuto();
}

/* ════════════════════════════════════════════════════════════════════
   SCROLL REVEAL
   ════════════════════════════════════════════════════════════════════ */
function initReveal() {
  const els = document.querySelectorAll('[data-reveal],[data-reveal-right]');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, idx) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), idx * 100);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  els.forEach(el => obs.observe(el));
}

/* ════════════════════════════════════════════════════════════════════
   COUNTER ANIMATION
   ════════════════════════════════════════════════════════════════════ */
function animateCounter(el, dur = 1600) {
  const target = parseFloat(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const decimal = el.dataset.decimal === 'true';
  const start = performance.now();
  function ease(t) { return 1 - Math.pow(1 - t, 3); }
  function step(now) {
    const p = Math.min((now - start) / dur, 1);
    const v = target * ease(p);
    el.textContent = (decimal ? v.toFixed(2) : Math.round(v)) + suffix;
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = (decimal ? target.toFixed(2) : target) + suffix;
  }
  requestAnimationFrame(step);
}

function initHeroCounters() {
  document.querySelectorAll('.metric-val').forEach(el => animateCounter(el, 1400));
}

function initStatCounters() {
  const cards = document.querySelectorAll('.big-stat-card');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => {
          const c = e.target.querySelector('.counter');
          if (c) animateCounter(c, 1800);
        }, i * 180);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: .2 });
  cards.forEach(c => obs.observe(c));
}

/* ════════════════════════════════════════════════════════════════════
   SUSTAINABILITY BARS
   ════════════════════════════════════════════════════════════════════ */
function initSusBars() {
  const bars = document.querySelectorAll('.sus-bar-fill');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => {
          e.target.style.width = e.target.dataset.width + '%';
        }, i * 200);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: .3 });
  bars.forEach(b => obs.observe(b));
}

/* ════════════════════════════════════════════════════════════════════
   SUSTAINABILITY RING
   ════════════════════════════════════════════════════════════════════ */
function initSusRing() {
  const ring = document.querySelector('.sus-ring-progress');
  if (!ring) return;
  const total = 552; // circumference at r=88
  ring.style.strokeDashoffset = total;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        setTimeout(() => {
          ring.style.strokeDashoffset = '0';
        }, 300);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: .4 });
  obs.observe(ring);
}

/* ════════════════════════════════════════════════════════════════════
   PRODUCT FILTERS
   ════════════════════════════════════════════════════════════════════ */
function initProductFilters() {
  const btns = document.querySelectorAll('.pf-btn');
  const cards = document.querySelectorAll('.prod-card');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const cat = btn.dataset.cat;
      cards.forEach(card => {
        const matches = cat === 'all' || card.dataset.cat === cat;
        card.style.display = matches ? '' : 'none';
      });
    });
  });
}

/* ════════════════════════════════════════════════════════════════════
   FAQ ACCORDION
   ════════════════════════════════════════════════════════════════════ */
function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-q');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(other => {
        other.classList.remove('open');
        other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ════════════════════════════════════════════════════════════════════
   FORM VALIDATION
   ════════════════════════════════════════════════════════════════════ */
function initForm() {
  const form = document.getElementById('inquiryForm');
  const success = document.getElementById('formSuccess');
  const submitBtn = document.getElementById('submitBtn');
  if (!form) return;

  /* Live validation */
  form.querySelectorAll('input,select,textarea').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => { if (field.classList.contains('err')) validateField(field); });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    form.querySelectorAll('[required]').forEach(field => {
      if (!validateField(field)) valid = false;
    });

    const radios = form.querySelectorAll('input[name="printing"]');
    const checked = [...radios].some(r => r.checked);
    if (!checked) {
      valid = false;
      shake(form.querySelector('.radio-row'));
    }

    if (!valid) return;

    /* Loading state */
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-label').textContent = 'Sending…';
    submitBtn.querySelector('.btn-arrow').textContent = '⟳';

    setTimeout(() => {
      form.style.transition = 'opacity .35s ease, transform .35s ease';
      form.style.opacity = '0';
      form.style.transform = 'translateY(-8px)';
      setTimeout(() => {
        form.hidden = true;
        success.hidden = false;
      }, 350);
    }, 1800);
  });
}

function validateField(field) {
  const errEl = document.getElementById(`err-${field.id}`);
  let msg = '';
  if (field.required && !field.value.trim()) {
    msg = 'This field is required.';
  } else if (field.type === 'email' && field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
    msg = 'Please enter a valid email.';
  } else if (field.tagName === 'SELECT' && field.required && !field.value) {
    msg = 'Please select an option.';
  }
  field.classList.toggle('err', !!msg);
  if (errEl) errEl.textContent = msg;
  if (msg) shake(field);
  return !msg;
}

function shake(el) {
  if (!el) return;
  el.style.animation = 'none';
  el.offsetHeight;
  el.style.animation = 'shakeEl .4s ease';
  if (!document.getElementById('shake-kf')) {
    const s = document.createElement('style');
    s.id = 'shake-kf';
    s.textContent = '@keyframes shakeEl{0%,100%{transform:translateX(0)}20%{transform:translateX(-5px)}40%{transform:translateX(5px)}60%{transform:translateX(-3px)}80%{transform:translateX(3px)}}';
    document.head.appendChild(s);
  }
}

/* ════════════════════════════════════════════════════════════════════
   BACK TO TOP
   ════════════════════════════════════════════════════════════════════ */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ════════════════════════════════════════════════════════════════════
   SMOOTH SCROLL
   ════════════════════════════════════════════════════════════════════ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 74;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - navH, behavior: 'smooth' });
    });
  });
}

/* ════════════════════════════════════════════════════════════════════
   CARD HOVER TILT (desktop only)
   ════════════════════════════════════════════════════════════════════ */
if (window.matchMedia('(hover:hover)').matches) {
  document.querySelectorAll('.prod-card,.adv-card,.testi-card,.big-stat-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - .5) * -6;
      const ry = ((e.clientX - r.left) / r.width - .5) * 6;
      card.style.transform = `translateY(-6px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      card.style.transition = 'transform .05s linear';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform .4s ease, box-shadow .4s ease';
    });
  });
}
