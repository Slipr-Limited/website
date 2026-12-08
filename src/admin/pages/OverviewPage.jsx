import React from 'react';
import { Link } from 'react-router-dom';
import { useAdminAuth } from '../AuthContext';
import { useApi } from '../hooks';
import { canSee } from '../permissions';
import { ExportButton, Notice, SkeletonRows, StatTile } from '../components/ui';
import { BarChart } from '../components/Chart';
import { Icon } from '../components/Icon';
import { formatNaira, formatNumber } from '../format';

const plural = (n, one, many = `${one}s`) => `${formatNumber(n)} ${n === 1 ? one : many}`;
const sum = (rows, key) => rows.reduce((total, r) => total + (Number(r[key]) || 0), 0);

export default function OverviewPage() {
  const { role } = useAdminAuth();
  const stats    = useApi('/stats');
  const revenue  = useApi('/finance/revenue', { days: 30 }, { enabled: canSee(role, 'finance') });
  const security = useApi('/security/summary', { hours: 24 }, { enabled: canSee(role, 'security') });
  const health   = useApi('/security/health', {}, { enabled: canSee(role, 'security') });

  const s = stats.data;
  const daily = revenue.data?.daily ?? [];

  // What is waiting on someone with this role. Figures the server does not send are left out.
  const tasks = s ? [
    { section: 'disputes', icon: 'shield', count: s.openDisputes, title: `${plural(s.openDisputes, 'dispute')} waiting for a ruling`, text: 'Rulings are due within 24 hours', action: 'Review' },
    { section: 'disputes', icon: 'clock', count: s.stuckSlips, title: `${plural(s.stuckSlips, 'slip')} without a result`, text: 'Open Disputes, then Awaiting outcome', action: 'Settle' },
    { section: 'finance', icon: 'withdraw', count: s.pendingWithdrawals, title: `${plural(s.pendingWithdrawals, 'withdrawal')} to approve`, text: 'Tipsters are waiting for their money', action: 'Open' },
    { section: 'support', icon: 'comment', count: s.openComplaints, title: `${plural(s.openComplaints, 'support message')} waiting`, text: 'Verified subscribers are listed first', action: 'Open' },
    { section: 'support', icon: 'user', count: s.pendingKYC, title: `${plural(s.pendingKYC, 'identity check')} to review`, text: 'Open Support, then KYC review', action: 'Open' },
    { section: 'users', icon: 'flag', count: s.flaggedUsers, title: `${plural(s.flaggedUsers, 'flagged account')}`, text: 'Open Users, then Flagged', action: 'Look' },
  ].filter((t) => t.count > 0 && canSee(role, t.section)) : [];

  const sections = { disputes: '/admin/disputes', finance: '/admin/finance', support: '/admin/support', users: '/admin/users' };

  return (
    <div className="ad-overview">
      <div>
        <h2 className="ad-section-title">Needs you now</h2>
        {stats.error && <div className="ad-pad"><Notice kind="error">{stats.error}</Notice></div>}
        {!s && stats.loading && <div className="ad-pad"><SkeletonRows rows={3} /></div>}
        {s && !tasks.length && <p className="ad-task ad-muted">Nothing is waiting on you.</p>}
        {tasks.map((t) => (
          <div className="ad-task" key={t.title}>
            <Icon name={t.icon} size={22} />
            <div><b>{t.title}</b><span className="ad-muted">{t.text}</span></div>
            <Link className="ad-btn ad-btn--ghost ad-btn--sm" to={sections[t.section]}>{t.action}</Link>
          </div>
        ))}

        {canSee(role, 'finance') && (
          <section className="ad-card">
            <header className="ad-card__head">
              <h2>Revenue <span className="ad-muted" style={{ fontWeight: 400, fontSize: 13 }}>last 30 days</span></h2>
              <ExportButton
                filename="revenue-30-days"
                label="Export"
                load={async () => daily}
                columns={[
                  { header: 'Day', value: (r) => r.date },
                  { header: 'Purchases', value: (r) => r.purchases },
                  { header: 'Revenue (NGN)', value: (r) => r.revenue },
                ]}
              />
            </header>
            {revenue.error
              ? <Notice kind="error">{revenue.error}</Notice>
              : <BarChart label="Daily platform revenue" format={formatNaira} data={daily.map((d) => ({ label: d.date, value: d.revenue }))} />}
          </section>
        )}
      </div>

      <aside className="ad-overview__side">
        {canSee(role, 'finance') && revenue.data && (
          <>
            <StatTile label="Revenue, 30 days" value={formatNaira(sum(daily, 'revenue'))} hint={`${formatNaira(revenue.data.totalRevenue)} all time`} />
            <StatTile label="Sales, 30 days" value={formatNumber(sum(daily, 'purchases'))} />
          </>
        )}
        {s && (
          <>
            {s.escrowHeld !== undefined && <StatTile label="Held in escrow" value={formatNaira(s.escrowHeld)} />}
            {s.refundsPaidBySlipr !== undefined && <StatTile label="Refunds paid by Slipr" value={formatNaira(s.refundsPaidBySlipr)} hint="Disputes lost after the tipster was paid" />}
            <StatTile label="Users" value={formatNumber(s.totalUsers)} hint={`${formatNumber(s.totalTipsters)} tipsters · ${formatNumber(s.bannedUsers)} banned`} />
            <StatTile label="Live slips" value={formatNumber(s.activeListings)} hint={`${formatNumber(s.totalListings)} posted all time`} />
            <StatTile label="Purchases, all time" value={formatNumber(s.totalPurchases)} />
          </>
        )}
        {canSee(role, 'security') && health.data && (
          <div className="ad-health">
            <span>
              <Icon name={health.data.mongoStatus === 'connected' ? 'check-circle' : 'warning'} />
              Database {health.data.mongoStatus}
            </span>
            <span>
              <Icon name={health.data.redisStatus === 'ready' ? 'check-circle' : 'warning'} />
              Cache {health.data.redisStatus === 'ready' ? 'connected' : 'unavailable'}
            </span>
            <span><Icon name="clock" />Server up {Math.round((health.data.uptimeSeconds ?? 0) / 60)} min</span>
            {security.data && (
              <span><Icon name="lock" />{formatNumber(security.data.counts?.failed_admin_login)} failed admin sign-ins today</span>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
