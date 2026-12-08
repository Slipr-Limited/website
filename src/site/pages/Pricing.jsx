import React from 'react';
import { PageHero, Band, Money, Rows, Questions, Cta } from '../ui';

export default function Pricing() {
  return (
    <>
      <PageHero title="One price." accent="No surprises." text="A paid slip costs ₦1,100. Here is where every naira of it goes." />

      <Band className="split top">
        <div>
          <h2>Buyers.</h2>
          <Money rows={[['Unlock a paid slip', '₦1,100'], ['Of which: platform fee', '₦100'], ['Of which: held in escrow', '₦1,000'], ['Back if the slip loses', '₦1,000', true], ['Free slips', '₦0']]} />
        </div>
        <div>
          <h2>Tipsters.</h2>
          <Money rows={[['Posting a slip', '₦0'], ['Per buyer when it wins', '₦900', true], ['Slipr commission on a win', '₦100'], ['Per buyer when it loses', '₦0'], ['Verified tick, optional', '₦21,000/mo']]} />
        </div>
      </Band>

      <Band className="narrow">
        <h2>Your wallet.</h2>
        <Rows items={[
          ['Deposits', 'From ₦100, by Flutterwave checkout.'],
          ['Withdrawals', 'From ₦1,000 to a Nigerian bank account, usually within 24 hours.'],
          ['Boosts', 'Optional. Tipsters can pay to promote a slip; prices are shown in the app.'],
        ]} />
      </Band>

      <Band className="narrow">
        <h2>Questions about money.</h2>
        <Questions items={[
          ['Is the ₦100 platform fee ever refunded?', 'No. When a slip does not come through you get the ₦1,000 held in escrow back, not the fee.'],
          ['Does Slipr take a cut from tipsters?', 'Yes. When a slip wins, Slipr keeps ₦100 of the ₦1,000 in escrow and the tipster receives ₦900.'],
          ['How much does a tipster make from one winning slip?', '₦900 for each person who bought it. Fifty buyers on a winning slip is ₦45,000.'],
          ['Can a tipster charge more than ₦1,100?', 'No. Every paid slip is the same price. Tipsters can also post free slips.'],
          ['Where does a refund go?', 'Into your Slipr wallet. You can use it on another slip or withdraw it from ₦1,000.'],
        ]} />
      </Band>

      <Cta title="₦1,100 a slip. ₦1,000 back if it misses." />
    </>
  );
}
