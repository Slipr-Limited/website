import React, { useState } from 'react';
import { PageHero, Band, Phones, Ticks, Rows, Cta } from '../ui';
import myslips from '../assets/app-myslips.webp';
import profile from '../assets/app-profile.webp';

const PER_BUYER = 900;
const naira = (n) => `₦${Math.round(n).toLocaleString('en-NG')}`;

const Slider = ({ label, value, min, max, suffix = '', onChange }) => (
  <>
    <label>{label}<span className="teal">{value}{suffix}</span></label>
    <input type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} aria-label={label} />
  </>
);

const Calculator = () => {
  const [slips, setSlips] = useState(8);
  const [buyers, setBuyers] = useState(5);
  const [rate, setRate] = useState(50);
  const month = slips * (rate / 100) * buyers * PER_BUYER;
  return (
    <div className="split top" style={{ marginTop: 20 }}>
      <div className="calc">
        <Slider label="Paid slips a month" value={slips} min={1} max={60} onChange={setSlips} />
        <Slider label="Buyers on each slip" value={buyers} min={1} max={100} onChange={setBuyers} />
        <Slider label="Share of your slips that win" value={rate} min={10} max={90} suffix="%" onChange={setRate} />
      </div>
      <div className="result">
        <span className="muted">That would be, in a month</span>
        <strong>{naira(month)}</strong>
        <p className="muted">Simple arithmetic at ₦900 per buyer on winning slips. It is not a forecast: your buyers and results will differ.</p>
      </div>
    </div>
  );
};

export default function Tipsters() {
  return (
    <>
      <PageHero title="Post your slip." accent="Get paid." text="Earn ₦900 for every buyer when a ₦1,100 slip wins, and more as your record grows. Nothing to pay to post." />

      <Band>
        <h2>Three steps to your first payout.</h2>
        <div className="steps">
          <div><em>1</em><h3>Open a tipster account</h3><span className="muted">Username, email and password. Add a photo and a short bio so buyers know your game.</span></div>
          <div><em>2</em><h3>Post before kickoff</h3><span className="muted">Share your code and games. Sell it if the total odds are 2.50 or higher, or post it free.</span></div>
          <div><em>3</em><h3>Win and withdraw</h3><span className="muted">Your share lands in your wallet 24 hours after the win: ₦900 per buyer on a ₦1,100 slip. Withdraw to your bank from ₦1,000.</span></div>
        </div>
      </Band>

      <Band>
        <h2>Do the maths.</h2>
        <Calculator />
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

      <Band className="split">
        <Phones shots={[[myslips, 'A tipster’s slips with their results'], [profile, 'A public tipster profile']]} />
        <div>
          <h2>Your record is your advert.</h2>
          <p className="lead">You get a free public page showing every win and loss. Put the link in your Telegram, WhatsApp and X bios.</p>
          <Ticks items={[
            ['users', 'Followers get your slips in their Following tab'],
            ['boost', 'Pay to boost a slip if you want more people to see it'],
            ['wallet', 'Earnings sit in your wallet until you withdraw them'],
          ]} />
        </div>
      </Band>

      <Band className="narrow">
        <h2>PRO is paid. Trusted is earned.</h2>
        <Rows items={[
          ['PRO', '₦21,000 a month from your Slipr wallet. Your slips get more views: they show higher in the feed, you rank first in tipster search, and support answers you first.'],
          ['Trusted', 'Cannot be bought. It takes 3 months on Slipr and 20 winning tracked slips in a row, on an account in good standing.'],
          ['What neither means', 'Neither guarantees a win. Buyers should still read your record.'],
        ]} />
      </Band>

      <Band className="narrow">
        <h2>The rules.</h2>
        <Rows items={[
          ['18 or older', 'Slipr is for adults only.'],
          ['Real codes only', 'Fake or invalid codes get an account suspended.'],
          ['No rewriting history', 'You can cancel within 10 minutes of posting, before kickoff and before anyone buys. After that it stays on your record, win or lose.'],
        ]} />
      </Band>

      <Cta title="Good at picking? Put your name on it." />
    </>
  );
}
