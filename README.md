# Motor Desk

A dealership quoting prototype for comparing cash, finance and lease options.

[Open the sample demo](https://motor-desk-bay-demo.delicatedock32.chatgpt.site/)

## Demo

Open `docs/index.html` in a browser. The demo starts with sample data and uses a manual tax rate. The QR code links to the existing hosted demo. The relative image path also works under a GitHub Pages project path.

## Local Mac version

With Node.js 20 or newer and curl installed, run `node local/server.cjs` from the project directory. The app opens at http://127.0.0.1:49276/. Press Control-C to stop. The optional Start.command launcher uses the Node runtime bundled with ChatGPT for Mac.

The local version sends street, city and ZIP to CDTFA on request. Optional street suggestions send typed searches to Photon. Confirm matches, taxes, DMV fees, rebates and lender terms independently.

## Data and deployment

Use fictional data only. This prototype uses browser-local storage without account permissions. It has no live CDK or AVRS integration. Do not commit customer records, API keys or inventory exports.

The demo and local HTML are separate files. Update both for shared changes. Uploading to GitHub does not automatically update the hosted demo.
