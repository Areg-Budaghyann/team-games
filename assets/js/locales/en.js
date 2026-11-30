/* English: UI strings and game descriptions.
   Placeholders in curly braces ({name}, {n} …) are filled in automatically. */
window.LOCALES = window.LOCALES || {};
window.LOCALES.en = {
  meta: {
    title: '{brand} — team-building games for corporate events',
    description: 'Four hands-on indoor team games for corporate events: an egg-carrying bridge, a paper skyscraper, a human pipeline and a giant domino chain reaction. We bring the props, the host and the prizes.'
  },

  nav: {
    games: 'Games',
    how: 'How it works',
    faq: 'FAQ',
    contact: 'Contact',
    book: 'Get a quote',
    menu: 'Open menu',
    home: 'Home',
    skip: 'Skip to content',
    language: 'Site language'
  },

  hero: {
    eyebrow: 'Indoor team building · 10–300 people',
    title: 'Gather your team.',
    titleAccent: 'Build the impossible.',
    subtitle: 'Four hands-on team games for corporate events in any venue: an egg-carrying bridge, a paper skyscraper, a human pipeline and an office-wide chain reaction. We bring the props, host the game and crown the winners.',
    ctaPrimary: 'Choose a game',
    ctaSecondary: 'Get a quote',
    ring: 'team games • for corporate events • ',
    notes: {
      egg: 'the egg must survive!',
      paper: 'A4 paper only'
    }
  },

  stats: [
    { value: '4', label: 'games for any venue' },
    { value: '10–300', label: 'people at once' },
    { value: '45–180', label: 'minutes per game' },
    { value: '100%', label: 'of the props are on us' }
  ],

  categories: {
    all: 'All games',
    creative: 'Creative',
    strategy: 'Strategy',
    active: 'Active'
  },

  units: { min: 'min', people: 'people' },

  gamesSection: {
    eyebrow: 'pick one',
    title: 'Our games',
    text: 'Every game is a ready-made 45–180 minute scenario: briefing, build or race, final test and awards. Book one, or combine several into a tournament.',
    filterLabel: 'Filter by game type',
    empty: 'No games in this category yet.'
  },

  card: {
    from: 'from',
    upTo: 'up to {n} people',
    more: 'Details'
  },

  bundle: {
    title: 'Grand Tournament',
    text: 'Combine 2–4 games into one tournament: overall standings, a cup for the winning team and up to 15% off.',
    cta: 'Build a tournament'
  },

  how: {
    eyebrow: 'it’s easy',
    title: 'How it works',
    steps: [
      { title: 'Request', text: 'Send a request on the site or message us — we reply within one business day.' },
      { title: 'Match', text: 'We discuss headcount, venue and goals, and suggest a game or a multi-game tournament.' },
      { title: 'Play', text: 'We arrive early and set up the props. The host runs everything from briefing to the final test.' },
      { title: 'Wrap-up', text: 'We award the winners, take a group photo and send a photo report within three days.' }
    ]
  },

  included: {
    eyebrow: 'all-inclusive',
    title: 'What’s included',
    text: 'There’s nothing to buy or prepare — just gather your team and book a room.',
    items: [
      { title: 'Host & assistants', text: 'An experienced host keeps the pace and the mood; assistants help the teams.' },
      { title: 'All the props', text: 'Materials, tools, timers and markings — we bring them and take them away.' },
      { title: 'Prizes & certificates', text: 'Awards for the winners and keepsake certificates for every team.' },
      { title: 'Music & screen', text: 'Soundtrack, timer and a live scoreboard — on your screen or ours.' }
    ]
  },

  faq: {
    eyebrow: 'questions',
    title: 'Frequently asked questions',
    items: [
      { q: 'How much space do we need?', a: 'It depends on the game and the headcount. For a group of 20, a 40–60 m² room is usually enough. Human Pipeline needs a track of 15 m or more; Domino Effect needs tables (we can bring ours).' },
      { q: 'Can we play several games at one event?', a: 'Yes. We’ll put together a tournament of 2–4 games with overall standings, one host and a single awards ceremony. Book three or more games and get up to 15% off.' },
      { q: 'Do players need to be fit?', a: 'No. The games suit any age and fitness level. Human Pipeline is the most active one, but even there coordination matters more than speed.' },
      { q: 'Do you come to us?', a: 'Yes — to your office, conference room, hotel or out-of-town venue. All we need is a room of the right size.' },
      { q: 'How far in advance should we book?', a: 'Ideally 2–3 weeks ahead. We also take last-minute requests — message us and we’ll check availability.' },
      { q: 'What if the egg breaks?', a: 'Then the finale was a success! We always bring floor protection and spare eggs.' }
    ]
  },

  contact: {
    eyebrow: 'let’s play',
    title: 'Get a quote',
    text: 'Tell us about your event — we’ll suggest a game, quote a price and check the date.',
    channels: 'Or message us directly',
    fields: {
      name: 'Your name',
      company: 'Company',
      contact: 'Phone or email',
      date: 'Event date',
      people: 'Players',
      game: 'Game',
      message: 'Comment'
    },
    placeholders: {
      name: 'Anna',
      company: 'Company name',
      contact: 'anna@company.com',
      people: '30',
      message: 'Format, venue, wishes…'
    },
    gameAny: 'Not sure yet — advise me',
    gameBundle: 'A tournament of several games',
    submit: 'Send request',
    sending: 'Sending…',
    required: 'Please fill in the required fields marked with an asterisk.',
    success: 'Thank you! We’ll get back to you within one business day.',
    error: 'We couldn’t send your request. Please email us at {email}',
    mailto: 'Opening your email app with a ready-made message. If nothing happens, email us at {email}',
    mailSubject: 'Game request — {name}',
    privacy: 'By sending this form you agree to the processing of your contact details.'
  },

  game: {
    back: 'All games',
    facts: {
      players: 'Players',
      team: 'Team size',
      duration: 'Duration',
      space: 'Space'
    },
    playersValue: '{min}–{max}',
    teamValue: '{min}–{max} people',
    durationValue: '{min}–{max} min',
    spaceValue: 'from {n} m²',
    book: 'Book this game',
    watch: 'Watch video',

    aboutEyebrow: 'the idea',
    aboutTitle: 'What it’s about',
    skillsTitle: 'What your team trains',

    priceTitle: 'Price',
    priceFrom: 'from',
    priceGroup: 'for a group of up to {n} people',
    priceExtra: '+{price} per additional player',
    priceIncluded: ['Host and assistants', 'All props and materials', 'Prizes and certificates'],
    priceNote: 'We’ll calculate the exact price for your format.',

    videoEyebrow: 'watch',
    videoTitle: 'See it in action',
    videoPlay: 'Play video',
    videoNote: 'Example of the format on YouTube · {author}',
    videoFile: 'the video opens on YouTube in a new tab',

    resourcesEyebrow: 'props',
    resourcesTitle: 'What you need',
    weBring: 'We bring',
    youProvide: 'You provide',

    stepsEyebrow: 'step by step',
    stepsTitle: 'How to play',

    winnerTitle: 'Who wins',
    variationsTitle: 'Twists & variations',

    ctaTitle: 'Let’s run “{name}” for your team',
    ctaText: 'Tell us about your event — we’ll tailor the format, quote a price and hold the date.',

    othersEyebrow: 'more',
    othersTitle: 'Other games'
  },

  footer: {
    tagline: 'Indoor team-building games for corporate events. We bring everything and host it ourselves.',
    nav: 'Navigation',
    contacts: 'Contacts',
    rights: 'All rights reserved.'
  },

  /* ---------- Game descriptions ---------- */
  games: {
    'fragile-cargo': {
      name: 'Fragile Cargo',
      tagline: 'Build the bridge. Drive the car. Save the egg.',
      short: 'Teams build a bridge between two tables out of skewers, craft sticks and paper. Then a remote-control car with a raw egg on its roof drives across — the bridge has to hold and the egg has to survive.',
      about: [
        'Two tables are two cliffs with a 60–80 cm gap in between. Every team gets the same kit: wooden skewers, craft sticks, paper, masking tape and string. In 40 minutes they have to design and build a bridge that a remote-control car can cross — with a raw egg riding on its roof.',
        'Builders own the structure, the pilot owns the driving, and the captain makes sure everything is ready on time. At the finale the whole room holds its breath as the car rolls onto the bridge… and that’s exactly when you see how well a team communicates and trusts each other.'
      ],
      weBring: [
        'Remote-control cars — one per team, plus spare batteries',
        'Build kits: 150 skewers, 50 craft sticks, A4 paper, masking tape and string',
        'Raw eggs (with spares) and “nests” to mount them on the car',
        'Tape measure, on-screen timer and a scoreboard',
        'Floor protection film — just in case the finale gets dramatic'
      ],
      youProvide: [
        'A room of 40 m² or more for a group of up to 20',
        'Two tables of equal height per team (or we bring ours)',
        'A screen or TV for the timer — optional'
      ],
      steps: [
        { title: 'Briefing', time: '10 min', text: 'The host explains the rules; people split into teams of 5–8 and choose a captain and a pilot.' },
        { title: 'Design', time: '10 min', text: 'Teams get their kits and sketch the bridge. No building yet — just thinking and arguing.' },
        { title: 'Build', time: '40 min', text: 'The bridge goes up between the tables while the pilot practises on a test track: speeding up, braking, climbing the ramp.' },
        { title: 'The test', time: '15 min', text: 'The egg is fixed to the car’s roof and the pilot drives it across the bridge. One attempt — the whole room cheers.' },
        { title: 'Awards', time: '10 min', text: 'Scores, prizes and a short debrief: what helped the team and what got in the way.' }
      ],
      winner: 'The team whose car crosses the bridge with the egg intact wins. In case of a tie, the faster run and the bridge that used fewer materials take it. There’s a separate prize for the most beautiful bridge.',
      variations: [
        'Two halves: two teams build their own halves and have to join them in the middle',
        'Growing cargo: after every successful run, another egg is added to the car',
        'Budget mode: materials are bought with game currency earned in mini-challenges'
      ],
      skills: ['Engineering thinking', 'Role distribution', 'Working under pressure', 'Trust']
    },

    'paper-skyscraper': {
      name: 'Paper Skyscraper',
      tagline: 'Only A4 paper. No tape, no glue. Whose tower is tallest?',
      short: 'Teams get nothing but A4 sheets — no tape, glue or scissors. In 20 minutes they must build the tallest tower that stands on its own for 10 seconds.',
      about: [
        'A deceptively simple task that tests a team instantly. You have a stack of A4 sheets and 20 minutes. Fold, roll, crease — but no tape, no glue and no scissors. The tallest tower that stands hands-free for 10 seconds wins.',
        'At first everyone rushes to build, then towers start falling — and that’s where it gets interesting: the team learns to plan, test ideas fast and listen to each other. A perfect warm-up before a bigger programme, or a 45-minute game on its own.'
      ],
      weBring: [
        'A4 paper — 100 sheets per team',
        'A laser rangefinder and tape measure for fair measurements',
        'On-screen timer and music',
        'Prizes and certificates for the winners'
      ],
      youProvide: [
        'Open floor space: about 2×2 m per team',
        'A level floor with no drafts — paper towers are sensitive',
        'A ceiling height of 3 m or more'
      ],
      steps: [
        { title: 'Briefing', time: '5 min', text: 'Rules and teams of 4–6. Every team gets a stack of paper.' },
        { title: 'Planning', time: '5 min', text: 'Talking and sketching only — no touching the paper. Agree on a design.' },
        { title: 'Build', time: '20 min', text: 'Up goes the tower. The host calls out the time every 5 minutes and the music speeds up towards the end.' },
        { title: '10-second test', time: '5 min', text: 'Hands off! The tower has to stand on its own for 10 seconds while everyone counts down.' },
        { title: 'Measure & wrap-up', time: '10 min', text: 'We measure from floor to top, award the winners and talk about which ideas worked.' }
      ],
      winner: 'The tallest tower that stands unsupported for 10 seconds wins. If it falls before it’s measured, the attempt doesn’t count.',
      variations: [
        'Hardcore: only 20 sheets per team',
        'Skyscraper with a load: a tennis ball has to stay on top',
        'Silent build: no talking, gestures only'
      ],
      skills: ['Creativity', 'Planning', 'Rapid prototyping', 'Communication']
    },

    'human-pipeline': {
      name: 'Human Pipeline',
      tagline: 'The ball must never stop, never drop, never roll back.',
      short: 'Every player holds a short open half-pipe. Together the team moves a ball across the room and into a bucket at the finish. Nobody may walk while the ball is in their pipe!',
      about: [
        'Each player gets a short open half-pipe. The team’s job is to move a ball from the start to a bucket at the finish across the room, passing it from pipe to pipe.',
        'The rules are strict: you can’t walk with the ball in your pipe, you can’t touch the ball, and the ball can’t stop or roll backwards. Drop it — back to the start. So the team constantly reorganises: pass the ball, then run to the end of the line. Lots of movement, laughter and a shared cheer when the ball finally clinks into the bucket.'
      ],
      weBring: [
        'PVC half-pipes, 30–40 cm long — one per player',
        'Balls of different difficulty: glass marbles, steel balls, golf balls',
        'Finish buckets, cones and track markings',
        'Obstacles: tunnels, steps and turns'
      ],
      youProvide: [
        'A hall or corridor at least 15 m long',
        'No need to clear the furniture — we use it as obstacles',
        'Comfortable shoes for the players'
      ],
      steps: [
        { title: 'Briefing & warm-up', time: '10 min', text: 'Rules, teams of 6–12 and three minutes of practice passes.' },
        { title: 'Strategy', time: '5 min', text: 'The team decides the order and how to rotate quickly.' },
        { title: 'Run 1', time: '10 min', text: 'A glass marble on a straight track — against the clock.' },
        { title: 'Run 2', time: '15 min', text: 'The track gets harder: turns, height changes and obstacles. Heavier, faster balls.' },
        { title: 'Final', time: '10 min', text: 'The all-balls relay: how many balls can the team deliver in 5 minutes? Then the awards.' }
      ],
      winner: 'Teams score points for every ball delivered: glass marble — 5, steel ball — 10, golf ball — 15. Drop it and the ball goes back to the start. The team with the most points wins.',
      variations: [
        'Silence: no talking during the run',
        'Blind spots: some players wear blindfolds',
        'One goal: all teams build a single long pipeline together'
      ],
      skills: ['Coordination', 'Communication', 'Quick reactions', 'Energy & movement']
    },

    'domino-effect': {
      name: 'Domino Effect',
      tagline: 'Every team builds a piece. Together — one giant chain reaction.',
      short: 'Teams build their own sections of a chain reaction from dominoes, ramps, balls and gadgets. At the finale all sections connect — and one giant reaction runs across the whole room.',
      about: [
        'The biggest format in our collection and the perfect finale for a corporate event. Each team gets its own section of a shared track and a kit of parts: thousands of dominoes, ramps, balls, levers, cups and bells. The task is to build a part of the chain reaction that reliably starts from the neighbours and passes the momentum on.',
        'Teams negotiate the “handovers” with their neighbours, run test launches and rescue fallen rows. And at the finale the room goes quiet: the host tips the first domino — and the reaction races across every table to the final point. A bell rings, a flag goes up or your company logo is revealed.'
      ],
      weBring: [
        '3,000+ dominoes',
        'Gadgets: ramps, balls, levers, stairs, bridges and bells',
        'Tables and track markings (or we use yours)',
        'A finale mechanism with your company logo — optional',
        'A video of the grand launch — optional'
      ],
      youProvide: [
        'A room of 60 m² or more for a group of up to 30',
        '15–20 minutes of access to the room beforehand',
        'A little patience and a good mood'
      ],
      steps: [
        { title: 'Briefing', time: '10 min', text: 'The goal, the rules and track sections assigned to teams of 5–8.' },
        { title: 'Design & handovers', time: '15 min', text: 'Sketch your section and agree with neighbouring teams how the momentum comes in and goes out.' },
        { title: 'Build', time: '60–90 min', text: 'Build the sections and run tests. Leave “safety gaps” so an accidental fall doesn’t take everything down.' },
        { title: 'Connect', time: '15 min', text: 'All teams remove their safety gaps and join the sections into one track.' },
        { title: 'Grand launch', time: '10 min', text: 'Countdown, launch, a replay of the best moments and the awards.' }
      ],
      winner: 'The main win is shared: the reaction has to run from start to finish. We also award the most inventive section, the best handover and the best-looking design.',
      variations: [
        'Branded finale: the reaction reveals your logo or slogan',
        'Storyline: each team builds a “department” and the reaction shows how everything is connected',
        'A 60-minute mini format for groups of up to 20'
      ],
      skills: ['Problem solving', 'Cross-team collaboration', 'Creativity', 'Attention to detail']
    }
  }
};
