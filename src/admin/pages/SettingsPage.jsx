import React, { useEffect, useState } from 'react';
import { api, errorMessage } from '../api';
import { useApi } from '../hooks';
import { ActionButton, Card, Notice, Spinner } from '../components/ui';

const toForm = (s) => ({
  platformFee: (s.platformFeeKobo ?? 0) / 100,
  minWithdrawal: (s.minWithdrawalKobo ?? 0) / 100,
  maxWithdrawalPerDay: (s.maxWithdrawalPerDayKobo ?? 0) / 100,
  escrowResolutionWindowHours: s.escrowResolutionWindowHours ?? 48,
  outcomeWindowMinutes: s.outcomeWindowMinutes ?? 90,
  maintenanceMode: Boolean(s.maintenanceMode),
  maintenanceMessage: s.maintenanceMessage ?? '',
});

export default function SettingsPage() {
  const settings = useApi('/super/settings');
  const [form, setForm] = useState(null);

  useEffect(() => {
    if (settings.data?.settings) setForm(toForm(settings.data.settings));
  }, [settings.data]);

  if (settings.loading && !form) return <div className="ad-center"><Spinner /></div>;
  if (settings.error) return <Notice kind="error">{settings.error}</Notice>;
  if (!form) return null;

  return (
    <div className="ad-stack-lg">
      <Card title="Platform settings">
        <Notice kind="warn">
          These values are not connected yet: changing them would not change fees, withdrawal limits, time windows or
          maintenance mode in the app. Editing is switched off until they are.
        </Notice>
        <fieldset disabled className="ad-stack" style={{ border: 0, padding: 0, margin: 0 }}>
          <div className="ad-form-row">
            <label className="ad-field"><span>Platform fee (₦ per slip)</span>
              <input type="number" min="0" step="1" value={form.platformFee} readOnly /></label>
            <label className="ad-field"><span>Minimum withdrawal (₦)</span>
              <input type="number" min="1000" step="1" value={form.minWithdrawal} readOnly /></label>
            <label className="ad-field"><span>Daily withdrawal limit (₦)</span>
              <input type="number" min="0" step="1" value={form.maxWithdrawalPerDay} readOnly /></label>
          </div>
          <div className="ad-form-row">
            <label className="ad-field"><span>Escrow resolution window (hours)</span>
              <input type="number" min="1" step="1" value={form.escrowResolutionWindowHours} readOnly /></label>
            <label className="ad-field"><span>Outcome window after kick-off (minutes)</span>
              <input type="number" min="0" step="1" value={form.outcomeWindowMinutes} readOnly /></label>
          </div>
          <label className="ad-field ad-check">
            <input type="checkbox" checked={form.maintenanceMode} readOnly />
            <span>Maintenance mode (blocks the apps for everyone except admins)</span>
          </label>
          <label className="ad-field"><span>Maintenance message</span>
            <textarea rows={2} value={form.maintenanceMessage} readOnly /></label>
        </fieldset>
      </Card>

      <Card title="Operations">
        <p className="ad-muted ad-small">Changes here affect live money movement. Each action is recorded in the audit log.</p>
        <div className="ad-form-row">
          <ActionButton tone="primary" dialog={{
            title: 'Run auto-resolve now?', confirmLabel: 'Run now',
            description: 'Checks every tracked slip with a finished match and settles it. Runs in the background.',
            onConfirm: () => runAction(() => api.post('/super/resolve-tracked')),
          }}>Run auto-resolve</ActionButton>
          <ActionButton dialog={{
            title: 'Recalculate a tipster\'s analytics?', confirmLabel: 'Recalculate',
            fields: [{ name: 'tipsterId', label: 'Tipster user ID', required: true }],
            onConfirm: (v) => runAction(() => api.post(`/super/analytics/recalc/${v.tipsterId.trim()}`)),
          }}>Recalculate tipster analytics</ActionButton>
        </div>
      </Card>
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
