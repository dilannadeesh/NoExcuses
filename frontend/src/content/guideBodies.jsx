import { Link } from "react-router-dom";
import { estimateGames } from "../lib/scheduler.js";

function Table({ head, rows, caption }) {
  return (
    <div className="ne-table">
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              {r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const Ext = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);

function ScoringRules() {
  return (
    <>
      <p>
        From 4 January 2027, a standard badminton game is played to <strong>15 points instead of 21</strong>. A match is
        still the best of three games, and every rally still scores a point. The Badminton World Federation (BWF)
        approved the change at its annual general meeting in April 2026.
      </p>
      <h2>15 points and 21 points side by side</h2>
      <Table
        caption="The two approved formats"
        head={["Rule", "3 × 15 (new standard)", "3 × 21 (alternative)"]}
        rows={[
          ["Points to win a game", "15", "21"],
          ["Two-point lead needed from", "14–14", "20–20"],
          ["Highest possible score", "21–20", "30–29"],
          ["Mid-game break (60 seconds)", "At 8 points", "At 11 points"],
          ["Change ends in the third game", "At 8 points", "At 11 points"],
          ["Break between games", "120 seconds", "120 seconds"],
        ]}
      />
      <h2>How deuce works now</h2>
      <p>
        In a 15-point game, deuce starts at 14-all. You need to be two points ahead, so 16–14 and 17–15 are both
        finished games. If nobody pulls clear and the score reaches 20-all, the next rally decides it.
      </p>
      <p>
        In a 21-point game the same thing starts at 20-all, and the limit is 30. A game that reaches 29-all ends 30–29.
      </p>
      <h2>What stays the same</h2>
      <ul>
        <li>The side that wins a rally scores a point and serves next.</li>
        <li>The winner of a game serves first in the next one.</li>
        <li>You serve from the right when your score is even and from the left when it is odd.</li>
      </ul>
      <h2>Does your group have to switch?</h2>
      <p>
        No. The BWF has kept 3 × 21 as an approved alternative, and national associations, clubs and leagues can choose
        it for domestic play. Check which format your league uses before the season starts.
      </p>
      <p>For a social group, court time is the practical question:</p>
      <ul>
        <li><strong>Many players, few courts:</strong> 15-point games are shorter, so people rest for less time between turns.</li>
        <li><strong>Few players:</strong> 21-point games give everyone longer on court each time.</li>
        <li><strong>Training for competition:</strong> play whatever your next event uses.</li>
      </ul>
      <p>
        Whichever you pick, agree on it before the first serve and stay with it for the whole session. In the
        <Link to="/badminton-score-tracker">badminton score tracker</Link>, you can set 21 or 15 as your group's default and
        change it for a single game.
      </p>
      <h2>Source</h2>
      <p>
        <Ext href="https://bwfbadminton.com/news-single/2026/04/26/key-changes-under-the-3x15-scoring-system">
          BWF: Key changes under the 3×15 scoring system
        </Ext>{" "}
        (26 April 2026).
      </p>
    </>
  );
}

const ROTATION_SIZES = [[5, 1], [6, 1], [8, 1], [8, 2], [10, 2], [12, 2], [12, 3], [16, 3], [16, 4]];

function DoublesRotation() {
  return (
    <>
      <p>
        A good rotation does three things: everyone plays about the same number of games, nobody sits out twice in a
        row, and partners keep changing. Your headcount and number of courts decide how much rest there is. The system
        you use decides whether it is shared fairly.
      </p>
      <h2>How many games will each player get?</h2>
      <Table
        caption="Doubles, two hours, ten rounds of about 12 minutes"
        head={["Players and courts", "Games each", "Resting per round"]}
        rows={ROTATION_SIZES.map(([n, c]) => {
          const e = estimateGames(n, "doubles", c);
          return [
            `${n} players, ${c} ${c === 1 ? "court" : "courts"}`,
            e.min === e.max ? `${e.min}` : `${e.min}–${e.max}`,
            `${n - e.courtsUsed * 4}`,
          ];
        })}
      />
      <p>
        Five or six players per court is comfortable for most social groups. Beyond seven, people spend close to half
        the session watching, and it is worth booking another court.
      </p>
      <h2>Four ways to rotate</h2>
      <h3>1. Winners stay on</h3>
      <p>
        The winning pair keeps the court and challengers queue up. It is easy to run and competitive, but the strongest
        players get the most games. Put a limit on it, such as two wins and off.
      </p>
      <h3>2. Four on, four off</h3>
      <p>
        With eight players on one court, two sets of four take turns. Everyone plays equally, but you meet the same three
        people all night unless you reshuffle the fours halfway.
      </p>
      <h3>3. Peg board or queue</h3>
      <p>
        Players put their name in a queue, and the next four take the first free court. It copes well with late
        arrivals. Someone has to watch that friends do not always queue together.
      </p>
      <h3>4. A planned rotation</h3>
      <p>
        You work out every round before you start. It is the fairest option and nobody argues at the side of the court,
        but doing it by hand for ten players takes a while. The{" "}
        <Link to="/badminton-match-generator">free match generator</Link> does it in a second.
      </p>
      <h2>Pairing strong and weak players</h2>
      <p>
        Fair playing time is only half of it. A game that ends 21–6 is not much fun for either side. If you have four
        players of different levels, pair the strongest with the weakest. If you have enough players, group similar
        levels on the same court instead, because all four then have to work.
      </p>
      <p>
        Ratings make this easier than guessing. Our guide to{" "}
        <Link to="/guides/badminton-ranking-system">badminton ranking systems</Link> explains how to get them from the
        scores you already have.
      </p>
      <h2>When someone arrives late or leaves early</h2>
      <p>
        Finish the current round and plan the remaining ones again with the new headcount. Do not try to make up missed
        games for a latecomer: the people who came on time would lose theirs.
      </p>
    </>
  );
}

function OrganiseGroup() {
  return (
    <>
      <p>
        Most badminton groups do not end because people stop liking badminton. They end because one person books
        everything, pays for everything and gets tired of it. A few simple habits spread that load.
      </p>
      <h2>1. Fix the day before you fix the people</h2>
      <p>
        Pick one slot a week and keep it. People plan around a fixed Tuesday far more easily than around a poll. If you
        are in Singapore, our guide to <Link to="/guides/book-badminton-court-singapore">booking a badminton court</Link>{" "}
        covers how far ahead you need to act.
      </p>
      <h2>2. Have more regulars than places</h2>
      <p>
        Someone is always travelling, injured or working late. For one court, aim for five or six people on the night. For
        two courts, aim for ten to twelve. Keep a few more names than that on your list so that two dropouts do not cancel
        the session.
      </p>
      <h2>3. Set a deadline for saying yes</h2>
      <p>
        Ask for a clear yes or no by a set time, such as the evening before. Agree in advance what happens to someone who
        pulls out after it. Many groups ask them to pay their share anyway, unless they find a replacement.
      </p>
      <h2>4. Plan the games before you warm up</h2>
      <p>
        Ten minutes of deciding who plays whom, on two courts, is ten minutes of paid court time. Use a{" "}
        <Link to="/badminton-match-generator">match generator</Link> once you know who is there, and share the plan in
        the group chat. See the <Link to="/guides/badminton-doubles-rotation">doubles rotation guide</Link> for the
        options.
      </p>
      <h2>5. Write the scores down</h2>
      <p>
        A leaderboard gives people a reason to come back next week. It also tells you who is improving and which pairs
        are too strong together. Keep it light: agree on <Link to="/guides/badminton-ranking-system">one ranking system</Link>{" "}
        and do not change it every month.
      </p>
      <h2>6. Settle the money the same night</h2>
      <p>
        Small debts are the ones people forget. Log the court and the shuttles before you leave the hall, while everyone
        remembers who was there. Our guide to <Link to="/guides/split-badminton-court-costs">splitting court costs</Link>{" "}
        compares the usual methods.
      </p>
      <h2>7. Share the jobs</h2>
      <p>There are four: booking the court, confirming numbers, bringing shuttles and keeping the tab. Give each to a different person.</p>
      <h2>Checklist for each week</h2>
      <ul>
        <li>Court booked and confirmed</li>
        <li>Numbers confirmed by the deadline</li>
        <li>Enough shuttles, plus a spare tube</li>
        <li>Games planned before the first round</li>
        <li>Scores logged during the session</li>
        <li>Costs added before you leave</li>
      </ul>
    </>
  );
}

function RankingSystem() {
  return (
    <>
      <p>
        Every ranking answers a slightly different question. Win percentage asks who wins most often. Points asks who
        has won the most overall. Elo asks who would win if they played tonight.
      </p>
      <h2>Win percentage</h2>
      <p>
        Divide games won by games played. Someone with 18 wins from 30 games is on 60%. Everyone understands it, and it
        does not punish people who miss a week.
      </p>
      <p>
        The weak spot is small numbers. A newcomer who wins both of their first two games sits at 100%, above everyone
        else. Agree on a minimum number of games before a name counts.
      </p>
      <h2>Points</h2>
      <p>
        Add a fixed amount for a win and take it away for a loss. NoExcuses Badminton uses plus 10 and minus 10. The same
        player with 18 wins and 12 losses has 60 points.
      </p>
      <p>
        Points reward people who play often and win more than they lose. They do not care who you beat, so choosing easy
        opponents pays off.
      </p>
      <h2>Elo rating</h2>
      <p>
        Elo was designed for chess and works for any contest with a winner. Everyone starts on the same number, 1000 in
        our app. After each match, points move from the losers to the winners, and the size of the move depends on how
        surprising the result was.
      </p>
      <Table
        caption="Points gained and lost per match (K-factor of 32)"
        head={["Match", "If the first side wins", "If the second side wins"]}
        rows={[
          ["1000 vs 1000", "+16 / −16", "−16 / +16"],
          ["1100 vs 1000", "+12 / −12", "−20 / +20"],
          ["1200 vs 1000", "+8 / −8", "−24 / +24"],
        ]}
      />
      <h3>How it works for doubles</h3>
      <p>
        A pair's strength is the average of its two players. If a 1200 player partners a 1000 player, they count as 1100.
        Both partners gain or lose the same amount. Because partners change from game to game, each player's own level
        shows up over time.
      </p>
      <h2>Which one should your group use?</h2>
      <ul>
        <li><strong>Similar levels, casual group:</strong> win percentage.</li>
        <li><strong>You want to reward attendance:</strong> points.</li>
        <li><strong>Mixed levels, or partners change every game:</strong> Elo.</li>
      </ul>
      <p>
        Whatever you choose, do not take the first few weeks too seriously. A rating based on three games says very little.
      </p>
      <p>
        In the <Link to="/badminton-score-tracker">NoExcuses score tracker</Link>, the group's owner can switch between
        all three. The leaderboard is worked out from the same logged games, so nothing is lost when you change.
      </p>
    </>
  );
}

const MATCH_MINUTES = 15;
const duration = (min) => {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return [h && `${h} h`, m && `${m} min`].filter(Boolean).join(" ");
};
// Matches in a round share the courts; a new round waits for the last to finish.
const roundRobin = (n) => ({ matches: (n * (n - 1)) / 2, rounds: n % 2 ? n : n - 1, perRound: Math.floor(n / 2) });
const roundRobinTime = (n, courts) => {
  const r = roundRobin(n);
  return duration(r.rounds * Math.ceil(r.perRound / courts) * MATCH_MINUTES);
};

function RoundRobinFormat() {
  return (
    <>
      <p>
        In a round robin, every entry plays every other entry once. Nobody is knocked out after one bad game, which is why
        it suits social groups and club nights. The cost is time: the number of matches grows much faster than the number
        of entries.
      </p>
      <h2>Matches, rounds and time for 3 to 12 entries</h2>
      <Table
        caption="One entry is a player in singles or a pair in doubles. Times assume 15 minutes per match, played round by round."
        head={["Entries", "Matches", "Rounds", "On 1 court", "On 2 courts"]}
        rows={[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => {
          const r = roundRobin(n);
          return [`${n}`, `${r.matches}`, `${r.rounds}`, roundRobinTime(n, 1), roundRobinTime(n, 2)];
        })}
      />
      <p>
        The number of matches is entries × (entries − 1) ÷ 2. An even number of entries needs one round fewer than the
        number of entries. An odd number needs as many rounds as entries, because someone rests each time.
      </p>
      <h2>If it does not fit your booking</h2>
      <ul>
        <li><strong>Play one game per match</strong> instead of the best of three.</li>
        <li><strong>Play to 15.</strong> It is the new standard format and takes less time than 21.</li>
        <li><strong>Split into two groups.</strong> Eight entries in one group need 28 matches. Two groups of four need 12, plus a final.</li>
      </ul>
      <h2>Breaking ties</h2>
      <p>Two entries often finish on the same number of wins. Decide the order of tie-breakers before you start. A common one is:</p>
      <ol>
        <li>Matches won</li>
        <li>The result between the two tied entries</li>
        <li>If three or more are tied, games won minus games lost</li>
        <li>Points won minus points lost</li>
      </ol>
      <h2>Drawing up the fixtures</h2>
      <p>
        By hand, use the circle method. Write the entries in two rows and play each one against the entry opposite. For
        the next round, keep the first entry where it is and move all the others one place around. With an odd number, add
        a blank: whoever is opposite the blank rests.
      </p>
      <p>
        The <Link to="/badminton-tournament-maker">badminton tournament maker</Link> does this for you and gives you a
        results page to share.
      </p>
    </>
  );
}

function SplitCosts() {
  return (
    <>
      <p>
        There are three common ways to split badminton costs. The fair one is whichever your group can explain in one
        sentence and will still follow in three months.
      </p>
      <h2>Option 1: split each session between whoever came</h2>
      <p>
        Add up the court and the shuttles and divide by the number of players. If two courts for two hours cost $29.60,
        shuttles cost $12 and ten people play, each pays $4.16.
      </p>
      <p>It is easy to justify, but the price changes with attendance. With six players the same night costs about $6.93 each.</p>
      <h2>Option 2: a fixed price per head</h2>
      <p>
        Everyone pays the same amount every time, such as $5. People like knowing the price in advance. Busy nights build
        up a small surplus that covers quiet ones. Someone has to hold that money and show the group where it went.
      </p>
      <h2>Option 3: a monthly pool</h2>
      <p>
        Regulars pay for the month whether they come or not, and guests pay per visit. It protects the person who books,
        because the court is covered in advance. It is less fair on anyone who travels a lot.
      </p>
      <Table
        caption="At a glance"
        head={["Method", "Best for", "Watch out for"]}
        rows={[
          ["Per session", "Groups where attendance changes", "Price goes up on quiet nights"],
          ["Fixed price", "Groups with many guests", "Someone must manage the surplus"],
          ["Monthly pool", "A stable set of regulars", "Unfair on people who are often away"],
        ]}
      />
      <h2>Agree on these before the first argument</h2>
      <ul>
        <li><strong>Late dropouts:</strong> do they still pay if nobody takes their place?</li>
        <li><strong>Shuttles:</strong> divide the price of the tube by the number used, or treat a tube as one shared cost?</li>
        <li><strong>Half sessions:</strong> does someone who plays one hour of two pay half? Full price is simpler, half is kinder.</li>
        <li><strong>When to pay:</strong> the same night is best. Debts of a few dollars are easy to forget.</li>
      </ul>
      <h2>Keep one running tab</h2>
      <p>
        If different people pay for different things, do not settle every item on its own. Keep one tab and cancel debts
        against each other. If you owe someone $8 for the court and they owe you $5 for shuttles, one payment of $3
        settles both.
      </p>
      <p>
        The <Link to="/badminton-cost-splitter">badminton cost splitter</Link> in our free app does this for the whole
        group. It keeps the record and you pay each other as usual.
      </p>
    </>
  );
}

const perPlayer = (hourly, courts, players) => `$${((hourly * 2 * courts) / players).toFixed(2)}`;

function BookSingapore() {
  return (
    <>
      <p>
        ActiveSG courts are among the cheapest places to play badminton in Singapore, and evening and weekend slots are
        given out by ballot. If you want a peak slot, you need to act 14 days ahead.
      </p>
      <h2>ActiveSG badminton court rates</h2>
      <Table
        caption="Per court, per hour. Checked on 26 December 2026."
        head={["Court", "Citizens and PRs", "Standard rate"]}
        rows={[
          ["Sport hall, non-peak", "$3.50", "$4.60"],
          ["Sport hall, peak", "$7.40", "$9.70"],
          ["School hall, peak only", "$7.40", "$9.70"],
        ]}
      />
      <p>
        <strong>Peak</strong> is 6pm to 10pm on Mondays to Fridays, and 7am to 10pm on Saturdays, Sundays and public
        holidays. <strong>Non-peak</strong> is 7am to 6pm on Mondays to Fridays, except public holidays. Each user can
        book up to two badminton slots a day.
      </p>
      <h2>How the ballot works</h2>
      <ol>
        <li><strong>14 days before:</strong> enter the ballot for a peak slot on MyActiveSG+. It is open for 24 hours and closes at 11.59pm.</li>
        <li><strong>The next day:</strong> check your result and pay for the slot if you got it.</li>
        <li><strong>12 days before, at 12pm:</strong> peak slots left over from the ballot open to everyone, together with non-peak slots. These are first come, first served.</li>
      </ol>
      <h3>Which day do you ballot for a Tuesday game?</h3>
      <p>
        A Tuesday, two weeks earlier. The ballot day always falls on the same weekday as your game, so a weekly reminder on
        your playing day is enough. Set another for 12pm two days later, when the leftover slots open.
      </p>
      <h2>What it costs per player</h2>
      <Table
        caption="Two-hour peak session at the citizen and PR rate, courts only"
        head={["Group", "Total", "Per player"]}
        rows={[[6, 1], [10, 2], [12, 2]].map(([n, c]) => [
          `${n} players, ${c} ${c === 1 ? "court" : "courts"}`,
          `$${(7.4 * 2 * c).toFixed(2)}`,
          perPlayer(7.4, c, n),
        ])}
      />
      <p>Shuttles are extra. See <Link to="/guides/split-badminton-court-costs">how to split badminton costs fairly</Link>.</p>
      <h2>Improve your chances</h2>
      <ul>
        <li>Ask several people in the group to enter the ballot, each from their own account.</li>
        <li>Be flexible about the venue. A hall further from an MRT station may have fewer people asking for it.</li>
        <li>Try a weekday before 6pm. It is less than half the peak price and there is no ballot.</li>
        <li>Look beyond ActiveSG too. Community clubs, SAFRA clubs and private halls run their own bookings and prices.</li>
      </ul>
      <h2>Once you have the court</h2>
      <p>
        Two hours goes quickly. Paste your players into the <Link to="/badminton-match-generator">free match generator</Link>{" "}
        before you arrive so that the first game starts on time.
      </p>
      <h2>Sources</h2>
      <p>
        <Ext href="https://www.activesgcircle.gov.sg/facilities/individual-rates">ActiveSG individual rates</Ext> and{" "}
        <Ext href="https://www.sportsingapore.gov.sg/media-centre/sport-singapore-to-introduce-refreshed-membership-and-booking-platform-in-june/">
          Sport Singapore on the MyActiveSG+ ballot
        </Ext>
        . Rates and rules can change, so check <Ext href="https://activesg.gov.sg">MyActiveSG+</Ext> before you book.
        NoExcuses Badminton is not connected with ActiveSG or Sport Singapore.
      </p>
    </>
  );
}

export const GUIDE_BODIES = {
  "badminton-scoring-rules": ScoringRules,
  "badminton-doubles-rotation": DoublesRotation,
  "organise-badminton-group": OrganiseGroup,
  "badminton-ranking-system": RankingSystem,
  "badminton-round-robin-format": RoundRobinFormat,
  "split-badminton-court-costs": SplitCosts,
  "book-badminton-court-singapore": BookSingapore,
};
