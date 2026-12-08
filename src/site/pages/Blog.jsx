import React from 'react';
import { PageHero, Band, Questions, Cta } from '../ui';

const POSTS = [
  ['How escrow works on Slipr', (
    <>
      <p>When you unlock a paid slip you pay ₦1,100. ₦100 is Slipr&apos;s fee. The other ₦1,000 is not sent to the tipster: Slipr holds it until the slip is settled.</p>
      <p>If the slip wins, the tipster receives ₦900 and Slipr keeps ₦100. If it loses, ₦1,000 goes back to your wallet.</p>
      <p>Escrow protects the ₦1,000. It does not protect the bet you place with your bookmaker, so only stake what you can afford to lose.</p>
    </>
  )],
  ['Five things to check before buying a slip', (
    <>
      <p>First, how many slips the tipster has settled: a high win rate over five slips means very little. Second, recent form, not only the all-time number.</p>
      <p>Third, the odds. Long odds lose more often, however confident the description sounds. Fourth, kickoff times: make sure you can still play it.</p>
      <p>Fifth, reviews from people who paid. And remember that no record, tick or description can promise the next result.</p>
    </>
  )],
  ['What the two ticks mean', (
    <>
      <p>The teal verified tick comes with a ₦21,000 monthly subscription. It helps a tipster&apos;s slips get more views and gives them priority support.</p>
      <p>The gold trusted tick cannot be bought. It shows a tipster has been on Slipr for at least 3 months, has won 20 tracked slips in a row and is in good standing.</p>
      <p>Neither tick tells you the next slip will win. Always open the profile and read the record.</p>
    </>
  )],
];

export default function Blog() {
  return (
    <>
      <PageHero title="Read before" accent="you play." text="Short, honest notes on using Slipr." />
      <Band className="narrow">
        <Questions items={POSTS} />
      </Band>
      <Cta title="Now check a record for yourself." />
    </>
  );
}
