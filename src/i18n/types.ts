export type ProjectKey =
  | 'aThing'
  | 'avrSandbox'
  | 'dimensionalRift'
  | 'duoAgenticWorkflow'
  | 'fa'
  | 'gameOfLife'
  | 'gati'
  | 'ginti'
  | 'hotpocket'
  | 'isitayushDev'
  | 'j1407b'
  | 'padkosh'
  | 'protocolVisualizer'
  | 'rustFr'
  | 'tensor'
  | 'toyos'
  | 'wethics';

export interface Messages {
  seo: {
    defaultDescription: string;
    blogTitle: string;
    blogDescription: string;
    projectsTitle: string;
    projectsDescription: string;
    signinTitle: string;
    notFoundTitle: string;
    errorTitle: string;
  };
  nav: {
    back: string;
    projects: string;
    blog: string;
    taxId: string;
    language: string;
    switchLanguage: string;
  };
  theme: {
    dark: string;
    light: string;
    switchToLight: string;
    switchToDark: string;
    toggle: string;
  };
  auth: {
    signIn: string;
    signOut: string;
    signInSuccessTitle: string;
    signInSuccessDesc: string;
    signOutSuccessTitle: string;
    signOutSuccessDesc: string;
    signinHeading: string;
    signInWith: string;
  };
  home: {
    nativeName: string;
    ribbon: string;
    domains: string;
    allPosts: string;
    bio: string;
    ageTooltip: string;
    copyGpgTooltip: string;
    gpgCopiedTitle: string;
    gpgFallbackTitle: string;
    social: {
      email: string;
      github: string;
      x: string;
      meeting: string;
      linkedin: string;
    };
  };
  blog: {
    searchPlaceholder: string;
    noResultsTitle: string;
    noResultsSubtitle: string;
    minRead: string;
    views: string;
    commentsHeading: string;
    sortOldest: string;
    sortNewest: string;
    signInLink: string;
    toComment: string;
    commentPlaceholder: string;
    commentButton: string;
    postCommentTooltip: string;
    replyPlaceholder: string;
    editPlaceholder: string;
    post: string;
    postReplyTooltip: string;
    reply: string;
    replyTooltip: string;
    cancel: string;
    cancelReplyTooltip: string;
    cancelEditTooltip: string;
    save: string;
    saveCommentTooltip: string;
    saveReplyTooltip: string;
    edit: string;
    editCommentTooltip: string;
    editReplyTooltip: string;
    delete: string;
    deleteCommentTooltip: string;
    deleteReplyTooltip: string;
    toastSuccess: string;
    toastError: string;
    commentCreated: string;
    commentUpdated: string;
    commentDeleted: string;
    replyPosted: string;
    replyUpdated: string;
    replyDeleted: string;
  };
  projects: {
    source: string;
    visit: string;
    descriptions: Record<ProjectKey, string>;
  };
  errors: {
    notFoundHeading: string;
    notFoundBody: string;
    serverErrorHeading: string;
    serverErrorBody: string;
    goHome: string;
  };
}
