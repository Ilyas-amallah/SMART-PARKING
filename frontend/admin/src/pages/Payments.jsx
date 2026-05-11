import { useEffect, useState } from "react";
import { getPayments } from "../API/paymentApi";

/* ─── SmartCityParking Design Tokens ─── */
const T = {
  navy900: "#0A1628", navy800: "#0F2544", blue700: "#1A3A6C",
  blue600: "#1E4D8C", blue500: "#2E6DB4", blue400: "#4A8FD4",
  blue200: "#B3D4F0", blue100: "#D6E8F8", blue50: "#EEF5FC",
  teal600: "#0E7C86", teal100: "#D0F0F3",
  success: "#1A6B3A", danger: "#DC2626", warning: "#B45309",
  neutral: "#111827", muted: "#6B7280",
};

const CSS = `
  .scp-payments * { box-sizing: border-box; margin: 0; padding: 0; }

  .scp-payments {
    font-family: Arial, sans-serif;
    background: #F3F4F6;
    min-height: 100vh;
    padding: 32px;
    color: ${T.neutral};
  }

  /* ── Header ── */
  .scp-pay-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 32px;
  }
  .scp-pay-header h1 {
    font-family: Georgia, serif;
    font-size: 28px;
    font-weight: bold;
    color: ${T.blue700};
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .scp-pay-header h1 .icon-badge {
    width: 36px; height: 36px;
    background: ${T.blue500};
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    color: #fff;
    font-size: 18px;
  }
  .scp-pay-header h1 span { color: ${T.blue400}; }

  /* ── KPI Cards ── */
  .scp-kpi-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    margin-bottom: 32px;
  }
  .scp-kpi {
    background: #fff;
    border: 1px solid #E5EAF0;
    border-radius: 8px;
    padding: 20px 24px;
    box-shadow: 0 1px 3px rgba(10,22,40,0.07);
    display: flex;
    align-items: center;
    gap: 16px;
    transition: box-shadow 0.2s;
  }
  .scp-kpi:hover { box-shadow: 0 4px 12px rgba(10,22,40,0.12); }
  .scp-kpi-icon {
    width: 48px; height: 48px;
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 22px;
    flex-shrink: 0;
  }
  .scp-kpi-icon.blue { background: ${T.blue50}; }
  .scp-kpi-icon.green { background: #DCFCE7; }
  .scp-kpi-icon.teal { background: ${T.teal100}; }
  .scp-kpi-label { font-size: 11px; font-weight: bold; color: ${T.muted}; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 4px; }
  .scp-kpi-value { font-family: Georgia, serif; font-size: 26px; font-weight: bold; color: ${T.navy800}; }
  .scp-kpi-value .unit { font-size: 14px; color: ${T.muted}; font-family: Arial, sans-serif; font-weight: normal; margin-left: 4px; }

  /* ── Table ── */
  .scp-pay-table-wrap {
    background: #fff;
    border-radius: 8px;
    border: 1px solid #E5EAF0;
    box-shadow: 0 1px 3px rgba(10,22,40,0.07);
    overflow: hidden;
  }
  .scp-pay-table-head {
    background: ${T.blue700};
    padding: 14px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .scp-pay-table-head-left {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .scp-pay-table-head span {
    color: ${T.blue100};
    font-size: 13px;
    font-weight: bold;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }
  .live-dot {
    display: flex; align-items: center; gap: 6px;
    background: ${T.teal100};
    color: ${T.teal600};
    font-size: 11px;
    font-weight: bold;
    padding: 3px 10px;
    border-radius: 9999px;
    letter-spacing: 0.06em;
  }
  .live-dot::before {
    content: '';
    width: 7px; height: 7px;
    background: ${T.teal600};
    border-radius: 50%;
    animation: pulse-teal 1.5s infinite;
  }
  @keyframes pulse-teal {
    0%,100% { opacity: 1; } 50% { opacity: 0.3; }
  }

  .scp-pay-table { width: 100%; border-collapse: collapse; }
  .scp-pay-table thead tr { border-bottom: 1px solid ${T.blue100}; }
  .scp-pay-table thead th {
    padding: 12px 20px;
    text-align: left;
    font-size: 11px;
    font-weight: bold;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: ${T.muted};
    background: ${T.blue50};
  }
  .scp-pay-table tbody tr {
    border-bottom: 1px solid #F1F5FB;
    transition: background 0.15s;
  }
  .scp-pay-table tbody tr:last-child { border-bottom: none; }
  .scp-pay-table tbody tr:hover { background: ${T.blue50}; }
  .scp-pay-table td { padding: 14px 20px; font-size: 14px; color: ${T.neutral}; vertical-align: middle; }

  .scp-pay-id { font-family: 'Courier New', monospace; font-size: 12px; color: ${T.blue600}; font-weight: bold; }

  .scp-user-cell { display: flex; align-items: center; gap: 10px; }
  .scp-user-dot {
    width: 32px; height: 32px;
    background: linear-gradient(135deg, ${T.blue400}, ${T.blue700});
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    color: #fff; font-size: 13px; font-weight: bold;
  }

  .scp-amount {
    font-family: Georgia, serif;
    font-size: 15px;
    font-weight: bold;
    color: ${T.success};
    display: flex; align-items: center; gap: 4px;
  }
  .scp-amount::before { content: '+'; font-size: 12px; }

  .scp-status-paid {
    display: inline-flex; align-items: center; gap: 5px;
    background: #DCFCE7;
    color: ${T.success};
    font-size: 11px;
    font-weight: bold;
    padding: 4px 10px;
    border-radius: 9999px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }

  .scp-empty-pay {
    text-align: center;
    padding: 48px;
    color: ${T.muted};
    font-size: 14px;
  }
  .scp-empty-pay .icon { font-size: 40px; margin-bottom: 12px; }
`;

export default function Payments() {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const res = await getPayments();
        setPayments(res.data.data);
      } catch (err) {
        console.error("Error fetching payments:", err);
      }
    };
    fetchPayments();
  }, []);

  const totalPayments = payments.length;
  const totalMoney = payments.reduce((sum, p) => sum + (p.amount || 0), 0);
  const avgAmount = totalPayments ? (totalMoney / totalPayments).toFixed(2) : 0;

  const getUserInitials = (name = "") =>
    name.split(" ").map(w => w[0] || "").join("").toUpperCase().slice(0, 2) || "?";

  return (
    <>
      <style>{CSS}</style>
      <div className="scp-payments">

        {/* Header */}
        <div className="scp-pay-header">
          <h1>
            <div className="icon-badge">💳</div>
            Payments <span>Dashboard</span>
          </h1>
        </div>

        {/* KPI Cards */}
        <div className="scp-kpi-grid">
          <div className="scp-kpi">
            <div className="scp-kpi-icon blue">💳</div>
            <div>
              <div className="scp-kpi-label">Total Transactions</div>
              <div className="scp-kpi-value">{totalPayments}</div>
            </div>
          </div>
          <div className="scp-kpi">
            <div className="scp-kpi-icon green">💰</div>
            <div>
              <div className="scp-kpi-label">Total Revenue</div>
              <div className="scp-kpi-value">{totalMoney.toFixed(2)}<span className="unit">DH</span></div>
            </div>
          </div>
          <div className="scp-kpi">
            <div className="scp-kpi-icon teal">📊</div>
            <div>
              <div className="scp-kpi-label">Avg. per Payment</div>
              <div className="scp-kpi-value">{avgAmount}<span className="unit">DH</span></div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="scp-pay-table-wrap">
          <div className="scp-pay-table-head">
            <div className="scp-pay-table-head-left">
              <span>Payment Records</span>
            </div>
            <div className="live-dot">LIVE</div>
          </div>
          <table className="scp-pay-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>User</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {payments.length > 0 ? (
                payments.map((pay) => (
                  <tr key={pay.id}>
                    <td><span className="scp-pay-id">#{pay.id}</span></td>
                    <td>
                      <div className="scp-user-cell">
                        <div className="scp-user-dot">{getUserInitials(pay.user)}</div>
                        <span>{pay.user}</span>
                      </div>
                    </td>
                    <td>
                      <span className="scp-amount">{pay.amount} DH</span>
                    </td>
                    <td>
                      <span className="scp-status-paid">✓ Paid</span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4">
                    <div className="scp-empty-pay">
                      <div className="icon">💳</div>
                      No payments found.
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </>
  );
}