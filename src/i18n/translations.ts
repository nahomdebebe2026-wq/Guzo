import { BudgetTier, Language, TravelCategory, TravelStyle, TripActivity } from '../types/travel';

interface TranslationBundle {
  brand: {
    english: string;
    amharic: string;
    tagline: string;
    heroHeadline: string;
    heroDescription: string;
  };
  nav: {
    discover: string;
    destinations: string;
    experiences: string;
    planner: string;
    saved: string;
    developer: string;
    openMenu: string;
    closeMenu: string;
    appearance: string;
    language: string;
    lightMode: string;
    darkMode: string;
  };
  hero: {
    kicker: string;
    searchPlaceholder: string;
    allCategories: string;
    searchButton: string;
    matchingPlaces: string;
    recentSearches: string;
  };
  home: {
    trendingKicker: string;
    trendingHeading: string;
    browseAll: string;
    experiencesKicker: string;
    experiencesHeading: string;
    allExperiences: string;
    hiddenGemsKicker: string;
    hiddenGemsHeading: string;
    hiddenGemsLead: string;
    exploreQuieter: string;
    collectionsKicker: string;
    collectionsHeading: string;
    openCollection: string;
    categoriesKicker: string;
    categoriesHeading: string;
    inspirationKicker: string;
    inspirationHeading: string;
    readGuide: string;
    recentKicker: string;
    recentHeading: string;
    viewHistory: string;
    newsletterKicker: string;
    newsletterHeading: string;
    newsletterBody: string;
    newsletterPlaceholder: string;
    newsletterSubmit: string;
    newsletterInvalid: string;
    newsletterSubscribed: string;
    newsletterThanks: string;
  };
  discovery: {
    kicker: string;
    heading: string;
    subtitle: string;
    searchPlaceholder: string;
    grid: string;
    list: string;
    map: string;
    filters: string;
    reset: string;
    clearAll: string;
    region: string;
    allRegions: string;
    neighborhood: string;
    allNeighborhoods: string;
    category: string;
    all: string;
    budget: string;
    anyBudget: string;
    style: string;
    allStyles: string;
    showingCount: string;
    destinationSingular: string;
    destinationPlural: string;
    sortBy: string;
    sortFeatured: string;
    sortShortest: string;
    sortLongest: string;
    sortAlpha: string;
    emptyHeading: string;
    emptyBody: string;
    showResults: string;
    pageOf: string;
    previous: string;
    next: string;
  };
  detail: {
    allDestinations: string;
    savePlace: string;
    saved: string;
    share: string;
    addToPlanner: string;
    openGallery: string;
    estimatedDuration: string;
    daysSuggested: string;
    bestSeason: string;
    styleAndBudget: string;
    demoEstimateLabel: string;
    coordinatesAndClimate: string;
    overview: string;
    neighborhoodsHeading: string;
    neighborhoodsSub: string;
    attractionsHeading: string;
    bestExperiences: string;
    experiencesSub: string;
    suggestedActivities: string;
    travelTips: string;
    locationMap: string;
    planAround: string;
    planAroundBody: string;
    schedulePlanner: string;
    relatedKicker: string;
    relatedHeading: string;
    notFoundKicker: string;
    notFoundHeading: string;
    notFoundBody: string;
    backToDestinations: string;
  };
  planner: {
    kicker: string;
    heading: string;
    subtitle: string;
    createNew: string;
    closeForm: string;
    newTripHeading: string;
    tripTitle: string;
    tripTitlePlaceholder: string;
    startingDest: string;
    start: string;
    end: string;
    notesOptional: string;
    notesPlaceholder: string;
    cancel: string;
    createTripBtn: string;
    emptyHeading: string;
    emptyBody: string;
    createFirst: string;
    yourTrips: string;
    routeMap: string;
    editTrip: string;
    saveChanges: string;
    confirmDelete: string;
    stops: string;
    noStops: string;
    addStop: string;
    itineraryHeading: string;
    itinerarySub: string;
    dayCards: string;
    timeline: string;
    openDay: string;
    dropHint: string;
    addActivity: string;
    addActivityToDay: string;
    activityTitlePlaceholder: string;
    durationPlaceholder: string;
    optionalNotes: string;
    quickAddLabel: string;
    saveNote: string;
    days: string;
    day: string;
  };
  saved: {
    kicker: string;
    heading: string;
    subtitle: string;
    tabDestinations: string;
    tabExperiences: string;
    tabRecent: string;
    tabTrips: string;
    emptyDestHeading: string;
    emptyDestBody: string;
    exploreDests: string;
    emptyExpHeading: string;
    emptyExpBody: string;
    browseExps: string;
    openInPlanner: string;
    activitiesLabel: string;
    stopsLabel: string;
  };
  experiencesPage: {
    kicker: string;
    heading: string;
    subtitle: string;
    filterPlaceholder: string;
    destGuide: string;
    addToTrip: string;
  };
  modal: {
    kicker: string;
    chooseTrip: string;
    createDemoTrip: string;
    assignDay: string;
    tripTitle: string;
    startDate: string;
    endDate: string;
    saveToTrip: string;
    cancel: string;
  };
  card: {
    days: string;
    addToTrip: string;
    planTrip: string;
    explore: string;
    demoNote: string;
  };
  footer: {
    summary: string;
    explore: string;
    plan: string;
    preferences: string;
    switchDark: string;
    switchLight: string;
    demoDisclaimer: string;
    craftedBy: string;
  };
  developer: {
    backToApp: string;
    overview: string;
    expertise: string;
    capabilities: string;
    connect: string;
    visitPortfolio: string;
    contact: string;
    expertiseKicker: string;
    expertiseHeading: string;
    inspectHint: string;
    capabilitiesKicker: string;
    capabilitiesHeading: string;
    collaborateWith: string;
    collaborateBody: string;
    personalPortfolio: string;
    copyEmail: string;
    studioSub: string;
  };
  toasts: {
    savedDest: string;
    removedDest: string;
    savedExp: string;
    removedExp: string;
    tripCreated: string;
    destAddedToTrip: string;
    activityAdded: string;
    activityRemoved: string;
    tripRemoved: string;
    tripUpdated: string;
    dataReset: string;
    linkCopied: string;
    sharedDest: string;
    newsletterSuccess: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    brand: {
      english: 'GUZO',
      amharic: 'ጉዞ',
      tagline: 'Discover Ethiopia. Experience More.',
      heroHeadline: 'Discover Ethiopia. Experience More.',
      heroDescription:
        'Explore Ethiopia’s historic cities, vibrant neighborhoods, highland plateaus, and Rift Valley lakes—and organize a journey shaped around your pace.',
    },
    nav: {
      discover: 'Discover',
      destinations: 'Destinations',
      experiences: 'Experiences',
      planner: 'Trip Planner',
      saved: 'Saved Places',
      developer: 'Meet the Developer',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      appearance: 'Appearance',
      language: 'Language',
      lightMode: 'Light mode',
      darkMode: 'Dark mode',
    },
    hero: {
      kicker: 'GUZO · ጉዞ · Ethiopian Travel Discovery',
      searchPlaceholder: 'Search Ethiopian cities or districts (e.g. Bole, Lalibela, Kezira)',
      allCategories: 'All categories',
      searchButton: 'Search',
      matchingPlaces: 'Matching cities & districts',
      recentSearches: 'Recently searched',
    },
    home: {
      trendingKicker: 'Trending Across Ethiopia',
      trendingHeading: 'Cities and landscapes travelers are exploring now',
      browseAll: 'Browse all 20 Ethiopian destinations',
      experiencesKicker: 'Popular Experiences',
      experiencesHeading: 'Moments shaped by heritage, coffee, and highland terrain',
      allExperiences: 'All experiences',
      hiddenGemsKicker: 'Beyond the Usual Route',
      hiddenGemsHeading: 'Quiet craters, terraced hills, and desert basins across Ethiopia',
      hiddenGemsLead:
        'From Bale’s cloud-draped moorlands and Sof Omar’s limestone river caverns to Konso’s ancient stone terraces and Semera’s Afar horizons.',
      exploreQuieter: 'Explore expedition routes',
      collectionsKicker: 'Featured Ethiopian Circuits',
      collectionsHeading: 'Curated regional corridors ready for your trip planner',
      openCollection: 'Open circuit',
      categoriesKicker: 'Explore by Theme',
      categoriesHeading: 'Choose the Ethiopian landscape or city rhythm you want',
      inspirationKicker: 'Field Dispatches',
      inspirationHeading: 'Notes on neighborhoods, altitude, and seasonal timing',
      readGuide: 'Read destination guide',
      recentKicker: 'Continue Exploring',
      recentHeading: 'Recently viewed Ethiopian places',
      viewHistory: 'View saved & history',
      newsletterKicker: 'GUZO (ጉዞ) Dispatches',
      newsletterHeading: 'Seasonal Ethiopian routes and highland weather notes',
      newsletterBody:
        'Receive dry-season windows, festival timing tips, and neighborhood highlights across Ethiopia.',
      newsletterPlaceholder: 'you@domain.com',
      newsletterSubmit: 'Subscribe',
      newsletterInvalid: 'Please enter a valid email address.',
      newsletterSubscribed: 'Subscribed for',
      newsletterThanks: 'Thank you for following GUZO (ጉዞ) Ethiopian dispatches.',
    },
    discovery: {
      kicker: 'Ethiopian Destination Explorer',
      heading: 'Explore Ethiopia',
      subtitle:
        'Search by city, local neighborhood (such as Bole, Kazanchis, Piassa, or Kezira), region, travel style, or interactive map.',
      searchPlaceholder: 'City, landmark, or district (Bole, Kezira...)',
      grid: 'Grid',
      list: 'List',
      map: 'Map',
      filters: 'Filters',
      reset: 'Reset',
      clearAll: 'Clear all filters',
      region: 'Region',
      allRegions: 'All Ethiopian regions',
      neighborhood: 'Neighborhood / District',
      allNeighborhoods: 'All neighborhoods',
      category: 'Experience category',
      all: 'All',
      budget: 'Daily budget (ETB)',
      anyBudget: 'Any tier',
      style: 'Travel style',
      allStyles: 'All styles',
      showingCount: 'Showing',
      destinationSingular: 'destination',
      destinationPlural: 'destinations',
      sortBy: 'Sort by',
      sortFeatured: 'Editorial featured',
      sortShortest: 'Shortest trip first',
      sortLongest: 'Longest trip first',
      sortAlpha: 'Alphabetical (A–Z)',
      emptyHeading: 'No Ethiopian destinations match these filters',
      emptyBody:
        'Try clearing your neighborhood, region, or category selection to view all Ethiopian destinations.',
      showResults: 'Show results',
      pageOf: 'Page',
      previous: 'Previous',
      next: 'Next',
    },
    detail: {
      allDestinations: 'All Ethiopian destinations',
      savePlace: 'Save place',
      saved: 'Saved',
      share: 'Share',
      addToPlanner: 'Add to Trip Planner',
      openGallery: 'Open gallery',
      estimatedDuration: 'Suggested Duration',
      daysSuggested: 'days suggested',
      bestSeason: 'Best Travel Season',
      styleAndBudget: 'Travel Style & Daily Budget',
      demoEstimateLabel: 'Estimated daily budget (ETB)',
      coordinatesAndClimate: 'Coordinates & Elevation',
      overview: 'Overview',
      neighborhoodsHeading: 'Key Neighborhoods & Districts',
      neighborhoodsSub: 'Explore distinct local quarters and city districts.',
      attractionsHeading: 'Notable Landmarks & Attractions',
      bestExperiences: 'Curated Local Experiences',
      experiencesSub:
        'Curated local experiences you can save or schedule into your itinerary.',
      suggestedActivities: 'Suggested Activities',
      travelTips: 'Practical Travel Tips',
      locationMap: 'Location Map',
      planAround: 'Build an Ethiopian itinerary around',
      planAroundBody:
        'Add this destination to your GUZO trip planner, organize activities by day, and keep personal notes in ETB.',
      schedulePlanner: 'Schedule in Trip Planner',
      relatedKicker: 'Continue Across Ethiopia',
      relatedHeading: 'Related Ethiopian Destinations',
      notFoundKicker: 'Destination not found',
      notFoundHeading: 'We couldn’t locate that place in Ethiopia',
      notFoundBody:
        'The destination guide you requested is outside our current Ethiopian atlas.',
      backToDestinations: 'Back to Destinations',
    },
    planner: {
      kicker: 'Personal Trip Planner',
      heading: 'Plan Your Ethiopian Journey',
      subtitle:
        'Build custom itineraries across Ethiopia, link cities and parks, drag-and-drop daily activities, and keep your travel notes organized.',
      createNew: 'Create new trip',
      closeForm: 'Close form',
      newTripHeading: 'New Ethiopian Trip',
      tripTitle: 'Trip title',
      tripTitlePlaceholder: 'e.g. Addis Ababa, Lalibela & Bale Loop',
      startingDest: 'Starting destination',
      start: 'Start',
      end: 'End',
      notesOptional: 'Trip notes (optional)',
      notesPlaceholder: 'Domestic flight notes, ETB budget reminders, or packing tips...',
      cancel: 'Cancel',
      createTripBtn: 'Create Trip',
      emptyHeading: 'No trips planned yet',
      emptyBody:
        'Create your first Ethiopian trip to organize cities and daily activities.',
      createFirst: 'Create your first trip',
      yourTrips: 'Your Trips',
      routeMap: 'Ethiopian Route Map',
      editTrip: 'Edit trip',
      saveChanges: 'Save changes',
      confirmDelete: 'Confirm delete',
      stops: 'Stops:',
      noStops: 'No destinations linked yet',
      addStop: 'Add stop',
      itineraryHeading: 'Day-by-Day Itinerary',
      itinerarySub:
        'Drag activities across days or use the arrow buttons to reorder stops.',
      dayCards: 'Day Cards',
      timeline: 'Trip Timeline',
      openDay: 'Open day — no activities scheduled yet.',
      dropHint: 'Drop an activity here or click "Add activity" to plan this day.',
      addActivity: 'Add activity',
      addActivityToDay: 'Add activity to Day',
      activityTitlePlaceholder: 'Activity title (e.g. Entoto ridge walk)',
      durationPlaceholder: 'Duration (e.g. 2.5 hours)',
      optionalNotes: 'Optional notes...',
      quickAddLabel: 'Quick-add curated suggestions:',
      saveNote: 'Save note',
      days: 'days',
      day: 'Day',
    },
    saved: {
      kicker: 'Personal Travel Library',
      heading: 'Saved Places & History',
      subtitle:
        'Revisit saved Ethiopian destinations, bookmarked experiences, recently viewed guides, and planned trips.',
      tabDestinations: 'Saved Destinations',
      tabExperiences: 'Saved Experiences',
      tabRecent: 'Recently Viewed',
      tabTrips: 'Saved Trips',
      emptyDestHeading: 'No saved destinations yet',
      emptyDestBody:
        'Tap the heart icon on any Ethiopian destination card or guide to keep places you want to revisit.',
      exploreDests: 'Explore destinations',
      emptyExpHeading: 'No saved experiences yet',
      emptyExpBody:
        'Browse experiences across Addis Ababa, Lalibela, Harar, and the Rift Valley to bookmark activities.',
      browseExps: 'Browse experiences',
      openInPlanner: 'Open in planner',
      activitiesLabel: 'activities',
      stopsLabel: 'stops',
    },
    experiencesPage: {
      kicker: 'Curated Ethiopian Activities',
      heading: 'Curated Experiences',
      subtitle:
        'Neighborhood walks, coffee traditions, highland treks, and lake excursions you can save or add directly into your itinerary.',
      filterPlaceholder: 'Filter Ethiopian experiences...',
      destGuide: 'Destination guide',
      addToTrip: 'Add to trip',
    },
    modal: {
      kicker: 'GUZO Trip Planner',
      chooseTrip: 'Choose a trip',
      createDemoTrip: 'Create a new trip',
      assignDay: 'Assign to day',
      tripTitle: 'Trip title',
      startDate: 'Start date',
      endDate: 'End date',
      saveToTrip: 'Save to Trip',
      cancel: 'Cancel',
    },
    card: {
      days: 'days',
      addToTrip: 'Add to trip',
      planTrip: 'Plan Trip',
      explore: 'Explore',
      demoNote: 'Estimated daily ETB range',
    },
    footer: {
      summary:
        'Ethiopian destination discovery, neighborhood exploration, and personal trip planning across historic cities, highlands, and Rift Valley lakes.',
      explore: 'Explore',
      plan: 'Plan',
      preferences: 'Display & Language',
      switchDark: 'Switch to Forest Dark',
      switchLight: 'Switch to Warm Ivory',
      demoDisclaimer:
        'Seasonal Ethiopian route guidance and daily ETB budget estimates.',
      craftedBy: 'Crafted with creativity by',
    },
    developer: {
      backToApp: 'Back to GUZO',
      overview: 'Overview',
      expertise: 'Technical Expertise',
      capabilities: 'Capabilities',
      connect: 'Connect',
      visitPortfolio: 'Visit Portfolio',
      contact: 'Contact',
      expertiseKicker: 'Technical Expertise',
      expertiseHeading: 'Core languages, frameworks & systems',
      inspectHint: 'Click any technology tile to inspect',
      capabilitiesKicker: 'Selected Development Capabilities',
      capabilitiesHeading: 'Practical software engineered end to end',
      collaborateWith: 'Collaborate with',
      collaborateBody:
        'Explore the personal portfolio, review code repositories, or reach out directly regarding web applications and full-stack software development.',
      personalPortfolio: 'Personal Portfolio',
      copyEmail: 'Copy Email',
      studioSub: 'Full-Stack Web & Interactive Systems',
    },
    toasts: {
      savedDest: 'Saved to Places',
      removedDest: 'Removed from Saved Places',
      savedExp: 'Experience saved',
      removedExp: 'Experience removed from saved',
      tripCreated: 'Trip created',
      destAddedToTrip: 'Destination added to trip',
      activityAdded: 'Activity added',
      activityRemoved: 'Activity removed',
      tripRemoved: 'Trip removed',
      tripUpdated: 'Trip details updated',
      dataReset: 'Data reset to defaults',
      linkCopied: 'Link copied to clipboard',
      sharedDest: 'Shared destination',
      newsletterSuccess: 'Subscribed to GUZO (ጉዞ) Dispatches',
    },
  },
  am: {
    brand: {
      english: 'GUZO',
      amharic: 'ጉዞ',
      tagline: 'ኢትዮጵያን ያግኙ። የበለጠ ይለማመዱ።',
      heroHeadline: 'ኢትዮጵያን ያግኙ። የበለጠ ይለማመዱ።',
      heroDescription:
        'የኢትዮጵያን ታሪካዊ ከተሞች፣ ሰፈሮች፣ የደጋ ተራሮች እና የስምጥ ሸለቆ ሐይቆችን ያስሱ፤ እንዲሁም የግል ጉዞዎን በቀላሉ ያቅዱ።',
    },
    nav: {
      discover: 'ያግኙ',
      destinations: 'መዳረሻዎች',
      experiences: 'ልምዶች',
      planner: 'የጉዞ ዕቅድ',
      saved: 'የተቀመጡ',
      developer: 'ገንቢውን ያግኙ',
      openMenu: 'ማውጫውን ይክፈቱ',
      closeMenu: 'ማውጫውን ይዝጉ',
      appearance: 'ገጽታ',
      language: 'ቋንቋ',
      lightMode: 'ብሩህ ገጽታ',
      darkMode: 'ጨለማ ገጽታ',
    },
    hero: {
      kicker: 'ጉዞ · GUZO · የኢትዮጵያ የጉዞ መድረክ',
      searchPlaceholder: 'የኢትዮጵያ ከተማ ወይም ሰፈር ይፈልጉ (ምሳሌ፦ ቦሌ፣ ላሊበላ፣ ከዚራ)',
      allCategories: 'ሁሉም ምድቦች',
      searchButton: 'ፈልግ',
      matchingPlaces: 'ተመሳሳይ ከተሞች እና ሰፈሮች',
      recentSearches: 'በቅርብ የተፈለጉ',
    },
    home: {
      trendingKicker: 'በኢትዮጵያ ተወዳጅ መዳረሻዎች',
      trendingHeading: 'ተጓዦች በዚህ ወቅት እየመረጧቸው ያሉ ቦታዎች',
      browseAll: 'ሁሉንም 20 የኢትዮጵያ መዳረሻዎች ይመልከቱ',
      experiencesKicker: 'ተወዳጅ ልምዶች',
      experiencesHeading: 'በቅርስ፣ በቡና ሥነ-ሥርዓት እና በተፈጥሮ የተቃኙ ቆይታዎች',
      allExperiences: 'ሁሉንም ልምዶች ይመልከቱ',
      hiddenGemsKicker: 'ከተለመደው መስመር ውጭ',
      hiddenGemsHeading: 'የተደበቁ ሐይቆች፣ እርከን ተራሮች እና የበረሃ ድንቆች',
      hiddenGemsLead:
        'ከባሌ ደጋማ ደኖች እና ከሶፍ ዑመር ዋሻዎች እስከ ኮንሶ የድንጋይ እርከኖች እና ሰመራ ድረስ ያሉ አስደናቂ ሥፍራዎችን ይመልከቱ።',
      exploreQuieter: 'የጉዞ መስመሮችን ያስሱ',
      collectionsKicker: 'ተመራጭ የኢትዮጵያ መስመሮች',
      collectionsHeading: 'ለጉዞ ዕቅድዎ የተዘጋጁ የክልል ስብስቦች',
      openCollection: 'ስብስቡን ይክፈቱ',
      categoriesKicker: 'በምድብ ያስሱ',
      categoriesHeading: 'የሚፈልጉትን የኢትዮጵያ ገጽታ ይምረጡ',
      inspirationKicker: 'የጉዞ ማስታወሻዎች',
      inspirationHeading: 'ስለ ሰፈሮች፣ ከፍታ እና ወቅታዊ ጉዞ ጠቃሚ መረጃዎች',
      readGuide: 'መመሪያውን ያንብቡ',
      recentKicker: 'ጉዞዎን ይቀጥሉ',
      recentHeading: 'በቅርብ የታዩ የኢትዮጵያ ቦታዎች',
      viewHistory: 'የተቀመጡ እና ታሪክ',
      newsletterKicker: 'የጉዞ (GUZO) መልእክቶች',
      newsletterHeading: 'ወቅታዊ የኢትዮጵያ የጉዞ መረጃዎችን ይቀበሉ',
      newsletterBody:
        'ስለ ደረቅ ወቅት ጉዞዎች፣ የከተማ ሰፈሮች እና የባህል በዓላት ጠቃሚ መረጃዎችን ያግኙ።',
      newsletterPlaceholder: 'you@domain.com',
      newsletterSubmit: 'ይመዝገቡ',
      newsletterInvalid: 'እባክዎ ትክክለኛ የኢሜይል አድራሻ ያስገቡ።',
      newsletterSubscribed: 'ተመዝግቧል፦',
      newsletterThanks: 'የጉዞ (GUZO) መልእክቶችን ስለተቀላቀሉ እናመሰግናለን።',
    },
    discovery: {
      kicker: 'የኢትዮጵያ መዳረሻ መፈለጊያ',
      heading: 'ኢትዮጵያን ያስሱ',
      subtitle:
        'በከተማ፣ በሰፈር (እንደ ቦሌ፣ ካዛንቺስ፣ ፒያሳ ወይም ከዚራ)፣ በክልል፣ በጉዞ ስልት ወይም በካርታ ይፈልጉ።',
      searchPlaceholder: 'ከተማ፣ ቅርስ ወይም ሰፈር (ቦሌ፣ ከዚራ...)',
      grid: 'ፍርግርግ',
      list: 'ዝርዝር',
      map: 'ካርታ',
      filters: 'ማጣሪያዎች',
      reset: 'ዳግም አስጀምር',
      clearAll: 'ሁሉንም ማጣሪያዎች አጽዳ',
      region: 'ክልል',
      allRegions: 'ሁሉም የኢትዮጵያ ክልሎች',
      neighborhood: 'ሰፈር / ክፍለ ከተማ',
      allNeighborhoods: 'ሁሉም ሰፈሮች',
      category: 'የልምድ ምድብ',
      all: 'ሁሉም',
      budget: 'የበጀት ግምት (ETB)',
      anyBudget: 'ሁሉም ደረጃዎች',
      style: 'የጉዞ ዘይቤ',
      allStyles: 'ሁሉም ዘይቤዎች',
      showingCount: 'የሚታዩት',
      destinationSingular: 'መዳረሻ',
      destinationPlural: 'መዳረሻዎች',
      sortBy: 'ደርድር በ',
      sortFeatured: 'ተመራጭ',
      sortShortest: 'አጭር ቆይታ መጀመሪያ',
      sortLongest: 'ረጅም ቆይታ መጀመሪያ',
      sortAlpha: 'በፊደል ቅደም ተከተል',
      emptyHeading: 'በዚህ ማጣሪያ የተገኘ መዳረሻ የለም',
      emptyBody: 'ሁሉንም የኢትዮጵያ መዳረሻዎች ለማየት ማጣሪያዎቹን ያጽዱ።',
      showResults: 'ውጤቶችን አሳይ',
      pageOf: 'ገጽ',
      previous: 'ቀዳሚ',
      next: 'ቀጣይ',
    },
    detail: {
      allDestinations: 'ሁሉም የኢትዮጵያ መዳረሻዎች',
      savePlace: 'ቦታውን አስቀምጥ',
      saved: 'ተቀምጧል',
      share: 'አጋራ',
      addToPlanner: 'ወደ ጉዞ ዕቅድ ጨምር',
      openGallery: 'ፎቶዎችን ክፈት',
      estimatedDuration: 'የሚመከር ቆይታ',
      daysSuggested: 'ቀናት ይመከራል',
      bestSeason: 'ምቹ የጉዞ ወቅት',
      styleAndBudget: 'የጉዞ ዘይቤ እና የETB ግምት',
      demoEstimateLabel: 'ዕለታዊ የበጀት ግምት (ETB)',
      coordinatesAndClimate: 'መገኛ እና አየር ንብረት',
      overview: 'አጠቃላይ እይታ',
      neighborhoodsHeading: 'ዋና ዋና ሰፈሮች እና አካባቢዎች',
      neighborhoodsSub: 'በከተማው ውስጥ ያሉ ልዩ ልዩ ሰፈሮችን ይመልከቱ።',
      attractionsHeading: 'ታዋቂ መስህቦች እና ቅርሶች',
      bestExperiences: 'የሚመከሩ ልምዶች',
      experiencesSub: 'ለጉዞ ዕቅድዎ ሊመርጧቸው የሚችሉ የተመረጡ ልምዶች።',
      suggestedActivities: 'የሚመከሩ እንቅስቃሴዎች',
      travelTips: 'ጠቃሚ የጉዞ ምክሮች',
      locationMap: 'የመገኛ ካርታ',
      planAround: 'የጉዞ ዕቅድ ይገንቡ፦',
      planAroundBody:
        'ይህን መዳረሻ ወደ ጉዞ ዕቅድዎ ያክሉ፣ እንቅስቃሴዎችን በቀን ያደራጁ እና ማስታወሻዎችዎን ያስቀምጡ።',
      schedulePlanner: 'በጉዞ ዕቅድ ውስጥ አስገባ',
      relatedKicker: 'ጉዞዎን በኢትዮጵያ ይቀጥሉ',
      relatedHeading: 'ተዛማጅ የኢትዮጵያ መዳረሻዎች',
      notFoundKicker: 'መዳረሻው አልተገኘም',
      notFoundHeading: 'ይህን ቦታ በኢትዮጵያ ዝርዝር ውስጥ ማግኘት አልተቻለም',
      notFoundBody: 'የፈለጉት መዳረሻ በአሁኑ የኢትዮጵያ ዝርዝር ውስጥ የለም።',
      backToDestinations: 'ወደ መዳረሻዎች ተመለስ',
    },
    planner: {
      kicker: 'የግል የጉዞ ዕቅድ',
      heading: 'የኢትዮጵያ ጉዞዎን ያቅዱ',
      subtitle:
        'የኢትዮጵያ ጉዞዎችን ይፍጠሩ፣ ከተሞችን እና ፓርኮችን ያገናኙ፣ እንቅስቃሴዎችን በቀን ይደርድሩ።',
      createNew: 'አዲስ ጉዞ ፍጠር',
      closeForm: 'ቅጹን ዝጋ',
      newTripHeading: 'አዲስ የኢትዮጵያ ጉዞ ዕቅድ',
      tripTitle: 'የጉዞ ርዕስ',
      tripTitlePlaceholder: 'ምሳሌ፦ አዲስ አበባ፣ ላሊበላ እና ባሌ',
      startingDest: 'መነሻ መዳረሻ',
      start: 'መጀመሪያ',
      end: 'መጨረሻ',
      notesOptional: 'ማስታወሻ (አማራጭ)',
      notesPlaceholder: 'የበረራ፣ የETB በጀት ወይም የዝግጅት ማስታወሻ...',
      cancel: 'ተው',
      createTripBtn: 'ጉዞ ፍጠር',
      emptyHeading: 'እስካሁን የተዘጋጀ ጉዞ የለም',
      emptyBody: 'ከተሞችን እና ዕለታዊ እንቅስቃሴዎችን ለማደራጀት የመጀመሪያውን ጉዞ ይፍጠሩ።',
      createFirst: 'የመጀመሪያ ጉዞዎን ይፍጠሩ',
      yourTrips: 'የእርስዎ ጉዞዎች',
      routeMap: 'የኢትዮጵያ የጉዞ ካርታ',
      editTrip: 'ጉዞውን አርም',
      saveChanges: 'ለውጦችን አስቀምጥ',
      confirmDelete: 'መሰረዙን አረጋግጥ',
      stops: 'መዳረሻዎች፦',
      noStops: 'እስካሁን የተገናኘ መዳረሻ የለም',
      addStop: 'መዳረሻ ጨምር',
      itineraryHeading: 'የቀን በቀን መርሐግብር',
      itinerarySub: 'እንቅስቃሴዎችን በመጎተት ወይም በቀስት ቁልፎች ቅደም ተከተል ያስይዙ።',
      dayCards: 'የቀን ካርዶች',
      timeline: 'የጊዜ ሰሌዳ',
      openDay: 'ክፍት ቀን — እስካሁን የተመዘገበ እንቅስቃሴ የለም።',
      dropHint: 'እንቅስቃሴ እዚህ ይጣሉ ወይም «እንቅስቃሴ ጨምር» የሚለውን ይጫኑ።',
      addActivity: 'እንቅስቃሴ ጨምር',
      addActivityToDay: 'እንቅስቃሴ ጨምር — ቀን',
      activityTitlePlaceholder: 'የእንቅስቃሴ ርዕስ (ምሳሌ፦ የእንጦጦ ፓርክ ጉብኝት)',
      durationPlaceholder: 'ቆይታ (ምሳሌ፦ 2.5 ሰዓት)',
      optionalNotes: 'አማራጭ ማስታወሻ...',
      quickAddLabel: 'በፍጥነት ለመጨመር ይምረጡ፦',
      saveNote: 'ማስታወሻ አስቀምጥ',
      days: 'ቀናት',
      day: 'ቀን',
    },
    saved: {
      kicker: 'የግል ስብስብ',
      heading: 'የተቀመጡ ቦታዎች እና ታሪክ',
      subtitle:
        'ያስቀመጧቸውን የኢትዮጵያ መዳረሻዎች፣ ልምዶች፣ በቅርብ የታዩ ገጾች እና ጉዞዎች ይመልከቱ።',
      tabDestinations: 'የተቀመጡ መዳረሻዎች',
      tabExperiences: 'የተቀመጡ ልምዶች',
      tabRecent: 'በቅርብ የታዩ',
      tabTrips: 'የተቀመጡ ጉዞዎች',
      emptyDestHeading: 'እስካሁን የተቀመጠ መዳረሻ የለም',
      emptyDestBody: 'መዳረሻዎችን ለማስቀመጥ የልብ ምልክቱን ይጫኑ።',
      exploreDests: 'መዳረሻዎችን ያስሱ',
      emptyExpHeading: 'እስካሁን የተቀመጠ ልምድ የለም',
      emptyExpBody: 'በአዲስ አበባ፣ ላሊበላ እና ሐረር ያሉ ልምዶችን ያስሱ።',
      browseExps: 'ልምዶችን ይመልከቱ',
      openInPlanner: 'በጉዞ ዕቅድ ክፈት',
      activitiesLabel: 'እንቅስቃሴዎች',
      stopsLabel: 'መዳረሻዎች',
    },
    experiencesPage: {
      kicker: 'የተመረጡ የኢትዮጵያ እንቅስቃሴዎች',
      heading: 'የተመረጡ ልምዶች',
      subtitle:
        'የሰፈር ጉብኝቶች፣ የቡና ወጎች፣ የተራራ ጉዞዎች እና የሐይቅ ጉዞዎችን ያስቀምጡ ወይም ወደ ዕቅድዎ ይጨምሩ።',
      filterPlaceholder: 'የኢትዮጵያ ልምዶችን ይፈልጉ...',
      destGuide: 'የመዳረሻ መመሪያ',
      addToTrip: 'ወደ ጉዞ ጨምር',
    },
    modal: {
      kicker: 'ጉዞ (GUZO) የዕቅድ አጋዥ',
      chooseTrip: 'ጉዞ ይምረጡ',
      createDemoTrip: 'አዲስ ጉዞ ፍጠር',
      assignDay: 'ቀን ይመድቡ',
      tripTitle: 'የጉዞ ርዕስ',
      startDate: 'መጀመሪያ ቀን',
      endDate: 'መጨረሻ ቀን',
      saveToTrip: 'ወደ ጉዞ አስቀምጥ',
      cancel: 'ተው',
    },
    card: {
      days: 'ቀናት',
      addToTrip: 'ወደ ጉዞ ጨምር',
      planTrip: 'ጉዞ አቅድ',
      explore: 'ያስሱ',
      demoNote: 'ዕለታዊ የETB ግምት',
    },
    footer: {
      summary:
        'የኢትዮጵያ መዳረሻዎች፣ ሰፈሮች እና የግል የጉዞ ዕቅድ መድረክ።',
      explore: 'ያስሱ',
      plan: 'ዕቅድ',
      preferences: 'ገጽታ እና ቋንቋ',
      switchDark: 'ወደ ጨለማ ገጽታ ቀይር',
      switchLight: 'ወደ ብሩህ ገጽታ ቀይር',
      demoDisclaimer: 'በመላው ኢትዮጵያ ወቅታዊ የጉዞ መስመሮች እና የETB ግምቶች።',
      craftedBy: 'በፈጠራ የተዘጋጀው በ',
    },
    developer: {
      backToApp: 'ወደ ጉዞ ተመለስ',
      overview: 'አጠቃላይ',
      expertise: 'የቴክኒክ ክህሎቶች',
      capabilities: 'ችሎታዎች',
      connect: 'ያግኙ',
      visitPortfolio: 'ፖርትፎሊዮ ይጎብኙ',
      contact: 'ያነጋግሩ',
      expertiseKicker: 'የቴክኒክ ክህሎቶች',
      expertiseHeading: 'ዋና ዋና ቴክኖሎጂዎች እና ማዕቀፎች',
      inspectHint: 'ዝርዝሩን ለማየት ማንኛውንም ቴክኖሎጂ ይጫኑ',
      capabilitiesKicker: 'የልማት ችሎታዎች',
      capabilitiesHeading: 'ከመጀመሪያ እስከ መጨረሻ የሚገነቡ ዘመናዊ ሶፍትዌሮች',
      collaborateWith: 'አብረው ይስሩ ከ',
      collaborateBody:
        'የግል ፖርትፎሊዮውን ይጎብኙ፣ ኮዶችን ይመልከቱ ወይም ስለ ድረ-ገጽ እና ሙሉ ሶፍትዌር ልማት ያነጋግሩ።',
      personalPortfolio: 'የግል ፖርትፎሊዮ',
      copyEmail: 'ኢሜይል ቅዳ',
      studioSub: 'ሙሉ-ስታክ ድረ-ገጽ እና መስተጋብራዊ ሲስተሞች',
    },
    toasts: {
      savedDest: 'በተቀመጡ ቦታዎች ተመዝግቧል',
      removedDest: 'ከተቀመጡ ቦታዎች ተወግዷል',
      savedExp: 'ልምዱ ተቀምጧል',
      removedExp: 'ልምዱ ከተቀመጡት ተወግዷል',
      tripCreated: 'አዲስ ጉዞ ተፈጥሯል',
      destAddedToTrip: 'መዳረሻው ወደ ጉዞ ተጨምሯል',
      activityAdded: 'እንቅስቃሴ ተጨምሯል',
      activityRemoved: 'እንቅስቃሴ ተወግዷል',
      tripRemoved: 'ጉዞው ተወግዷል',
      tripUpdated: 'የጉዞው መረጃ ተዘምኗል',
      dataReset: 'መረጃው ዳግም ተጀምሯል',
      linkCopied: 'አድራሻው ተቀድቷል',
      sharedDest: 'መዳረሻው ተጋርቷል',
      newsletterSuccess: 'ለጉዞ (GUZO) መልእክቶች ተመዝግበዋል',
    },
  },
};

export function translateCategory(category: TravelCategory, lang: Language): string {
  if (lang === 'en') return category;
  const map: Record<TravelCategory, string> = {
    Adventure: 'ጀብዱ እና ፍለጋ',
    Nature: 'ተፈጥሮ',
    Culture: 'ባህል እና ወግ',
    'Lakes & Rift Valley': 'ሐይቆች እና ስምጥ ሸለቆ',
    Mountains: 'ተራሮች',
    'Historical locations': 'ታሪካዊ ሥፍራዎች',
    'City experiences': 'የከተማ ህይወት',
    'Family travel': 'የቤተሰብ ጉዞ',
  };
  return map[category];
}

export function translateBudget(budget: BudgetTier, lang: Language): string {
  if (lang === 'en') return budget;
  const map: Record<BudgetTier, string> = {
    Value: 'ተመጣጣኝ (Value)',
    Moderate: 'መካከለኛ (Moderate)',
    Comfort: 'ምቹ (Comfort)',
    Luxury: 'ከፍተኛ (Luxury)',
  };
  return map[budget];
}

export function translateStyle(style: TravelStyle, lang: Language): string {
  if (lang === 'en') return style;
  const map: Record<TravelStyle, string> = {
    'Slow Travel': 'ዘና ያለ ጉዞ',
    Expedition: 'የመስክ እና የተራራ ጉዞ',
    'Cultural Immersion': 'ባህላዊ ቅኝት',
    'Scenic & Wellness': 'ተፈጥሮ እና እረፍት',
    'Family Friendly': 'ለቤተሰብ ተስማሚ',
  };
  return map[style];
}

export function translateTimeSlot(slot: TripActivity['timeSlot'], lang: Language): string {
  if (lang === 'en') return slot;
  const map: Record<TripActivity['timeSlot'], string> = {
    Morning: 'ጠዋት',
    Afternoon: 'ከሰዓት',
    Evening: 'ምሽት',
    Flexible: 'ተለዋዋጭ',
  };
  return map[slot];
}
