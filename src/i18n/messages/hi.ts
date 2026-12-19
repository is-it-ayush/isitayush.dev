import type { Messages } from '../types';

const messages: Messages = {
  seo: {
    defaultDescription:
      'आयुष गुप्ता — systems, infra, software और hardware पर काम करता हूँ. ब्लॉग और प्रोजेक्ट्स.',
    blogTitle: 'ब्लॉग.',
    blogDescription:
      'मुझे जो चीज़ें दिलचस्प लगती हैं, उन पर कभी-कभी लिखता हूँ.',
    projectsTitle: 'प्रोजेक्ट्स.',
    projectsDescription: 'यहाँ मेरे अब तक बनाए सारे प्रोजेक्ट्स मिल जाएँगे.',
    signinTitle: 'साइन इन.',
    notFoundTitle: '404.',
    errorTitle: '500.',
  },
  nav: {
    back: 'वापस.',
    projects: '/projects',
    blog: '/blog',
    taxId: 'Tax ID',
    language: 'भाषा.',
    switchLanguage: 'भाषा बदलें.',
  },
  theme: {
    dark: 'डार्क.',
    light: 'लाइट.',
    switchToLight: 'लाइट मोड पर जाएँ.',
    switchToDark: 'डार्क मोड पर जाएँ.',
    toggle: 'थीम बदलें.',
  },
  auth: {
    signIn: 'साइन इन.',
    signOut: 'साइन आउट.',
    signInSuccessTitle: 'हो गया',
    signInSuccessDesc: 'आप {provider} से साइन इन हो चुके हैं',
    signOutSuccessTitle: 'हो गया',
    signOutSuccessDesc: 'आप सफलतापूर्वक साइन आउट हो चुके हैं.',
    signinHeading: 'साइन इन.',
    signInWith: '{provider} से साइन इन करें.',
  },
  home: {
    bio: 'हाय, मैं आयुष हूँ. मैं systems, infra, software और hardware पर काम करता हूँ — और बाकी टाइम ज़्यादा सोचता हूँ. मुझे बिल्लियाँ, code, maths, philosophy और youtube पर exurb1a के वीडियो पसंद हैं. यहाँ मेरे ब्लॉग और प्रोजेक्ट्स मिल जाएँगे. 🖤',
    ageTooltip: 'ये कभी रुकता नहीं.',
    copyGpgTooltip: 'gpg import कमांड कॉपी करें.',
    gpgCopiedTitle: 'कॉपी हो गया.',
    gpgFallbackTitle: 'gpg key.',
    social: {
      email: 'ईमेल',
      github: 'github',
      x: 'x',
      meeting: 'मीटिंग शेड्यूल करें',
      linkedin: 'linkedin',
    },
  },
  blog: {
    searchPlaceholder: 'खोजें',
    noResultsTitle: 'कुछ नहीं मिला',
    noResultsSubtitle: 'कुछ और लिखकर खोज कर देखो',
    minRead: '{minutes} मिनट का लेख',
    views: 'व्यूज़',
    commentsHeading: 'कमेंट्स.',
    sortOldest: 'पुराने कमेंट्स पहले दिखाएँ.',
    sortNewest: 'नए कमेंट्स पहले दिखाएँ.',
    signInLink: 'साइन इन',
    toComment: 'करें कमेंट करने के लिए.',
    commentPlaceholder: 'कमेंट लिखो...अच्छे से बात करना :3',
    commentButton: 'कमेंट.',
    postCommentTooltip: 'कमेंट पोस्ट करें.',
    replyPlaceholder: 'जवाब लिखो...',
    editPlaceholder: 'कमेंट लिखो...',
    post: 'पोस्ट.',
    postReplyTooltip: 'जवाब पोस्ट करें.',
    reply: 'जवाब.',
    replyTooltip: 'जवाब दें.',
    cancel: 'रद्द करें.',
    cancelReplyTooltip: 'जवाब रद्द करें.',
    cancelEditTooltip: 'एडिट रद्द करें.',
    save: 'सेव करें.',
    saveCommentTooltip: 'कमेंट सेव करें.',
    saveReplyTooltip: 'जवाब का बदलाव सेव करें.',
    edit: 'एडिट.',
    editCommentTooltip: 'कमेंट एडिट करें.',
    editReplyTooltip: 'जवाब एडिट करें.',
    delete: 'हटाएँ.',
    deleteCommentTooltip: 'कमेंट हटाएँ.',
    deleteReplyTooltip: 'जवाब हटाएँ.',
    toastSuccess: 'हो गया',
    toastError: 'गड़बड़ हो गई',
    commentCreated: 'कमेंट पोस्ट हो गया.',
    commentUpdated: 'कमेंट अपडेट हो गया.',
    commentDeleted: 'कमेंट हट गया.',
    replyPosted: 'जवाब पोस्ट हो गया.',
    replyUpdated: 'जवाब अपडेट हो गया.',
    replyDeleted: 'जवाब हट गया.',
  },
  projects: {
    source: 'सोर्स',
    visit: 'देखें',
    descriptions: {
      aThing:
        'A thing मेरा पहला T3 प्रोजेक्ट था. मुझे ऐसा प्लेटफ़ॉर्म बनाने का मन था जहाँ कोई भी बिना नाम बताए अपने विचार और आइडिया दुनिया के साथ शेयर कर सके. इस प्रोजेक्ट से मुझे बहुत कुछ सीखने को मिला और शुरुआत में ही पूरे stack की अच्छी समझ बन गई.',
      dimensionalRift:
        "2022 की गर्मियों में मैं threejs ट्राई करना चाहता था क्योंकि मैंने इससे बने कुछ बहुत ही कमाल के प्रोजेक्ट्स देखे थे. तभी खयाल आया, 'क्यों न अपना पोर्टफोलियो three में बनाऊँ?'. पूरा एक्सपीरियंस बहुत मज़ेदार था, बस GLSL वाला हिस्सा छोड़कर. वो एकदम बुरा सपना था. मेरी सलाह है उससे दूर ही रहो.",
      wethics:
        'Wethics बस एक आम मौसम वाला ऐप है. ये मेरा पहला वेब ऐप था. इसी से मैंने APIs के बारे में सीखा और समझा कि उनसे बेसिक डेटा लाकर वेबसाइट पर कैसे दिखाया जाता है.',
      isitayushDev:
        'इस महीने मैंने इंटरनेट पर एक छोटा-सा कोना बनाने की कोशिश की जिसे अपना कह सकूँ. यहाँ मैं अपने प्रोजेक्ट्स दिखाऊँगा, ब्लॉग लिखूँगा और आइडिया शेयर करूँगा. इसे बनाने में बड़ा मज़ा आया और मुझे खुशी है कि दो हफ़्ते में सब कुछ जोड़कर खड़ा कर पाया.',
      gameOfLife:
        "किसी सिस्टम में अपने आप उभरने वाले व्यवहार (emergent behaviour) को देखना अलग ही एहसास है. इसमें थोड़ा गणित का जादू लगता है, लेकिन असल में सब कुछ कुछ बहुत ही आसान नियमों पर टिका होता है. ये प्रोजेक्ट p5.js के साथ John Conway's Game of Life बनाने की कोशिश थी और मुझे हर पल मज़ा आया.",
      fa: 'मैंने सिर्फ़ 3 दिन में पूरा terminal बेस्ड पासवर्ड मैनेजर rust में लिखा. ये अंदर के stores को एन्क्रिप्ट और डिक्रिप्ट करने के लिए gpg का इस्तेमाल करता है. मुझे rust वाकई बहुत पसंद आ रही है और आगे भी इससे काफी चीज़ें बनाऊँगा.',
      ginti:
        "मैंने 'ginti.' बनाया था ताकि अलग-अलग नंबर सिस्टम को एक नंबर लॉक की तरह विज़ुअल रूप में समझा जा सके. असल में ये एक गिनती गिनने वाला ऐप है, पर देखने में बड़ा साफ़ समझ आता है. 'ginti.' binary (base 2), octal (base 8), decimal (base 10) और hexadecimal (base 16) सपोर्ट करता है. इसे बनाने में मज़ा आया और करीब 16 घंटे लगे.",
    },
  },
  errors: {
    notFoundHeading: '404 : कुछ गड़बड़ हो गई.',
    notFoundBody: 'आप जो खोज रहे थे वो नहीं मिला. एक बार फिर से कोशिश करेंगे?',
    serverErrorHeading: '500 : कुछ गड़बड़ हो गई.',
    serverErrorBody:
      'रिक्वेस्ट प्रोसेस करते वक्त कुछ दिक्कत आ गई. एक बार फिर से कोशिश करेंगे?',
    goHome: 'होम पर जाएँ.',
  },
};

export default messages;
