import type { Metadata } from 'next';

// STAGED DRAFT — not published. Proposed route: src/app/pick-log/page.tsx (/pick-log)
// Pick log for Weeks 6-11, built only from the records on file:
// src/data/weeks.ts (Weeks 6-10 boards and settlements) and
// week11_payload_settled.json (Week 11). No figure is reconstructed.

export const metadata: Metadata = {
  title: 'MoneyFootball Pick Log — Weeks 6-11 | Tito the Football Quant',
  description:
    'Every MoneyFootball anytime touchdown pick for Weeks 6-11 of the 2026 NFL season: player, verdict, Kalshi price, published fair value, and the settled outcome, with each week\'s record.',
  alternates: { canonical: 'https://www.moneyfootball.ai/pick-log' },
};

interface PickRow {
  player: string;
  matchup: string;
  verdict: string;
  ask: number;
  fv: number;
  outcome: string;
}

interface PickWeek {
  week: number;
  weekLine: string;
  seasonLine: string;
  picks: PickRow[];
}

const PICK_LOG: PickWeek[] = [
  {
    week: 6,
    weekLine: 'Week 6: BUYs 3-2; verdicts 4-2.',
    seasonLine: 'Season record: 24-14 → 28-16 (63.6%) after Week 6.',
    picks: [
      { player: 'Kenneth Walker III', matchup: 'KC vs LAC', verdict: 'BUY', ask: 0.62, fv: 0.84, outcome: 'HIT' },
      { player: 'Rhamondre Stevenson', matchup: 'NE vs NYJ', verdict: 'BUY', ask: 0.63, fv: 0.828, outcome: 'MISS' },
      { player: 'Jonathan Taylor', matchup: 'IND vs TEN', verdict: 'BUY', ask: 0.71, fv: 0.84, outcome: 'HIT' },
      { player: 'Kyren Williams', matchup: 'LAR vs ARI', verdict: 'BUY', ask: 0.67, fv: 0.885, outcome: 'MISS' },
      { player: 'Javonte Williams', matchup: 'DAL vs GB', verdict: 'BUY', ask: 0.66, fv: 0.814, outcome: 'HIT' },
      { player: 'MarShawn Lloyd', matchup: 'GB vs DAL', verdict: 'PASS', ask: 0.58, fv: 0.745, outcome: 'PASS CORRECT' },
    ],
  },
  {
    week: 7,
    weekLine: 'Week 7: BUYs 2-4; verdicts 3-4.',
    seasonLine: 'Season record: 28-16 → 31-20 (60.8%) after Week 7.',
    picks: [
      { player: 'Kenneth Walker III', matchup: 'KC vs SEA', verdict: 'BUY', ask: 0.56, fv: 0.851, outcome: 'MISS' },
      { player: 'Chuba Hubbard', matchup: 'CAR vs TB', verdict: 'BUY', ask: 0.56, fv: 0.783, outcome: 'MISS' },
      { player: 'Kyren Williams', matchup: 'LAR vs LV', verdict: 'BUY', ask: 0.6, fv: 0.799, outcome: 'HIT' },
      { player: 'Christian McCaffrey', matchup: 'SF vs ATL', verdict: 'BUY', ask: 0.71, fv: 0.87, outcome: 'HIT' },
      { player: 'Derrick Henry', matchup: 'BAL vs CIN', verdict: 'BUY', ask: 0.72, fv: 0.877, outcome: 'MISS' },
      { player: 'Jahmyr Gibbs', matchup: 'DET vs GB', verdict: 'BUY', ask: 0.76, fv: 0.91, outcome: 'MISS' },
      { player: 'Aaron Jones Sr.', matchup: 'MIN vs IND', verdict: 'PASS', ask: 0.62, fv: 0.418, outcome: 'PASS CORRECT' },
    ],
  },
  {
    week: 8,
    weekLine: 'Week 8: BUYs 5-7; verdicts 6-7.',
    seasonLine: 'Season record: 31-20 → 37-27 (57.8%) after Week 8.',
    picks: [
      { player: 'Kenneth Walker III', matchup: 'KC vs DEN', verdict: 'BUY', ask: 0.58, fv: 0.797, outcome: 'MISS' },
      { player: 'Omarion Hampton', matchup: 'LAC vs LAR', verdict: 'BUY', ask: 0.34, fv: 0.541, outcome: 'MISS' },
      { player: 'Kyren Williams', matchup: 'LAR vs LAC', verdict: 'BUY', ask: 0.58, fv: 0.767, outcome: 'HIT' },
      { player: 'Chuba Hubbard', matchup: 'CAR vs GB', verdict: 'BUY', ask: 0.52, fv: 0.704, outcome: 'HIT' },
      { player: 'Ashton Jeanty', matchup: 'LV vs NYJ', verdict: 'BUY', ask: 0.51, fv: 0.717, outcome: 'MISS' },
      { player: 'CeeDee Lamb', matchup: 'DAL vs ARI', verdict: 'BUY', ask: 0.53, fv: 0.68, outcome: 'MISS' },
      { player: 'George Pickens', matchup: 'DAL vs ARI', verdict: 'BUY', ask: 0.44, fv: 0.597, outcome: 'MISS' },
      { player: 'Jahmyr Gibbs', matchup: 'DET vs MIN', verdict: 'BUY', ask: 0.73, fv: 0.846, outcome: 'HIT' },
      { player: 'Trey McBride', matchup: 'ARI vs DAL', verdict: 'BUY', ask: 0.49, fv: 0.619, outcome: 'HIT' },
      { player: 'Javonte Williams', matchup: 'DAL vs ARI', verdict: 'BUY', ask: 0.73, fv: 0.87, outcome: 'MISS' },
      { player: 'Josh Allen', matchup: 'BUF vs BAL', verdict: 'BUY', ask: 0.62, fv: 0.718, outcome: 'HIT' },
      { player: 'Bijan Robinson', matchup: 'ATL vs TB', verdict: 'BUY', ask: 0.63, fv: 0.774, outcome: 'MISS' },
      { player: 'Josh Jacobs', matchup: 'GB vs CAR', verdict: 'PASS', ask: 0.57, fv: 0.364, outcome: 'PASS CORRECT' },
    ],
  },
  {
    week: 9,
    weekLine: 'Week 9: BUYs 6-15; verdicts 6-16. HIGH-tier BUYs 5-14; MEDIUM-tier BUYs 1-1.',
    seasonLine: 'Season record: 37-27 → 43-43 (50.0%) after Week 9 — 86 settled verdicts on the season.',
    picks: [
      { player: 'Kenneth Walker III', matchup: 'KC vs NYJ', verdict: 'BUY', ask: 0.68, fv: 0.868, outcome: 'HIT' },
      { player: 'Tyler Shough', matchup: 'NO vs CLE', verdict: 'BUY', ask: 0.2, fv: 0.453, outcome: 'MISS' },
      { player: 'Omarion Hampton', matchup: 'LAC vs HOU', verdict: 'BUY', ask: 0.28, fv: 0.507, outcome: 'MISS' },
      { player: 'T.J. Hockenson', matchup: 'MIN vs BUF', verdict: 'BUY', ask: 0.32, fv: 0.646, outcome: 'MISS' },
      { player: 'Kyle Pitts', matchup: 'ATL vs CIN', verdict: 'BUY', ask: 0.26, fv: 0.565, outcome: 'MISS' },
      { player: 'Sam LaPorta', matchup: 'DET vs MIA', verdict: 'BUY', ask: 0.33, fv: 0.602, outcome: 'MISS' },
      { player: 'Brock Bowers', matchup: 'LV vs SF', verdict: 'BUY', ask: 0.45, fv: 0.637, outcome: 'HIT' },
      { player: 'Jonathan Taylor', matchup: 'IND vs DAL', verdict: 'BUY', ask: 0.56, fv: 0.743, outcome: 'MISS' },
      { player: 'Kyren Williams', matchup: 'LAR vs WAS', verdict: 'BUY', ask: 0.59, fv: 0.781, outcome: 'MISS' },
      { player: 'Chuba Hubbard', matchup: 'CAR vs DEN', verdict: 'BUY', ask: 0.53, fv: 0.713, outcome: 'MISS' },
      { player: 'Javonte Williams', matchup: 'DAL vs IND', verdict: 'BUY', ask: 0.67, fv: 0.843, outcome: 'HIT' },
      { player: 'Mike Gesicki', matchup: 'CIN vs ATL', verdict: 'BUY', ask: 0.3, fv: 0.469, outcome: 'MISS' },
      { player: 'Ollie Gordon II', matchup: 'MIA vs DET', verdict: 'BUY', ask: 0.47, fv: 0.63, outcome: 'MISS' },
      { player: 'George Kittle', matchup: 'SF vs LV', verdict: 'BUY', ask: 0.55, fv: 0.71, outcome: 'MISS' },
      { player: 'Colston Loveland', matchup: 'CHI vs TB', verdict: 'BUY', ask: 0.38, fv: 0.51, outcome: 'MISS' },
      { player: 'Jaxon Smith-Njigba', matchup: 'SEA vs ARI', verdict: 'BUY', ask: 0.55, fv: 0.675, outcome: 'MISS' },
      { player: 'Bijan Robinson', matchup: 'ATL vs CIN', verdict: 'BUY', ask: 0.71, fv: 0.823, outcome: 'HIT' },
      { player: 'Jahmyr Gibbs', matchup: 'DET vs MIA', verdict: 'BUY', ask: 0.78, fv: 0.885, outcome: 'HIT' },
      { player: 'Josh Allen', matchup: 'BUF vs MIN', verdict: 'BUY', ask: 0.53, fv: 0.639, outcome: 'MISS' },
      { player: 'Ja\'Marr Chase', matchup: 'CIN vs ATL', verdict: 'BUY', ask: 0.51, fv: 0.588, outcome: 'Not recorded' },
      { player: 'Amon-Ra St. Brown', matchup: 'DET vs MIA', verdict: 'BUY', ask: 0.52, fv: 0.586, outcome: 'MISS' },
      { player: 'Travis Kelce', matchup: 'KC vs NYJ', verdict: 'PASS', ask: 0.41, fv: 0.123, outcome: 'PASS INCORRECT' },
    ],
  },
  {
    week: 10,
    weekLine: 'Week 10: BUYs 3-1; verdicts 3-1. Money: +22¢ across the four at $1 per contract.',
    seasonLine: 'Season record: 43-43 → 46-44 (51.1%) after Week 10 — 90 settled verdicts on the season.',
    picks: [
      { player: 'Jahmyr Gibbs', matchup: 'DET vs NE', verdict: 'BUY', ask: 0.71, fv: 0.855, outcome: 'HIT' },
      { player: 'Kenneth Walker III', matchup: 'KC vs ATL', verdict: 'BUY', ask: 0.7, fv: 0.838, outcome: 'MISS' },
      { player: 'Christian McCaffrey', matchup: 'SF vs DAL', verdict: 'BUY', ask: 0.72, fv: 0.813, outcome: 'HIT' },
      { player: 'Bijan Robinson', matchup: 'ATL vs KC', verdict: 'BUY', ask: 0.65, fv: 0.752, outcome: 'HIT' },
    ],
  },
  {
    week: 11,
    weekLine: 'Week 11: BUYs 3-1; verdicts 3-1.',
    seasonLine: 'Season record: 46-44 → 49-45 (52.1%) after Week 11.',
    picks: [
      { player: 'Jahmyr Gibbs', matchup: 'DET vs TB', verdict: 'BUY', ask: 0.7, fv: 0.844, outcome: 'HIT' },
      { player: 'Chuba Hubbard', matchup: 'CAR vs BAL', verdict: 'BUY', ask: 0.56, fv: 0.765, outcome: 'HIT' },
      { player: 'Derrick Henry', matchup: 'BAL vs CAR', verdict: 'BUY', ask: 0.57, fv: 0.753, outcome: 'HIT' },
      { player: 'Tony Pollard', matchup: 'TEN vs DAL', verdict: 'BUY', ask: 0.56, fv: 0.753, outcome: 'MISS' },
    ],
  },
];

function cents(x: number): string {
  return `${Math.round(x * 100)}¢`;
}

function fvFmt(x: number): string {
  return x.toFixed(3).replace(/^0/, '');
}

function outcomeClass(outcome: string): string {
  if (outcome === 'HIT' || outcome === 'PASS CORRECT') return 'text-emerald-400 font-bold';
  if (outcome === 'MISS' || outcome === 'PASS INCORRECT') return 'text-red-400 font-bold';
  return 'text-slate-400 font-bold';
}

export default function PickLogPage() {
  return (
    <main className="min-h-screen bg-black text-zinc-200 font-mono px-4 py-8">
      <div className="max-w-5xl mx-auto">
        <p className="text-emerald-400 text-xs tracking-widest mb-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 mr-2" />
          MONEYFOOTBALL.AI // PICK LOG
        </p>
        <h1 className="text-3xl font-bold text-white mb-3">
          Pick Log — Weeks 6-11
        </h1>
        <p className="text-slate-400 text-sm leading-relaxed mb-4">
          Every pick from the MoneyFootball boards for Weeks 6 through 11 of the 2026 NFL
          season, with the Kalshi price and published fair value exactly as published, and
          the settled outcome for each pick. Losses are posted with the wins.
        </p>
        <p className="text-slate-400 text-sm leading-relaxed mb-4">Weeks 1 to 5 (24-14) are totals only. Pick-level records begin in Week 6.</p>
        <p className="text-[11px] text-slate-500 leading-relaxed mb-8">
          DISCLAIMER — MoneyFootball is an independent analytics terminal. Nothing on this site is financial advice. Trading on prediction markets involves substantial risk of loss. Past model performance does not guarantee future results. Prices shown are indicative and may differ from live market quotes. MoneyFootball is not affiliated with or endorsed by Kalshi or Polymarket. Links to Kalshi on this site are referral links, and MoneyFootball may earn a bonus when readers sign up and trade through them. Trade at your own risk.
        </p>

        {PICK_LOG.map((w) => (
          <section key={w.week} className="mb-10">
            <h2 className="text-xl font-bold text-white mb-1">NFL Week {w.week}</h2>
            <p className="text-sm text-slate-400 mb-1">{w.weekLine}</p>
            <p className="text-sm text-slate-400 mb-3">{w.seasonLine}</p>
            <div className="overflow-x-auto border border-slate-800 rounded">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-900 text-slate-300 text-left">
                    <th className="px-3 py-2">Player</th>
                    <th className="px-3 py-2">Matchup</th>
                    <th className="px-3 py-2">Verdict</th>
                    <th className="px-3 py-2">Kalshi Ask</th>
                    <th className="px-3 py-2">Published Fair Value</th>
                    <th className="px-3 py-2">Outcome</th>
                  </tr>
                </thead>
                <tbody>
                  {w.picks.map((r) => (
                    <tr key={r.player} className="border-t border-slate-800">
                      <td className="px-3 py-2 text-white">{r.player}</td>
                      <td className="px-3 py-2 text-slate-400">{r.matchup}</td>
                      <td className="px-3 py-2">{r.verdict}</td>
                      <td className="px-3 py-2">{cents(r.ask)}</td>
                      <td className="px-3 py-2">{fvFmt(r.fv)}</td>
                      <td className={`px-3 py-2 ${outcomeClass(r.outcome)}`}>{r.outcome}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}

        <p className="text-sm space-x-6">
          <a className="text-emerald-400 underline" href="/weeks">
            Board archive
          </a>
          <a className="text-emerald-400 underline" href="/">
            Live board
          </a>
        </p>
        <p className="text-[11px] text-slate-500 leading-relaxed mt-8">
          DISCLAIMER — MoneyFootball is an independent analytics terminal. Nothing on this site is financial advice. Trading on prediction markets involves substantial risk of loss. Past model performance does not guarantee future results. Prices shown are indicative and may differ from live market quotes. MoneyFootball is not affiliated with or endorsed by Kalshi or Polymarket. Links to Kalshi on this site are referral links, and MoneyFootball may earn a bonus when readers sign up and trade through them. Trade at your own risk.
        </p>
      </div>
    </main>
  );
}
