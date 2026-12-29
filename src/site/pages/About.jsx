import React from 'react';
import { PageHero, Band, Ticks, Rows, Cta } from '../ui';

export default function About() {
  return (
    <>
      <PageHero title="Tips should answer" accent="for themselves." text="Slipr started with a lost ₦5,000 and one question: why can't tipsters be held to account?" />

      <Band className="narrow">
        <h2>Born out of a ₦5,000 mistake.</h2>
        <p className="lead">Our founder paid ₦5,000 for a &quot;sure banker&quot; in a WhatsApp group. The tipster had 800 members, a profile photo and screenshots of past wins. The slip lost. The group was deleted. The tipster vanished.</p>
        <p className="lead">That story is not unusual. The market for sports tips is large, but it runs on trust, and trust is hard to check in a group chat.</p>
        <p className="lead">We built Slipr around one rule: a tipster is paid only for a slip that wins. Profiles, records and reviews all follow from that.</p>
      </Band>

      <Band className="split top">
        <div>
          <h2>The problem.</h2>
          <Ticks items={[
            ['x-circle', 'Codes posted in group chats, with nothing to lose if they fail'],
            ['x-circle', 'Buyers paying up front with no protection'],
            ['x-circle', 'Edited screenshots and invented wins'],
            ['x-circle', 'No public record of how anyone has really done'],
          ]} />
        </div>
        <div>
          <h2>Our answer.</h2>
          <Ticks items={[
            ['check-circle', 'Escrow holds the money until the result'],
            ['check-circle', '₦1,000 of every ₦1,100 goes back to the buyer when a slip loses'],
            ['check-circle', 'Tracked slips settled from match data, and disputes reviewed by our team'],
            ['check-circle', 'Every settled slip stays on the tipster’s record'],
          ]} />
        </div>
      </Band>

      <Band className="narrow">
        <h2>What we stand for.</h2>
        <Rows items={[
          ['Accountability first', 'What we build should make tipsters, and Slipr, easier to hold to account.'],
          ['Nigerian by design', 'Built for Nigerian networks, banks and the way people here follow sport.'],
          ['Open records', 'Wins, losses and the rules of the money are there to be read.'],
          ['Fair to both sides', 'The same escrow rule applies to buyers and tipsters.'],
        ]} />
      </Band>

      <Cta title="Questions, ideas or press? Talk to us." label="Contact us" to="/contact" />
    </>
  );
}
