# Client check-in page

The page clients open from the QR codes. It holds no client data: what clients type goes straight to the
check-in service (Google Apps Script) without any Google login, so phones signed in to Google accounts work.

Built from `checkin/Index.html` in the ClientTracker repo by `node dev/build-checkin-site.js`; don't edit `index.html` here by hand.

Links: `?s=dallas`, `?s=austin`, `?s=sanantonio` (no `?s=` shows a location picker).
