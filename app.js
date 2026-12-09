/* ==========================================================================
   AMERICA AAVI — Bilingual (EN / தமிழ்), Mobile-First Theatre Finder,
   Countdown, Gallery, Modals & Comedy-Horror Survival Quiz
   ========================================================================== */

(function () {
  'use strict';

  const FANDANGO_URL = 'https://www.fandango.com/america-aavi-248831/movie-overview';
  const REGAL_MOVIE_URL = 'https://www.regmovies.com/movies/america-aavi-tamil-ho00023410';
  const HARKINS_MOVIE_URL = 'https://www.harkins.com/movies/america-aavi-tamil-subtitled';

  // Bilingual UI Dictionary (keeps theater names, cities, chains, formats & common English terms in English)
  const I18N = {
    en: {
      brandName: 'AMERICA AAVI',
      navTheatres: 'U.S. Theatres',
      navStory: 'The Story',
      navPosters: 'Posters',
      navCast: 'Cast & Crew',
      navQuiz: 'Ghost Quiz',
      lanternBtn: '🔦 Flashlight',
      navFindTheatres: 'Find Theatres',
      heroEyebrow: 'Jeevan Films Presents • Worldwide Theatrical Release',
      heroTitle: 'AMERICA <span class="title-aavi">AAVI</span>',
      heroSubtitle: 'When spooky American spirits crash a lively Tamil household in Nashville, nobody leaves without screaming—mostly from laughing.',
      metaDate: '<strong>Dec 11, 2026</strong> Worldwide',
      metaGenre: '<strong>Comedy Horror</strong>',
      metaLang: '<strong>Tamil</strong> (Subtitled)',
      metaCount: '<strong>27 U.S. Theatres</strong>',
      cdStatus: 'Haunting Cinemas Worldwide',
      cdNowPlaying: 'NOW PLAYING IN THEATRES WORLDWIDE',
      cdDate: 'December 11, 2026',
      cdDays: 'Days',
      cdHours: 'Hours',
      cdMins: 'Mins',
      cdSecs: 'Secs',
      heroCtaTheatres: '🎟️ Browse U.S. Theatre List',
      heroCtaTrailer: '▶ Watch Official Trailer',
      heroCtaPoster: 'View Official Theatre Poster',
      posterCaption: 'Maaveeran Napoleon • Dir. Thanjai JPR',
      expandBtn: 'Expand',
      quipLabel: 'Tap the Aavi • House Rule',
      theatresKicker: 'Watch In Nearby Theatres • Opening Dec 11',
      theatresHeading: 'Official U.S. Theatre List',
      theatresLead: 'Playing across <strong>27 cinemas in 18 U.S. states</strong> including IMAX, RPX, and Cinemark XD auditoriums. Filter by state, chain, or city to plan your movie night.',
      viewPosterListBtn: '🖼️ View Official Poster List',
      searchPlaceholder: 'Search by city, theatre name, state (e.g. Plano, FL, IMAX)...',
      filtersBtn: '⚙️ Filters',
      filtersBtnClose: '✕ Filters',
      chainAll: 'All Chains (27)',
      formatAll: 'All Formats',
      savedLabel: 'Saved',
      swipeStatesHint: 'Swipe states horizontally →',
      resetFilters: 'Reset Filters',
      viewCards: 'Ticket Stubs',
      viewTable: 'Full Table',
      emptyTitle: '👻 Boo! No theatres matched that filter.',
      emptySub: 'Try clearing your search or switching back to all 18 states.',
      showAllBtn: 'Show All 27 Theatres',
      allStatesBtn: 'ALL',
      showingSummary: (shown, total, st) =>
        `Showing <strong>${shown}</strong> of ${total} U.S. theatres${st !== 'ALL' ? ` in <strong>${st}</strong>` : ''}`,
      filmingCity: 'Filming City',
      ticketsCta: '🎟️ Tickets & Showtimes →',
      ticketsShort: '🎟️ Tickets',
      copyInfoBtn: 'Copy Info',
      saveShort: '☆ Save',
      savedShort: '★ Saved',
      thState: 'State',
      thCity: 'City',
      thTheater: 'Theater',
      thChain: 'Chain',
      thFormat: 'Format',
      thActions: 'Actions',
      storyKicker: 'About The Film • A Horror Fun Ride',
      storyHeading: 'More Than Just a Ghost Story',
      storyP1: 'Inside a sprawling American estate in Nashville, Tennessee, a lively group of newcomers collides with uninvited supernatural guests, mysterious happenings, and escalating comedic misunderstandings.',
      storyP2: 'Inspired by and filmed directly on <strong>Maaveeran Napoleon\'s real-life 3.5-acre estate in Nashville</strong>, <em>America Aavi</em> weaves paranormal chills, sharp business drama, slapstick chaos, and full-fledged Tamil song-and-dance numbers into an all-ages theatrical comedy-horror entertainer.',
      storyP3: 'Beyond the haunted-house laughs, the title <strong>"Aavi"</strong> (meaning <em>ghost</em> or <em>spirit</em> in Tamil) carries a heartfelt double meaning—celebrating the determined immigrant spirit of real-life doctors, software engineers, scientists, and professors from over 40 countries who balanced their careers to bring this historic Tamil feature to life on American soil.',
      stat1Val: '1st',
      stat1Desc: 'Tamil feature film shot completely in the United States using U.S.-based cinema enthusiasts & technicians.',
      stat2Desc: 'Debutant actors introduced—real-life doctors, engineers, scientists, and university professors.',
      stat3Desc: 'Countries represented across the film\'s uniquely multicultural cast and crew.',
      stat4Val: '75 Days',
      stat4Desc: 'Principal photography completed on a 3.5-acre haunted estate setting in Nashville, TN.',
      vibeTitle: 'Spook-o-Meter & Film Dossier',
      vibeSub: 'What to expect when the lights dim on December 11',
      meter1Name: 'Comedy & Chaos',
      meter1Val: '95% Laugh Riot',
      meter2Name: 'Paranormal Chills',
      meter2Val: '75% Haunted Fun',
      meter3Name: 'Family-Friendly Thrills',
      meter3Val: '100% All-Ages',
      meter4Name: 'Tamil Song, Dance & Action',
      meter4Val: '88% Festive Energy',
      factReleaseLbl: 'Release Date',
      factReleaseVal: 'December 11, 2026 (Worldwide)',
      factLangLbl: 'Language',
      factLangVal: 'Tamil (English Subtitled)',
      factDistLbl: 'U.S. Distribution',
      factBannerLbl: 'Production Banner',
      factAudioLbl: 'Audio Label',
      factLocLbl: 'Filming Location',
      officialTrailerBtn: '▶ Official Trailer',
      teaserBtn: 'First Look Teaser',
      galleryKicker: 'Official Artwork & Posters',
      galleryHeading: 'Inside the Haunted Mansion',
      galleryLead: 'Tap any official poster or promotional still to inspect full-resolution artwork in the cinema lightbox.',
      gal0Title: 'At the Gates of the Estate',
      gal0Sub: 'Widescreen haunted mansion first-look featuring Napoleon & cast',
      gal1Title: 'Theatrical Release Poster',
      gal1Sub: 'Worldwide December 11 Release • Comedy-Horror artwork',
      gal2Title: 'Official U.S. Theatre List Poster',
      gal2Sub: 'All 27 cinemas from Arizona to Washington • Dec 11 Release',
      gal3Title: 'Audio & Trailer Launch Poster',
      gal3Sub: 'Showcasing Maaveeran Napoleon & the 200+ U.S. ensemble newcomers',
      zoomLabel: 'Zoom ↗',
      castKicker: 'The Makers & Ghostbusters',
      castHeading: 'Cast & Creative Team',
      castLead: 'Led by veteran star Maaveeran Napoleon alongside debutant director Thanjai JPR and over 200 fresh faces across the United States.',
      roleLead: 'Starring & Creative Supervision',
      noteLead: 'Napoleon Duraisamy leads the comedy-horror adventure and mentored over 200 debutant U.S. actors on his Nashville estate.',
      roleDirector: 'Written & Directed By',
      noteDirector: 'Directorial debut blending classic Tamil comedic timing, supernatural mystery, and American diaspora life.',
      roleProducer: 'Produced By • Jeevan Films',
      noteProducer: 'Produced under the Jeevan Films banner with worldwide theatrical distribution and audio on Jeevan Records.',
      roleMusic: 'Music & Background Score',
      noteMusic: 'Spooky thrills meet festive Tamil melodies, with lyrics penned by Snehan and Thanjai JPR.',
      crewHeading: 'Full Technical Crew Billing',
      crewDop: 'Cinematography (DOP)',
      crewEditor: 'Editor',
      crewLyrics: 'Lyrics',
      crewStunts: 'Stunts',
      crewChoreo: 'Choreography',
      crewArt: 'Art Direction',
      crewMakeup: 'Make-up',
      crewCostumes: 'Costumes',
      crewSoundDesign: 'Sound Design & Mixing',
      crewSoundRec: 'Sound Recording',
      crewDi: 'DI Colorist',
      crewPost: 'Post Production Supervisor',
      crewProdSup: 'Production Supervision',
      crewProdCtrl: 'Production Controller',
      crewLineProd: 'Line Producer',
      crewProdMgr: 'Production Manager',
      crewAdmin: 'Office Administration',
      crewStills: 'Stills & Posters',
      quizKicker: 'Interactive Comedy-Horror Check',
      quizHeading: 'Would You Survive the America Aavi Mansion?',
      quizLead: 'Answer 3 quick haunted-house scenarios to unlock your official opening-night character badge.',
      quizProgress: (step, total) => `Question ${step} of ${total}`,
      quizFindTheatreBtn: '🎟️ Find Your Dec 11 Theatre',
      quizRestartBtn: 'Retake Quiz',
      footerCredit: 'Jeevan Films Presents • Audio on Jeevan Records • Worldwide Release December 11, 2026',
      footerDisclaimer: 'Showtimes and screen formats are subject to individual theatre schedules. Verify local listings before visiting.',
      footerTheatres: 'U.S. Theatres (27)',
      mobBarTheatres: 'Theatres',
      mobBarTrailer: 'Trailer',
      closeBtn: '✕ Close',
      prevBtn: '← Previous',
      nextBtn: 'Next →',
      trailerModalTitle: '▶ America Aavi — Official Trailer & Videos',
      modalBookingTitle: 'Official Booking Link',
      modalCopyUrl: 'Copy URL',
      modalCopyLink: 'Copy Link',
      modalOpenTicket: 'Open Ticket Page ↗',
      modalFandango: 'Fandango Showtimes ↗',
      modalChainPage: (chain) => `${chain} Page ↗`,
      modalMap: 'OpenStreetMap ↗',
      modalCopyInvite: '📋 Copy Invite Details for Friends',
      modalSaveTheatre: '☆ Save Theatre',
      modalSavedTheatre: '★ Saved',
      modalOpeningLine: (city, stateName) => `${city}, ${stateName} • Opening Friday, December 11, 2026 • Tamil (English Subtitled)`,
      modalPreviewTip: 'Tip: If a preview pane restricts external tabs, click Copy URL above and paste it into your browser address bar for live showtimes.',
      modalYoutubeBtn: 'Open on YouTube ↗',
      modalVideoTip: 'Tip: Preview panes block embedded YouTube frames for security. Use Open on YouTube ↗ in a regular browser or click Copy Link to watch right away.',
      toastSaved: (name, city, st) => `Saved ${name} (${city}, ${st})`,
      toastRemoved: (name) => `Removed ${name} from saved list`,
      toastCopiedDetails: 'Theatre details & ticket link copied!',
      toastCopiedUrl: 'Official ticket link copied!',
      toastCopiedInvite: 'Theatre invite details copied!',
      toastCopiedVideo: 'YouTube link copied to clipboard!',
      toastLanternOn: '🔦 Haunted Mansion Flashlight ON — move cursor to explore!',
      toastLanternOff: 'Flashlight turned off',
      toastLangSwitched: 'Switched to English',
      introSkip: 'Skip Intro ✕',
      introPresents: 'Jeevan Films Presents • Maaveeran Napoleon',
      introTitle: 'AMERICA <span class="intro-aavi">AAVI</span>',
      introTagline: 'Comedy Horror • Worldwide December 11, 2026 Release',
      introOpenBtn: '🔓 Click to Open the Gates',
      introHint: 'Dare to enter the haunted Nashville mansion...',
      replayIntroBtn: '🚪 Replay Gate Intro'
    },
    ta: {
      brandName: 'அமெரிக்கா ஆவி',
      navTheatres: 'திரையரங்குகள்',
      navStory: 'கதைச் சுருக்கம்',
      navPosters: 'போஸ்டர்கள்',
      navCast: 'நடிகர்கள் & குழு',
      navQuiz: 'ஆவி வினாடி-வினா',
      lanternBtn: '🔦 Flashlight',
      navFindTheatres: 'திரையரங்கு தேடு',
      heroEyebrow: 'Jeevan Films வழங்கும் • உலகளாவிய திரையரங்கு வெளியீடு',
      heroTitle: 'அமெரிக்கா <span class="title-aavi">ஆவி</span>',
      heroSubtitle: 'Nashville நகரில் உள்ள கலகலப்பான தமிழ் குடும்பத்தில் அமெரிக்க ஆவிகள் புகுந்தால் என்ன நடக்கும்? பயத்தோடு சேர்ந்து சிரிப்பும் வெடிக்கும்!',
      metaDate: '<strong>டிசம்பர் 11, 2026</strong> வெளியீடு',
      metaGenre: '<strong>Comedy Horror (காமெடி ஹாரர்)</strong>',
      metaLang: '<strong>தமிழ்</strong> (English Subtitles)',
      metaCount: '<strong>27 U.S. திரையரங்குகள்</strong>',
      cdStatus: 'உலகம் முழுவதும் திரையரங்குகளில் வெளியாகிறது',
      cdNowPlaying: 'இப்போது திரையரங்குகளில் வெற்றி நடை போடுகிறது!',
      cdDate: 'டிசம்பர் 11, 2026',
      cdDays: 'நாட்கள்',
      cdHours: 'மணி',
      cdMins: 'நிமிடம்',
      cdSecs: 'வினாடி',
      heroCtaTheatres: '🎟️ U.S. திரையரங்கு பட்டியல் பார்க்க',
      heroCtaTrailer: '▶ அதிகாரப்பூர்வ Trailer பார்க்க',
      heroCtaPoster: 'திரையரங்கு பட்டியல் போஸ்டர்',
      posterCaption: 'Maaveeran Napoleon • இயக்கம்: Thanjai JPR',
      expandBtn: 'பெரிதாக்கு',
      quipLabel: 'ஆவியைத் தட்டுங்கள் • பங்களா விதி',
      theatresKicker: 'அருகிலுள்ள திரையரங்குகளில் காண்க • டிசம்பர் 11 முதல்',
      theatresHeading: 'அதிகாரப்பூர்வ U.S. திரையரங்கு பட்டியல்',
      theatresLead: '<strong>அமெரிக்காவின் 18 மாநிலங்களில் 27 திரையரங்குகளில்</strong> (IMAX, RPX மற்றும் Cinemark XD உட்பட) வெளியாகிறது. மாநிலம், Chain அல்லது நகரத்தின் பெயரால் எளிதாகத் தேடுங்கள்.',
      viewPosterListBtn: '🖼️ அதிகாரப்பூர்வ போஸ்டர் பட்டியல்',
      searchPlaceholder: 'நகரம், Theater பெயர் அல்லது மாநிலம் தேடவும் (எ.கா. Plano, FL, IMAX)...',
      filtersBtn: '⚙️ வடிகட்டி',
      filtersBtnClose: '✕ வடிகட்டி',
      chainAll: 'அனைத்து Chains (27)',
      formatAll: 'அனைத்து Formats',
      savedLabel: 'சேமித்தவை',
      swipeStatesHint: 'மாநிலங்களை பக்கவாட்டில் நகர்த்திப் பார்க்கவும் →',
      resetFilters: 'மீட்டமை',
      viewCards: 'டிக்கெட் அட்டைகள்',
      viewTable: 'முழு பட்டியல்',
      emptyTitle: '👻 அட! இந்தத் தேடலுக்கு திரையரங்குகள் எதுவும் இல்லை.',
      emptySub: 'தேடலை அழித்துவிட்டு அனைத்து 18 மாநிலங்களையும் பார்க்கவும்.',
      showAllBtn: 'அனைத்து 27 திரையரங்குகளையும் காட்டு',
      allStatesBtn: 'அனைத்தும்',
      showingSummary: (shown, total, st) =>
        `மொத்தமுள்ள ${total} U.S. திரையரங்குகளில் <strong>${shown}</strong> காட்டப்படுகின்றன${st !== 'ALL' ? ` (<strong>${st}</strong>)` : ''}`,
      filmingCity: 'படப்பிடிப்பு நகரம்',
      ticketsCta: '🎟️ டிக்கெட் & Showtimes →',
      ticketsShort: '🎟️ டிக்கெட்',
      copyInfoBtn: 'நகலெடு',
      saveShort: '☆ சேமி',
      savedShort: '★ சேமிக்கப்பட்டது',
      thState: 'State',
      thCity: 'City',
      thTheater: 'Theater',
      thChain: 'Chain',
      thFormat: 'Format',
      thActions: 'விவரம்',
      storyKicker: 'திரைப்படம் பற்றி • கலகலப்பான திகில் பயணம்',
      storyHeading: 'வெறும் பேய்க் கதை மட்டுமல்ல!',
      storyP1: 'Nashville, Tennessee-இல் உள்ள ஒரு பிரம்மாண்ட அமெரிக்க பங்களாவிற்குள், அழையா விருந்தாளிகளாக வரும் ஆவிகள், மர்மமான நிகழ்வுகள் மற்றும் நகைச்சுவையான குழப்பங்களுக்கு நடுவே சிக்கும் ஒரு குழுவின் கலகலப்பான கதையே "அமெரிக்கா ஆவி".',
      storyP2: '<strong>Maaveeran Napoleon-இன் Nashville நகரிலுள்ள 3.5 ஏக்கர் சொந்த எஸ்டேட்டில்</strong> படமாக்கப்பட்ட இப்படம், திகில் அனுபவம், விறுவிறுப்பான பிசினஸ் டிராமா, நகைச்சுவை கலாட்டா மற்றும் தமிழ் பாடல்-நடன விருந்துடன் குடும்பம் முழுவதும் ரசிக்கும் Comedy Horror திரைப்படமாக உருவாகியுள்ளது.',
      storyP3: 'பங்களா பேய்களைத் தாண்டி, <strong>"ஆவி"</strong> என்ற தலைப்பு ஒரு நெகிழ்ச்சியான அர்த்தத்தையும் தாங்கியுள்ளது — அமெரிக்காவில் வசிக்கும் 40-க்கும் மேற்பட்ட நாடுகளைச் சேர்ந்த டாக்டர்கள், Software Engineers, விஞ்ஞானிகள் மற்றும் பேராசிரியர்களின் விடாமுயற்சியையும் (Immigrant Spirit) இப்படம் கொண்டாடுகிறது.',
      stat1Val: 'முதல் படம்',
      stat1Desc: 'அமெரிக்காவில் வசிக்கும் தமிழ் சினிமா ஆர்வலர்கள் மற்றும் தொழில்நுட்பக் கலைஞர்களைக் கொண்டு முழுமையாக USA-வில் படமாக்கப்பட்ட முதல் தமிழ் திரைப்படம்.',
      stat2Desc: 'புதிய முகங்கள் அறிமுகம் — நிஜ வாழ்க்கையில் டாக்டர்கள், Engineers, விஞ்ஞானிகள் மற்றும் பல்கலைக்கழகப் பேராசிரியர்கள்.',
      stat3Desc: 'நாடுகளைச் சேர்ந்த பன்முகக் கலைஞர்கள் இணைந்து நடித்தும் பணியாற்றியும் உள்ளனர்.',
      stat4Val: '75 நாட்கள்',
      stat4Desc: 'Nashville, TN நகரிலுள்ள 3.5 ஏக்கர் பங்களா வளாகத்தில் படப்பிடிப்பு வெற்றிகரமாக நிறைவடைந்தது.',
      vibeTitle: 'திகில் & சிரிப்பு அளவுகோல் (Film Dossier)',
      vibeSub: 'டிசம்பர் 11 திரையரங்கில் நீங்கள் எதிர்பார்க்கலாம்',
      meter1Name: 'நகைச்சுவை & கலாட்டா',
      meter1Val: '95% சிரிப்பு வெடி',
      meter2Name: 'திகில் & மர்மம்',
      meter2Val: '75% பேய் த்ரில்',
      meter3Name: 'குடும்பத்துடன் பார்க்க',
      meter3Val: '100% All-Ages',
      meter4Name: 'தமிழ் பாடல், நடனம் & Action',
      meter4Val: '88% கொண்டாட்டம்',
      factReleaseLbl: 'வெளியீட்டு தேதி',
      factReleaseVal: 'டிசம்பர் 11, 2026 (உலகம் முழுவதும்)',
      factLangLbl: 'மொழி',
      factLangVal: 'தமிழ் (English Subtitles)',
      factDistLbl: 'U.S. விநியோகம்',
      factBannerLbl: 'தயாரிப்பு நிறுவனம்',
      factAudioLbl: 'இசை வெளியீடு',
      factLocLbl: 'படப்பிடிப்பு இடம்',
      officialTrailerBtn: '▶ அதிகாரப்பூர்வ Trailer',
      teaserBtn: 'First Look Teaser',
      galleryKicker: 'அதிகாரப்பூர்வ போஸ்டர்கள் & காட்சிகள்',
      galleryHeading: 'திகில் பங்களாவிற்குள் ஒரு பார்வை',
      galleryLead: 'எந்தப் போஸ்டரையும் தொட்டு முழு அளவில் தெளிவாகப் பார்க்கவும்.',
      gal0Title: 'திகில் பங்களாவின் வாசலில்',
      gal0Sub: 'பனி சூழ்ந்த Nashville பங்களா வாசலில் Napoleon & குழுவினர்',
      gal1Title: 'முதன்மை வெளியீட்டு போஸ்டர்',
      gal1Sub: 'டிசம்பர் 11 உலகளாவிய வெளியீடு • Comedy Horror போஸ்டர்',
      gal2Title: 'அதிகாரப்பூர்வ U.S. திரையரங்கு பட்டியல் போஸ்டர்',
      gal2Sub: 'Arizona முதல் Washington வரை 27 திரையரங்குகள் • டிசம்பர் 11',
      gal3Title: 'Audio & Trailer வெளியீட்டு போஸ்டர்',
      gal3Sub: 'Maaveeran Napoleon மற்றும் 200+ அமெரிக்கப் புதுமுகக் கலைஞர்கள்',
      zoomLabel: 'பெரிதாக்கு ↗',
      castKicker: 'படைப்பாளிகள் & நட்சத்திரங்கள்',
      castHeading: 'நடிகர்கள் & தொழில்நுட்பக் குழு',
      castLead: 'Maaveeran Napoleon முன்னணியில் நடிக்க, அறிமுக இயக்குநர் Thanjai JPR இயக்கத்தில் அமெரிக்காவைச் சேர்ந்த 200+ புதுமுகங்கள் இணைந்துள்ளனர்.',
      roleLead: 'நடிப்பு & படைப்பு மேற்பார்வை',
      noteLead: 'Napoleon Duraisamy முதன்மைக் கதாபாத்திரத்தில் நடித்து, தனது Nashville எஸ்டேட்டில் 200+ புதுமுகங்களுக்குப் பயிற்சி அளித்து வழிகாட்டியுள்ளார்.',
      roleDirector: 'எழுத்து & இயக்கம்',
      noteDirector: 'தமிழ் நகைச்சுவை, அமானுஷ்ய மர்மம் மற்றும் அமெரிக்க வாழ் தமிழர்களின் அனுபவங்களை இணைக்கும் அறிமுக இயக்கம்.',
      roleProducer: 'தயாரிப்பு • Jeevan Films',
      noteProducer: 'Jeevan Films தயாரிப்பில் உலகளாவிய திரையரங்கு வெளியீடு மற்றும் Jeevan Records இசை வெளியீடு.',
      roleMusic: 'இசை & பின்னணி இசை',
      noteMusic: 'திகிலூட்டும் பின்னணி இசையும் இனிமையான தமிழ் பாடல்களும்; பாடல் வரிகள்: Snehan & Thanjai JPR.',
      crewHeading: 'முழு தொழில்நுட்பக் குழு விவரம்',
      crewDop: 'ஒளிப்பதிவு (DOP)',
      crewEditor: 'படத்தொகுப்பு (Editor)',
      crewLyrics: 'பாடலாசிரியர்கள்',
      crewStunts: 'சண்டைப் பயிற்சி (Stunts)',
      crewChoreo: 'நடன இயக்கம்',
      crewArt: 'கலை இயக்கம் (Art)',
      crewMakeup: 'ஒப்பனை (Make-up)',
      crewCostumes: 'ஆடை வடிவமைப்பு',
      crewSoundDesign: 'ஒலி வடிவமைப்பு & Mixing',
      crewSoundRec: 'ஒலிப்பதிவு',
      crewDi: 'DI வண்ண அமைப்பு',
      crewPost: 'Post Production மேற்பார்வை',
      crewProdSup: 'தயாரிப்பு மேற்பார்வை',
      crewProdCtrl: 'தயாரிப்பு கட்டுப்பாட்டாளர்',
      crewLineProd: 'Line Producer',
      crewProdMgr: 'தயாரிப்பு மேலாளர்',
      crewAdmin: 'அலுவலக நிர்வாகம்',
      crewStills: 'புகைப்படம் & போஸ்டர்கள்',
      quizKicker: 'ஜாலியான Comedy-Horror சோதனை',
      quizHeading: 'அமெரிக்கா ஆவி பங்களாவில் நீங்கள் தப்பிப்பீர்களா?',
      quizLead: '3 வேடிக்கையான பேய் பங்களா கேள்விகளுக்குப் பதில் சொல்லி உங்கள் Opening-Night பட்டத்தைத் தெரிந்து கொள்ளுங்கள்!',
      quizProgress: (step, total) => `கேள்வி ${step} / ${total}`,
      quizFindTheatreBtn: '🎟️ டிசம்பர் 11 திரையரங்கைத் தேடு',
      quizRestartBtn: 'மீண்டும் விளையாடு',
      footerCredit: 'Jeevan Films வழங்கும் • இசை: Jeevan Records • டிசம்பர் 11, 2026 உலகளாவிய வெளியீடு',
      footerDisclaimer: 'காட்சி நேரங்கள் (Showtimes) அந்தந்த திரையரங்குகளின் அட்டவணைக்கு உட்பட்டவை. செல்வதற்கு முன் உறுதி செய்து கொள்ளவும்.',
      footerTheatres: 'U.S. திரையரங்குகள் (27)',
      mobBarTheatres: 'தியேட்டர்கள்',
      mobBarTrailer: 'Trailer',
      closeBtn: '✕ மூடு',
      prevBtn: '← முந்தைய',
      nextBtn: 'அடுத்த →',
      trailerModalTitle: '▶ அமெரிக்கா ஆவி — அதிகாரப்பூர்வ Trailer & வீடியோக்கள்',
      modalBookingTitle: 'அதிகாரப்பூர்வ டிக்கெட் இணையதளம்',
      modalCopyUrl: 'URL நகலெடு',
      modalCopyLink: 'இணைப்பை நகலெடு',
      modalOpenTicket: 'டிக்கெட் பக்கம் திற ↗',
      modalFandango: 'Fandango Showtimes ↗',
      modalChainPage: (chain) => `${chain} பக்கம் ↗`,
      modalMap: 'OpenStreetMap ↗',
      modalCopyInvite: '📋 நண்பர்களுக்கு விவரம் நகலெடு',
      modalSaveTheatre: '☆ திரையரங்கைச் சேமி',
      modalSavedTheatre: '★ சேமிக்கப்பட்டது',
      modalOpeningLine: (city, stateName) => `${city}, ${stateName} • வெள்ளி, டிசம்பர் 11, 2026 வெளியீடு • தமிழ் (English Subtitles)`,
      modalPreviewTip: 'குறிப்பு: Preview திரையில் வெளி இணைப்புகள் திறக்கப்படவில்லை என்றால், மேலே உள்ள URL நகலெடு பட்டனை அழுத்தி உங்கள் Browser-இல் ஒட்டி Showtimes பார்க்கவும்.',
      modalYoutubeBtn: 'YouTube-இல் பார்க்க ↗',
      modalVideoTip: 'குறிப்பு: Preview திரையில் YouTube திறப்பது தடுக்கப்படலாம். YouTube-இல் பார்க்க ↗ அல்லது இணைப்பை நகலெடு பட்டனைப் பயன்படுத்தி Browser-இல் உடனே பார்க்கவும்.',
      toastSaved: (name, city, st) => `${name} (${city}, ${st}) சேமிக்கப்பட்டது`,
      toastRemoved: (name) => `${name} சேமிப்பிலிருந்து நீக்கப்பட்டது`,
      toastCopiedDetails: 'திரையரங்கு விவரம் & டிக்கெட் இணைப்பு நகலெடுக்கப்பட்டது!',
      toastCopiedUrl: 'டிக்கெட் URL நகலெடுக்கப்பட்டது!',
      toastCopiedInvite: 'நண்பர்களுக்கான அழைப்பு விவரம் நகலெடுக்கப்பட்டது!',
      toastCopiedVideo: 'YouTube இணைப்பு நகலெடுக்கப்பட்டது!',
      toastLanternOn: '🔦 Flashlight எரிகிறது — சுற்றிப் பாருங்கள்!',
      toastLanternOff: 'Flashlight அணைக்கப்பட்டது',
      toastLangSwitched: 'தமிழ் மொழிக்கு மாற்றப்பட்டது',
      introSkip: 'தவிர்க்க ✕',
      introPresents: 'Jeevan Films வழங்கும் • Maaveeran Napoleon',
      introTitle: 'அமெரிக்கா <span class="intro-aavi">ஆவி</span>',
      introTagline: 'Comedy Horror • டிசம்பர் 11, 2026 உலகளாவிய வெளியீடு',
      introOpenBtn: '🔓 கதவைத் திறக்க தட்டவும்',
      introHint: 'Nashville திகில் பங்களாவிற்குள் நுழைய தைரியம் உள்ளதா?...' ,
      replayIntroBtn: '🚪 நுழைவுக் காட்சியை மீண்டும் பார்'
    }
  };

  const VIDEOS = [
    {
      key: 'official',
      title: { en: 'AMERICA AAVI — Official Trailer', ta: 'அமெரிக்கா ஆவி — அதிகாரப்பூர்வ Trailer' },
      subtitle: {
        en: 'Starring Maaveeran Napoleon • Written & Directed by Thanjai JPR • Jeevan Films',
        ta: 'நடிப்பு: Maaveeran Napoleon • எழுத்து & இயக்கம்: Thanjai JPR • Jeevan Films'
      },
      url: 'https://www.youtube.com/watch?v=8d6crXSbbI0'
    },
    {
      key: 'teaser',
      title: { en: 'America Aavi — First Look Poster & Teaser', ta: 'அமெரிக்கா ஆவி — First Look Poster & Teaser' },
      subtitle: {
        en: 'Sneak peek inside the haunted Nashville estate',
        ta: 'Nashville திகில் பங்களாவிற்குள் முதல் பார்வை'
      },
      url: 'https://www.youtube.com/watch?v=vafR2rNE6dE'
    },
    {
      key: 'launch',
      title: { en: 'Audio & Trailer Launch — Actor Napoleon Speech', ta: 'Audio & Trailer வெளியீட்டு விழா — Napoleon உரை' },
      subtitle: {
        en: 'Behind the making of the first Tamil film shot entirely in the United States',
        ta: 'அமெரிக்காவில் முழுமையாகப் படமாக்கப்பட்ட முதல் தமிழ் படத்தின் உருவாக்க அனுபவங்கள்'
      },
      url: 'https://www.youtube.com/watch?v=3eMPg2j5ThA'
    }
  ];

  // Complete Official U.S. Theatre List (27 Theatres across 18 States) — Theater/City/Chain/Format kept in English
  const THEATRES = [
    { id: 1, state: 'AZ', stateName: 'Arizona', city: 'Chandler', theater: 'Chandler Fashion 20', chain: 'HARK', chainName: 'Harkins Theatres', format: 'Standard', ticketUrl: HARKINS_MOVIE_URL, chainHome: 'https://www.harkins.com/locations/chandler-fashion-20' },
    { id: 2, state: 'CA', stateName: 'California', city: 'Fremont', theater: 'Cine Lounge 7', chain: 'CLG', chainName: 'Cine Lounge', format: 'Standard', ticketUrl: FANDANGO_URL, chainHome: 'https://www.cinelounge.com/' },
    { id: 3, state: 'CA', stateName: 'California', city: 'Norwalk', theater: 'Norwalk 20', chain: 'AMC', chainName: 'AMC Theatres', format: 'Standard', ticketUrl: FANDANGO_URL, chainHome: 'https://www.amctheatres.com/movie-theatres/los-angeles/amc-norwalk-20' },
    { id: 4, state: 'CA', stateName: 'California', city: 'Orange', theater: 'Orange 30', chain: 'AMC', chainName: 'AMC Theatres', format: 'Standard', ticketUrl: FANDANGO_URL, chainHome: 'https://www.amctheatres.com/movie-theatres/los-angeles/amc-orange-30' },
    { id: 5, state: 'CO', stateName: 'Colorado', city: 'Aurora', theater: 'Century Aurora + XD', chain: 'CNMK', chainName: 'Cinemark', format: 'XD', ticketUrl: FANDANGO_URL, chainHome: 'https://www.cinemark.com/theatres/co-aurora/century-aurora-and-xd' },
    { id: 6, state: 'DE', stateName: 'Delaware', city: 'Newark', theater: 'Peoples Plaza Stadium 17', chain: 'REG', chainName: 'Regal', format: 'Standard', ticketUrl: 'https://www.regmovies.com/theatres/regal-peoples-plaza-0133', chainHome: REGAL_MOVIE_URL },
    { id: 7, state: 'FL', stateName: 'Florida', city: 'Gainesville', theater: 'Royal Park Stadium 16', chain: 'REG', chainName: 'Regal', format: 'Standard', ticketUrl: 'https://www.regmovies.com/theatres/regal-royal-park-1860', chainHome: REGAL_MOVIE_URL },
    { id: 8, state: 'FL', stateName: 'Florida', city: 'Jacksonville', theater: 'Avenues Stadium 20 & RPX', chain: 'REG', chainName: 'Regal', format: 'RPX', ticketUrl: REGAL_MOVIE_URL, chainHome: 'https://www.regmovies.com/' },
    { id: 9, state: 'FL', stateName: 'Florida', city: 'Orlando', theater: 'Cinemark Orlando + XD', chain: 'CNMK', chainName: 'Cinemark', format: 'XD', ticketUrl: FANDANGO_URL, chainHome: 'https://www.cinemark.com/theatres/fl-orlando/cinemark-orlando-and-xd' },
    { id: 10, state: 'FL', stateName: 'Florida', city: 'Tallahassee', theater: 'Tallahassee 20', chain: 'AMC', chainName: 'AMC Theatres', format: 'Standard', ticketUrl: FANDANGO_URL, chainHome: 'https://www.amctheatres.com/movie-theatres/tallahassee/amc-tallahassee-20' },
    { id: 11, state: 'FL', stateName: 'Florida', city: 'Tampa', theater: 'Veterans Expressway 24', chain: 'AMC', chainName: 'AMC Theatres', format: 'Standard', ticketUrl: FANDANGO_URL, chainHome: 'https://www.amctheatres.com/movie-theatres/tampa-st-petersburg/amc-veterans-24' },
    { id: 12, state: 'GA', stateName: 'Georgia', city: 'Johns Creek', theater: 'Medlock Crossing Stadium 18 & RPX', chain: 'REG', chainName: 'Regal', format: 'RPX', ticketUrl: 'https://www.regmovies.com/theatres/regal-medlock-crossing-rpx-0354', chainHome: REGAL_MOVIE_URL },
    { id: 13, state: 'IL', stateName: 'Illinois', city: 'Niles', theater: 'Cine Lounge 5', chain: 'CLG', chainName: 'Cine Lounge', format: 'Standard', ticketUrl: FANDANGO_URL, chainHome: 'https://www.cinelounge.com/' },
    { id: 14, state: 'MA', stateName: 'Massachusetts', city: 'Marlborough', theater: 'Solomon Pond Stadium 15', chain: 'REG', chainName: 'Regal', format: 'Standard', ticketUrl: REGAL_MOVIE_URL, chainHome: 'https://www.regmovies.com/' },
    { id: 15, state: 'MO', stateName: 'Missouri', city: 'St Louis', theater: 'Ronnies Cinema 20', chain: 'MARCUS', chainName: 'Marcus Theatres', format: 'Standard', ticketUrl: 'https://www.marcustheatres.com/theatre-locations/ronnies-cinema-st-louis', chainHome: FANDANGO_URL },
    { id: 16, state: 'NC', stateName: 'North Carolina', city: 'Charlotte', theater: 'Pavillion 22', chain: 'AMC', chainName: 'AMC Theatres', format: 'Standard', ticketUrl: FANDANGO_URL, chainHome: 'https://www.amctheatres.com/movie-theatres/charlotte/amc-northlake-14' },
    { id: 17, state: 'NC', stateName: 'North Carolina', city: 'Concord', theater: 'Concord Mills 24', chain: 'AMC', chainName: 'AMC Theatres', format: 'Standard', ticketUrl: FANDANGO_URL, chainHome: 'https://www.amctheatres.com/movie-theatres/charlotte/amc-concord-mills-24' },
    { id: 18, state: 'NJ', stateName: 'New Jersey', city: 'South Plainfield', theater: 'Hadley Theatre Stadium 16', chain: 'REG', chainName: 'Regal', format: 'Standard', ticketUrl: 'https://www.regmovies.com/theatres/regal-hadley-theatre-0370', chainHome: REGAL_MOVIE_URL },
    { id: 19, state: 'NY', stateName: 'New York', city: 'Albany', theater: 'Crossgates Stadium 18 & IMAX', chain: 'REG', chainName: 'Regal', format: 'IMAX', ticketUrl: 'https://www.regmovies.com/theatres/regal-crossgates-1737', chainHome: REGAL_MOVIE_URL },
    { id: 20, state: 'OH', stateName: 'Ohio', city: 'Columbus', theater: 'Easton Town Center 24', chain: 'AMC', chainName: 'AMC Theatres', format: 'Standard', ticketUrl: FANDANGO_URL, chainHome: 'https://www.amctheatres.com/movie-theatres/columbus/amc-dine-in-easton-town-center-30' },
    { id: 21, state: 'OR', stateName: 'Oregon', city: 'Beaverton', theater: 'Cedar Hills 16', chain: 'CNMK', chainName: 'Cinemark', format: 'Standard', ticketUrl: FANDANGO_URL, chainHome: 'https://www.cinemark.com/theatres/or-beaverton/century-cedar-hills-16' },
    { id: 22, state: 'TN', stateName: 'Tennessee', city: 'Nashville', theater: 'Hollywood Stadium 18 & RPX', chain: 'REG', chainName: 'Regal', format: 'RPX', filmingCity: true, ticketUrl: 'https://www.regmovies.com/theatres/regal-hollywood-rpx-nashville-0489', chainHome: REGAL_MOVIE_URL },
    { id: 23, state: 'TX', stateName: 'Texas', city: 'Pflugerville', theater: 'Tinseltown 20 + XD', chain: 'CNMK', chainName: 'Cinemark', format: 'XD', ticketUrl: FANDANGO_URL, chainHome: 'https://www.cinemark.com/theatres/tx-pflugerville/cinemark-tinseltown-20-and-xd' },
    { id: 24, state: 'TX', stateName: 'Texas', city: 'Plano', theater: 'Legacy 24 + XD', chain: 'CNMK', chainName: 'Cinemark', format: 'XD', ticketUrl: FANDANGO_URL, chainHome: 'https://www.cinemark.com/theatres/tx-plano/cinemark-legacy-and-xd' },
    { id: 25, state: 'TX', stateName: 'Texas', city: 'Sugarland', theater: 'First Colony 24', chain: 'AMC', chainName: 'AMC Theatres', format: 'Standard', ticketUrl: FANDANGO_URL, chainHome: 'https://www.amctheatres.com/movie-theatres/houston/amc-first-colony-24' },
    { id: 26, state: 'VA', stateName: 'Virginia', city: 'Ashburn', theater: 'Fox Stadium 16 & IMAX', chain: 'REG', chainName: 'Regal', format: 'IMAX', ticketUrl: 'https://www.regmovies.com/theatres/regal-fox-1869', chainHome: REGAL_MOVIE_URL },
    { id: 27, state: 'WA', stateName: 'Washington', city: 'Bellevue', theater: 'Lincoln Square Cinema', chain: 'CNMK', chainName: 'Cinemark', format: 'Standard', ticketUrl: FANDANGO_URL, chainHome: 'https://www.cinemark.com/theatres/wa-bellevue/cinemark-lincoln-square-cinemas-and-imax' }
  ];

  const GALLERY_ITEMS = [
    {
      src: 'assets/mansion-banner.png',
      title: { en: 'At the Gates of the Haunted Estate', ta: 'திகில் பங்களாவின் வாசலில்' },
      caption: {
        en: 'Widescreen banner featuring Maaveeran Napoleon and cast outside the misty Nashville mansion gates.',
        ta: 'பனி சூழ்ந்த Nashville பங்களா வாசலில் Maaveeran Napoleon மற்றும் படக்குழுவினர்.'
      }
    },
    {
      src: 'assets/main-poster.jpg',
      title: { en: 'Official Theatrical Release Poster', ta: 'அதிகாரப்பூர்வ வெளியீட்டு போஸ்டர்' },
      caption: {
        en: 'Worldwide December 11, 2026 release — Comedy Horror starring Maaveeran Napoleon, written & directed by Thanjai JPR.',
        ta: 'டிசம்பர் 11, 2026 உலகளாவிய வெளியீடு — Maaveeran Napoleon நடிக்கும் Thanjai JPR-இன் Comedy Horror திரைப்படம்.'
      }
    },
    {
      src: 'assets/theatre-list-poster.jpg',
      title: { en: 'Official U.S. Theatre List Poster', ta: 'அதிகாரப்பூர்வ U.S. திரையரங்கு பட்டியல் போஸ்டர்' },
      caption: {
        en: 'All 27 U.S. cinemas across 18 states screening America Aavi starting December 11.',
        ta: 'டிசம்பர் 11 முதல் அமெரிக்காவின் 18 மாநிலங்களில் 27 திரையரங்குகளில் அமெரிக்கா ஆவி.'
      }
    },
    {
      src: 'assets/ensemble-launch-poster.png',
      title: { en: 'Audio & Trailer Launch Ensemble Poster', ta: 'Audio & Trailer வெளியீட்டு போஸ்டர்' },
      caption: {
        en: 'Introducing 200+ U.S.-based debutant professionals from over 40 countries alongside Maaveeran Napoleon.',
        ta: 'Maaveeran Napoleon உடன் 40+ நாடுகளைச் சேர்ந்த 200+ அமெரிக்கப் புதுமுகக் கலைஞர்கள்.'
      }
    }
  ];

  const GHOST_QUIPS = {
    en: [
      '"200 doctors, scientists & engineers on set—and not a single one could debug the ghost!"',
      '"This Aavi does not haunt empty seats. Reserve yours for December 11!"',
      '"First Tamil ghost to hold a valid Tennessee zip code and a 3.5-acre backyard."',
      '"Warning: Side effects include sudden goosebumps followed immediately by uncontrollable laughter."',
      '"Why did the America Aavi cross the haunted hallway? To grab extra buttered popcorn!"',
      '"Even ghosts respect Maaveeran Napoleon\'s cowboy hat and mustache."'
    ],
    ta: [
      '"200 டாக்டர்கள், Engineers, விஞ்ஞானிகள் செட்டில் இருந்தாங்க — ஆனா ஒருத்தரால கூட ஆவியை debug பண்ண முடியல!"',
      '"இந்த ஆவி காலி சீட்களைப் பார்த்து பயமுறுத்தாது — டிசம்பர் 11-க்கு உடனே டிக்கெட் புக் பண்ணுங்க!"',
      '"அமெரிக்காவில் சொந்த 3.5 ஏக்கர் பங்களாவுடன் வசிக்கும் முதல் தமிழ் ஆவி இதுதான்!"',
      '"எச்சரிக்கை: திடீரென பயம் வந்து, அடுத்த நொடியே வயிறு வலிக்க சிரிப்பு வரும்!"',
      '"அமெரிக்கா ஆவி ஏன் இருட்டு காரிடாரைத் தாண்டி ஓடிச்சு? எக்ஸ்ட்ரா பட்டர் பாப்கார்ன் வாங்கத்தான்!"',
      '"Maaveeran Napoleon-இன் Cowboy ஹேட்டும் மீசையும் பார்த்தா ஆவிக்கே மரியாதை வரும்!"'
    ]
  };

  const QUIZ_QUESTIONS = {
    en: [
      {
        q: '1. Midnight in the Nashville mansion. The Wi-Fi drops and the hallway lantern flickers green. Your immediate move?',
        options: [
          { text: 'Put on sunglasses indoors like Napoleon and ask the ghost for rent.', type: 'boss' },
          { text: 'Open a Jira ticket, reboot the router, and blame DNS.', type: 'techie' },
          { text: 'Offer the ghost hot filter coffee and invite it to dance.', type: 'host' }
        ]
      },
      {
        q: '2. You hear spooky footsteps right behind you on the wooden porch. What do you yell?',
        options: [
          { text: '"Who goes there? Step into the spotlight—we have a scene to shoot!"', type: 'boss' },
          { text: '"Relax everybody, I watched 47 horror movies, nobody split up!"', type: 'techie' },
          { text: '"Aavi-ji, please wait until after intermission snacks!"', type: 'host' }
        ]
      },
      {
        q: '3. The ghost finally appears holding party balloons. How do you handle opening night?',
        options: [
          { text: 'Lead the whole crew straight to the nearest IMAX/RPX screen.', type: 'boss' },
          { text: 'Record a reaction vlog and double-check the showtime twice.', type: 'techie' },
          { text: 'Befriend the ghost so it saves the best middle-row seats.', type: 'host' }
        ]
      }
    ],
    ta: [
      {
        q: '1. நள்ளிரவு Nashville பங்களா. திடீரென Wi-Fi கட் ஆகி, ஹால் விளக்கு பச்சை நிறத்தில் மினுமினுக்கிறது. நீங்கள் என்ன செய்வீர்கள்?',
        options: [
          { text: 'Napoleon மாதிரி வீட்டுக்குள்ளேயே கூலிங் கிளாஸ் போட்டுட்டு ஆவிகிட்ட வாடகை கேட்பேன்!', type: 'boss' },
          { text: 'உடனே ஒரு Jira ticket போட்டு, Router-ஐ reboot பண்ணிட்டு DNS மேல பழி போடுவேன்!', type: 'techie' },
          { text: 'ஆவிக்கு சூடா ஃபில்டர் காபி கொடுத்து, கூடவே ஒரு குத்து டான்ஸ் ஆடக் கூப்பிடுவேன்!', type: 'host' }
        ]
      },
      {
        q: '2. மர வராண்டாவில் உங்களுக்குப் பின்னால் மர்மமான காலடிச் சத்தம் கேட்கிறது. என்ன கத்துவீர்கள்?',
        options: [
          { text: '"யாருப்பா அது? வெளிச்சத்துக்கு வாங்க — ஷூட்டிங் ரெடியா இருக்கு!"', type: 'boss' },
          { text: '"யாரும் தனியாப் போகாதீங்க! நான் 47 Horror படம் பார்த்திருக்கேன்!"', type: 'techie' },
          { text: '"ஆவி-ஜி, ப்ளீஸ் Intermission சமோசா வாங்குற வரைக்கும் வெயிட் பண்ணுங்க!"', type: 'host' }
        ]
      },
      {
        q: '3. கடைசியில் ஆவி கையில் பலூன்களோடு சிரித்துக்கொண்டே தோன்றுகிறது. Opening Night பிளான் என்ன?',
        options: [
          { text: 'முழு நண்பர்கள் குழுவையும் நேரா பக்கத்து IMAX/RPX தியேட்டருக்குக் கூட்டிட்டுப் போவேன்!', type: 'boss' },
          { text: 'ஒரு Reaction Vlog எடுத்துட்டு Showtime-ஐ ரெண்டு தடவை உறுதிப்படுத்துவேன்!', type: 'techie' },
          { text: 'ஆவியோட ஃப்ரெண்ட் ஆகி, தியேட்டர்ல சென்டர் சீட் பிடிக்கச் சொல்லிடுவேன்!', type: 'host' }
        ]
      }
    ]
  };

  const QUIZ_RESULTS = {
    en: {
      boss: {
        badge: 'Opening Night Archetype',
        title: 'The Fearless Ghostbuster',
        desc: 'Ghosts take one look at your confidence and politely step aside. You belong front-and-center on December 11 leading the whistle-worthy applause.'
      },
      techie: {
        badge: 'Opening Night Archetype',
        title: 'The Panicking Debug Genius',
        desc: 'Just like the 200+ real-life engineers, doctors, and scientists in America Aavi, you try logic first—right before sprinting down the hallway laughing!'
      },
      host: {
        badge: 'Opening Night Archetype',
        title: 'The Friendly Aavi Diplomat',
        desc: 'Why run from a haunted mansion when you can turn it into a party? You are here for the comedy, music, popcorn, and pure family fun.'
      }
    },
    ta: {
      boss: {
        badge: 'உங்கள் Opening Night பட்டம்',
        title: 'பயமறியா ஆவி வேட்டையாளர்',
        desc: 'உங்கள் தைரியத்தைப் பார்த்தாலே பேய்கள் மரியாதையாக வழிவிடும்! டிசம்பர் 11 அன்று தியேட்டரில் விசில் பறக்கக் கொண்டாட வேண்டியவர் நீங்கள்தான்.'
      },
      techie: {
        badge: 'உங்கள் Opening Night பட்டம்',
        title: 'பதறும் Debug மேதை',
        desc: 'அமெரிக்கா ஆவியில் நடித்த 200+ Engineers, டாக்டர்கள் மற்றும் விஞ்ஞானிகள் போலவே, முதலில் லாஜிக் தேடுவீர்கள் — அடுத்த நொடி சிரித்துக்கொண்டே ஓடுவீர்கள்!'
      },
      host: {
        badge: 'உங்கள் Opening Night பட்டம்',
        title: 'ஆவியின் அன்பு நண்பர்',
        desc: 'பேய் பங்களாவைக் கூட திருவிழாவாக மாற்றும் ஆள் நீங்கள்! காமெடி, பாடல், பாப்கார்ன் மற்றும் குடும்பக் கொண்டாட்டமே உங்கள் இலக்கு.'
      }
    }
  };

  // App State
  let lang = 'en';
  let activeState = 'ALL';
  let activeChain = 'ALL';
  let activeFormat = 'ALL';
  let searchQuery = '';
  let savedOnly = false;
  let viewMode = 'cards';
  let savedIds = new Set();
  let quipIndex = 0;
  let lightboxIdx = 0;
  let quizStep = 0;
  let quizScores = { boss: 0, techie: 0, host: 0 };
  let activeTheatreModalId = null;
  let activeTrailerFocus = 'official';

  try {
    const savedLang = localStorage.getItem('america_aavi_lang');
    if (savedLang === 'ta' || savedLang === 'en') lang = savedLang;
    const stored = JSON.parse(localStorage.getItem('america_aavi_saved') || '[]');
    if (Array.isArray(stored)) savedIds = new Set(stored);
  } catch (_) {}

  function t(key) {
    return I18N[lang][key] !== undefined ? I18N[lang][key] : I18N.en[key];
  }

  function saveToStorage() {
    try {
      localStorage.setItem('america_aavi_saved', JSON.stringify(Array.from(savedIds)));
      localStorage.setItem('america_aavi_lang', lang);
    } catch (_) {}
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  function copyTextSafely(text, successMsg) {
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try {
        document.execCommand('copy');
        showToast(successMsg || 'Copied!');
      } catch (_) {
        showToast('Select the link box to copy.');
      }
      document.body.removeChild(ta);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg || 'Copied!')).catch(fallback);
    } else {
      fallback();
    }
  }

  function getOsmMapUrl(item) {
    const q = encodeURIComponent(`${item.theater}, ${item.city}, ${item.state}`);
    return `https://www.openstreetmap.org/search?query=${q}`;
  }

  // Apply Language Across Entire Page
  function applyLanguage(newLang, announce) {
    lang = newLang === 'ta' ? 'ta' : 'en';
    document.documentElement.lang = lang;
    document.body.classList.toggle('lang-ta', lang === 'ta');
    saveToStorage();

    // Update all switcher buttons (intro + top header + mobile bottom bar)
    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      const isActive = btn.dataset.setLang === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
    const mobLangLabel = document.getElementById('mob-lang-label');
    if (mobLangLabel) {
      mobLangLabel.textContent = lang === 'en' ? 'தமிழ்' : 'English';
    }

    // Translate static DOM hooks
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = t(el.dataset.i18n);
      if (typeof val === 'string') el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const val = t(el.dataset.i18nHtml);
      if (typeof val === 'string') el.innerHTML = val;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const val = t(el.dataset.i18nPlaceholder);
      if (typeof val === 'string') el.setAttribute('placeholder', val);
    });

    // Update mobile filter button label if open
    const filterPanel = document.getElementById('theatre-secondary-filters');
    const filterToggle = document.getElementById('mobile-filter-toggle');
    if (filterPanel && filterToggle) {
      filterToggle.textContent = filterPanel.classList.contains('open') ? t('filtersBtnClose') : t('filtersBtn');
    }

    // Re-render dynamic views
    renderQuip();
    renderStatePills();
    renderTheatres();
    renderQuiz();
    updateCountdownText();

    // Refresh any open modals
    if (document.getElementById('theatre-modal').classList.contains('open') && activeTheatreModalId !== null) {
      openTheatreModal(activeTheatreModalId);
    }
    if (document.getElementById('trailer-modal').classList.contains('open')) {
      openTrailerModal(activeTrailerFocus);
    }
    if (document.getElementById('lightbox-modal').classList.contains('open')) {
      openLightbox(lightboxIdx);
    }

    if (announce) showToast(t('toastLangSwitched'));
  }

  function renderQuip() {
    const quips = GHOST_QUIPS[lang];
    const numEl = document.getElementById('quip-num');
    const txtEl = document.getElementById('quip-text');
    if (numEl) numEl.textContent = String((quipIndex % quips.length) + 1);
    if (txtEl) txtEl.textContent = quips[quipIndex % quips.length];
  }

  // 1. Live Countdown to December 11, 2026
  const RELEASE_TS = new Date('2026-12-11T00:00:00-05:00').getTime();

  function updateCountdownText() {
    const diff = RELEASE_TS - Date.now();
    const statusEl = document.getElementById('countdown-status-label');
    if (statusEl) {
      statusEl.textContent = diff <= 0 ? t('cdNowPlaying') : t('cdStatus');
    }
  }

  function initCountdown() {
    const dEl = document.getElementById('cd-days');
    const hEl = document.getElementById('cd-hours');
    const mEl = document.getElementById('cd-mins');
    const sEl = document.getElementById('cd-secs');

    function tick() {
      const diff = RELEASE_TS - Date.now();
      updateCountdownText();
      if (diff <= 0) {
        if (dEl) dEl.textContent = '00';
        if (hEl) hEl.textContent = '00';
        if (mEl) mEl.textContent = '00';
        if (sEl) sEl.textContent = '00';
        return;
      }
      if (dEl) dEl.textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
      if (hEl) hEl.textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, '0');
      if (mEl) mEl.textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, '0');
      if (sEl) sEl.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
    }

    tick();
    setInterval(tick, 1000);
  }

  // 2. State Filter Pills & Theatre Directory
  function renderStatePills() {
    const strip = document.getElementById('state-strip');
    if (!strip) return;

    const counts = {};
    THEATRES.forEach((item) => {
      counts[item.state] = (counts[item.state] || 0) + 1;
    });
    const states = Object.keys(counts).sort();

    let html = `<button type="button" class="state-pill ${activeState === 'ALL' ? 'active' : ''}" data-state="ALL">${t('allStatesBtn')} <span class="count">(${THEATRES.length})</span></button>`;
    states.forEach((st) => {
      html += `<button type="button" class="state-pill ${activeState === st ? 'active' : ''}" data-state="${st}">${st} <span class="count">(${counts[st]})</span></button>`;
    });
    strip.innerHTML = html;

    strip.querySelectorAll('.state-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeState = btn.dataset.state;
        renderStatePills();
        renderTheatres();
      });
    });
  }

  function getFilteredTheatres() {
    const q = searchQuery.trim().toLowerCase();
    return THEATRES.filter((item) => {
      if (activeState !== 'ALL' && item.state !== activeState) return false;
      if (activeChain !== 'ALL' && item.chain !== activeChain) return false;
      if (activeFormat !== 'ALL' && item.format !== activeFormat) return false;
      if (savedOnly && !savedIds.has(item.id)) return false;
      if (q) {
        const hay = `${item.state} ${item.stateName} ${item.city} ${item.theater} ${item.chain} ${item.chainName} ${item.format}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderTheatres() {
    const list = getFilteredTheatres();
    const cardsEl = document.getElementById('theatre-cards-container');
    const tableEl = document.getElementById('theatre-table-container');
    const emptyEl = document.getElementById('theatre-empty');
    const summaryEl = document.getElementById('theatre-results-summary');
    const resetBtn = document.getElementById('reset-filters-btn');
    const savedCountEl = document.getElementById('saved-count');

    if (savedCountEl) savedCountEl.textContent = String(savedIds.size);

    const hasFilters =
      activeState !== 'ALL' || activeChain !== 'ALL' || activeFormat !== 'ALL' || searchQuery.trim() !== '' || savedOnly;
    if (resetBtn) resetBtn.hidden = !hasFilters;

    if (summaryEl) {
      summaryEl.innerHTML = t('showingSummary')(list.length, THEATRES.length, activeState);
    }

    if (list.length === 0) {
      cardsEl.hidden = true;
      tableEl.hidden = true;
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;

    if (viewMode === 'cards') {
      cardsEl.hidden = false;
      tableEl.hidden = true;

      cardsEl.innerHTML = list
        .map((item) => {
          const isSaved = savedIds.has(item.id);
          return `
            <article class="ticket-card">
              <div class="ticket-top">
                <div class="ticket-badges">
                  <div class="ticket-left-tags">
                    <span class="state-tag">${item.state}</span>
                    <span class="chain-tag" title="${item.chainName}">${item.chain}</span>
                    ${item.format !== 'Standard' ? `<span class="format-tag">${item.format}</span>` : ''}
                    ${item.filmingCity ? `<span class="filming-tag">${t('filmingCity')}</span>` : ''}
                  </div>
                  <button
                    type="button"
                    class="save-btn ${isSaved ? 'saved' : ''}"
                    data-save-id="${item.id}"
                    aria-label="${isSaved ? 'Remove' : 'Save'} ${item.theater}"
                  >
                    ${isSaved ? '★' : '☆'}
                  </button>
                </div>
                <h3 class="ticket-theatre">${item.theater}</h3>
                <p class="ticket-city">${item.city}, ${item.stateName} &bull; ${item.chainName}</p>
              </div>
              <div class="ticket-perf" aria-hidden="true"></div>
              <div class="ticket-actions">
                <button type="button" class="ticket-link-primary" data-open-theatre="${item.id}">
                  ${t('ticketsCta')}
                </button>
                <div class="ticket-mini-btns">
                  <button type="button" class="mini-btn" data-copy-id="${item.id}">${t('copyInfoBtn')}</button>
                </div>
              </div>
            </article>
          `;
        })
        .join('');
    } else {
      cardsEl.hidden = true;
      tableEl.hidden = false;

      tableEl.innerHTML = `
        <table class="theatre-table">
          <thead>
            <tr>
              <th>${t('thState')}</th>
              <th>${t('thCity')}</th>
              <th>${t('thTheater')}</th>
              <th>${t('thChain')}</th>
              <th>${t('thFormat')}</th>
              <th>${t('thActions')}</th>
            </tr>
          </thead>
          <tbody>
            ${list
              .map((item) => {
                const isSaved = savedIds.has(item.id);
                return `
                  <tr>
                    <td><span class="state-tag">${item.state}</span></td>
                    <td>${item.city}</td>
                    <td class="col-theater">
                      ${item.theater}
                      ${item.filmingCity ? ` <span class="filming-tag">${t('filmingCity')}</span>` : ''}
                    </td>
                    <td><span class="chain-tag">${item.chain}</span></td>
                    <td>${item.format !== 'Standard' ? `<span class="format-tag">${item.format}</span>` : 'Standard'}</td>
                    <td style="white-space:nowrap;">
                      <button type="button" class="mini-btn" style="color:var(--amber);border-color:rgba(242,184,48,0.4);margin-right:0.45rem;" data-open-theatre="${item.id}">${t('ticketsShort')}</button>
                      <button type="button" class="mini-btn" data-save-id="${item.id}">${isSaved ? t('savedShort') : t('saveShort')}</button>
                    </td>
                  </tr>
                `;
              })
              .join('')}
          </tbody>
        </table>
      `;
    }

    document.querySelectorAll('[data-open-theatre]').forEach((btn) => {
      btn.addEventListener('click', () => openTheatreModal(Number(btn.dataset.openTheatre)));
    });

    document.querySelectorAll('[data-save-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.saveId);
        const theatre = THEATRES.find((x) => x.id === id);
        if (savedIds.has(id)) {
          savedIds.delete(id);
          showToast(t('toastRemoved')(theatre.theater));
        } else {
          savedIds.add(id);
          showToast(t('toastSaved')(theatre.theater, theatre.city, theatre.state));
        }
        saveToStorage();
        renderTheatres();
      });
    });

    document.querySelectorAll('[data-copy-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = THEATRES.find((x) => x.id === Number(btn.dataset.copyId));
        const text = `America Aavi (Opening Dec 11, 2026) — ${item.theater}, ${item.city}, ${item.state} (${item.chainName}) | Tickets: ${item.ticketUrl}`;
        copyTextSafely(text, t('toastCopiedDetails'));
      });
    });
  }

  function resetFilters() {
    activeState = 'ALL';
    activeChain = 'ALL';
    activeFormat = 'ALL';
    searchQuery = '';
    savedOnly = false;
    const searchInput = document.getElementById('theatre-search');
    const chainSel = document.getElementById('chain-filter');
    const fmtSel = document.getElementById('format-filter');
    const savedBtn = document.getElementById('saved-only-btn');
    if (searchInput) searchInput.value = '';
    if (chainSel) chainSel.value = 'ALL';
    if (fmtSel) fmtSel.value = 'ALL';
    if (savedBtn) {
      savedBtn.setAttribute('aria-pressed', 'false');
      savedBtn.style.borderColor = '';
      savedBtn.style.color = '';
    }
    renderStatePills();
    renderTheatres();
  }

  // 3. In-Page Theatre Booking Modal
  function openTheatreModal(id) {
    const item = THEATRES.find((x) => x.id === id);
    if (!item) return;
    activeTheatreModalId = id;
    const modal = document.getElementById('theatre-modal');
    const titleEl = document.getElementById('theatre-modal-title');
    const bodyEl = document.getElementById('theatre-modal-body');

    const mapUrl = getOsmMapUrl(item);
    const shareText = `America Aavi (Dec 11 Release) — ${item.theater}, ${item.city}, ${item.state} (${item.chainName}) | Tickets: ${item.ticketUrl}`;

    titleEl.textContent = `🎟️ ${item.theater} (${item.city}, ${item.state})`;
    bodyEl.innerHTML = `
      <div class="modal-card-block">
        <div class="ticket-left-tags">
          <span class="state-tag">${item.state}</span>
          <span class="chain-tag">${item.chainName} (${item.chain})</span>
          ${item.format !== 'Standard' ? `<span class="format-tag">${item.format}</span>` : ''}
          ${item.filmingCity ? `<span class="filming-tag">${t('filmingCity')}</span>` : ''}
        </div>
        <h4>${item.theater}</h4>
        <p>${t('modalOpeningLine')(item.city, item.stateName)}</p>
      </div>

      <div class="modal-card-block">
        <h4>${t('modalBookingTitle')}</h4>
        <div class="url-copy-row">
          <input type="text" readonly class="url-readonly" value="${item.ticketUrl}" aria-label="Official ticket URL" onclick="this.select()" />
          <button type="button" class="btn btn-primary" id="modal-copy-ticket-url">${t('modalCopyUrl')}</button>
        </div>
        <div class="modal-action-row">
          <a href="${item.ticketUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-crimson">${t('modalOpenTicket')}</a>
          ${item.ticketUrl !== FANDANGO_URL ? `<a href="${FANDANGO_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">${t('modalFandango')}</a>` : ''}
          ${item.chainHome && item.chainHome !== item.ticketUrl ? `<a href="${item.chainHome}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">${t('modalChainPage')(item.chainName)}</a>` : ''}
          <a href="${mapUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">${t('modalMap')}</a>
        </div>
      </div>

      <div class="modal-action-row" style="justify-content:space-between;">
        <button type="button" class="btn btn-ghost" id="modal-copy-share">${t('modalCopyInvite')}</button>
        <button type="button" class="btn btn-ghost" id="modal-toggle-save">${savedIds.has(item.id) ? t('modalSavedTheatre') : t('modalSaveTheatre')}</button>
      </div>

      <p class="preview-tip">${t('modalPreviewTip')}</p>
    `;

    document.getElementById('modal-copy-ticket-url').addEventListener('click', () => {
      copyTextSafely(item.ticketUrl, t('toastCopiedUrl'));
    });
    document.getElementById('modal-copy-share').addEventListener('click', () => {
      copyTextSafely(shareText, t('toastCopiedInvite'));
    });
    document.getElementById('modal-toggle-save').addEventListener('click', () => {
      if (savedIds.has(item.id)) {
        savedIds.delete(item.id);
        showToast(t('toastRemoved')(item.theater));
      } else {
        savedIds.add(item.id);
        showToast(t('toastSaved')(item.theater, item.city, item.state));
      }
      saveToStorage();
      renderTheatres();
      openTheatreModal(item.id);
    });

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeTheatreModal() {
    activeTheatreModalId = null;
    document.getElementById('theatre-modal').classList.remove('open');
    document.body.style.overflow = '';
  }

  // 4. In-Page Trailer & Videos Modal
  function openTrailerModal(focusKey) {
    activeTrailerFocus = focusKey || 'official';
    const modal = document.getElementById('trailer-modal');
    const bodyEl = document.getElementById('trailer-modal-body');

    const sorted = [...VIDEOS].sort((a, b) => (a.key === activeTrailerFocus ? -1 : b.key === activeTrailerFocus ? 1 : 0));

    bodyEl.innerHTML = `
      ${sorted
        .map(
          (v, idx) => `
          <div class="modal-card-block" style="${idx === 0 ? 'border-color:rgba(242,184,48,0.45);' : ''}">
            <h4>${idx === 0 ? '▶ ' : ''}${v.title[lang]}</h4>
            <p>${v.subtitle[lang]}</p>
            <div class="url-copy-row">
              <input type="text" readonly class="url-readonly" value="${v.url}" aria-label="${v.title[lang]}" onclick="this.select()" />
              <button type="button" class="btn btn-primary" data-copy-video="${v.url}">${t('modalCopyLink')}</button>
            </div>
            <div class="modal-action-row">
              <a href="${v.url}" target="_blank" rel="noopener noreferrer" class="btn btn-crimson">${t('modalYoutubeBtn')}</a>
            </div>
          </div>
        `
        )
        .join('')}
      <p class="preview-tip">${t('modalVideoTip')}</p>
    `;

    bodyEl.querySelectorAll('[data-copy-video]').forEach((btn) => {
      btn.addEventListener('click', () => {
        copyTextSafely(btn.dataset.copyVideo, t('toastCopiedVideo'));
      });
    });

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeTrailerModal() {
    document.getElementById('trailer-modal').classList.remove('open');
    document.body.style.overflow = '';
  }

  // 5. Lightbox Modal
  function openLightbox(idx) {
    lightboxIdx = (idx + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[lightboxIdx];
    const modal = document.getElementById('lightbox-modal');
    const img = document.getElementById('lightbox-img');
    const title = document.getElementById('lightbox-title');
    const caption = document.getElementById('lightbox-caption');
    const counter = document.getElementById('lightbox-counter');

    img.src = item.src;
    img.alt = item.title[lang];
    title.textContent = item.title[lang];
    caption.textContent = item.caption[lang];
    counter.textContent = `${lightboxIdx + 1} / ${GALLERY_ITEMS.length}`;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    document.getElementById('lightbox-modal').classList.remove('open');
    document.body.style.overflow = '';
  }

  // 6. Interactive Survival Quiz
  function renderQuiz() {
    const container = document.getElementById('quiz-container');
    if (!container) return;

    const questions = QUIZ_QUESTIONS[lang];
    const results = QUIZ_RESULTS[lang];

    if (quizStep < questions.length) {
      const current = questions[quizStep];
      container.innerHTML = `
        <div class="quiz-progress">${t('quizProgress')(quizStep + 1, questions.length)}</div>
        <h3 class="quiz-question">${current.q}</h3>
        <div class="quiz-options">
          ${current.options
            .map((opt, idx) => `<button type="button" class="quiz-opt" data-quiz-type="${opt.type}" data-opt-idx="${idx}">${opt.text}</button>`)
            .join('')}
        </div>
      `;

      container.querySelectorAll('.quiz-opt').forEach((btn) => {
        btn.addEventListener('click', () => {
          quizScores[btn.dataset.quizType] = (quizScores[btn.dataset.quizType] || 0) + 1;
          quizStep += 1;
          renderQuiz();
        });
      });
    } else {
      const winner = Object.entries(quizScores).sort((a, b) => b[1] - a[1])[0][0];
      const res = results[winner];
      container.innerHTML = `
        <span class="quiz-result-badge">${res.badge}</span>
        <h3 class="quiz-result-title">${res.title}</h3>
        <p class="quiz-result-desc">${res.desc}</p>
        <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
          <a href="#theatres" class="btn btn-primary">${t('quizFindTheatreBtn')}</a>
          <button type="button" class="btn btn-ghost" id="quiz-restart">${t('quizRestartBtn')}</button>
        </div>
      `;
      document.getElementById('quiz-restart').addEventListener('click', () => {
        quizStep = 0;
        quizScores = { boss: 0, techie: 0, host: 0 };
        renderQuiz();
      });
    }
  }

  // 7. Haunted Mansion Gate Intro Sequence + Synthesized Spooky Gate Creak
  function playGateCreakSound() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;

      // 1. Metallic iron latch clank at t=0
      const clank = ctx.createOscillator();
      const clankGain = ctx.createGain();
      clank.type = 'triangle';
      clank.frequency.setValueAtTime(640, now);
      clank.frequency.exponentialRampToValueAtTime(140, now + 0.14);
      clankGain.gain.setValueAtTime(0.16, now);
      clankGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      clank.connect(clankGain);
      clankGain.connect(ctx.destination);
      clank.start(now);
      clank.stop(now + 0.18);

      // 2. Deep haunted thunder / heavy gate sub-rumble
      const sub = ctx.createOscillator();
      const subGain = ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(84, now + 0.08);
      sub.frequency.exponentialRampToValueAtTime(30, now + 1.45);
      subGain.gain.setValueAtTime(0.001, now);
      subGain.gain.linearRampToValueAtTime(0.18, now + 0.22);
      subGain.gain.exponentialRampToValueAtTime(0.001, now + 1.6);
      sub.connect(subGain);
      subGain.connect(ctx.destination);
      sub.start(now + 0.05);
      sub.stop(now + 1.65);

      // 3. Dual-harmonic rusty wrought-iron hinge creak
      [1, 1.48].forEach((mult, idx) => {
        const creak = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        const start = now + 0.18 + idx * 0.12;
        creak.type = 'sawtooth';
        creak.frequency.setValueAtTime(148 * mult, start);
        creak.frequency.linearRampToValueAtTime(265 * mult, start + 0.45);
        creak.frequency.linearRampToValueAtTime(215 * mult, start + 0.85);
        creak.frequency.linearRampToValueAtTime(122 * mult, start + 1.35);
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(480 * mult, start);
        filter.Q.setValueAtTime(7.5, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(idx === 0 ? 0.055 : 0.032, start + 0.16);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 1.38);
        creak.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        creak.start(start);
        creak.stop(start + 1.42);
      });

      // 4. Eerie wind / mist parting whoosh
      const bufferSize = Math.floor(ctx.sampleRate * 1.4);
      const noiseBuf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuf;
      const windFilter = ctx.createBiquadFilter();
      windFilter.type = 'bandpass';
      windFilter.frequency.setValueAtTime(280, now + 0.25);
      windFilter.frequency.exponentialRampToValueAtTime(720, now + 0.9);
      windFilter.frequency.exponentialRampToValueAtTime(220, now + 1.6);
      windFilter.Q.setValueAtTime(2.4, now + 0.25);
      const windGain = ctx.createGain();
      windGain.gain.setValueAtTime(0.001, now + 0.2);
      windGain.gain.linearRampToValueAtTime(0.06, now + 0.65);
      windGain.gain.exponentialRampToValueAtTime(0.001, now + 1.6);
      noise.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(ctx.destination);
      noise.start(now + 0.2);
      noise.stop(now + 1.65);

      setTimeout(() => {
        if (ctx.state !== 'closed') ctx.close().catch(() => {});
      }, 2100);
    } catch (_) {}
  }

  function initGateIntro() {
    const intro = document.getElementById('gate-intro');
    const stage = document.getElementById('gate-stage');
    const openBtn = document.getElementById('open-gates-btn');
    const skipBtn = document.getElementById('intro-skip-btn');
    const replayBtn = document.getElementById('replay-intro-btn');
    if (!intro) return;

    function forceScrollTop() {
      try {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      } catch (_) {
        window.scrollTo(0, 0);
      }
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }

    function lockScroll(locked) {
      document.documentElement.classList.toggle('intro-locked', locked);
      document.body.classList.toggle('intro-locked', locked);
    }

    try {
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    } catch (_) {}
    lockScroll(true);
    forceScrollTop();

    let isOpening = false;
    let hideTimer = null;

    function finishReveal() {
      if (document.activeElement && intro.contains(document.activeElement)) {
        document.activeElement.blur();
      }
      intro.hidden = true;
      lockScroll(false);
      forceScrollTop();
      requestAnimationFrame(forceScrollTop);
      setTimeout(forceScrollTop, 60);
    }

    function openGates(instant) {
      if (isOpening) return;
      isOpening = true;
      clearTimeout(hideTimer);

      if (document.activeElement && intro.contains(document.activeElement)) {
        document.activeElement.blur();
      }
      forceScrollTop();

      if (instant) {
        intro.classList.remove('opening', 'opened');
        finishReveal();
        return;
      }

      playGateCreakSound();
      // Trigger single continuous GPU-composited swing + zoom + dissolve
      requestAnimationFrame(() => {
        forceScrollTop();
        intro.classList.add('opening', 'opened');
      });

      hideTimer = setTimeout(finishReveal, 1900);
    }

    function replayIntro() {
      clearTimeout(hideTimer);
      isOpening = false;
      forceScrollTop();
      intro.hidden = false;
      intro.classList.remove('opening', 'opened');
      lockScroll(true);
      void intro.offsetWidth;
    }

    if (openBtn) {
      openBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openGates(false);
      });
    }
    if (stage) {
      stage.addEventListener('click', (e) => {
        e.preventDefault();
        openGates(false);
      });
    }
    if (skipBtn) {
      skipBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openGates(true);
      });
    }
    if (replayBtn) replayBtn.addEventListener('click', replayIntro);
  }

  // 8. Wire Everything Up
  function init() {
    initGateIntro();
    initCountdown();
    applyLanguage(lang, false);

    // Language switchers (top header + mobile bottom bar)
    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.setLang !== lang) applyLanguage(btn.dataset.setLang, true);
      });
    });

    const mobLangBtn = document.getElementById('mob-lang-toggle');
    if (mobLangBtn) {
      mobLangBtn.addEventListener('click', () => {
        applyLanguage(lang === 'en' ? 'ta' : 'en', true);
      });
    }

    // Mobile secondary filters toggle
    const mobileFilterBtn = document.getElementById('mobile-filter-toggle');
    const secondaryFilters = document.getElementById('theatre-secondary-filters');
    if (mobileFilterBtn && secondaryFilters) {
      mobileFilterBtn.addEventListener('click', () => {
        const open = secondaryFilters.classList.toggle('open');
        mobileFilterBtn.setAttribute('aria-expanded', String(open));
        mobileFilterBtn.textContent = open ? t('filtersBtnClose') : t('filtersBtn');
      });
    }

    document.getElementById('theatre-search').addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderTheatres();
    });
    document.getElementById('chain-filter').addEventListener('change', (e) => {
      activeChain = e.target.value;
      renderTheatres();
    });
    document.getElementById('format-filter').addEventListener('change', (e) => {
      activeFormat = e.target.value;
      renderTheatres();
    });

    const savedBtn = document.getElementById('saved-only-btn');
    savedBtn.addEventListener('click', () => {
      savedOnly = !savedOnly;
      savedBtn.setAttribute('aria-pressed', String(savedOnly));
      savedBtn.style.borderColor = savedOnly ? 'var(--amber)' : '';
      savedBtn.style.color = savedOnly ? 'var(--amber)' : '';
      renderTheatres();
    });

    document.getElementById('reset-filters-btn').addEventListener('click', resetFilters);
    document.getElementById('empty-reset-btn').addEventListener('click', resetFilters);

    const cardsBtn = document.getElementById('view-cards-btn');
    const tableBtn = document.getElementById('view-table-btn');
    cardsBtn.addEventListener('click', () => {
      viewMode = 'cards';
      cardsBtn.classList.add('active');
      cardsBtn.setAttribute('aria-selected', 'true');
      tableBtn.classList.remove('active');
      tableBtn.setAttribute('aria-selected', 'false');
      renderTheatres();
    });
    tableBtn.addEventListener('click', () => {
      viewMode = 'table';
      tableBtn.classList.add('active');
      tableBtn.setAttribute('aria-selected', 'true');
      cardsBtn.classList.remove('active');
      cardsBtn.setAttribute('aria-selected', 'false');
      renderTheatres();
    });

    document.getElementById('ghost-whisper-btn').addEventListener('click', () => {
      quipIndex = (quipIndex + 1) % GHOST_QUIPS[lang].length;
      renderQuip();
    });

    document.querySelectorAll('[data-open-trailer]').forEach((el) => {
      el.addEventListener('click', () => openTrailerModal(el.dataset.openTrailer));
    });
    document.getElementById('trailer-modal-close').addEventListener('click', closeTrailerModal);
    document.getElementById('trailer-modal').addEventListener('click', (e) => {
      if (e.target.id === 'trailer-modal') closeTrailerModal();
    });

    document.getElementById('theatre-modal-close').addEventListener('click', closeTheatreModal);
    document.getElementById('theatre-modal').addEventListener('click', (e) => {
      if (e.target.id === 'theatre-modal') closeTheatreModal();
    });

    document.querySelectorAll('[data-gallery-idx]').forEach((el) => {
      const open = () => openLightbox(Number(el.dataset.galleryIdx));
      el.addEventListener('click', open);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });

    document.getElementById('zoom-main-poster').addEventListener('click', () => openLightbox(1));
    document.getElementById('hero-open-theatre-poster').addEventListener('click', () => openLightbox(2));
    document.getElementById('btn-view-list-poster').addEventListener('click', () => openLightbox(2));

    document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
    document.getElementById('lightbox-prev').addEventListener('click', () => openLightbox(lightboxIdx - 1));
    document.getElementById('lightbox-next').addEventListener('click', () => openLightbox(lightboxIdx + 1));
    document.getElementById('lightbox-modal').addEventListener('click', (e) => {
      if (e.target.id === 'lightbox-modal') closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
        closeTrailerModal();
        closeTheatreModal();
      }
      if (document.getElementById('lightbox-modal').classList.contains('open')) {
        if (e.key === 'ArrowLeft') openLightbox(lightboxIdx - 1);
        if (e.key === 'ArrowRight') openLightbox(lightboxIdx + 1);
      }
    });

    const flashBtn = document.getElementById('flashlight-toggle');
    flashBtn.addEventListener('click', () => {
      const active = document.body.classList.toggle('flashlight-active');
      flashBtn.setAttribute('aria-pressed', String(active));
      showToast(active ? t('toastLanternOn') : t('toastLanternOff'));
    });
    window.addEventListener('pointermove', (e) => {
      if (!document.body.classList.contains('flashlight-active')) return;
      document.documentElement.style.setProperty('--mx', `${e.clientX}px`);
      document.documentElement.style.setProperty('--my', `${e.clientY}px`);
    });

    const menuBtn = document.getElementById('mobile-menu-toggle');
    const navList = document.getElementById('primary-nav');
    menuBtn.addEventListener('click', () => {
      const open = navList.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    navList.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navList.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
