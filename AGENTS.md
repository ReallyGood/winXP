# WinXP

## Context and intent

This is ReallyGood’s reusable React recreation of the Windows XP desktop. Preserve the familiar interaction model while improving reliability, accessibility, and the ability to add applications. A downstream product can supply its own applications, identity provider, and services.

## Platform work

Keep desktop behavior, window management, app registration, and general tooling fixes portable. Product branding, private infrastructure, account identifiers, and agent credentials belong in the downstream repository. Preserve original attribution and asset notices.

The desktop reducer lives in src/WinXP/index.js, window chrome in src/WinXP/Windows, app definitions in src/WinXP/apps/index.js, and Start menu data in src/WinXP/Footer. Trace desktop icons, taskbar buttons, and menu entries when changing how an app launches.

Use yarn.lock for reproducible installs. Check the production build and exercise affected desktop interactions. Keep dependency migrations separate from behavioral changes so regressions in focus, minimize, restore, and resizing can be isolated.

Use RonnyO/winXP's winxp-2026 as the platform integration branch. Branch platform features from it and integrate verified changes there at coherent checkpoints. Push the integration branch to the fork and mirror the same commit to ReallyGood/winXP. XProductivity can consume these commits while upstream reviews are open.

For each PR into upstream dev, create a focused branch from upstream/dev and cherry-pick only the relevant platform commits. Keep dependent changes together or explicitly stack their PRs. Merge upstream/dev forward into winxp-2026 periodically and preserve published history. Keep private product commits on their own remote.
