import { useState } from 'react';
import { FaRegCopy, FaCheck } from 'react-icons/fa';
import { useLang } from '../context/LangContext';
import { ui } from '../data/content';
import { bank } from '../data/site';

function Row({ label, value, copy }) {
  const { t } = useLang();
  const [ok, setOk] = useState(false);
  const doCopy = async () => {
    try { await navigator.clipboard.writeText(value); setOk(true); setTimeout(() => setOk(false), 1600); } catch {}
  };
  return (
    <div className="bk-row">
      <div><small>{label}</small><strong>{value}</strong></div>
      {copy && (
        <button type="button" onClick={doCopy} aria-label={t(ui.copy)}>
          {ok ? <><FaCheck /> {t(ui.copied)}</> : <><FaRegCopy /> {t(ui.copy)}</>}
        </button>
      )}
    </div>
  );
}

export default function BankCard() {
  const { t } = useLang();
  return (
    <div className="bk">
      <h3>{t(ui.giveHere)}</h3>
      <Row label={t(ui.accName)} value={t(bank.name)} />
      <Row label={t(ui.accNo)} value={bank.account} copy />
      <Row label={t(ui.ifsc)} value={bank.ifsc} copy />
      <Row label={t(ui.bankName)} value={`${t(bank.bank)}, ${t(bank.branch)}`} />
      <p className="bk-note">{t(ui.tax80g)}</p>
    </div>
  );
}