import { useEffect, useState } from "react";
import { getMessages } from "../API/messageApi";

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
  .scp-messages * { box-sizing: border-box; margin: 0; padding: 0; }

  .scp-messages {
    font-family: Arial, sans-serif;
    background: #F3F4F6;
    min-height: 100vh;
    padding: 32px;
    color: ${T.neutral};
  }

  /* ── Header ── */
  .scp-msg-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 32px;
  }
  .scp-msg-header h1 {
    font-family: Georgia, serif;
    font-size: 28px;
    font-weight: bold;
    color: ${T.blue700};
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .scp-msg-header h1 .icon-badge {
    width: 36px; height: 36px;
    background: ${T.blue500};
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    color: #fff;
    font-size: 18px;
  }
  .scp-msg-header h1 span { color: ${T.blue400}; }
  .scp-msg-count {
    background: ${T.blue100};
    color: ${T.blue700};
    font-size: 12px;
    font-weight: bold;
    padding: 4px 12px;
    border-radius: 9999px;
    letter-spacing: 0.05em;
  }

  /* ── Search bar ── */
  .scp-msg-search-wrap {
    margin-bottom: 20px;
  }
  .scp-msg-search {
    width: 100%;
    max-width: 360px;
    border: 1px solid #D1D5DB;
    border-radius: 6px;
    padding: 8px 14px 8px 36px;
    font-size: 14px;
    font-family: Arial, sans-serif;
    color: ${T.neutral};
    background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' viewBox='0 0 24 24' stroke='%236B7280' stroke-width='2'%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3Cpath d='M21 21l-4.35-4.35'/%3E%3C/svg%3E") no-repeat 10px center;
    outline: none;
    transition: border 0.15s, box-shadow 0.15s;
  }
  .scp-msg-search:focus {
    border: 2px solid ${T.blue500};
    box-shadow: 0 0 0 3px ${T.blue100};
  }

  /* ── Table ── */
  .scp-msg-table-wrap {
    background: #fff;
    border-radius: 8px;
    border: 1px solid #E5EAF0;
    box-shadow: 0 1px 3px rgba(10,22,40,0.07);
    overflow: hidden;
  }
  .scp-msg-table-head {
    background: ${T.blue700};
    padding: 14px 24px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .scp-msg-table-head span {
    color: ${T.blue100};
    font-size: 13px;
    font-weight: bold;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  .scp-msg-table { width: 100%; border-collapse: collapse; }
  .scp-msg-table thead tr { border-bottom: 1px solid ${T.blue100}; }
  .scp-msg-table thead th {
    padding: 12px 20px;
    text-align: left;
    font-size: 11px;
    font-weight: bold;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: ${T.muted};
    background: ${T.blue50};
  }
  .scp-msg-table tbody tr {
    border-bottom: 1px solid #F1F5FB;
    transition: background 0.15s;
    cursor: pointer;
  }
  .scp-msg-table tbody tr:last-child { border-bottom: none; }
  .scp-msg-table tbody tr:hover { background: ${T.blue50}; }
  .scp-msg-table td { padding: 14px 20px; font-size: 14px; color: ${T.neutral}; vertical-align: middle; }

  .scp-msg-id { font-family: 'Courier New', monospace; font-size: 12px; color: ${T.blue600}; font-weight: bold; }

  /* ── Sender cell ── */
  .scp-sender-cell { display: flex; align-items: center; gap: 10px; }
  .scp-sender-avatar {
    width: 34px; height: 34px;
    background: linear-gradient(135deg, ${T.blue400}, ${T.blue700});
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    color: #fff; font-size: 12px; font-weight: bold; flex-shrink: 0;
  }
  .scp-sender-name { font-weight: bold; font-size: 14px; color: ${T.navy800}; }
  .scp-sender-email { font-size: 11px; color: ${T.muted}; }

  /* ── Subject pill ── */
  .scp-subject {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: ${T.blue50};
    color: ${T.blue700};
    border: 1px solid ${T.blue100};
    font-size: 12px;
    font-weight: bold;
    padding: 4px 10px;
    border-radius: 4px;
    max-width: 200px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* ── Message preview ── */
  .scp-msg-preview {
    font-size: 13px;
    color: ${T.muted};
    max-width: 300px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* ── Expanded row ── */
  .scp-msg-expanded td {
    background: ${T.blue50} !important;
    padding: 16px 24px;
  }
  .scp-msg-full-text {
    font-size: 14px;
    color: ${T.neutral};
    line-height: 1.6;
    padding: 12px 16px;
    background: #fff;
    border: 1px solid ${T.blue200};
    border-radius: 6px;
    border-left: 3px solid ${T.blue500};
  }

  /* ── Empty ── */
  .scp-msg-empty {
    text-align: center;
    padding: 48px;
    color: ${T.muted};
    font-size: 14px;
  }
  .scp-msg-empty .icon { font-size: 40px; margin-bottom: 12px; }
`;

function getInitials(name = "") {
  return name.split(" ").map(w => w[0] || "").join("").toUpperCase().slice(0, 2) || "?";
}

export default function Messages() {
  const [messages, setMessages] = useState([]);
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await getMessages();
        setMessages(res.data.data);
      } catch (err) {
        console.error("Error fetching messages:", err);
      }
    };
    fetchMessages();
  }, []);

  const filtered = messages.filter((m) => {
    const q = search.toLowerCase();
    return (
      !q ||
      (m.name || "").toLowerCase().includes(q) ||
      (m.email || "").toLowerCase().includes(q) ||
      (m.subject || "").toLowerCase().includes(q) ||
      (m.message || "").toLowerCase().includes(q)
    );
  });

  return (
    <>
      <style>{CSS}</style>
      <div className="scp-messages">

        {/* Header */}
        <div className="scp-msg-header">
          <h1>
            <div className="icon-badge">✉️</div>
            Users <span>Messages</span>
          </h1>
          {messages.length > 0 && (
            <div className="scp-msg-count">{messages.length} messages</div>
          )}
        </div>

        {/* Search */}
        <div className="scp-msg-search-wrap">
          <input
            className="scp-msg-search"
            placeholder="Search by name, email, subject..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Table */}
        <div className="scp-msg-table-wrap">
          <div className="scp-msg-table-head">
            <span>✉ Inbox</span>
          </div>
          <table className="scp-msg-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Sender</th>
                <th>Subject</th>
                <th>Message</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? (
                filtered.map((msg) => (
                  <>
                    <tr
                      key={msg.id}
                      onClick={() => setExpanded(expanded === msg.id ? null : msg.id)}
                    >
                      <td><span className="scp-msg-id">#{msg.id}</span></td>
                      <td>
                        <div className="scp-sender-cell">
                          <div className="scp-sender-avatar">{getInitials(msg.name)}</div>
                          <div>
                            <div className="scp-sender-name">{msg.name}</div>
                            <div className="scp-sender-email">{msg.email}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="scp-subject">{msg.subject}</span>
                      </td>
                      <td>
                        <div className="scp-msg-preview">{msg.message}</div>
                      </td>
                    </tr>
                    {expanded === msg.id && (
                      <tr className="scp-msg-expanded" key={`${msg.id}-expanded`}>
                        <td colSpan="4">
                          <div className="scp-msg-full-text">{msg.message}</div>
                        </td>
                      </tr>
                    )}
                  </>
                ))
              ) : (
                <tr>
                  <td colSpan="4">
                    <div className="scp-msg-empty">
                      <div className="icon">✉️</div>
                      {search ? "No messages match your search." : "No messages found."}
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