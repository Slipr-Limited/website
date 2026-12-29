import React, { useState } from 'react';
import { PageHero, Band, Tabs, Questions, Cta } from '../ui';

const FAQ = {
  general: ['General', [
    ['What is Slipr?', 'A marketplace for betting tips. Tipsters post slip codes; buyers pay to unlock one. On a standard ₦1,100 slip, ₦100 is the platform fee and ₦1,000 is held in escrow until the result.'],
    ['Does Slipr take bets?', 'No. Slipr is not a bookmaker. You place your own bet with your own bookmaker.'],
    ['How does Slipr make money?', 'A platform fee on each paid unlock (₦100 on a ₦1,100 slip, 10% above that), a commission when a slip wins (₦100, or 10% of the escrow), and optional extras for tipsters: boosts and the PRO subscription.'],
    ['Can I buy and sell on one account?', 'Tipster accounts can also buy slips from other tipsters. Earnings and purchases use the same wallet.'],
    ['Who can use Slipr?', 'Only people aged 18 or over who are of legal betting age where they live.'],
  ]],
  buyers: ['Buyers', [
    ['What happens if the prediction does not come through?', 'The money in escrow goes back to your Slipr wallet: ₦1,000 on a ₦1,100 slip. You can withdraw it to your bank. The platform fee is not refunded.'],
    ['Can I see the code before paying?', 'No. You can see the odds, games, kickoff times and the tipster’s record. The code appears after you unlock.'],
    ['What if the code is fake or wrong?', 'Report it in the app. When the team confirms it, you get the money in escrow back. The platform fee is not refunded.'],
    ['What if a match is postponed or cancelled?', 'A called-off game is removed from the slip. If every game is called off, the money in escrow goes back to your wallet.'],
    ['How do I choose a tipster?', 'Look at profit across many slips, the last 10 results and buyer reviews. The gold trusted tick shows months of history; the grey PRO label is paid for. Neither means someone will win.'],
    ['Can I get my money out?', 'Yes. Buyers can withdraw refunds and unused deposits from ₦1,000 to a bank account in their own name. Money still in escrow has to wait for the result.'],
  ]],
  tipsters: ['Tipsters', [
    ['When am I paid?', '24 hours after your slip is settled as a win, your share is added to your wallet: ₦900 per buyer on a ₦1,100 slip. A disputed sale waits for the team’s decision.'],
    ['Can I buy a slip after a game has started?', 'No. A paid slip locks when its first game kicks off. Free tips stay open.'],
    ['How are results checked?', 'Automatically from match data, on the score after 90 minutes. Extra time and penalties do not count. If the data cannot settle a game, our team checks it.'],
    ['Can I cancel a slip?', 'Only within 10 minutes of posting it, before kickoff and before anyone buys it. After that it stays on your record, win or lose.'],
    ['Can I sell any slip?', 'A paid slip needs total odds of at least 2.50. Lower ones can be posted free and still count on your record.'],
    ['Can I charge more than ₦1,100?', 'Yes, when your record earns it: up to ₦2,500 after 100 settled slips, and up to ₦5,000 after 300 if you are in profit. Only slips whose odds were read from the booking code count.'],
    ['How do I get the PRO label?', 'Subscribe for ₦21,000 a month from your wallet. It helps your slips get more views and puts you first in the support queue.'],
    ['How do I get the trusted tick?', 'You cannot buy it. It takes 3 months on Slipr and 20 winning tracked slips in a row, with results from match data, on an account in good standing.'],
    ['Do losses stay on my profile?', 'Yes. Buyers see wins and losses, which is what makes a good record worth something.'],
  ]],
  payments: ['Payments', [
    ['How do I add money?', 'Deposit from ₦100 in the app. Payment is handled by Flutterwave.'],
    ['How do I withdraw?', 'Buyers and tipsters can send from ₦1,000 to a Nigerian bank account in their own name. Later withdrawals must go to the same name. It usually arrives within 24 hours.'],
    ['Is my card number stored?', 'Slipr does not store card numbers. Flutterwave processes the payment.'],
    ['What if a withdrawal is stuck?', 'The app shows its status. If it has not reached your bank after 24 hours, contact support.'],
  ]],
  safety: ['Safety', [
    ['What if a result looks wrong?', 'Report it from the purchase in the app, ideally within 24 hours while the money is still held. The Slipr team reviews it, usually within 24 hours.'],
    ['Can a tipster run off with my money?', 'The money in escrow is held by Slipr, not the tipster, until the slip is settled.'],
    ['How do I report someone?', 'Use Report on a profile or slip, or email info@slipr.ng.'],
    ['Is there help for problem gambling?', 'Yes. Visit BeGambleAware.org. If betting has stopped being fun, stop and speak to someone.'],
  ]],
};

export default function Faq() {
  const [tab, setTab] = useState('general');
  return (
    <>
      <PageHero title="Straight answers." text="How the money, the results and the accounts work." />
      <Band className="narrow">
        <Tabs tabs={Object.entries(FAQ).map(([key, [label]]) => [key, label])} active={tab} onChange={setTab} />
        <Questions key={tab} items={FAQ[tab][1]} />
      </Band>
      <Cta title="Still unsure? Ask us." label="Contact us" to="/contact" />
    </>
  );
}
