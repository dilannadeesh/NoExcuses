// Guide listing: titles, descriptions, dates and FAQs. The article text itself
// is in guideBodies.jsx, keyed by the same slug. Change `updated` whenever the
// facts are checked or changed: it is shown on the page and in sitemap.xml.
export const GUIDES = [
  {
    slug: "badminton-scoring-rules",
    category: "Rules",
    title: "Badminton Scoring Rules: The New 15-Point System vs 21 Points",
    seoTitle: "Badminton Scoring Rules 2027: 15 vs 21 Points",
    description:
      "Badminton's official scoring moves from 21 to 15 points on 4 January 2027. See what changes, how deuce works in each, and what your group should do.",
    published: "2026-12-26",
    updated: "2026-12-26",
    faqs: [
      {
        q: "Is badminton played to 15 or 21 points?",
        a: "Both exist. The BWF's standard becomes best of three games to 15 points from 4 January 2027. Best of three to 21 stays as an approved alternative, so clubs and local leagues can choose to keep it.",
      },
      {
        q: "What happens at 14-all in a 15-point game?",
        a: "You need a two-point lead to win. If neither side gets one, play continues to 20-all, where the next point wins the game 21–20.",
      },
      {
        q: "What happens at 20-all in a 21-point game?",
        a: "You need a two-point lead. If the score reaches 29-all, the next point wins the game 30–29.",
      },
    ],
  },
  {
    slug: "badminton-doubles-rotation",
    category: "Organising",
    title: "Badminton Doubles Rotation: How to Give Everyone Fair Games",
    seoTitle: "Badminton Doubles Rotation: Fair Games for All",
    description:
      "How many games each player gets for your headcount and courts, four rotation systems compared, and how to stop people sitting out twice in a row.",
    published: "2026-12-26",
    updated: "2026-12-26",
    faqs: [
      {
        q: "How many players do you need per badminton court?",
        a: "Four for doubles. Five or six per court keeps everyone busy with short rests. At eight per court, people sit out half the session.",
      },
      {
        q: "How do you rotate six players on one court?",
        a: "Four play and two rest. Bring on the two who rested after every game and change the pairs each time. Over ten games, each player gets six or seven.",
      },
    ],
  },
  {
    slug: "organise-badminton-group",
    category: "Organising",
    title: "How to Organise a Weekly Badminton Group That Lasts",
    seoTitle: "How to Organise a Weekly Badminton Group",
    description:
      "A practical checklist for running a regular badminton group: how many regulars to invite, confirming numbers, fair games, scores and shared costs.",
    published: "2026-12-26",
    updated: "2026-12-26",
  },
  {
    slug: "badminton-ranking-system",
    category: "Rankings",
    title: "Badminton Ranking Systems: Win %, Points or Elo?",
    seoTitle: "Badminton Ranking System: Win %, Points or Elo?",
    description:
      "Three ways to rank players in a badminton group, with worked examples. See how Elo handles doubles and upsets, and which system suits your group.",
    published: "2026-12-26",
    updated: "2026-12-26",
    faqs: [
      {
        q: "How does Elo work for badminton doubles?",
        a: "Each pair's strength is the average of the two players' ratings. After the match, both winners gain the same number of points and both losers drop by that number. Beating a higher-rated pair is worth more.",
      },
      {
        q: "Which ranking system is best for a small group?",
        a: "Win percentage is the simplest when everyone plays about as often. Choose Elo if levels vary a lot or partners change every game, because it accounts for who you played with and against.",
      },
    ],
  },
  {
    slug: "badminton-round-robin-format",
    category: "Tournaments",
    title: "Badminton Round-Robin Format: Matches, Rounds and Time Needed",
    seoTitle: "Badminton Round-Robin Format: Matches & Time",
    description:
      "How many matches and rounds a badminton round robin needs for 3 to 12 entries, how long it takes on your courts, and how to break ties.",
    published: "2026-12-26",
    updated: "2026-12-26",
    faqs: [
      {
        q: "How many matches are in a round robin of 8?",
        a: "28 matches over seven rounds. The formula is entries × (entries − 1) ÷ 2.",
      },
      {
        q: "How long does a round robin of 6 pairs take?",
        a: "Six pairs play 15 matches. At 15 minutes per one-game match, played round by round, that is about 1 hour 15 minutes on three courts, 2 hours 30 minutes on two or 3 hours 45 minutes on one.",
      },
    ],
  },
  {
    slug: "split-badminton-court-costs",
    category: "Costs",
    title: "How to Split Badminton Court Costs Fairly",
    seoTitle: "How to Split Badminton Court Costs Fairly",
    description:
      "Per session, per head or a monthly pool? Compare ways to split badminton court fees and shuttles, with worked examples and rules for no-shows.",
    published: "2026-12-26",
    updated: "2026-12-26",
  },
  {
    slug: "book-badminton-court-singapore",
    category: "Singapore",
    title: "How to Book a Badminton Court in Singapore: ActiveSG Rates and Ballot",
    seoTitle: "Book a Badminton Court in Singapore: ActiveSG",
    description:
      "ActiveSG badminton court rates, peak hours, how the 14-day ballot works and when leftover slots open, with the cost per player for a two-hour session.",
    published: "2026-12-26",
    updated: "2026-12-26",
    faqs: [
      {
        q: "How much is an ActiveSG badminton court?",
        a: "For Singapore citizens and permanent residents, $3.50 an hour at non-peak times and $7.40 at peak. The standard rate for everyone else is $4.60 non-peak and $9.70 peak. Rates checked on 26 December 2026.",
      },
      {
        q: "What are ActiveSG peak hours for badminton?",
        a: "6pm to 10pm on Mondays to Fridays, and 7am to 10pm on Saturdays, Sundays and public holidays.",
      },
      {
        q: "When can I book leftover peak slots?",
        a: "Peak slots that were not taken up in the ballot open at 12pm, 12 days before the date of play, together with non-peak slots. They are first come, first served.",
      },
    ],
  },
];

export const getGuide = (slug) => GUIDES.find((g) => g.slug === slug);
