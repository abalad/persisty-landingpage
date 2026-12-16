---
title: Persisty Remote
description: The phone app that shows the Persisty sessions on your computer and lets you allow, deny and answer what is waiting for you. Free on every plan.
group: agents
order: 4.5
---

Persisty Remote is Persisty's phone app. It shows the sessions running in Persisty on your computer and lets you answer what is waiting for you: a permission request, a question or a reply the agent is waiting for. It is free on every plan, with a Persisty account.

Persisty needs to be open on the computer. It is what sends the sessions and the notifications to the phone; with it closed, the phone gets nothing.

## Download

On an iPhone, download Persisty Remote from the [App Store](https://apps.apple.com/app/persisty-remote/id6841747136); on Android, from [Google Play](https://play.google.com/store/apps/details?id=app.persisty.remote).

## Connect the phone

On the computer, sign in to your Persisty account and open **Settings › Account**. The **Phone** group only shows while you are signed in.

### With the QR code

1. In **Phone**, click **Connect phone**. Persisty shows a QR code.
2. On the phone, open Persisty Remote and tap **Scan your computer's QR**. The system camera works too: it opens the app straight on the connection.

The code is valid for 2 minutes, and Persisty swaps it for a new one on its own while the screen is open; after a few, **Show another code** appears. With the QR code, the phone signs in to your account and connects without asking anything on the computer. It is the safest way to connect.

If the phone does not have the app yet, scanning the QR code with the camera opens a [page on the website](/r/pair) that says where to download it.

### By e-mail

1. On the phone, tap **Sign in with email**, type your Persisty account's e-mail and tap **Send code**.
2. Type the 8-digit code that came by e-mail. It is valid for 10 minutes.
3. In **Choose a computer**, tap one of your computers. You can only choose the ones with Persisty open.
4. On the computer, the **“iPhone” wants to connect** window asks you to **Allow** or **Deny**. On Android, it shows the phone's model. Closing the window counts as denying.

The phone does not create an account: sign in with the e-mail of an account that already exists. An account can have up to 3 phones connected.

## What you can do from the phone

At the bottom are four tabs: **Live**, **Sessions**, **Accounts** and **Profile**.

**Live** shows one computer at a time; with more than one, switch at the top. **Filter by project** picks the project. Under **Needs you** are:

- permission requests, such as **Can I run `pnpm test`?**, with **Allow** and **Deny**. You can also swipe the card: right allows, left denies. **Show all** shows the full request before you decide, and **Other answer…** sends a text instead;
- Claude Code's questions, including the ones with several steps, answered step by step with **Next**, **Back** and **Review**, and sent at the end;
- the **Reply** card, when the agent ends its answer with a question in the text. **Reply** opens the conversation with the text box ready, and **Dismiss** removes the card.

Each answer waits 4 seconds before it goes, with **Undo**. A request answered on the computer leaves the phone within a few seconds. Below **Needs you** are the sessions that are working and how many finished today.

**Sessions** lists each project's sessions with their state. In a session, the conversation shows with its Markdown formatted, and you write a new request in the box at the bottom. The session's menu has **New request**, **Open on your computer**, **Restart session** and **End**. The phone does not open new sessions, send attachments or open links from the conversation.

**Accounts** shows, for each AI account, how much of the 5-hour and 7-day windows is used and when each one renews.

## Notifications

The phone gets a notification when a session asks for permission, asks a question, finishes or fails. In **Profile › Notifications**, choose which kinds come: **Permission requests**, **Questions**, **Session finished** and **Session failed**. All of them start on.

The notification for a permission request has **Allow** and **Deny**. On an iPhone, allowing from the notification needs the phone unlocked. On Android, **Allow** opens the app so you can check. Tapping a request or a question opens the session's conversation. Once the request is answered, the notification goes away on Android and, on an iPhone, changes to **Answered from the phone** or **Answered at the computer**.

In **Profile**, **Face ID to allow** starts on: before an **Allow** in the app, the phone asks for Face ID, Touch ID or the device passcode. On Android, the row is called **Unlock to allow**.

The notifications come from Persisty on the computer. A notification waits up to 10 minutes for a phone with no network.

## Privacy

What goes between the computer and the phone, notifications included, is encrypted end to end: only your devices can read it. Persisty's cloud passes the content on, and Apple or Google deliver the notifications, without reading what they say. Every call from the computer to Persisty Remote shows in the [network log](/docs/privacy-and-network#network-log). What is kept about the phone is in the [Privacy policy](/privacy).

## Disconnect

On the computer, in **Settings › Account › Phone**, **Disconnect** removes the phone from your account: it stops seeing the sessions of all your computers.

On the phone, in **Profile › Computers**, **Disconnect this phone** disconnects it from that computer only. **Sign out** disconnects the phone and erases its keys. **Profile › Your account › Delete account** deletes your Persisty account, with a code by e-mail. On an iPhone, this happens in the app itself; on Android, the app opens the same deletion on the site, in [My account](/account/delete).

## Plan and limits

Persisty Remote is free on every plan and needs a Persisty account, which is free. The rest of Persisty works without an account.

- Persisty needs to be open on the computer.
- Up to 3 phones per account.
