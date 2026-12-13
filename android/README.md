# Android and F-Droid

The wallet PWA is in `../app`. Android distribution is limited to F-Droid and
direct GitHub APK releases.

## F-Droid release path

- Host the PWA on a public HTTPS domain.
- Create an Android wrapper that points to the HTTPS PWA.
- Keep all build files and dependencies in source.
- Submit the app to F-Droid through its metadata process.
- Publish signed APK artifacts in GitHub Releases as an additional distribution
  channel.

This project is source-only for F-Droid and GitHub distribution.
