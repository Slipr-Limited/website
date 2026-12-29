/**
 * RefundPolicy (Legal) — Full refund policy content.
 */
import React from 'react';


export const tocSections = [
  { id: 'rp-overview', label: 'Overview' },
  { id: 'rp-platform-fee', label: 'Platform Fee' },
  { id: 'rp-escrow', label: 'Escrow Refunds' },
  { id: 'rp-scenarios', label: 'Refund Scenarios' },
  { id: 'rp-timeline', label: 'Refund Timeline' },
  { id: 'rp-disputes', label: 'Disputed Refunds' },
  { id: 'rp-contact', label: 'Contact' },
];

export default function RefundPolicy() {
  return (
    <div className="prose">
      <p><strong>Last updated: December 29, 2026</strong></p>

      <h2 id="rp-overview">1. Overview</h2>
      <p>Slipr operates an escrow-based payment system designed to protect both Buyers and Tipsters. This Refund Policy explains exactly when refunds are issued, how they are processed, and what happens in edge cases. We have designed this policy to be fair to all parties.</p>

      <h2 id="rp-platform-fee">2. Platform Fee — Non-Refundable</h2>
      <p>The platform fee is ₦100 on a standard ₦1,100 slip and 10% of the price on slips above ₦1,100. It is collected at the time of slip unlock and is <strong>non-refundable under all circumstances</strong>. This fee is Slipr's revenue for providing the marketplace infrastructure, escrow management, and support services. It is deducted immediately and irrevocably upon purchase completion.</p>

      <h2 id="rp-escrow">3. Escrow Amount — Refund Conditions</h2>
      <p>The rest of the price is held in escrow (₦1,000 on a ₦1,100 slip, ₦2,250 on a ₦2,500 slip, ₦4,500 on a ₦5,000 slip). It is refunded to the Buyer's in-app wallet under the following conditions:</p>
      <ul>
        <li>The slip loses</li>
        <li>Every game on the slip is cancelled, awarded without being played, or postponed or abandoned and not played within 48 hours. If only some games are called off, those games are removed and the slip is settled on the rest</li>
        <li>The Tipster submits an invalid or incorrect slip code (verified by Slipr)</li>
        <li>Slipr's dispute resolution team rules in the Buyer's favour</li>
      </ul>

      <h2 id="rp-scenarios">4. Detailed Refund Scenarios</h2>
      <table>
        <thead>
          <tr><th>Scenario</th><th>Platform fee</th><th>Escrow</th></tr>
        </thead>
        <tbody>
          <tr><td>Slip loses</td><td>Non-refundable</td><td>Refunded to Buyer wallet</td></tr>
          <tr><td>Slip wins</td><td>Non-refundable</td><td>Held for 24 hours, then released to Tipster less Slipr's commission: ₦100 on a ₦1,100 slip, or 10% of the escrow above that</td></tr>
          <tr><td>Event cancelled/postponed</td><td>Non-refundable</td><td>Refunded to Buyer wallet</td></tr>
          <tr><td>Invalid slip code (tipster error)</td><td>Non-refundable</td><td>Refunded to Buyer wallet</td></tr>
          <tr><td>Buyer changes mind after unlock</td><td>Non-refundable</td><td>Non-refundable (code revealed)</td></tr>
          <tr><td>Result under dispute — Buyer wins</td><td>Non-refundable</td><td>Refunded to Buyer wallet</td></tr>
          <tr><td>Result under dispute — Tipster wins</td><td>Non-refundable</td><td>Released to Tipster wallet</td></tr>
          <tr><td>Result not available from live data</td><td>Non-refundable</td><td>Held until our team confirms the result</td></tr>
        </tbody>
      </table>

      <h2 id="rp-timeline">5. Refund Processing Timeline</h2>
      <ul>
        <li><strong>Automatic refunds (loss/cancellation):</strong> Credited to Buyer wallet within 15 minutes of verification</li>
        <li><strong>Winning slips:</strong> The money is held for 24 hours before the Tipster is paid. Report a problem within that time to keep it held until our team decides. A problem can still be reported up to 7 days after a purchase is settled</li>
        <li><strong>Disputed results:</strong> Resolved and processed within 24 hours of dispute being raised</li>
        <li><strong>Invalid code refunds:</strong> Processed within 4 business hours of a verified complaint</li>
        <li><strong>Where refunds go:</strong> Every refund is credited to your Slipr wallet in the app. It is not sent to your bank account or card</li>
      </ul>
      <p>Refunds are credited to your in-app Slipr wallet, not directly to your original payment method. Buyers and Tipsters can withdraw their available balance, from ₦1,000, to a Nigerian bank account in their own name.</p>

      <h2 id="rp-disputes">6. Disputing a Refund Decision</h2>
      <p>If you believe a refund decision was made in error, you may escalate within <strong>48 hours</strong> of the decision by emailing info@slipr.ng with your transaction ID and supporting evidence. Escalated disputes are reviewed by a senior Slipr team member within 24 hours. Our decision on escalated disputes is final.</p>

      <h2 id="rp-contact">7. Contact</h2>
      <p>Refund queries: info@slipr.ng</p>
      <p>Include your transaction ID for fastest resolution.</p>
    </div>
  );
}
