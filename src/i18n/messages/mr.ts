import type { Messages } from '../types';

const messages: Messages = {
  seo: {
    defaultDescription:
      'आयुष गुप्ता — systems, infra, software आणि hardware वर काम करतो. ब्लॉग्स आणि प्रोजेक्ट्स.',
    blogTitle: 'ब्लॉग.',
    blogDescription: 'मला जे इंटरेस्टिंग वाटतं त्यावर मी कधीकधी लिहितो.',
    projectsTitle: 'प्रोजेक्ट्स.',
    projectsDescription:
      'इथे तुम्हाला मी आतापर्यंत काम केलेले सगळे प्रोजेक्ट्स मिळतील.',
    signinTitle: 'साइन इन.',
    notFoundTitle: '404.',
    errorTitle: '500.',
  },
  nav: {
    back: 'मागे.',
    projects: '/projects',
    blog: '/blog',
    taxId: 'Tax ID',
    language: 'भाषा.',
    switchLanguage: 'भाषा बदला.',
  },
  theme: {
    dark: 'डार्क.',
    light: 'लाईट.',
    switchToLight: 'लाईट मोडवर जा.',
    switchToDark: 'डार्क मोडवर जा.',
    toggle: 'थीम बदला.',
  },
  auth: {
    signIn: 'साइन इन.',
    signOut: 'साइन आउट.',
    signInSuccessTitle: 'यशस्वी',
    signInSuccessDesc: 'तुम्ही {provider} ने साइन इन केलंय',
    signOutSuccessTitle: 'यशस्वी',
    signOutSuccessDesc: 'तुम्ही यशस्वीरित्या साइन आउट झालात.',
    signinHeading: 'साइन इन.',
    signInWith: '{provider} ने साइन इन करा.',
  },
  home: {
    bio: 'हाय, मी आयुष. मी systems, infra, software आणि hardware वर काम करतो — आणि उरलेल्या वेळेत ओव्हरथिंकिंग करतो. मला मांजरी, कोड, गणित, तत्त्वज्ञान आणि youtube वरचे exurb1a चे व्हिडिओ आवडतात. इथे तुम्हाला माझे ब्लॉग्स आणि प्रोजेक्ट्स मिळतील. 🖤',
    ageTooltip: 'हे कधीच थांबत नाही.',
    copyGpgTooltip: 'gpg import कमांड कॉपी करा.',
    gpgCopiedTitle: 'कॉपी झालं.',
    gpgFallbackTitle: 'gpg की.',
    social: {
      email: 'ईमेल',
      github: 'github',
      x: 'x',
      meeting: 'मीटिंग ठरवा',
      linkedin: 'linkedin',
    },
  },
  blog: {
    searchPlaceholder: 'शोधा',
    noResultsTitle: 'काहीच सापडलं नाही',
    noResultsSubtitle: 'दुसरा शब्द टाकून शोधा',
    minRead: '{minutes} मिनिटांचं वाचन',
    views: 'व्ह्यूज',
    commentsHeading: 'कमेंट्स.',
    sortOldest: 'सगळ्यात जुन्या कमेंट्स आधी दाखवा.',
    sortNewest: 'सगळ्यात नवीन कमेंट्स आधी दाखवा.',
    signInLink: 'साइन इन करा',
    toComment: 'कमेंट करण्यासाठी.',
    commentPlaceholder: 'कमेंट लिहा...चांगलं बोला :3',
    commentButton: 'कमेंट.',
    postCommentTooltip: 'कमेंट पोस्ट करा.',
    replyPlaceholder: 'रिप्लाय लिहा...',
    editPlaceholder: 'कमेंट लिहा...',
    post: 'पोस्ट.',
    postReplyTooltip: 'रिप्लाय पोस्ट करा.',
    reply: 'रिप्लाय.',
    replyTooltip: 'रिप्लाय करा.',
    cancel: 'रद्द करा.',
    cancelReplyTooltip: 'रिप्लाय रद्द करा.',
    cancelEditTooltip: 'एडिट रद्द करा.',
    save: 'सेव्ह करा.',
    saveCommentTooltip: 'कमेंट सेव्ह करा.',
    saveReplyTooltip: 'रिप्लाय सेव्ह करा.',
    edit: 'एडिट.',
    editCommentTooltip: 'कमेंट एडिट करा.',
    editReplyTooltip: 'रिप्लाय एडिट करा.',
    delete: 'डिलीट.',
    deleteCommentTooltip: 'कमेंट डिलीट करा.',
    deleteReplyTooltip: 'रिप्लाय डिलीट करा.',
    toastSuccess: 'यशस्वी',
    toastError: 'त्रुटी',
    commentCreated: 'कमेंट यशस्वीरित्या पोस्ट झाली.',
    commentUpdated: 'कमेंट यशस्वीरित्या अपडेट झाली.',
    commentDeleted: 'कमेंट यशस्वीरित्या डिलीट झाली.',
    replyPosted: 'रिप्लाय यशस्वीरित्या पोस्ट झाला.',
    replyUpdated: 'रिप्लाय यशस्वीरित्या अपडेट झाला.',
    replyDeleted: 'रिप्लाय यशस्वीरित्या डिलीट झाला.',
  },
  projects: {
    source: 'सोर्स कोड',
    visit: 'पहा',
    descriptions: {
      aThing:
        'A thing हा माझा पहिला T3 प्रोजेक्ट होता. असा प्लॅटफॉर्म बनवावा असं मला वाटलं जिथे कोणीही आपले विचार आणि कल्पना निनावीपणे जगासमोर मांडू शकेल. या प्रोजेक्टमध्ये मी जे साध्य केलं ते मला खरंच खूप आवडलं आणि सुरुवात करतानाच्या टेक स्टॅकची मला अधिक चांगली समज मिळाली.',
      dimensionalRift:
        "2022 च्या उन्हाळ्यात मला threejs वापरून बघायचं होतं, कारण त्यावर बनवलेले काही खूप सुंदर प्रोजेक्ट्स मी पाहिले होते. मग डोक्यात आलं, 'आपला पोर्टफोलिओ threejs मध्ये बनवला तर?'. GLSL सोबत काम करावं लागलं तो भाग सोडला तर बाकी सगळं खूप मजेदार होतं. GLSL मात्र एकदम भयानक अनुभव होता. त्यापासून लांबच राहा असं मी सुचवेन.",
      wethics:
        'Wethics हे एक साधं हवामान दाखवणारं अ‍ॅप आहे. हे माझं पहिलं वेब अ‍ॅप होतं. यातून मला APIs बद्दल आणि वेबसाईटवर बेसिक डेटा दाखवण्यासाठी ते कसे वापरायचे ते शिकायला मिळालं.',
      isitayushDev:
        'या महिन्यात मी इंटरनेटवर असा एक कोपरा बनवायचा प्रयत्न केला ज्याला मी स्वतःचा म्हणू शकेन. इथे मी माझे प्रोजेक्ट्स दाखवेन, ब्लॉग्स लिहीन आणि कल्पना शेअर करेन. या प्रोजेक्टवर काम करताना मला खूप मजा आली आणि दोन आठवड्यांत सगळे तुकडे एकत्र जोडू शकलो याचा मला अभिमान आहे.',
      gameOfLife:
        'एखाद्या सिस्टीममधलं स्वतःहून तयार होणारं (emergent) वर्तन पाहण्यात काहीतरी वेगळीच मजा असते. त्यात थोडी गणिताची जादू असते, पण शेवटी ते सगळं काही खूप सोप्या नियमांवर आधारित असतं. हा प्रोजेक्ट p5.js वापरून John Conway चा Game of Life बनवण्याचा एक प्रयत्न होता आणि मला तो बनवताना प्रत्येक क्षण आवडला.',
      fa: 'मी 3 दिवसांत पूर्णपणे rust मध्ये एक terminal-आधारित पासवर्ड मॅनेजर लिहिला. आतील स्टोअर्स एन्क्रिप्ट आणि डिक्रिप्ट करण्यासाठी तो gpg वापरतो. मला rust खूप आवडायला लागलं आहे आणि पुढेही मी त्यात बऱ्याच गोष्टी बनवेन.',
      ginti:
        "वेगवेगळ्या संख्या प्रणाली (number systems) एका नंबर लॉकच्या उदाहरणाने दाखवण्यासाठी मी 'ginti.' लिहिलं. मुळात ते एक साधं मोजायचं अ‍ॅप आहे, पण त्याला एक व्हिज्युअल फील आहे. 'ginti.' मध्ये binary (base 2), octal (base 8), decimal (base 10) आणि hexadecimal (base 16) चालतं. मला यावर काम करताना खूप मजा आली आणि ते लिहायला मला जवळपास 16 तास लागले.",
    },
  },
  errors: {
    notFoundHeading: '404 : काहीतरी गडबड झाली.',
    notFoundBody:
      'तुम्ही शोधत असलेली गोष्ट सापडली नाही. कृपया पुन्हा प्रयत्न करा.',
    serverErrorHeading: '500 : काहीतरी गडबड झाली.',
    serverErrorBody:
      'रिक्वेस्ट प्रोसेस करताना काहीतरी चूक झाली. कृपया पुन्हा प्रयत्न करा.',
    goHome: 'होमवर जा.',
  },
};

export default messages;
