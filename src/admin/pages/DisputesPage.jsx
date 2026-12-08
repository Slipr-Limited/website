import React, { useEffect, useState } from 'react';
import { api, errorMessage } from '../api';
import { useApi } from '../hooks';
import { ActionButton, Badge, DataTable, ExportButton, Notice, Pager, SkeletonRows } from '../components/ui';
import { fetchAllPages } from '../export';
import { formatDate, formatKobo, formatNaira, label, shortId } from '../format';

const TABS = [
  { key: 'open', label: 'Open' },
  { key: 'under_review', label: 'Under review' },
  { key: 'resolved_buyer', label: 'Buyer refunded' },
  { key: 'resolved_tipster', label: 'Tipster paid' },
  { key: 'outcomes', label: 'Awaiting outcome' },
];

const who = (u) => (u?.username ? `@${u.username}` : shortId(u));

const age = (date) => {
  const hours = Math.max(0, Math.round((Date.now() - new Date(date).getTime()) / 3600000));
  return hours < 48 ? `${hours}h` : `${Math.round(hours / 24)}d`;
};

export default function DisputesPage() {
  const [tab, setTab]   = useState('open');
  const [page, setPage] = useState(1);
  const [picked, setPicked] = useState(null);
  const isOutcomes = tab === 'outcomes';

  const disputes = useApi('/escrow/disputes', { page, limit: 20, status: tab }, { enabled: !isOutcomes });
  const outcomes = useApi('/escrow/outcomes', { page, limit: 20 }, { enabled: isOutcomes });

  const rows = disputes.data?.disputes ?? [];
  const selected = rows.some((d) => d._id === picked) ? picked : rows[0]?._id ?? null;

  useEffect(() => { setPicked(null); }, [tab, page]);

  return (
    <>
      <div className="ad-tabbar">
        <div className="ad-tabs" role="tablist">
          {TABS.map((t) => (
            <button key={t.key} type="button" role="tab" aria-selected={tab === t.key}
              className={`ad-tab${tab === t.key ? ' is-active' : ''}`} onClick={() => { setTab(t.key); setPage(1); }}>{t.label}</button>
          ))}
        </div>
        <ExportButton
          label="Export"
          filename={isOutcomes ? 'escrow-outcomes' : `disputes-${tab}`}
          load={() => isOutcomes
            ? fetchAllPages('/escrow/outcomes', {}, 'purchases')
            : fetchAllPages('/escrow/disputes', { status: tab }, 'disputes')}
          columns={isOutcomes ? [
            { header: 'Purchased', value: (p) => p.createdAt },
            { header: 'Status', value: (p) => p.status },
            { header: 'Buyer', value: (p) => p.buyer?.username ?? p.buyer },
            { header: 'Escrow (NGN)', value: (p) => (p.escrowAmount ?? 0) / 100 },
          ] : [
            { header: 'Opened', value: (d) => d.createdAt },
            { header: 'Status', value: (d) => d.status },
            { header: 'Raised by', value: (d) => d.raisedBy?.username ?? d.raisedBy },
            { header: 'Reason', value: (d) => d.reason },
            { header: 'Admin note', value: (d) => d.adminNote },
          ]}
        />
      </div>

      {isOutcomes ? (
        <section className="ad-card">
          <p className="ad-muted">Slips the results service could not settle. Check the score, then set the result from the Slips section. Nobody is paid until you do.</p>
          <DataTable
            rows={outcomes.data?.purchases}
            loading={outcomes.loading}
            error={outcomes.error}
            emptyText="Nothing is waiting for an outcome"
            columns={[
              { key: 'createdAt', header: 'Purchased', render: (p) => formatDate(p.createdAt) },
              { key: 'buyer', header: 'Buyer', render: (p) => who(p.buyer) },
              { key: 'tipster', header: 'Tipster', render: (p) => who(p.listing?.tipster) },
              { key: 'kickoff', header: 'Kick-off', render: (p) => formatDate(p.listing?.kickoffTime) },
              { key: 'why', header: 'Why', render: (p) => p.listing?.reviewReason ?? 'No result submitted' },
              { key: 'escrowAmount', header: 'In escrow', render: (p) => formatKobo(p.escrowAmount) },
            ]}
          />
          <Pager page={page} totalPages={outcomes.data?.pagination?.totalPages} onPage={setPage} />
        </section>
      ) : (
        <div className="ad-split-view">
          <div className="ad-list">
            {disputes.error && <div className="ad-pad"><Notice kind="error">{disputes.error}</Notice></div>}
            {disputes.loading && !rows.length && <div className="ad-pad"><SkeletonRows /></div>}
            {!disputes.loading && !disputes.error && !rows.length && <p className="ad-empty">No disputes here</p>}
            {rows.map((d) => (
              <button key={d._id} type="button" className={`ad-list__item${d._id === selected ? ' is-active' : ''}`} onClick={() => setPicked(d._id)}>
                <span className="ad-list__top"><b>{who(d.raisedBy)}</b><span className="ad-muted">{age(d.createdAt)}</span></span>
                <span className="ad-clamp">{d.reason}</span>
              </button>
            ))}
            <Pager page={page} totalPages={disputes.data?.pagination?.totalPages} onPage={setPage} />
          </div>
          {selected ? <Dispute key={selected} id={selected} onChange={disputes.reload} /> : <div className="ad-pane" />}
        </div>
      )}
    </>
  );
}

function Dispute({ id, onChange }) {
  const detail = useApi(`/escrow/disputes/${id}`);
  const dispute = detail.data?.dispute;

  if (detail.error) return <div className="ad-pane"><Notice kind="error">{detail.error}</Notice></div>;
  if (!dispute) return <div className="ad-pane"><SkeletonRows rows={5} /></div>;

  const purchase = dispute.purchase;
  const slip = purchase?.listing;
  const escrow = Number(purchase?.escrowAmount) || 0;          // already in naira
  const payout = escrow - (Number(purchase?.platformFee) || 0);
  const isOpen = dispute.status === 'open' || dispute.status === 'under_review';
  const done = () => { detail.reload(); onChange(); };

  const ruling = (verdict, title, description) => ({
    title, description, danger: true, confirmLabel: title.replace('?', ''),
    fields: [{ name: 'note', label: 'Reasoning (required)', type: 'textarea', required: true, minLength: 10 }],
    onConfirm: (v) => runAction(() => api.put(`/escrow/disputes/${id}/resolve`, { verdict, note: v.note })),
  });

  return (
    <div className="ad-pane">
      <div>
        <h2>{dispute.reason?.length > 80 ? `${dispute.reason.slice(0, 80)}…` : dispute.reason}</h2>
        <span className="ad-muted">Opened {formatDate(dispute.createdAt)} · <Badge value={dispute.status} /></span>
      </div>

      <dl className="ad-kv">
        <dt>Buyer</dt><dd>{who(purchase?.buyer)}</dd>
        <dt>Tipster</dt><dd>{who(slip?.tipster)}</dd>
        <dt>Slip</dt><dd>{slip ? `${slip.platform} · ${slip.numberOfGames ?? '?'} games · ${(Number(slip.totalOdds) || 0).toFixed(2)} odds` : '—'}</dd>
        <dt>Bought</dt><dd>{formatDate(purchase?.createdAt)}</dd>
        <dt>Kick-off</dt><dd>{formatDate(slip?.kickoffTime)}</dd>
        <dt>Raised by</dt><dd>{who(dispute.raisedBy)}</dd>
        {dispute.adminNote && <><dt>Admin note</dt><dd>{dispute.adminNote}</dd></>}
      </dl>

      <div>
        <h3 className="ad-subhead">What was reported</h3>
        <p className="ad-quote">{label(dispute.reason)}</p>
      </div>

      {!!slip?.trackedMatches?.length && (
        <div>
          <h3 className="ad-subhead">Games on the slip</h3>
          {slip.trackedMatches.map((m) => (
            <div className="ad-leg" key={m.fixtureId}>
              <span>{m.homeTeam} v {m.awayTeam}<span className="ad-muted">{m.selectionLabel || m.selection} · {formatDate(m.kickoffTime)}</span></span>
              <Badge value={m.result} />
            </div>
          ))}
        </div>
      )}

      {isOpen && !purchase?.resolvedAt && (
        <Notice kind="info">
          The money is still held. Nobody is paid until you rule.
        </Notice>
      )}
      {isOpen && purchase?.resolvedAt && detail.data.tipsterPaid && (
        <Notice kind="warn">
          The tipster was already paid. If you refund the buyer, Slipr pays the {formatNaira(escrow)} and the tipster keeps theirs.
        </Notice>
      )}
      {isOpen && purchase?.resolvedAt && !detail.data.tipsterPaid && (
        <Notice kind="info">
          The buyer was already refunded on {formatDate(purchase.resolvedAt)}. Rule for the buyer to close this dispute.
        </Notice>
      )}

      {isOpen && (
        <div className="ad-row-actions">
          <ActionButton tone="primary" onDone={done} dialog={ruling('buyer', 'Refund the buyer?', detail.data.tipsterPaid
            ? `Slipr pays the buyer ${formatNaira(escrow)}. The tipster keeps what was already paid.`
            : `${formatNaira(escrow)} goes back to the buyer. The tipster is not paid for this slip.`)}>
            Refund buyer {formatNaira(escrow)}
          </ActionButton>
          <ActionButton onDone={done} dialog={ruling('tipster', 'Pay the tipster?', `The tipster receives ${formatNaira(payout)}. The buyer is not refunded.`)}>
            Pay tipster {formatNaira(payout)}
          </ActionButton>
          <ActionButton onDone={done} dialog={{
            title: 'Ask for evidence', confirmLabel: 'Send request',
            fields: [
              { name: 'party', label: 'From', type: 'select', options: [{ value: 'buyer', label: 'Buyer' }, { value: 'tipster', label: 'Tipster' }] },
              { name: 'message', label: 'What do you need?', type: 'textarea', required: true, minLength: 10 },
            ],
            onConfirm: (v) => runAction(() => api.put(`/escrow/disputes/${id}/evidence`, { party: v.party, message: v.message })),
          }}>Ask for evidence</ActionButton>
          <ActionButton onDone={done} dialog={{
            title: 'Escalate to super admin?', confirmLabel: 'Escalate',
            fields: [{ name: 'note', label: 'Note for the super admin', type: 'textarea', required: true, minLength: 10 }],
            onConfirm: (v) => runAction(() => api.put(`/escrow/disputes/${id}/escalate`, { note: v.note })),
          }}>Escalate</ActionButton>
        </div>
      )}
    </div>
  );
}

/** Wraps a write call so the dialog gets { ok, message } back. */
async function runAction(fn) {
  try {
    const res = await fn();
    return { ok: true, message: res.data?.message ?? 'Done' };
  } catch (err) {
    return { ok: false, message: errorMessage(err, 'Action failed') };
  }
}
