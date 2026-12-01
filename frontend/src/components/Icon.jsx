import React from "react";
const shapes = {
brand: <><rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 3h6v4H9zM9 14l2 2 4-4"/></>,
back: <><path d="M20 12H5m6-6-6 6 6 6"/></>,
arrow: <><path d="M4 12h15m-6-6 6 6-6 6"/></>,
outing: <><path d="M13 5h6v6m0-6-8 8"/><path d="M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></>,
check: <><path d="m5 12 4 4L19 6"/></>,
send: <><path d="m22 2-7 20-4-9-9-4Z M22 2 11 13"/></>,
track: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
pass: <><path d="M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4Z"/><path d="M15 8v1m0 2.5v1m0 2.5v1"/></>,
apply: <><path d="M13 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M11 13l1-4 7-7 3 3-7 7-4 1Z"/></>,
emergency: <><path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z"/></>,
requests: <><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6m-6 4h6m-6 4h4"/></>,
profile: <><circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2"/></>,
dashboard: <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M10 9v12"/></>,
monitor: <><path d="M4 7h16m-4-4 4 4-4 4M20 17H4m4-4-4 4 4 4"/></>,
overdue: <><path d="M10.3 4.3 3 18a1.4 1.4 0 0 0 1.2 2h15.6a1.4 1.4 0 0 0 1.2-2L13.7 4.3a2 2 0 0 0-3.4 0ZM12 9v4m0 3.5h.01"/></>,
records: <><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8" cy="10" r="1.5"/><path d="M5.5 15a2.5 2.5 0 0 1 5 0M14 10h4m-4 4h4"/></>,
calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h.01m4 0h.01m4 0h.01"/></>,
reports: <><path d="M4 4v16h16M8 16v-4m5 4V7m5 9v-6"/></>,
bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0"/></>,
settings: <><path d="M4 6h4m4 0h8M4 12h10m4 0h2M4 18h2m4 0h10"/><circle cx="10" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="8" cy="18" r="2"/></>,
};
export default function Icon({name}) {return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{shapes[name]}</svg>}
