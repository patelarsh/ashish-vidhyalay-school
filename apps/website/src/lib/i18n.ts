import type { Locale } from "@school-os/shared-types";

export interface SiteStrings {
  nav: {
    home: string;
    about: string;
    academics: string;
    faculty: string;
    campus: string;
    notices: string;
    transport: string;
    contact: string;
    admissions: string;
    menu: string;
    close: string;
  };
  hero: {
    primaryCta: string;
    secondaryCta: string;
    officeLabel: string;
    academicYearLabel: string;
    boardLabel: string;
  };
  sections: {
    noticesTitle: string;
    noticesAll: string;
    eventsTitle: string;
    eventsAll: string;
    academicsTitle: string;
    academicsIntro: string;
    leadershipTitle: string;
    transportTitle: string;
    transportIntro: string;
    transportCta: string;
    contactTitle: string;
    contactCta: string;
  };
  admissions: {
    pageTitle: string;
    pageSubtitle: string;
    closedBanner: string;
    submitButton: string;
    checkStatusTitle: string;
    checkButton: string;
  };
  footer: {
    quickLinks: string;
    officeHours: string;
    adminNote: string;
  };
}

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "EN",
  gu: "ગુજ",
  hi: "हिं",
};

export const SITE_STRINGS: Record<Locale, SiteStrings> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      academics: "Academics",
      faculty: "Faculty",
      campus: "Campus",
      notices: "Notices",
      transport: "Transport",
      contact: "Contact",
      admissions: "Apply for Admission",
      menu: "Menu",
      close: "Close",
    },
    hero: {
      primaryCta: "Submit Admission Inquiry",
      secondaryCta: "View Latest Notices",
      officeLabel: "Office Hours",
      academicYearLabel: "Academic Session",
      boardLabel: "Affiliation",
    },
    sections: {
      noticesTitle: "Notice Board",
      noticesAll: "View all notices",
      eventsTitle: "Upcoming Events",
      eventsAll: "View full calendar",
      academicsTitle: "Academic Wings",
      academicsIntro: "Structured learning stages from early foundation through senior secondary preparation.",
      leadershipTitle: "From the Principal's Desk",
      transportTitle: "School Transport Routes",
      transportIntro: "Public overview of active route codes and stops. Student-specific boarding details remain private inside the Family App.",
      transportCta: "View all bus routes",
      contactTitle: "Visit or Contact the School Office",
      contactCta: "Send an inquiry",
    },
    admissions: {
      pageTitle: "Admissions",
      pageSubtitle: "Submit an online inquiry for your child and track application status with your reference code.",
      closedBanner: "Online admissions are currently closed. You may still contact the school office for upcoming dates.",
      submitButton: "Submit Application",
      checkStatusTitle: "Check Application Status",
      checkButton: "Check Status",
    },
    footer: {
      quickLinks: "School Links",
      officeHours: "School Office",
      adminNote: "Content on this site is managed directly through the School Admin Panel.",
    },
  },
  gu: {
    nav: {
      home: "મુખ્ય પૃષ્ઠ",
      about: "અમારા વિશે",
      academics: "શિક્ષણ",
      faculty: "શિક્ષકો",
      campus: "કેમ્પસ",
      notices: "સૂચનાઓ",
      transport: "પરિવહન",
      contact: "સંપર્ક",
      admissions: "પ્રવેશ અરજી",
      menu: "મેનુ",
      close: "બંધ કરો",
    },
    hero: {
      primaryCta: "પ્રવેશ માટે અરજી કરો",
      secondaryCta: "તાજેતરની સૂચનાઓ",
      officeLabel: "ઓફિસ સમય",
      academicYearLabel: "શૈક્ષણિક સત્ર",
      boardLabel: "બોર્ડ માન્યતા",
    },
    sections: {
      noticesTitle: "સૂચના બોર્ડ",
      noticesAll: "બધી સૂચનાઓ જુઓ",
      eventsTitle: "આગામી કાર્યક્રમો",
      eventsAll: "સંપૂર્ણ કેલેન્ડર જુઓ",
      academicsTitle: "શૈક્ષણિક વિભાગો",
      academicsIntro: "પૂર્વ-પ્રાથમિક થી ઉચ્ચતર માધ્યમિક સુધીના વ્યવસ્થિત અભ્યાસના તબક્કાઓ.",
      leadershipTitle: "આચાર્યનો સંદેશ",
      transportTitle: "શાળા પરિવહન રૂટ્સ",
      transportIntro: "સક્રિય બસ રૂટ કોડ અને સ્ટોપ્સની જાહેર માહિતી. વિદ્યાર્થીની અંગત વિગતો ફક્ત ફેમિલી એપમાં સુરક્ષિત રહે છે.",
      transportCta: "બધા બસ રૂટ જુઓ",
      contactTitle: "શાળા ઓફિસનો સંપર્ક કરો",
      contactCta: "પૂછપરછ મોકલો",
    },
    admissions: {
      pageTitle: "પ્રવેશ પ્રક્રિયા",
      pageSubtitle: "તમારા બાળક માટે ઓનલાઈન પ્રવેશ અરજી સબમિટ કરો અને ટ્રેકિંગ કોડ દ્વારા સ્થિતિ જાણો.",
      closedBanner: "ઓનલાઈન પ્રવેશ હાલમાં બંધ છે. આગામી તારીખો માટે શાળા ઓફિસનો સંપર્ક કરો.",
      submitButton: "અરજી સબમિટ કરો",
      checkStatusTitle: "અરજીની સ્થિતિ તપાસો",
      checkButton: "સ્થિતિ જુઓ",
    },
    footer: {
      quickLinks: "શાળા લિંક્સ",
      officeHours: "શાળા ઓફિસ",
      adminNote: "આ વેબસાઇટની માહિતી શાળા એડમિન પેનલ દ્વારા સીધી સંચાલિત થાય છે.",
    },
  },
  hi: {
    nav: {
      home: "मुख्य पृष्ठ",
      about: "हमारे बारे में",
      academics: "शिक्षा",
      faculty: "शिक्षक",
      campus: "परिसर",
      notices: "सूचनाएँ",
      transport: "परिवहन",
      contact: "संपर्क",
      admissions: "प्रवेश आवेदन",
      menu: "मेनू",
      close: "बंद करें",
    },
    hero: {
      primaryCta: "प्रवेश के लिए आवेदन करें",
      secondaryCta: "ताज़ा सूचनाएँ देखें",
      officeLabel: "कार्यालय समय",
      academicYearLabel: "शैक्षणिक सत्र",
      boardLabel: "बोर्ड मान्यता",
    },
    sections: {
      noticesTitle: "सूचना पट्ट",
      noticesAll: "सभी सूचनाएँ देखें",
      eventsTitle: "आगामी कार्यक्रम",
      eventsAll: "पूरा कैलेंडर देखें",
      academicsTitle: "शैक्षणिक विभाग",
      academicsIntro: "पूर्व-प्राथमिक से उच्चतर माध्यमिक तक व्यवस्थित शिक्षा के चरण।",
      leadershipTitle: "प्रधानाचार्य का संदेश",
      transportTitle: "स्कूल परिवहन रूट",
      transportIntro: "सक्रिय बस रूट कोड और स्टॉप की सार्वजनिक जानकारी। छात्रों की निजी जानकारी केवल फैमिली ऐप में सुरक्षित रहती है।",
      transportCta: "सभी बस रूट देखें",
      contactTitle: "स्कूल कार्यालय से संपर्क करें",
      contactCta: "संदेश भेजें",
    },
    admissions: {
      pageTitle: "प्रवेश प्रक्रिया",
      pageSubtitle: "अपने बच्चे के लिए ऑनलाइन प्रवेश आवेदन जमा करें और ट्रैकिंग कोड से स्थिति देखें।",
      closedBanner: "ऑनलाइन प्रवेश अभी बंद हैं। आगामी तिथियों के लिए स्कूल कार्यालय से संपर्क करें।",
      submitButton: "आवेदन जमा करें",
      checkStatusTitle: "आवेदन की स्थिति जाँचें",
      checkButton: "स्थिति देखें",
    },
    footer: {
      quickLinks: "स्कूल लिंक",
      officeHours: "स्कूल कार्यालय",
      adminNote: "इस वेबसाइट की सामग्री सीधे स्कूल एडमिन पैनल से प्रबंधित होती है।",
    },
  },
};
