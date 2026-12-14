# WinXP

## Context and intent

This is ReallyGood’s reusable React recreation of the Windows XP desktop. Preserve the familiar interaction model while improving reliability, accessibility, and the ability to add applications. A downstream product can supply its own applications, identity provider, and services.

## Platform work

Keep desktop behavior, window management, app registration, and general tooling fixes portable. Product branding, private infrastructure, account identifiers, and agent credentials belong in the downstream repository. Preserve original attribution and asset notices.

The desktop reducer lives in src/WinXP/index.js, window chrome in src/WinXP/Windows, app definitions in src/WinXP/apps/index.js, and Start menu data in src/WinXP/Footer. Trace desktop icons, taskbar buttons, and menu entries when changing how an app launches.

Use yarn.lock for reproducible installs. Check the production build and exercise affected desktop interactions. Keep dependency migrations separate from behavioral changes so regressions in focus, minimize, restore, and resizing can be isolated.

Push reusable changes to the fork at coherent, verified checkpoints and contribute focused review branches to ReallyGood/winXP. Keep private product commits on their own remote.
