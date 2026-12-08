import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { useApi } from '../hooks';
import { ActionButton, Badge, Card, DataTable, ExportButton, Notice, Pager, SkeletonRows } from '../components/ui';
import { fetchAllPages } from '../export';
import { formatDate, label, shortId } from '../format';

const TABS = [
  { key: 'complaints', label: 'Messages' },
  { key: 'kyc', label: 'KYC review' },
  { key: 'comments', label: 'Comments' },
];

const COMPLAINT_STATUSES = ['pending', 'under_review', 'resolved', 'dismissed'];

const who = (u) => (u?.username ? `@${u.username}` : shortId(u));

export default function SupportPage() {
  const [tab, setTab]   = useState('complaints');
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('pending');

  const complaints = useApi('/support/complaints', { page, limit: 20, status }, { enabled: tab === 'complaints' });
  const kyc        = useApi('/support/kyc', { page, limit: 20 }, { enabled: tab === 'kyc' });
  const comments   = useApi('/support/comments', { page, limit: 20 }, { enabled: tab === 'comments' });

  const switchTab = (key) => { setTab(key); setPage(1); };
  const current = tab === 'complaints' ? complaints : tab === 'kyc' ? kyc : comments;

  const kycColumns = [
    { key: 'username', header: 'User', render: (u) => `@${u.username}` },
    { key: 'email', header: 'Email' },
    { key: 'isTipster', header: 'Type', render: (u) => (u.isTipster ? 'Tipster' : 'Buyer') },
    { key: 'kycStatus', header: 'KYC', render: (u) => <Badge value={u.kycStatus} /> },
    { key: 'createdAt', header: 'Joined', render: (u) => formatDate(u.createdAt) },
    { key: 'actions', header: '', render: (u) => (
      <span className="ad-row-actions">
        <ActionButton tone="primary" onDone={kyc.reload} dialog={{
          title: `Approve KYC for @${u.username}?`, confirmLabel: 'Approve',
          description: 'Approving KYC lets this user withdraw money and post slips.',
          fields: [{ name: 'note', label: 'Note', type: 'textarea' }],
          onConfirm: (v) => runAction(() => api.put(`/support/kyc/${u._id}`, { status: 'approved', note: v.note })),
        }}>Approve</ActionButton>
        <ActionButton tone="danger" onDone={kyc.reload} dialog={{
          title: `Reject KYC for @${u.username}?`, confirmLabel: 'Reject', danger: true,
          fields: [{ name: 'note', label: 'Reason sent to the user', type: 'textarea', required: true, minLength: 5 }],
          onConfirm: (v) => runAction(() => api.put(`/support/kyc/${u._id}`, { status: 'rejected', note: v.note })),
        }}>Reject</ActionButton>
      </span>
    ) },
  ];

  const commentColumns = [
    { key: 'createdAt', header: 'Posted', render: (c) => formatDate(c.createdAt) },
    { key: 'author', header: 'Author', render: (c) => who(c.author) },
    { key: 'text', header: 'Comment', render: (c) => <span className="ad-clamp">{c.text}</span> },
    { key: 'listing', header: 'Slip', render: (c) => shortId(c.listing?._id ?? c.listing) },
    { key: 'actions', header: '', render: (c) => (
      <ActionButton tone="danger" onDone={comments.reload} dialog={{
        title: 'Remove this comment?', confirmLabel: 'Remove', danger: true,
        description: 'The comment is removed from the slip for everyone.',
        onConfirm: () => runAction(() => api.delete(`/support/comments/${c._id}`)),
      }}>Remove</ActionButton>
    ) },
  ];

  return (
    <div className="ad-stack-lg">
      <Card title="Support" actions={
        <div className="ad-tabs" role="tablist">
          {TABS.map((t) => (
            <button key={t.key} type="button" role="tab" aria-selected={tab === t.key}
              className={`ad-tab${tab === t.key ? ' is-active' : ''}`} onClick={() => switchTab(t.key)}>{t.label}</button>
          ))}
        </div>
      }>
        {tab === 'complaints' && (
          <div className="ad-tabs" role="tablist">
            {COMPLAINT_STATUSES.map((s) => (
              <button key={s} type="button" role="tab" aria-selected={status === s}
                className={`ad-tab${status === s ? ' is-active' : ''}`} onClick={() => { setStatus(s); setPage(1); }}>{label(s)}</button>
            ))}
          </div>
        )}
        <div className="ad-row-end">
          <ExportButton
            filename={tab === 'complaints' ? `complaints-${status}` : tab === 'kyc' ? 'kyc-pending' : 'comments'}
            load={() => tab === 'complaints'
              ? fetchAllPages('/support/complaints', { status }, 'complaints')
              : tab === 'kyc'
                ? fetchAllPages('/support/kyc', {}, 'users')
                : fetchAllPages('/support/comments', {}, 'comments')}
            columns={tab === 'complaints' ? [
              { header: 'Reported', value: (c) => c.createdAt },
              { header: 'Reporter', value: (c) => c.reporter?.username ?? c.reporter },
              { header: 'Target type', value: (c) => c.targetType },
              { header: 'Target ID', value: (c) => c.targetId },
              { header: 'Reason', value: (c) => c.reason },
              { header: 'Status', value: (c) => c.status },
              { header: 'Message', value: (c) => c.description },
            ] : tab === 'kyc' ? [
              { header: 'Username', value: (u) => u.username },
              { header: 'Email', value: (u) => u.email },
              { header: 'Type', value: (u) => (u.isTipster ? 'Tipster' : 'Buyer') },
              { header: 'KYC status', value: (u) => u.kycStatus },
              { header: 'Joined', value: (u) => u.createdAt },
            ] : [
              { header: 'Posted', value: (c) => c.createdAt },
              { header: 'Author', value: (c) => c.author?.username ?? c.author },
              { header: 'Comment', value: (c) => c.text },
              { header: 'Slip ID', value: (c) => c.listing?._id ?? c.listing },
            ]}
          />
        </div>
        {tab === 'complaints' ? (
          <Inbox key={status} data={complaints} />
        ) : (
          <DataTable
            columns={tab === 'kyc' ? kycColumns : commentColumns}
            rows={tab === 'kyc' ? kyc.data?.users : comments.data?.comments}
            loading={current.loading}
            error={current.error}
            emptyText="Nothing here"
          />
        )}
        <Pager page={page} totalPages={current.data?.pagination?.totalPages} onPage={setPage} />
      </Card>
    </div>
  );
}

const about = (c) => (c.targetType === 'support' ? 'Help request' : `Report on a ${c.targetType === 'listing' ? 'slip' : 'user'}`);

/** Messages on the left; the conversation and reply box on the right. */
function Inbox({ data }) {
  const [picked, setPicked] = useState(null);
  const rows = data.data?.complaints ?? [];
  const selected = rows.find((c) => c._id === picked) ?? rows[0] ?? null;

  return (
    <div className="ad-split-view ad-split-view--card">
      <div className="ad-list">
        {data.error && <div className="ad-pad"><Notice kind="error">{data.error}</Notice></div>}
        {data.loading && !rows.length && <div className="ad-pad"><SkeletonRows /></div>}
        {!data.loading && !data.error && !rows.length && <p className="ad-empty">No messages here</p>}
        {rows.map((c) => (
          <button key={c._id} type="button" className={`ad-list__item${c._id === selected?._id ? ' is-active' : ''}`} onClick={() => setPicked(c._id)}>
            <span className="ad-list__top"><b>{who(c.reporter)}</b>{c.priority && <Badge value="priority" tone="accent" />}</span>
            <span className="ad-clamp">{c.description}</span>
            <span className="ad-muted">{label(c.reason)} · {formatDate(c.createdAt)}</span>
          </button>
        ))}
      </div>
      {selected ? <Ticket key={selected._id} ticket={selected} onChange={data.reload} /> : <div className="ad-pane" />}
    </div>
  );
}

function Ticket({ ticket, onChange }) {
  const [reply, setReply] = useState('');
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState(null);
  const open = ticket.status === 'pending' || ticket.status === 'under_review';
  const purchase = ticket.relatedPurchase;

  useEffect(() => { setProblem(null); }, [reply]);

  const send = async (e) => {
    e.preventDefault();
    if (!reply.trim()) return;
    setBusy(true);
    const result = await runAction(() => api.put(`/support/complaints/${ticket._id}`, { reply: reply.trim() }));
    setBusy(false);
    if (!result.ok) { setProblem(result.message); return; }
    setReply('');
    onChange();
  };

  const close = (status, title, confirmLabel) => ({
    title, confirmLabel,
    fields: [{ name: 'adminNote', label: 'Internal note (the user does not see this)', type: 'textarea' }],
    onConfirm: (v) => runAction(() => api.put(`/support/complaints/${ticket._id}`, { status, adminNote: v.adminNote })),
  });

  return (
    <div className="ad-pane">
      <div>
        <h2>{label(ticket.reason)}</h2>
        <span className="ad-muted">{about(ticket)} from {who(ticket.reporter)} · <Badge value={ticket.status} /></span>
      </div>

      {(ticket.targetId || purchase) && (
        <dl className="ad-kv">
          {ticket.targetId && <><dt>Reported {ticket.targetType === 'listing' ? 'slip' : 'user'}</dt><dd>{ticket.targetId}</dd></>}
          {purchase && <>
            <dt>Purchase</dt><dd>{purchase._id}</dd>
            <dt>Payment ref</dt><dd>{purchase.flwReference}</dd>
            <dt>Purchase status</dt><dd><Badge value={purchase.status} /></dd>
          </>}
        </dl>
      )}

      <div className="ad-thread">
        <div className="ad-msg"><span className="ad-muted">{who(ticket.reporter)} · {formatDate(ticket.createdAt)}</span><p>{ticket.description}</p></div>
        {(ticket.replies ?? []).map((m) => (
          <div className={`ad-msg${m.from === 'support' ? ' ad-msg--us' : ''}`} key={m._id}>
            <span className="ad-muted">{m.from === 'support' ? 'Slipr support' : who(ticket.reporter)} · {formatDate(m.createdAt)}</span>
            <p>{m.message}</p>
          </div>
        ))}
        {ticket.adminNote && <Notice kind="info">Internal note: {ticket.adminNote}</Notice>}
      </div>

      <form className="ad-reply" onSubmit={send}>
        <textarea value={reply} onChange={(e) => setReply(e.target.value)} rows={3} maxLength={1000} placeholder="Write a reply. The user is notified in the app." aria-label="Reply" />
        {problem && <Notice kind="error">{problem}</Notice>}
        <div className="ad-row-actions">
          <button type="submit" className="ad-btn ad-btn--primary ad-btn--sm" disabled={busy || !reply.trim()}>{busy ? 'Sending…' : 'Send reply'}</button>
          {open && (
            <>
              <ActionButton onDone={onChange} dialog={close('resolved', 'Mark as resolved?', 'Resolve')}>Resolve</ActionButton>
              <ActionButton onDone={onChange} dialog={close('dismissed', 'Dismiss this message?', 'Dismiss')}>Dismiss</ActionButton>
            </>
          )}
        </div>
      </form>
    </div>
  );
}

/** Wraps a write call so the dialog gets { ok, message } back. */
async function runAction(fn) {
  try {
    const res = await fn();
    return { ok: true, message: res.data?.message ?? 'Done' };
  } catch (err) {
    return { ok: false, message: err.response?.data?.message ?? 'Action failed' };
  }
}
