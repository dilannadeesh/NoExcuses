// The pages that describe one job the app does. Copy must match what the app
// really does today. The FAQs feed both the page and its structured data.
export const FEATURES = [
  {
    slug: "badminton-match-generator",
    name: "Badminton match generator",
    nav: "Match generator",
    tool: true,
    seoTitle: "Badminton Match Generator: Free Doubles Rotation",
    description:
      "Free badminton match generator. Paste your players, pick your courts and get a fair two-hour doubles or singles rotation. No sign-up needed.",
    updated: "2026-12-26",
    h1: ["Badminton match generator", "for fair doubles nights."],
    lead: "Type in who turned up and how many courts you have. You get a two-hour rotation where everyone plays about the same number of games. Free, no account needed.",
    sections: [
      {
        h2: "How the rotation is worked out",
        body: [
          "A session is ten rounds of 12 minutes, which fills a two-hour booking. Each round answers two questions: who plays, and who plays whom.",
          "Players with the fewest games go on first, then whoever has rested longest. That keeps game counts within about one of each other, and nobody sits out twice in a row unless the numbers leave no choice. Then the generator tries many line-ups and keeps the one that repeats partners and opponents least.",
        ],
      },
      {
        h2: "What you get when you use it with a group",
        body: [
          "This page knows nothing about your players, so it treats them all as equal. Inside the app, the same planner uses the ratings from your logged games. It looks for matches where the two sides are close and all four players are near the same level.",
        ],
        list: [
          "Balanced teams based on real results, not guesses",
          "A saved plan that every member can open on their phone",
          "Sharing to WhatsApp or Telegram in one tap",
          "Scores logged against the same group, so next week's matches get fairer",
        ],
      },
    ],
    related: ["/guides/badminton-doubles-rotation", "/guides/organise-badminton-group", "/badminton-score-tracker"],
    faqs: [
      {
        q: "How many players do I need?",
        a: "At least four for doubles and two for singles. You can add up to 40 players. If you ask for more courts than you have players to fill, the extra courts are left out.",
      },
      {
        q: "How many games will each person play in two hours?",
        a: "With ten 12-minute rounds, eight players on two courts play all ten. Ten players on two courts play eight each, and twelve players on two courts play six or seven.",
      },
      {
        q: "Are the names I type saved or sent anywhere?",
        a: "No. The rotation is worked out in your browser. The names are not sent to us or saved, and they are gone when you close the page.",
      },
      {
        q: "Can it balance strong and weak players?",
        a: "Not on this page, because it has no results to go on. In the app, the planner uses the ratings from your group's logged games to even up the teams.",
      },
    ],
  },
  {
    slug: "badminton-score-tracker",
    name: "Badminton score tracker",
    nav: "Score tracker",
    seoTitle: "Badminton Score Tracker for Groups | NoExcuses",
    description:
      "Log badminton scores set by set and get player rankings, best doubles pairs and head-to-head records for your group. Free on web, iPhone and Android.",
    updated: "2026-12-27",
    h1: ["Badminton score tracker", "that settles the argument."],
    lead: "Log singles or doubles set by set from the side of the court. Rankings, best pairs and head-to-head records update by themselves.",
    sections: [
      {
        h2: "Log a game courtside",
        body: [
          "Pick singles or doubles, choose the players on each side and enter the score of every set. The app works out who won. If someone types a score wrong, the game can be edited afterwards and the statistics follow.",
        ],
      },
      {
        h2: "What your scores turn into",
        list: [
          "A group leaderboard by win percentage, points or an Elo skill rating",
          "Your best doubles pair, based on games those two played together",
          "The share of your games that went to deuce",
          "Your own record across every group you belong to",
          "A leaderboard image you can post in the group chat",
        ],
      },
      {
        h2: "Three ways to rank the same results",
        body: [
          "Win percentage is the easiest to explain. Points gives 10 for a win and takes 10 for a loss, so it rewards turning up and winning often. The Elo rating looks at who you beat: a win over a stronger pair moves you further than a win over a weaker one. The group's owner picks which one the leaderboard uses.",
        ],
      },
    ],
    related: ["/guides/badminton-ranking-system", "/guides/badminton-scoring-rules", "/badminton-match-generator"],
    faqs: [
      {
        q: "Can I track singles and doubles in the same group?",
        a: "Yes. Every game is marked as singles or doubles, and both count towards a player's record. Pair statistics only use doubles games.",
      },
      {
        q: "Does it work with 15-point games?",
        a: "Yes. The group's owner picks 21 or 15 as the default, and players can change it for a single game. Deuce is marked from 20-all in a 21-point game and from 14-all in a 15-point game.",
      },
      {
        q: "Who can see our scores?",
        a: "Only members of your group. Tournaments are the exception: each one has a results link you can share with people who do not have an account.",
      },
      {
        q: "Can I fix a score after saving it?",
        a: "Yes. Games can be edited, and the leaderboard is worked out again from the corrected scores.",
      },
    ],
  },
  {
    slug: "badminton-cost-splitter",
    name: "Badminton cost splitter",
    nav: "Cost splitter",
    seoTitle: "Split Badminton Court Fees With Your Group | NoExcuses",
    description:
      "Split badminton court fees and shuttlecock costs between whoever played. See who owes whom and settle up in one tap. Free for your whole group.",
    updated: "2026-12-26",
    h1: ["Split badminton court fees", "without chasing anyone."],
    lead: "Add the court booking or a new tube of shuttles, tick who was there, and everyone sees what they owe and to whom.",
    sections: [
      {
        h2: "How it works",
        list: [
          "Add an expense: the amount, what it was for and who paid",
          "Choose who shares it. The cost is split equally between them, to the cent",
          "Each member sees one figure per person: what they owe, or what they are owed",
          "Once you have paid someone back, tap Settle up and the balance clears",
        ],
      },
      {
        h2: "Debts cancel out",
        body: [
          "If you owe Priya $8 for the court and she owes you $5 for shuttles, the app shows that you owe Priya $3. You make one transfer instead of two.",
        ],
      },
      {
        h2: "It keeps the tab. It does not move money",
        body: [
          "NoExcuses Badminton records who owes what. You pay each other however you normally do, such as PayNow, a bank transfer or cash, and then mark it as settled. Past expenses and repayments stay on record for the whole group.",
        ],
      },
    ],
    related: ["/guides/split-badminton-court-costs", "/guides/book-badminton-court-singapore", "/badminton-match-generator"],
    faqs: [
      {
        q: "Can I split a cost between only some of the group?",
        a: "Yes. You choose who shares each expense, so people who missed the session are not charged for it.",
      },
      {
        q: "Does the app take payments?",
        a: "No. It never holds or moves money. You pay each other directly and mark the balance as settled.",
      },
      {
        q: "What happens when the amount does not divide evenly?",
        a: "The leftover cents are given out one at a time, so the shares always add up to exactly what was paid.",
      },
      {
        q: "Is there a fee?",
        a: "No. Splitting costs is part of the free app.",
      },
    ],
  },
  {
    slug: "badminton-tournament-maker",
    name: "Badminton tournament maker",
    nav: "Tournament maker",
    seoTitle: "Badminton Round-Robin Tournament Maker | NoExcuses",
    description:
      "Make a badminton round-robin tournament: automatic fixtures, live standings and a public results link anyone can open without an account. Free.",
    updated: "2026-12-26",
    h1: ["Badminton tournament maker", "for groups and clubs."],
    lead: "Add your players or pairs and get every round-robin fixture drawn up for you, with standings and a results page you can share with anyone.",
    sections: [
      {
        h2: "From entries to standings",
        list: [
          "Add the entries from your group",
          "Fixtures are generated round by round, so everyone plays everyone once",
          "With an odd number of entries, each one gets a round off",
          "Enter results as matches finish and the standings update",
        ],
      },
      {
        h2: "A results page anyone can open",
        body: [
          "Every tournament has its own link. Send it to the group chat, to players who have not signed up or to family following from home. They can see fixtures, results and standings, but only your group can enter scores.",
        ],
      },
      {
        h2: "Will it fit in your booking?",
        body: [
          "A round robin grows quickly: six entries need 15 matches, eight need 28 and ten need 45. Check the numbers against your court time before you send out invitations. Our round-robin guide has a table for every size from three to twelve.",
        ],
      },
    ],
    related: ["/guides/badminton-round-robin-format", "/guides/badminton-scoring-rules", "/badminton-score-tracker"],
    faqs: [
      {
        q: "Does it support knockout brackets?",
        a: "Not at the moment. Tournaments are round robin, where every entry plays every other entry once.",
      },
      {
        q: "Do spectators need an account?",
        a: "No. Anyone with the results link can open the fixtures, results and standings in a browser.",
      },
      {
        q: "What happens with an odd number of entries?",
        a: "One entry rests in each round. Over the whole tournament every entry gets exactly one round off and still plays everyone.",
      },
      {
        q: "Is the tournament page listed on Google?",
        a: "No. Results pages are for people you send the link to, and we ask search engines not to list them.",
      },
    ],
  },
];

export const getFeature = (slug) => FEATURES.find((f) => f.slug === slug);
