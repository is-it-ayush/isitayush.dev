import type { Messages } from '../types';

const messages: Messages = {
  seo: {
    defaultDescription:
      'Ayush Gupta — building across systems, infra, software & hardware. Blogs & projects.',
    blogTitle: 'blog.',
    blogDescription: 'I occasionally write about things I find interesting.',
    projectsTitle: 'projects.',
    projectsDescription:
      "Here you'll find all the projects that I've worked on.",
    signinTitle: 'signin.',
    notFoundTitle: '404.',
    errorTitle: '500.',
  },
  nav: {
    back: 'back.',
    projects: '/projects',
    blog: '/blog',
    taxId: 'Tax ID',
    language: 'language.',
    switchLanguage: 'switch language.',
  },
  theme: {
    dark: 'dark.',
    light: 'light.',
    switchToLight: 'switch to light mode.',
    switchToDark: 'switch to dark mode.',
    toggle: 'toggle theme.',
  },
  auth: {
    signIn: 'sign in.',
    signOut: 'sign out.',
    signInSuccessTitle: 'Success',
    signInSuccessDesc: "You've signed in with {provider}",
    signOutSuccessTitle: 'Success',
    signOutSuccessDesc: 'You have successfully signed out.',
    signinHeading: 'signin.',
    signInWith: 'sign in with {provider}.',
  },
  home: {
    nativeName: 'ayush',
    ribbon: 'ayush · circuits · hardware',
    domains: 'circuits · hardware · systems',
    allPosts: 'all {count} →',
    bio: "hi, i'm ayush. i build across systems, infra, software & hardware — and the other times i overthink. i like cats, code, maths, philosophy & exurb1a vids on youtube. you'll find my blogs & projects here. 🖤",
    ageTooltip: 'it never pauses.',
    copyGpgTooltip: 'copy gpg import command.',
    gpgCopiedTitle: 'copied.',
    gpgFallbackTitle: 'gpg key.',
    social: {
      email: 'email',
      github: 'github',
      x: 'x',
      meeting: 'schedule a meeting',
      linkedin: 'linkedin',
    },
  },
  blog: {
    searchPlaceholder: 'Search',
    noResultsTitle: 'No results found',
    noResultsSubtitle: 'Try a different search term',
    minRead: '{minutes} min read',
    views: 'views',
    commentsHeading: 'comments.',
    sortOldest: 'sort comments by oldest first.',
    sortNewest: 'sort comments by newest first.',
    signInLink: 'sign in',
    toComment: 'to comment.',
    commentPlaceholder: 'write a comment...be nice :3',
    commentButton: 'comment.',
    postCommentTooltip: 'post comment.',
    replyPlaceholder: 'write a reply...',
    editPlaceholder: 'write a comment...',
    post: 'post.',
    postReplyTooltip: 'post reply.',
    reply: 'reply.',
    replyTooltip: 'reply.',
    cancel: 'cancel.',
    cancelReplyTooltip: 'cancel reply.',
    cancelEditTooltip: 'cancel editing.',
    save: 'save.',
    saveCommentTooltip: 'save comment.',
    saveReplyTooltip: 'save reply edit.',
    edit: 'edit.',
    editCommentTooltip: 'edit comment.',
    editReplyTooltip: 'edit reply.',
    delete: 'delete.',
    deleteCommentTooltip: 'delete comment.',
    deleteReplyTooltip: 'delete reply.',
    toastSuccess: 'Success',
    toastError: 'Error',
    commentCreated: 'Comment created successfully.',
    commentUpdated: 'Comment updated successfully.',
    commentDeleted: 'Comment deleted successfully.',
    replyPosted: 'Reply posted successfully.',
    replyUpdated: 'Reply updated successfully.',
    replyDeleted: 'Reply deleted successfully.',
  },
  projects: {
    source: 'Source',
    visit: 'Visit',
    descriptions: {
      aThing:
        'A thing, was my first T3 project. I felt the need to create a platform where anyone could share their thoughts & ideas with the world in an anonymous way. I really love what I achieved with this project & it gave me a greater understanding of the stack that I had when I began.',
      dimensionalRift:
        "Back in the summer of 2022, I really wanted to try threejs because I saw some really beautiful projects built with it. There it was, 'What if I could build my portfolio in three?'. The whole things was fun expect for when I had to work with GLSL. It was a total nightmare. I recommend you stay away from it.",
      wethics:
        "Wethics is just your average weather app. This was my first web app. I learnt about API's & how to use them to display basic data on a website.",
      isitayushDev:
        "This month, I tried to create a corner on the internet that I could call mine. Here I'll showcase my projects, write blogs, share ideas. I really enjoyed working on this project & I'm proud I could put all the pieces together within two weeks.",
      gameOfLife:
        "There is something unique about observing emergent behaviour in a system. There is a bit of mathematical magic in it but it all boils down to a few very simple rules. This project was an attempt to implement John Conway's Game of Life with p5.js & I enjoyed every bit of it.",
      fa: "I wrote a 'terminal' based password manager entirely in rust within 3 days. It uses gpg to encrypt and decrypt the underlying stores. I've been really liking rust & quite possibly build more with it.",
      ginti:
        "I wrote 'ginti.' to visualize different number systems with the analogy of a digit lock. At it's core, it just a counting app but has a visual sense to it. 'ginti.' supports binary (base 2), octal (base 8), decimal (base 10) and hexadecimal (base 16). I really enjoyed working on this project and it took me around 16 hours to write it.",
      padkosh:
        "look up cstt's standard hindi terms for english technical words.",
      protocolVisualizer:
        'interactive packet-flow visualizer for popular transmission protocols.',
      duoAgenticWorkflow:
        'prompt files and an mcp server pairing director and implementor agents.',
      gati: 'open-source, local-first website analysis toolkit.',
      avrSandbox:
        'bare-metal experiments and firmware sandbox for 8-bit avr microcontrollers.',
      tensor: 'c library for simd-accelerated tensor operations.',
      hotpocket: 'a raw http web server built from scratch in rust.',
      rustFr: 'a simple, non-self-describing data-interchange format crate.',
      j1407b: 'a toy linux container runtime written in rust.',
      toyos: 'a minimal toy operating system built in rust.',
    },
  },
  errors: {
    notFoundHeading: '404 : something went wrong.',
    notFoundBody:
      'There was an error finding the resource. Could you try again?',
    serverErrorHeading: '500 : something went wrong.',
    serverErrorBody:
      'There was an error processing the request. Could you try again?',
    goHome: 'go home.',
  },
};

export default messages;
