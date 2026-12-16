---
title: Privacy policy
description: What data the website, the apps and Persisty Cloud keep, where it is stored, what it is for and how to delete your account.
updated: 2026-12-16
---

Persisty is built to keep as little as possible. The desktop app works without an account and without internet, and what you do in it stays on your machine.

## In the desktop app

Projects, sessions, terminal history, notes and AI usage stay in a local database on your computer. Persisty does not send code, terminal output or prompts anywhere, apart from the commits you yourself push to your git repositories' remotes, and it has no telemetry.

The app only reaches out to:

- read Claude Code's quota, with the credential Claude Code already stores;
- sign in to the Persisty Cloud account and renew the licence;
- talk to GitHub, GitLab or Bitbucket, for the integrations you connect;
- read issues from Linear, Jira, ClickUp and GitHub, for the task integrations you connect, and, when you finish a task and confirm, write the comment you reviewed and the new status to the issue;
- clone, fetch, pull and push commits on your git repositories' remotes. To show what is left to pull and push, it also fetches on its own when it opens and every 5 minutes while the app is on screen;
- download a language server the editor needs and your computer does not have, from `nodejs.org`, `registry.npmjs.org` or GitHub;
- download the dictation voice model from `huggingface.co`, when you ask for it;
- search the official MCP registry (`registry.modelcontextprotocol.io`) for servers, and test the remote servers you set up;
- look for new versions of the app (see below).

When it downloads language servers or the voice model, the source service sees your computer's IP address; no data from your account or your projects goes with it.

Every call shows up in **Settings › Privacy & network**, with its destination, purpose, size and result.

### Looking for new versions

To find out whether a new version is out, the app downloads from GitHub a public file that only says which version is the latest (`github.com/abalad/persisty-releases`). GitHub sees your computer's IP address and the name of the component that makes the request; the app's version is not in the request. No data from your account or your projects goes with it.

The check happens when the app opens, every 6 hours while it is open and when you click **Check for updates**. To turn the automatic check off, use **Settings › About**; the button still works. When you ask to install, the app downloads the new version from the same place.

## On the website

The website uses Google Analytics only if you accept it in the cookie notice. Without that answer, or if you decline, nothing from Google loads.

With your consent, Google Analytics measures:

- the pages you view and where the visit came from (the previous site and the campaign, when there is one);
- device, browser and approximate region;
- how you use the page: scrolling, clicks on links to other sites, file downloads and the use of forms (without what you type);
- five actions: downloading the app, creating an account, signing in, starting a subscription and completing a subscription.

The page address goes to Google without the parameters that could carry personal data. Your e-mail, your name and what you type never go. Google Analytics keeps the `_ga` and `_ga_<id>` cookies for up to 13 months, and the data stays in our account for 14 months. Google processes this data on our behalf, and it may be transferred to the United States.

To change your mind, use **Cookies** in the footer of any page. If you decline after accepting, the website stops sending data and deletes Google's cookies.

Besides these, the website stores three cookies it needs to work:

- the language you chose;
- your account session, when you sign in;
- your answer to the cookie notice (`persisty_consent`, for 12 months).

The website is hosted by Vercel, which receives the usual data from any visit to a website (IP address, browser, page requested).

## In your Persisty Cloud account

When you create an account, we keep:

- your e-mail and a display name taken from it;
- your personal organisation and, if there are any, the team organisations you belong to;
- the connected devices: name, system, app version and last access;
- your plan and, once they exist, the subscription details;
- if you cancel a paid plan in My account: the reason you pick, the text you write (if you write one) and what you did with the offers to stay;
- the preferences you turn on, such as the new-version e-mail (and the language it comes in) and the interests you register.

This data is stored in Supabase, in the São Paulo region. We use it to run the account, issue the licence, send the notices you asked for and understand why people cancel. We do not sell data and do not use it for advertising.

Payment is processed by Stripe; Persisty does not see or store card details.

E-mails, such as the sign-in code and account notices, are sent through Resend.

## In the Persisty Remote phone app

Persisty Remote, Persisty's phone app, works with your Persisty Cloud account. When you connect a phone, we keep:

- your account's e-mail and identifier;
- the phone's identifier, model, system and app version;
- the phone's public key, used to encrypt what travels between it and your computer;
- the notification token, the code Apple or Google gives the phone so that notifications can reach it;
- the language notifications arrive in and the kinds of notification you left on.

This data is stored in Supabase, in the São Paulo region, alongside your account. We use it only to make the app work: to link the phone to your account and your computers, and to send the notifications you asked for. There is no tracking and no advertising.

Session conversations, requests and questions travel encrypted between your computer and the phone. No one along the way, us included, can read them, and this content is not collected.

Notifications are delivered by Apple on iPhone and by Google on Android. The text of each notification is encrypted: Apple and Google deliver it without reading what it says, and see only its kind and when it was sent.

The camera is used only to read the QR code on your computer, and the image never leaves the phone. Face ID, a fingerprint or the phone's passcode, which the app may ask for before allowing a request from a session, are checked by the phone itself; the app only learns whether it worked.

Deleting your account also deletes the phone's data. You can delete it in the app, in **Profile › Your account › Delete account**, or on the site, at [persisty.app/en/account/delete](/account/delete).

## Your rights

Under the LGPD (Brazil's data protection law), you can ask for access to your data and for it to be corrected. You delete the account yourself, at any time, in My account: the personal data is erased at once, and what remains is only the payment records the law requires us to keep (held by Stripe) and aggregate numbers that identify no one. The technical access and delivery logs that Supabase and Resend keep disappear on their own after each service's retention period. We look at those records only to tell whether a purchase is the first one, because of the 7-day refund. Deleting the account of a Team's owner also deletes the Team and the accounts of people who belong only to it; they receive a notice by e-mail.

{{contact}}

## Changes

If this policy changes, the date at the top changes with it, and changes that affect what we keep are announced by e-mail to everyone with an account.
