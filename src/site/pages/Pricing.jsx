import React from 'react';
import { PageHero, Band, Money, Rows, Questions, Cta } from '../ui';

export default function Pricing() {
  return (
    <>
      <PageHero title="Clear prices." accent="No surprises." text="The standard slip costs ₦1,100. Here is where every naira of it goes." />

      <Band className="split top">
        <div>
          <h2>Buyers.</h2>
          <Money rows={[['Unlock a paid slip', '₦1,100'], ['Of which: platform fee', '₦100'], ['Of which: held in escrow', '₦1,000'], ['Back if the slip loses', '₦1,000', true], ['Free slips', '₦0']]} />
        </div>
        <div>
          <h2>Tipsters.</h2>
          <Money rows={[['Posting a slip', '₦0'], ['Per buyer when it wins', '₦900', true], ['Slipr commission on a win', '₦100'], ['Per buyer when it loses', '₦0'], ['PRO label, optional', '₦21,000/mo']]} />
        </div>
      </Band>

      <Band className="narrow">
        <h2>A better record earns a higher price.</h2>
        <div className="table-scroll">
          <table>
            <thead><tr><th>Settled slips</th><th>Highest price</th><th>You get per win</th><th>Buyer gets back on a loss</th></tr></thead>
            <tbody>
              <tr><td>Under 100</td><td>₦1,100</td><td className="teal">₦900</td><td>₦1,000</td></tr>
              <tr><td>100 to 299</td><td>₦2,500</td><td className="teal">₦2,025</td><td>₦2,250</td></tr>
              <tr><td>300 or more, and in profit</td><td>₦5,000</td><td className="teal">₦4,050</td><td>₦4,500</td></tr>
            </tbody>
          </table>
        </div>
        <p className="lead">Only slips whose odds Slipr read from the booking code count towards a higher price.</p>
      </Band>

      <Band className="narrow">
        <h2>Your wallet.</h2>
        <Rows items={[
          ['Deposits', 'From ₦100, by Flutterwave checkout.'],
          ['Withdrawals', 'Buyers and tipsters can withdraw from ₦1,000 to a Nigerian bank account in their own name, usually within 24 hours.'],
          ['Boosts', 'Optional. Tipsters can pay to promote a slip; prices are shown in the app.'],
        ]} />
      </Band>

      <Band className="narrow">
        <h2>Questions about money.</h2>
        <Questions items={[
          ['Is the platform fee ever refunded?', 'No. When a slip does not come through you get the money held in escrow back, not the fee.'],
          ['Does Slipr take a cut from tipsters?', 'Yes. When a slip wins, Slipr keeps 10% of the money in escrow. On a ₦1,100 slip that is ₦100, and the tipster receives ₦900.'],
          ['How much does a tipster make from one winning slip?', '₦900 for each person who bought a ₦1,100 slip. Fifty buyers on a winning slip is ₦45,000.'],
          ['Can a tipster charge more than ₦1,100?', 'Yes, once their record earns it: up to ₦2,500 after 100 settled slips, and up to ₦5,000 after 300 if they are in profit. The price and what you get back are shown before you pay.'],
          ['Where does a refund go?', 'Into your Slipr wallet. You can use it on another slip or withdraw it from ₦1,000.'],
        ]} />
      </Band>

      <Cta title="Pay ₦1,100. Get ₦1,000 back if it misses." />
    </>
  );
}
