function escapeText(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export function createLetterFile({ recipient, message, sender }, title) {
  return new Blob([`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeText(title)} | LOVETHEORY</title>
<style>
* { box-sizing: border-box; }
body { margin: 0; font: 1rem/1.55 system-ui, sans-serif; color: #541428; background: #fff8ef; }
main { max-width: 43rem; margin: 10vh auto; padding: 1rem; }
details { padding: clamp(1.25rem, 5vw, 3rem); border: 1px solid #cda888; border-radius: .7rem; background: #fff1dc; box-shadow: inset 0 0 0 .35rem #fff9e6; }
summary { cursor: pointer; font-weight: 650; }
h1, .message, .signature { font-family: Georgia, serif; overflow-wrap: anywhere; }
h1 { font-weight: 500; margin: 1.25rem 0 .6rem; }
.message { white-space: pre-wrap; font-size: 1.16rem; }
.signature { font-style: italic; }
small { display: block; margin-top: .75rem; color: #6a5155; }
@media print { main { margin: 0; } details { border: 0; box-shadow: none; } }
</style>
</head>
<body>
<main>
  <details>
    <summary>Open your letter</summary>
    <h1>Dear ${escapeText(recipient)},</h1>
    <p class="message">${escapeText(message)}</p>
    <p class="signature">${escapeText(sender)}</p>
  </details>
  <small>LOVETHEORY · DEAR YOU</small>
</main>
</body>
</html>`], { type: 'text/html;charset=utf-8' });
}
