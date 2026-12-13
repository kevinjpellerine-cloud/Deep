# Android and Google Play

The wallet PWA is in `../app`. Publish it behind an HTTPS domain, then wrap it
with Android Trusted Web Activity (TWA).

## Requirements

- Google Play developer account
- Android Studio
- A public HTTPS RPC endpoint for DEEP
- The app's SHA-256 certificate fingerprint in `assetlinks.json`
- A Digital Asset Links relationship between the app and HTTPS domain

Google Play does not accept the wallet as a blockchain network by itself.
The Android package must point to the hosted PWA and be signed with your
release key.
