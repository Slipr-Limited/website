// A tipster's public record. Anyone with the link can open it, no app or account needed.
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PageHero, Band, GetApp, Icon } from '../ui';
import { getRecord, naira, signed } from '../record';
import { Pro, Curve, Results } from '../RecordParts';

const day = (d) => new Date(d).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' });

const Slip = ({ slip, stake }) => {
  const won = slip.status === 'won';
  return (
    <details>
      <summary>
        <span><b className={won ? 'teal' : 'red'}>{won ? 'Won' : 'Lost'}</b> · {slip.totalOdds.toFixed(2)} odds · {slip.games} {slip.games === 1 ? 'game' : 'games'}</span>
        <b className={won ? 'teal' : ''}>{signed(won ? stake * (slip.totalOdds - 1) : -stake)}</b>
      </summary>
      <div>
        <p>{slip.platform} · {day(slip.kickoffTime)} · {slip.isFree ? 'Free slip' : 'Paid slip'} · {slip.oddsVerified ? 'Odds read from the booking code' : 'Odds typed in by the tipster'}</p>
        <ul className="picks">
          {slip.picks.map((p, i) => (
            <li key={i}><span>{p.match}<br /><em>{p.pick}{p.odds ? ` @ ${Number(p.odds).toFixed(2)}` : ''}</em></span><span>{p.result ? p.result[0].toUpperCase() + p.result.slice(1) : ''}</span></li>
          ))}
        </ul>
      </div>
    </details>
  );
};

export default function Record() {
  const { username } = useParams();
  const [state, setState] = useState({ status: 'loading' });
  const [tries, setTries] = useState(0);

  useEffect(() => {
    const stop = new AbortController();
    setState({ status: 'loading' });
    document.title = `${username}'s record · Slipr`;
    getRecord(username, stop.signal)
      .then((data) => setState(data ? { status: 'ready', data } : { status: 'missing' }))
      .catch((err) => { if (err.name !== 'AbortError') setState({ status: 'error' }); });
    return () => stop.abort();
  }, [username, tries]);

  if (state.status !== 'ready') {
    const [title, text] = {
      loading: ['Loading the record.', 'This can take a few seconds.'],
      missing: ['No such tipster.', `Nobody called ${username} has a record on Slipr. Check the spelling of the link.`],
      error:   ['That did not load.', 'We could not reach Slipr. Check your connection and try again.'],
    }[state.status];
    return (
      <>
        <PageHero title={title} text={text} />
        <Band>
          {state.status === 'error' && <button className="btn light" onClick={() => setTries(tries + 1)}>Try again</button>}
          {state.status === 'missing' && <Link className="btn light" to="/">Go to Slipr</Link>}
        </Band>
      </>
    );
  }

  const { tipster, record, slips } = state.data;
  const roi = record.settled ? (record.profit / (record.settled * record.stake)) * 100 : 0;

  return (
    <>
      <PageHero title="The full record." accent="Wins and losses." />
      <Band className="record">
        <div className="who">
          <div className="face">{tipster.username[0].toUpperCase()}{tipster.profilePhoto && <img src={tipster.profilePhoto} alt="" />}</div>
          <div>
            <h2>{tipster.displayName || tipster.username} {tipster.isPro && <Pro />} {tipster.isTrusted && <Icon name="shield-check" size={20} color="#f5a623" />}</h2>
            <p className="muted">@{tipster.username} · {tipster.followersCount} {tipster.followersCount === 1 ? 'follower' : 'followers'} · joined {day(tipster.joinedAt)}</p>
          </div>
        </div>
        {tipster.bio && <p className="lead">{tipster.bio}</p>}

        {!record.settled ? <p className="lead">No settled slips yet. Profit and results appear here after the first one.</p> : (
          <div className="split top">
            <div>
              <p className="muted">Profit from {naira(record.stake)} on every slip</p>
              <div className={`profit ${record.profit < 0 ? 'red' : 'teal'}`}>{signed(record.profit)}</div>
              <p className="muted">after {record.settled} {record.settled === 1 ? 'slip' : 'slips'} · {roi >= 0 ? '+' : '−'}{Math.abs(roi).toFixed(1)}% return · before slip prices</p>
              {record.settled > 1 && <Curve points={record.curve} />}
              <h3>Last {record.lastTen.length} {record.lastTen.length === 1 ? 'slip' : 'slips'} <span className="muted">newest first</span></h3>
              <Results results={[...record.lastTen].reverse()} />
              <div className="facts">
                <div><b>{record.won} of {record.settled}</b><span className="muted">slips won</span></div>
                <div><b>{record.avgWinningOdds.toFixed(2)}</b><span className="muted">avg winning odds</span></div>
                <div><b>{record.worstLosingRun}</b><span className="muted">worst losing run</span></div>
              </div>
              <p className="muted">
                {record.verifiedSettled === record.settled
                  ? 'Picks and odds come from the booking code. '
                  : `${record.verifiedSettled} of ${record.settled} slips had their odds read from the booking code. The rest were typed in. `}
                Losses can&apos;t be deleted.
              </p>
            </div>
            <div>
              <h3>Past slips</h3>
              <div className="qa past">{slips.map((s) => <Slip key={s.id} slip={s} stake={record.stake} />)}</div>
            </div>
          </div>
        )}
        <div className="actions">
          <GetApp className="btn solid">{record.openSlips ? `See ${record.openSlips} open ${record.openSlips === 1 ? 'slip' : 'slips'} in the app` : 'Follow in the app'}</GetApp>
        </div>
        <p className="muted" style={{ marginTop: 24 }}>Past results do not promise future ones. 18+.</p>
      </Band>
    </>
  );
}
