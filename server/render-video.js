const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const SESSION_ID = process.argv[2];
const recordingsDir = path.join(__dirname, 'recordings');

if (!SESSION_ID) {
  console.error('Usage: node render-video.js <session-id>');
  process.exit(1);
}

(async () => {
  const htmlPath = path.join(__dirname, `replay-${SESSION_ID}.html`);
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8" />
      <script src="https://cdn.jsdelivr.net/npm/rrweb-player@latest/dist/index.js"></script>
      <style>html, body { margin:0; height:100%; }</style>
    </head>
    <body>
      <div id="replayer" style="width:100vw; height:100vh;"></div>
      <script>
        fetch('http://localhost:4000/api/session/${SESSION_ID}')
          .then(res => res.json())
          .then(events => {
            new rrwebPlayer({
              target: document.getElementById('replayer'),
              props: {
                events,
                autoPlay: true
              }
            });
          });
      </script>
    </body>
    </html>
  `;
  fs.writeFileSync(htmlPath, htmlContent);

  const browser = await chromium.launch();
  const context = await browser.newContext({
    recordVideo: {
      dir: recordingsDir,
      size: { width: 1920, height: 1080 }
    }
  });

  const page = await context.newPage();
  await page.goto('file://' + htmlPath);
  await page.waitForTimeout(30000);
  await browser.close();

  const webmPath = path.join(recordingsDir, 'trace-video.webm');
  const finalPath = path.join(recordingsDir, `${SESSION_ID}.webm`);
  fs.renameSync(webmPath, finalPath);
  fs.unlinkSync(htmlPath);

  console.log(`🎉 Saved video: recordings/${SESSION_ID}.webm`);
})();
