import type { Messages } from '../types';

const messages: Messages = {
  seo: {
    defaultDescription:
      'ਆਯੁਸ਼ ਗੁਪਤਾ — systems, infra, software ਤੇ hardware ’ਤੇ ਕੰਮ ਕਰਦਾ ਹਾਂ। ਬਲੌਗ ਅਤੇ ਪ੍ਰੋਜੈਕਟਸ।',
    blogTitle: 'ਬਲੌਗ.',
    blogDescription:
      'ਜੋ ਚੀਜ਼ਾਂ ਮੈਨੂੰ ਦਿਲਚਸਪ ਲੱਗਦੀਆਂ ਹਨ, ਕਦੇ-ਕਦੇ ਉਹਨਾਂ ਬਾਰੇ ਲਿਖਦਾ ਹਾਂ।',
    projectsTitle: 'ਪ੍ਰੋਜੈਕਟਸ.',
    projectsDescription:
      'ਇੱਥੇ ਤੁਹਾਨੂੰ ਉਹ ਸਾਰੇ ਪ੍ਰੋਜੈਕਟਸ ਮਿਲਣਗੇ ਜਿਨ੍ਹਾਂ ’ਤੇ ਮੈਂ ਕੰਮ ਕੀਤਾ ਹੈ।',
    signinTitle: 'ਸਾਈਨ ਇਨ.',
    notFoundTitle: '404.',
    errorTitle: '500.',
  },
  nav: {
    back: 'ਪਿੱਛੇ.',
    projects: '/projects',
    blog: '/blog',
    taxId: 'ਟੈਕਸ ਆਈਡੀ',
    language: 'ਭਾਸ਼ਾ.',
    switchLanguage: 'ਭਾਸ਼ਾ ਬਦਲੋ.',
  },
  theme: {
    dark: 'ਡਾਰਕ.',
    light: 'ਲਾਈਟ.',
    switchToLight: 'ਲਾਈਟ ਮੋਡ ’ਤੇ ਜਾਓ.',
    switchToDark: 'ਡਾਰਕ ਮੋਡ ’ਤੇ ਜਾਓ.',
    toggle: 'ਥੀਮ ਬਦਲੋ.',
  },
  auth: {
    signIn: 'ਸਾਈਨ ਇਨ.',
    signOut: 'ਸਾਈਨ ਆਊਟ.',
    signInSuccessTitle: 'ਹੋ ਗਿਆ',
    signInSuccessDesc: 'ਤੁਸੀਂ {provider} ਨਾਲ ਸਾਈਨ ਇਨ ਕਰ ਲਿਆ ਹੈ',
    signOutSuccessTitle: 'ਹੋ ਗਿਆ',
    signOutSuccessDesc: 'ਤੁਸੀਂ ਸਫਲਤਾਪੂਰਵਕ ਸਾਈਨ ਆਊਟ ਹੋ ਗਏ ਹੋ।',
    signinHeading: 'ਸਾਈਨ ਇਨ.',
    signInWith: '{provider} ਨਾਲ ਸਾਈਨ ਇਨ ਕਰੋ.',
  },
  home: {
    bio: 'ਹੈਲੋ, ਮੈਂ ਆਯੁਸ਼ ਹਾਂ। ਮੈਂ systems, infra, software ਤੇ hardware ’ਤੇ ਕੰਮ ਕਰਦਾ ਹਾਂ — ਤੇ ਬਾਕੀ ਵੇਲੇ ਲੋੜੋਂ ਵੱਧ ਸੋਚਦਾ ਰਹਿੰਦਾ ਹਾਂ। ਮੈਨੂੰ ਬਿੱਲੀਆਂ, code, maths, philosophy ਤੇ ਯੂਟਿਊਬ ’ਤੇ exurb1a ਦੀਆਂ ਵੀਡੀਓਜ਼ ਪਸੰਦ ਹਨ। ਇੱਥੇ ਤੁਹਾਨੂੰ ਮੇਰੇ ਬਲੌਗ ਤੇ ਪ੍ਰੋਜੈਕਟਸ ਮਿਲਣਗੇ। 🖤',
    ageTooltip: 'ਇਹ ਕਦੇ ਨਹੀਂ ਰੁਕਦਾ।',
    copyGpgTooltip: 'gpg import ਕਮਾਂਡ ਕਾਪੀ ਕਰੋ।',
    gpgCopiedTitle: 'ਕਾਪੀ ਹੋ ਗਿਆ.',
    gpgFallbackTitle: 'gpg ਕੀ.',
    social: {
      email: 'ਈਮੇਲ',
      github: 'github',
      x: 'x',
      meeting: 'ਮੀਟਿੰਗ ਤੈਅ ਕਰੋ',
      linkedin: 'linkedin',
    },
  },
  blog: {
    searchPlaceholder: 'ਖੋਜੋ',
    noResultsTitle: 'ਕੋਈ ਨਤੀਜਾ ਨਹੀਂ ਮਿਲਿਆ',
    noResultsSubtitle: 'ਕੋਈ ਹੋਰ ਸ਼ਬਦ ਖੋਜ ਕੇ ਵੇਖੋ',
    minRead: '{minutes} ਮਿੰਟ ਦਾ ਪੜ੍ਹਨ ਵਾਲਾ',
    views: 'ਵਾਰ ਵੇਖਿਆ',
    commentsHeading: 'ਕਮੈਂਟ.',
    sortOldest: 'ਪੁਰਾਣੇ ਕਮੈਂਟ ਪਹਿਲਾਂ ਵਿਖਾਓ।',
    sortNewest: 'ਨਵੇਂ ਕਮੈਂਟ ਪਹਿਲਾਂ ਵਿਖਾਓ।',
    signInLink: 'ਸਾਈਨ ਇਨ',
    toComment: 'ਕਰੋ ਕਮੈਂਟ ਕਰਨ ਲਈ।',
    commentPlaceholder: 'ਕੁਝ ਲਿਖੋ...ਪਿਆਰ ਨਾਲ :3',
    commentButton: 'ਕਮੈਂਟ.',
    postCommentTooltip: 'ਕਮੈਂਟ ਪੋਸਟ ਕਰੋ।',
    replyPlaceholder: 'ਜਵਾਬ ਲਿਖੋ...',
    editPlaceholder: 'ਕਮੈਂਟ ਲਿਖੋ...',
    post: 'ਪੋਸਟ.',
    postReplyTooltip: 'ਜਵਾਬ ਪੋਸਟ ਕਰੋ।',
    reply: 'ਜਵਾਬ.',
    replyTooltip: 'ਜਵਾਬ ਦਿਓ।',
    cancel: 'ਰੱਦ ਕਰੋ.',
    cancelReplyTooltip: 'ਜਵਾਬ ਰੱਦ ਕਰੋ।',
    cancelEditTooltip: 'ਐਡਿਟ ਕਰਨਾ ਰੱਦ ਕਰੋ।',
    save: 'ਸੰਭਾਲੋ.',
    saveCommentTooltip: 'ਕਮੈਂਟ ਸੰਭਾਲੋ।',
    saveReplyTooltip: 'ਜਵਾਬ ਵਿੱਚ ਬਦਲਾਅ ਸੰਭਾਲੋ।',
    edit: 'ਐਡਿਟ.',
    editCommentTooltip: 'ਕਮੈਂਟ ਐਡਿਟ ਕਰੋ।',
    editReplyTooltip: 'ਜਵਾਬ ਐਡਿਟ ਕਰੋ।',
    delete: 'ਮਿਟਾਓ.',
    deleteCommentTooltip: 'ਕਮੈਂਟ ਮਿਟਾਓ।',
    deleteReplyTooltip: 'ਜਵਾਬ ਮਿਟਾਓ।',
    toastSuccess: 'ਹੋ ਗਿਆ',
    toastError: 'ਗੜਬੜ',
    commentCreated: 'ਕਮੈਂਟ ਪੋਸਟ ਹੋ ਗਿਆ।',
    commentUpdated: 'ਕਮੈਂਟ ਅੱਪਡੇਟ ਹੋ ਗਿਆ।',
    commentDeleted: 'ਕਮੈਂਟ ਮਿਟਾ ਦਿੱਤਾ ਗਿਆ।',
    replyPosted: 'ਜਵਾਬ ਪੋਸਟ ਹੋ ਗਿਆ।',
    replyUpdated: 'ਜਵਾਬ ਅੱਪਡੇਟ ਹੋ ਗਿਆ।',
    replyDeleted: 'ਜਵਾਬ ਮਿਟਾ ਦਿੱਤਾ ਗਿਆ।',
  },
  projects: {
    source: 'ਸੋਰਸ',
    visit: 'ਵੇਖੋ',
    descriptions: {
      aThing:
        'A thing ਮੇਰਾ ਪਹਿਲਾ T3 ਪ੍ਰੋਜੈਕਟ ਸੀ। ਮੈਨੂੰ ਅਜਿਹੇ ਪਲੇਟਫਾਰਮ ਦੀ ਲੋੜ ਲੱਗੀ ਜਿੱਥੇ ਕੋਈ ਵੀ ਬਿਨਾਂ ਆਪਣਾ ਨਾਮ ਦੱਸੇ ਦੁਨੀਆ ਨਾਲ ਆਪਣੇ ਵਿਚਾਰ ਸਾਂਝੇ ਕਰ ਸਕੇ। ਮੈਂ ਇਸ ਪ੍ਰੋਜੈਕਟ ਵਿੱਚ ਜੋ ਬਣਾ ਸਕਿਆ, ਉਹ ਮੈਨੂੰ ਸੱਚੀਂ ਬਹੁਤ ਵਧੀਆ ਲੱਗਾ ਤੇ ਸ਼ੁਰੂਆਤ ਵਿੱਚ ਹੀ ਮੈਨੂੰ ਆਪਣੇ stack ਦੀ ਕਾਫ਼ੀ ਵਧੀਆ ਸਮਝ ਆ ਗਈ।',
      dimensionalRift:
        "2022 ਦੀਆਂ ਗਰਮੀਆਂ ਵਿੱਚ, ਮੈਨੂੰ threejs ਅਜ਼ਮਾਉਣ ਦਾ ਬੜਾ ਸ਼ੌਕ ਚੜ੍ਹਿਆ ਕਿਉਂਕਿ ਮੈਂ ਇਸ ਨਾਲ ਬਣੇ ਕੁਝ ਬਹੁਤ ਸੋਹਣੇ ਪ੍ਰੋਜੈਕਟਸ ਵੇਖੇ ਸਨ। ਬਸ ਉੱਥੋਂ ਹੀ ਖ਼ਿਆਲ ਆਇਆ, 'ਕੀ ਮੈਂ ਆਪਣਾ ਪੋਰਟਫੋਲੀਓ three ਵਿੱਚ ਬਣਾ ਸਕਦਾ ਹਾਂ?'। ਬਾਕੀ ਸਾਰਾ ਕੁਝ ਤਾਂ ਬੜਾ ਮਜ਼ੇਦਾਰ ਸੀ, ਬਸ ਜਦੋਂ GLSL ਨਾਲ ਪੰਗਾ ਪਿਆ ਉਦੋਂ ਬੁਰਾ ਹਾਲ ਹੋ ਗਿਆ। ਸੱਚੀਂ ਡਰਾਉਣਾ ਤਜਰਬਾ ਸੀ। ਮੈਂ ਕਹਾਂਗਾ ਇਸ ਤੋਂ ਦੂਰ ਹੀ ਰਹਿਓ।",
      wethics:
        'Wethics ਬਸ ਇੱਕ ਆਮ ਜਿਹੀ weather ਐਪ ਹੈ। ਇਹ ਮੇਰੀ ਪਹਿਲੀ ਵੈੱਬ ਐਪ ਸੀ। ਇਸੇ ਤੋਂ ਮੈਂ APIs ਬਾਰੇ ਸਿੱਖਿਆ ਤੇ ਇਹ ਜਾਣਿਆ ਕਿ ਵੈੱਬਸਾਈਟ ’ਤੇ ਬੇਸਿਕ ਡੇਟਾ ਕਿਵੇਂ ਵਿਖਾਈਦਾ ਹੈ।',
      isitayushDev:
        'ਇਸ ਮਹੀਨੇ ਮੈਂ ਇੰਟਰਨੈੱਟ ’ਤੇ ਆਪਣਾ ਇੱਕ ਛੋਟਾ ਜਿਹਾ ਕੋਨਾ ਬਣਾਉਣ ਦੀ ਕੋਸ਼ਿਸ਼ ਕੀਤੀ ਜਿਸਨੂੰ ਮੈਂ ਆਪਣਾ ਕਹਿ ਸਕਾਂ। ਇੱਥੇ ਮੈਂ ਆਪਣੇ ਪ੍ਰੋਜੈਕਟਸ ਵਿਖਾਵਾਂਗਾ, ਬਲੌਗ ਲਿਖਾਂਗਾ, ਤੇ ਵਿਚਾਰ ਸਾਂਝੇ ਕਰਾਂਗਾ। ਇਸ ਪ੍ਰੋਜੈਕਟ ’ਤੇ ਕੰਮ ਕਰਕੇ ਬੜਾ ਮਜ਼ਾ ਆਇਆ ਤੇ ਮੈਨੂੰ ਮਾਣ ਹੈ ਕਿ ਮੈਂ ਦੋ ਹਫ਼ਤਿਆਂ ਦੇ ਅੰਦਰ ਸਾਰਾ ਕੁਝ ਜੋੜ ਕੇ ਖੜ੍ਹਾ ਕਰ ਸਕਿਆ।',
      gameOfLife:
        'ਕਿਸੇ ਸਿਸਟਮ ਵਿੱਚ ਅਚਾਨਕ ਉੱਭਰਦੇ ਵਿਹਾਰ (emergent behaviour) ਨੂੰ ਵੇਖਣ ਵਿੱਚ ਕੁਝ ਵੱਖਰੀ ਹੀ ਗੱਲ ਹੁੰਦੀ ਹੈ। ਇਸ ਵਿੱਚ ਥੋੜ੍ਹਾ ਜਿਹਾ ਗਣਿਤ ਵਾਲਾ ਜਾਦੂ ਹੈ, ਪਰ ਅਸਲ ਵਿੱਚ ਸਭ ਕੁਝ ਬਸ ਕੁਝ ਬਹੁਤ ਸੌਖੇ ਨਿਯਮਾਂ ’ਤੇ ਟਿਕਿਆ ਹੁੰਦਾ ਹੈ। ਇਹ ਪ੍ਰੋਜੈਕਟ p5.js ਨਾਲ John Conway ਦਾ Game of Life ਬਣਾਉਣ ਦੀ ਕੋਸ਼ਿਸ਼ ਸੀ ਤੇ ਮੈਨੂੰ ਹਰ ਪਲ ਬੜਾ ਮਜ਼ਾ ਆਇਆ।',
      fa: "ਮੈਂ 3 ਦਿਨਾਂ ਦੇ ਅੰਦਰ ਪੂਰਾ rust ਵਿੱਚ ਇੱਕ 'terminal' ਅਧਾਰਿਤ password manager ਲਿਖਿਆ। ਇਹ ਡੇਟਾ ਨੂੰ encrypt ਤੇ decrypt ਕਰਨ ਲਈ gpg ਵਰਤਦਾ ਹੈ। ਮੈਨੂੰ rust ਬਹੁਤ ਪਸੰਦ ਆ ਰਿਹਾ ਹੈ ਤੇ ਸ਼ਾਇਦ ਮੈਂ ਇਸ ਨਾਲ ਹੋਰ ਵੀ ਚੀਜ਼ਾਂ ਬਣਾਵਾਂ।",
      ginti:
        "ਮੈਂ 'ginti.' ਵੱਖ-ਵੱਖ ਨੰਬਰ ਸਿਸਟਮਜ਼ ਨੂੰ ਇੱਕ ਡਿਜਿਟ ਲੌਕ ਦੀ ਮਿਸਾਲ ਨਾਲ ਸਮਝਣ ਲਈ ਬਣਾਇਆ। ਅਸਲ ਵਿੱਚ ਇਹ ਬਸ ਇੱਕ ਗਿਣਤੀ ਵਾਲੀ ਐਪ ਹੈ, ਪਰ ਵੇਖਣ ਵਿੱਚ ਬੜੀ ਸੋਹਣੀ ਸਮਝ ਦਿੰਦੀ ਹੈ। 'ginti.' binary (base 2), octal (base 8), decimal (base 10) ਤੇ hexadecimal (base 16) ਨੂੰ ਸਪੋਰਟ ਕਰਦੀ ਹੈ। ਇਸ ’ਤੇ ਕੰਮ ਕਰਕੇ ਬੜਾ ਮਜ਼ਾ ਆਇਆ ਤੇ ਇਸਨੂੰ ਲਿਖਣ ਵਿੱਚ ਮੈਨੂੰ ਲਗਭਗ 16 ਘੰਟੇ ਲੱਗੇ।",
    },
  },
  errors: {
    notFoundHeading: '404 : ਕੁਝ ਗ਼ਲਤ ਹੋ ਗਿਆ।',
    notFoundBody:
      'ਜੋ ਚੀਜ਼ ਤੁਸੀਂ ਲੱਭ ਰਹੇ ਸੀ ਉਹ ਨਹੀਂ ਮਿਲੀ। ਕੀ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋਗੇ?',
    serverErrorHeading: '500 : ਕੁਝ ਗ਼ਲਤ ਹੋ ਗਿਆ।',
    serverErrorBody:
      'ਤੁਹਾਡੀ ਬੇਨਤੀ ਪੂਰੀ ਕਰਨ ਵਿੱਚ ਕੋਈ ਦਿੱਕਤ ਆਈ। ਕੀ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋਗੇ?',
    goHome: 'ਹੋਮ ’ਤੇ ਜਾਓ.',
  },
};

export default messages;
