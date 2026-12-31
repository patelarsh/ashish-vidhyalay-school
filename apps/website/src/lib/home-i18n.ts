import type { Locale } from "@school-os/shared-types";

export interface HomeDictionary {
  founder: {
    eyebrow: string;
    role: string;
    message: string;
    valuesLine: string;
    cta: string;
  };
  principal: {
    eyebrow: string;
    heading: string;
    cta: string;
  };
  approach: {
    eyebrow: string;
    heading: string;
    cta: string;
  };
  curriculum: {
    eyebrow: string;
    heading: string;
    body: string;
    cta: string;
    card1Title: string;
    card1Sub: string;
    card2Title: string;
    card2Sub: string;
    sessionLines: [string, string, string, string];
    cards: { title: string; sub: string }[];
  };
  facts: { value: string; label: string }[];
  life: {
    eyebrow: string;
    heading: string;
    body: string;
    cta: string;
    cards: { title: string; text: string }[];
  };
  infra: {
    eyebrow: string;
    heading: string;
    body: string;
    cta: string;
    titles: Record<string, string>;
  };
  stories: {
    eyebrow: string;
    heading: string;
    body: string;
    cta: string;
  };
  dualCta: {
    leftEyebrow: string;
    leftHeading: string;
    leftBody: string;
    leftCta: string;
    rightEyebrow: string;
    rightHeading: string;
    rightBody: string;
    rightCta: string;
  };
  faq: {
    heading: string;
    cta: string;
    items: { q: string; a: string }[];
  };
}

export const HOME_I18N: Record<Locale, HomeDictionary> = {
  en: {
    founder: {
      eyebrow: "Founder · Est. 1983",
      role: "Founder, Ashish Vidhyalay, Kesharpura.",
      message:
        "True education builds strong character alongside academic knowledge. When a student learns with discipline, humility, and steady effort, they gain the confidence to lift both their family and their community.",
      valuesLine: "Learn with purpose, grow with respect, and lead with confidence.",
      cta: "Read More",
    },
    principal: {
      eyebrow: "Principal's Desk",
      heading: "Why Choose Ashish Vidhyalay?",
      cta: "Learn More",
    },
    approach: {
      eyebrow: "Our Approach",
      heading: "Creativity, Collaboration & Confidence",
      cta: "Learn More",
    },
    curriculum: {
      eyebrow: "Learning",
      heading: "Curriculum and Co-curricular",
      body:
        "Students build strong academic foundations alongside daily discipline, sports, and school activities across Primary, Secondary, and Higher Secondary streams.",
      cta: "Learn More",
      card1Title: "Bal-Vatika & Primary",
      card1Sub: "(Private · Bal-Vatika to Std 8)",
      card2Title: "Secondary & Higher Sec.",
      card2Sub: "(Government · Std 9 to 12)",
      sessionLines: ["New", "Academic", "Session", "for"],
      cards: [
        { title: "Ashish Bal-Vatika", sub: "(Pre-Primary Wing)" },
        { title: "Primary Wing", sub: "(Foundational Grades)" },
        { title: "Secondary Wing", sub: "(High School)" },
        { title: "Science Stream", sub: "(Grades 11 & 12)" },
        { title: "Arts & Commerce", sub: "(Grades 11 & 12)" },
      ],
    },
    facts: [
      { value: "1983", label: "Year Established in Kesharpura" },
      { value: "GSEB", label: "Gujarati Medium Board" },
      { value: "Science", label: "Physics, Chemistry, Bio & Maths" },
      { value: "Arts & Com.", label: "Higher Secondary Streams" },
    ],
    life: {
      eyebrow: "Life at School",
      heading: "A Place to Grow",
      body:
        "Our teachers guide students through every stage of learning. We provide balanced spaces for academics, practical science, reading, sports, and daily school activities.",
      cta: "Learn More",
      cards: [
        { title: "Classrooms", text: "Sunlit spaces designed for daily learning and active participation." },
        { title: "Sports", text: "Combining physical development with focus, discipline, and teamwork." },
        { title: "Science Labs", text: "Hands-on experimentation supporting Secondary and Higher Secondary Science." },
        { title: "Library & Reading", text: "Quiet study tables and stocked shelves nurturing daily reading habits." },
        { title: "Ashish Bal-Vatika", text: "Dedicated outdoor swings and play space for our youngest learners." },
        { title: "School Transport", text: "Dedicated yellow bus fleet connecting Kesharpura and nearby areas." },
      ],
    },
    infra: {
      eyebrow: "Our Infrastructure",
      heading: "Infrastructural Excellence",
      body:
        "To provide well-rounded education in Kesharpura, our campus includes bright classrooms, practical science laboratories, an expansive library, outdoor sports ground, and dedicated Bal-Vatika play space.",
      cta: "View All Photos",
      titles: {
        "Main Campus Courtyard": "Main Campus Courtyard",
        "Library Reading Hall": "Library Reading Hall",
        "Science Laboratory": "Science Laboratory",
        "Outdoor Sports Ground": "Outdoor Sports Ground",
        "Ashish Bal-Vatika": "Ashish Bal-Vatika",
        "School Bus Fleet": "School Bus Fleet",
        "Sunlit Classrooms": "Sunlit Classrooms",
      },
    },
    stories: {
      eyebrow: "Stories",
      heading: "Events, News & Activities",
      body:
        "The days at school are full of learning, activities, celebrations, and campus updates. Check out what is happening here.",
      cta: "View All",
    },
    dualCta: {
      leftEyebrow: "Admissions",
      leftHeading: "Enrol Now!",
      leftBody:
        "Submit an online admission inquiry for Ashish Vidhyalay and track status with your reference code.",
      leftCta: "Start Your Application",
      rightEyebrow: "School Office",
      rightHeading: "Ask Us",
      rightBody:
        "Have questions about streams, bus routes, or campus visits in Kesharpura? Reach our team directly.",
      rightCta: "Submit Your Query",
    },
    faq: {
      heading: "Frequently Asked Questions",
      cta: "Go to Admissions",
      items: [
        {
          q: "How do parents submit an admission inquiry for Ashish Vidhyalay?",
          a: "Open the Admissions page, fill out the short online inquiry form, and save the tracking code generated right after submission. You can check your application status anytime on the same page.",
        },
        {
          q: "Which medium and Higher Secondary streams are offered?",
          a: "Ashish Vidhyalay is a GSEB-affiliated Gujarati-medium school serving Primary, Secondary, and Higher Secondary levels. Higher Secondary offers Science (Physics, Chemistry, Biology, Mathematics) as well as Arts & Commerce.",
        },
        {
          q: "What documents are needed during admission verification?",
          a: "Please carry copies of the student birth certificate, parent/guardian residence proof, previous academic report card, transfer certificate (if applicable), and passport-size photographs.",
        },
        {
          q: "Are school tuition fees and transport fees kept separate?",
          a: "Yes. School tuition fees and transport fees are maintained on strictly separate ledgers with distinct itemized invoices and digital receipts.",
        },
        {
          q: "Where can parents view school bus route timings?",
          a: "Public route codes, stop lists, and morning/afternoon departure timings are published on the Transport page. Individual student boarding records remain private.",
        },
      ],
    },
  },
  gu: {
    founder: {
      eyebrow: "સ્થાપક · સ્થાપના ૧૯૮૩",
      role: "સ્થાપક, આશિષ વિદ્યાલય, કેશરપુરા.",
      message:
        "સાચું શિક્ષણ અભ્યાસની સાથે મજબૂત ચારિત્ર્યનું ઘડતર કરે છે. જ્યારે વિદ્યાર્થી શિસ્ત, નમ્રતા અને સતત મહેનતથી શીખે છે, ત્યારે તે પોતાના પરિવાર અને સમાજને આગળ લાવવાનો આત્મવિશ્વાસ મેળવે છે.",
      valuesLine: "ઉદ્દેશ્ય સાથે શીખો, આદર સાથે આગળ વધો અને આત્મવિશ્વાસ સાથે નેતૃત્વ કરો.",
      cta: "વધુ વાંચો",
    },
    principal: {
      eyebrow: "આચાર્યનો સંદેશ",
      heading: "આશિષ વિદ્યાલય કેમ પસંદ કરવી?",
      cta: "વધુ જાણો",
    },
    approach: {
      eyebrow: "અમારો અભિગમ",
      heading: "સર્જનાત્મકતા, સહકાર અને આત્મવિશ્વાસ",
      cta: "વધુ જાણો",
    },
    curriculum: {
      eyebrow: "શિક્ષણ",
      heading: "અભ્યાસક્રમ અને સહ-અભ્યાસિક પ્રવૃત્તિઓ",
      body:
        "પ્રાથમિક, માધ્યમિક અને ઉચ્ચતર માધ્યમિક વિભાગોમાં વિદ્યાર્થીઓ મજબૂત શૈક્ષણિક પાયાની સાથે શિસ્ત, રમતગમત અને શાળાકીય પ્રવૃત્તિઓમાં વિકાસ કરે છે.",
      cta: "વધુ જાણો",
      card1Title: "બાળ-વાટિકા અને પ્રાથમિક",
      card1Sub: "(ખાનગી · બાળ-વાટિકા થી ધો. 8)",
      card2Title: "માધ્યમિક અને ઉચ્ચતર માધ્યમિક",
      card2Sub: "(સરકારી / ગ્રાન્ટ-ઇન-એઇડ · ધો. 9 થી 12)",
      sessionLines: ["નવું", "શૈક્ષણિક", "સત્ર", "વર્ષ"],
      cards: [
        { title: "આશિષ બાળ-વાટિકા", sub: "(પૂર્વ-પ્રાથમિક વિભાગ)" },
        { title: "પ્રાથમિક વિભાગ", sub: "(પાયાના ધોરણો)" },
        { title: "માધ્યમિક વિભાગ", sub: "(હાઈસ્કૂલ)" },
        { title: "વિજ્ઞાન પ્રવાહ", sub: "(ધોરણ ૧૧ અને ૧૨)" },
        { title: "આર્ટ્સ અને કોમર્સ", sub: "(ધોરણ ૧૧ અને ૧૨)" },
      ],
    },
    facts: [
      { value: "1983", label: "કેશરપુરામાં સ્થાપના વર્ષ" },
      { value: "GSEB", label: "ગુજરાતી માધ્યમ બોર્ડ" },
      { value: "વિજ્ઞાન", label: "ફિઝિક્સ, કેમિસ્ટ્રી, બાયો અને ગણિત" },
      { value: "આર્ટ્સ/કોમ.", label: "ઉચ્ચતર માધ્યમિક પ્રવાહો" },
    ],
    life: {
      eyebrow: "શાળા જીવન",
      heading: "વિકાસનું ઉત્તમ સ્થળ",
      body:
        "અમારા શિક્ષકો શિક્ષણના દરેક તબક્કે વિદ્યાર્થીઓને માર્ગદર્શન આપે છે. અભ્યાસ, વિજ્ઞાન પ્રયોગશાળા, વાંચન, રમતગમત અને દૈનિક પ્રવૃત્તિઓ માટે સંતુલિત સુવિધાઓ ઉપલબ્ધ છે.",
      cta: "વધુ જાણો",
      cards: [
        { title: "વર્ગખંડો", text: "રોજિંદા અભ્યાસ અને સક્રિય ભાગીદારી માટે ઉજાસમય વર્ગખંડો." },
        { title: "રમતગમત", text: "શારીરિક વિકાસની સાથે એકાગ્રતા, શિસ્ત અને ટીમવર્ક." },
        { title: "વિજ્ઞાન પ્રયોગશાળા", text: "માધ્યમિક અને ઉચ્ચતર માધ્યમિક વિજ્ઞાન માટે પ્રાયોગિક શિક્ષણ." },
        { title: "પુસ્તકાલય અને વાંચન", text: "રોજિંદા વાંચનની ટેવ વિકસાવતું શાંત વાંચનખંડ." },
        { title: "આશિષ બાળ-વાટિકા", text: "નાના વિદ્યાર્થીઓ માટે સુરક્ષિત હિંચકા અને રમતનું મેદાન." },
        { title: "શાળા પરિવહન", text: "કેશરપુરા અને આસપાસના વિસ્તારો માટે સમર્પિત બસ સુવિધા." },
      ],
    },
    infra: {
      eyebrow: "અમારી સુવિધાઓ",
      heading: "ઉત્તમ ભૌતિક સુવિધાઓ",
      body:
        "કેશરપુરામાં સર્વાંગી શિક્ષણ માટે અમારા કેમ્પસમાં ઉજાસમય વર્ગખંડો, વિજ્ઞાન પ્રયોગશાળા, પુસ્તકાલય, રમતનું મેદાન અને બાળ-વાટિકા ઉપલબ્ધ છે.",
      cta: "બધા ફોટા જુઓ",
      titles: {
        "Main Campus Courtyard": "મુખ્ય કેમ્પસ પ્રાંગણ",
        "Library Reading Hall": "પુસ્તકાલય વાંચનખંડ",
        "Science Laboratory": "વિજ્ઞાન પ્રયોગશાળા",
        "Outdoor Sports Ground": "રમતનું મેદાન",
        "Ashish Bal-Vatika": "આશિષ બાળ-વાટિકા",
        "School Bus Fleet": "શાળા બસ સેવા",
        "Sunlit Classrooms": "ઉજાસમય વર્ગખંડો",
      },
    },
    stories: {
      eyebrow: "અપડેટ્સ",
      heading: "કાર્યક્રમો, સમાચાર અને પ્રવૃત્તિઓ",
      body:
        "શાળામાં શિક્ષણ, પ્રવૃત્તિઓ, ઉજવણીઓ અને મહત્વની સૂચનાઓની તાજેતરની વિગતો અહીં જુઓ.",
      cta: "બધું જુઓ",
    },
    dualCta: {
      leftEyebrow: "પ્રવેશ",
      leftHeading: "હવે પ્રવેશ મેળવો!",
      leftBody:
        "આશિષ વિદ્યાલય માટે ઓનલાઈન પ્રવેશ અરજી સબમિટ કરો અને રેફરન્સ કોડ દ્વારા સ્થિતિ જાણો.",
      leftCta: "અરજી શરૂ કરો",
      rightEyebrow: "શાળા ઓફિસ",
      rightHeading: "અમને પૂછો",
      rightBody:
        "પ્રવાહો, બસ રૂટ અથવા કેમ્પસ મુલાકાત અંગે કોઈ પ્રશ્ન છે? અમારી ઓફિસનો સીધો સંપર્ક કરો.",
      rightCta: "પૂછપરછ મોકલો",
    },
    faq: {
      heading: "વારંવાર પૂછાતા પ્રશ્નો",
      cta: "પ્રવેશ પૃષ્ઠ પર જાઓ",
      items: [
        {
          q: "આશિષ વિદ્યાલયમાં પ્રવેશ અરજી કેવી રીતે સબમિટ કરવી?",
          a: "પ્રવેશ પૃષ્ઠ ખોલો, ઓનલાઈન અરજી ફોર્મ ભરો અને સબમિટ કર્યા પછી મળેલો ટ્રેકિંગ કોડ સાચવો. તે કોડથી તમે ગમે ત્યારે અરજીની સ્થિતિ જોઈ શકો છો.",
        },
        {
          q: "કયું માધ્યમ અને ઉચ્ચતર માધ્યમિક પ્રવાહો ઉપલબ્ધ છે?",
          a: "આશિષ વિદ્યાલય GSEB માન્ય ગુજરાતી માધ્યમ શાળા છે, જે પ્રાથમિક, માધ્યમિક અને ઉચ્ચતર માધ્યમિક સ્તરે શિક્ષણ આપે છે. ઉચ્ચતર માધ્યમિકમાં વિજ્ઞાન તેમજ આર્ટ્સ અને કોમર્સ પ્રવાહો ઉપલબ્ધ છે.",
        },
        {
          q: "પ્રવેશ ચકાસણી સમયે કયા દસ્તાવેજો જરૂરી છે?",
          a: "વિદ્યાર્થીનું જન્મ પ્રમાણપત્ર, રહેઠાણનો પુરાવો, અગાઉનું પરિણામપત્રક, સ્કૂલ લીવિંગ સર્ટિફિકેટ (લાગુ પડે તો) અને પાસપોર્ટ સાઈઝના ફોટા સાથે રાખવા.",
        },
        {
          q: "શું શાળા ફી અને બસ ફી અલગ રાખવામાં આવે છે?",
          a: "હા. શાળા ટ્યુશન ફી અને પરિવહન (બસ) ફી બંને અલગ ખાતાવહી અને અલગ ડિજિટલ રસીદ સાથે સંચાલિત થાય છે.",
        },
        {
          q: "બસ રૂટ અને સમય ક્યાંથી જોઈ શકાય?",
          a: "બસ રૂટ કોડ, સ્ટોપ્સ અને સવાર-બપોરનો સમય પરિવહન પૃષ્ઠ પર ઉપલબ્ધ છે. વિદ્યાર્થીની અંગત વિગતો સુરક્ષિત રહે છે.",
        },
      ],
    },
  },
  hi: {
    founder: {
      eyebrow: "संस्थापक · स्थापना 1983",
      role: "संस्थापक, आशिष विद्यालय, केशरपुरा।",
      message:
        "सच्ची शिक्षा पढ़ाई के साथ मज़बूत चरित्र का निर्माण करती है। जब विद्यार्थी अनुशासन, विनम्रता और निरंतर मेहनत से सीखता है, तो वह अपने परिवार और समाज को आगे बढ़ाने का आत्मविश्वास पाता है।",
      valuesLine: "उद्देश्य के साथ सीखें, सम्मान के साथ बढ़ें और आत्मविश्वास के साथ नेतृत्व करें।",
      cta: "और पढ़ें",
    },
    principal: {
      eyebrow: "प्रधानाचार्य का संदेश",
      heading: "आशिष विद्यालय क्यों चुनें?",
      cta: "और जानें",
    },
    approach: {
      eyebrow: "हमारा दृष्टिकोण",
      heading: "सृजनशीलता, सहयोग और आत्मविश्वास",
      cta: "और जानें",
    },
    curriculum: {
      eyebrow: "शिक्षा",
      heading: "पाठ्यक्रम और सह-पाठ्यक्रम",
      body:
        "प्राथमिक, माध्यमिक और उच्चतर माध्यमिक विभागों में विद्यार्थी मज़बूत शैक्षणिक नींव के साथ अनुशासन, खेल और विद्यालय गतिविधियों में आगे बढ़ते हैं।",
      cta: "और जानें",
      card1Title: "बाल-वाटिका और प्राथमिक",
      card1Sub: "(निजी · बाल-वाटिका से कक्षा 8)",
      card2Title: "माध्यमिक और उच्चतर माध्यमिक",
      card2Sub: "(सरकारी / अनुदानित · कक्षा 9 से 12)",
      sessionLines: ["नया", "शैक्षणिक", "सत्र", "वर्ष"],
      cards: [
        { title: "आशिष बाल-वाटिका", sub: "(पूर्व-प्राथमिक विभाग)" },
        { title: "प्राथमिक विभाग", sub: "(आधारभूत कक्षाएँ)" },
        { title: "माध्यमिक विभाग", sub: "(हाई स्कूल)" },
        { title: "विज्ञान संकाय", sub: "(कक्षा 11 व 12)" },
        { title: "कला और वाणिज्य", sub: "(कक्षा 11 व 12)" },
      ],
    },
    facts: [
      { value: "1983", label: "केशरपुरा में स्थापना वर्ष" },
      { value: "GSEB", label: "गुजराती माध्यम बोर्ड" },
      { value: "विज्ञान", label: "भौतिकी, रसायन, जीव व गणित" },
      { value: "कला/वाणिज्य", label: "उच्चतर माध्यमिक संकाय" },
    ],
    life: {
      eyebrow: "विद्यालय जीवन",
      heading: "आगे बढ़ने की जगह",
      body:
        "हमारे शिक्षक शिक्षा के हर चरण में विद्यार्थियों का मार्गदर्शन करते हैं। पढ़ाई, विज्ञान प्रयोगशाला, पुस्तकालय, खेल और दैनिक गतिविधियों के लिए संतुलित व्यवस्था उपलब्ध है।",
      cta: "और जानें",
      cards: [
        { title: "कक्षाएँ", text: "दैनिक अध्ययन और सक्रिय भागीदारी के लिए उज्ज्वल कक्षाएँ।" },
        { title: "खेलकूद", text: "शारीरिक विकास के साथ एकाग्रता, अनुशासन और टीमवर्क।" },
        { title: "विज्ञान प्रयोगशाला", text: "माध्यमिक व उच्चतर माध्यमिक विज्ञान के लिए प्रायोगिक सीख।" },
        { title: "पुस्तकालय और पठन", text: "नियमित पढ़ने की आदत के लिए शांत अध्ययन कक्ष।" },
        { title: "आशिष बाल-वाटिका", text: "छोटे विद्यार्थियों के लिए सुरक्षित झूले और खेल परिसर।" },
        { title: "स्कूल परिवहन", text: "केशरपुरा और आसपास के क्षेत्रों के लिए समर्पित बस सुविधा।" },
      ],
    },
    infra: {
      eyebrow: "हमारी सुविधाएँ",
      heading: "उत्कृष्ट बुनियादी ढाँचा",
      body:
        "केशरपुरा में समग्र शिक्षा के लिए हमारे परिसर में उज्ज्वल कक्षाएँ, विज्ञान प्रयोगशाला, पुस्तकालय, खेल का मैदान और बाल-वाटिका उपलब्ध हैं।",
      cta: "सभी फ़ोटो देखें",
      titles: {
        "Main Campus Courtyard": "मुख्य परिसर प्रांगण",
        "Library Reading Hall": "पुस्तकालय अध्ययन कक्ष",
        "Science Laboratory": "विज्ञान प्रयोगशाला",
        "Outdoor Sports Ground": "खेल का मैदान",
        "Ashish Bal-Vatika": "आशिष बाल-वाटिका",
        "School Bus Fleet": "स्कूल बस सेवा",
        "Sunlit Classrooms": "उज्ज्वल कक्षाएँ",
      },
    },
    stories: {
      eyebrow: "समाचार",
      heading: "कार्यक्रम, समाचार और गतिविधियाँ",
      body:
        "परिसर में होने वाली पढ़ाई, गतिविधियों, उत्सवों और महत्वपूर्ण सूचनाओं की ताज़ा जानकारी यहाँ देखें।",
      cta: "सभी देखें",
    },
    dualCta: {
      leftEyebrow: "प्रवेश",
      leftHeading: "अभी प्रवेश लें!",
      leftBody:
        "आशिष विद्यालय के लिए ऑनलाइन प्रवेश आवेदन जमा करें और ट्रैकिंग कोड से स्थिति देखें।",
      leftCta: "आवेदन शुरू करें",
      rightEyebrow: "स्कूल कार्यालय",
      rightHeading: "हमसे पूछें",
      rightBody:
        "संकाय, बस रूट या परिसर भ्रमण के बारे में प्रश्न हों तो सीधे हमारे कार्यालय से संपर्क करें।",
      rightCta: "संदेश भेजें",
    },
    faq: {
      heading: "अक्सर पूछे जाने वाले प्रश्न",
      cta: "प्रवेश पृष्ठ पर जाएँ",
      items: [
        {
          q: "आशिष विद्यालय में प्रवेश आवेदन कैसे जमा करें?",
          a: "प्रवेश पृष्ठ खोलें, ऑनलाइन आवेदन फ़ॉर्म भरें और सबमिट करने के बाद मिला ट्रैकिंग कोड सुरक्षित रखें। उसी कोड से आप कभी भी स्थिति देख सकते हैं।",
        },
        {
          q: "कौन-सा माध्यम और उच्चतर माध्यमिक संकाय उपलब्ध हैं?",
          a: "आशिष विद्यालय GSEB से संबद्ध गुजराती माध्यम विद्यालय है, जो प्राथमिक, माध्यमिक और उच्चतर माध्यमिक स्तर पर शिक्षा प्रदान करता है। उच्चतर माध्यमिक में विज्ञान तथा कला व वाणिज्य संकाय उपलब्ध हैं।",
        },
        {
          q: "प्रवेश सत्यापन के समय कौन-से दस्तावेज़ चाहिए?",
          a: "विद्यार्थी का जन्म प्रमाणपत्र, निवास प्रमाण, पिछली अंकतालिका, ट्रांसफ़र सर्टिफ़िकेट (यदि लागू हो) और पासपोर्ट आकार की फ़ोटो साथ लाएँ।",
        },
        {
          q: "क्या स्कूल शुल्क और बस शुल्क अलग रखे जाते हैं?",
          a: "हाँ। स्कूल ट्यूशन शुल्क और परिवहन शुल्क दोनों अलग-अलग खातों और अलग डिजिटल रसीदों के साथ प्रबंधित किए जाते हैं।",
        },
        {
          q: "बस रूट और समय कहाँ देख सकते हैं?",
          a: "सार्वजनिक बस रूट कोड, स्टॉप और सुबह-दोपहर का समय परिवहन पृष्ठ पर उपलब्ध है। विद्यार्थियों का निजी विवरण सुरक्षित रहता है।",
        },
      ],
    },
  },
};
