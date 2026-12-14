# SMCP

SMCP connects your AI to your computer: WhatsApp, Gmail, Obsidian notes, tasks, calendar, reminders, Apple Notes, files, the clipboard, the terminal and app control. It needs no SMCP account, runs no servers of its own and collects no telemetry.

![SMCP in action: a simulation with fictional data](docs/video/smcp-demo-en.gif)

It lives in the menu bar and connects to Claude Code, Claude Desktop, Cursor, VS Code and Antigravity. Claude mobile, Claude web and ChatGPT connect through a private URL.

SMCP is available in English, Spanish, Portuguese, French, German and Italian. You can pick the language on the first screen or change it anytime in Settings.

The first time you open it, a short guided setup walks you through everything, one optional step at a time: your AI apps, WhatsApp, Gmail, notes, a note about yourself for your AI, the built-in antivirus, what else your AI may use, the night light and your other devices. It ends with prompts to try based on what you connected. You can run it again from Settings > App > Initial setup.

It uses [wacli](https://github.com/openclaw/wacli) (MIT), [whisper.cpp](https://github.com/ggml-org/whisper.cpp) (MIT) and public APIs. SMCP is free and open source under the [MIT license](LICENSE), and it's kept going by donations: see [Support SMCP](#support-smcp). This repository does not accept contributions.

## Download

[![Download for Mac with Apple Silicon](https://img.shields.io/badge/macOS-Apple%20Silicon-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/santiagomlr/smcp/releases/latest/download/SMCP-mac-arm64.dmg)
[![Download for Mac with Intel](https://img.shields.io/badge/macOS-Intel-555555?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/santiagomlr/smcp/releases/latest/download/SMCP-mac-x64.dmg)
[![Download for Windows](https://img.shields.io/badge/Windows-Download-0078D4?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0id2hpdGUiIGQ9Ik0wIDMuNCA5LjggMnY5LjVIMHpNMTEgMS44IDI0IDB2MTEuNUgxMXpNMCAxMi41aDkuOFYyMkwwIDIwLjZ6TTExIDEyLjVoMTNWMjRsLTEzLTEuOHoiLz48L3N2Zz4=)](https://github.com/santiagomlr/smcp/releases/latest/download/SMCP-windows-x64-setup.exe)
[![Download for Linux (.deb)](https://img.shields.io/badge/Linux-.deb-E95420?style=for-the-badge&logo=ubuntu&logoColor=white)](https://github.com/santiagomlr/smcp/releases/latest/download/SMCP-linux-amd64.deb)
[![Download for Linux (AppImage)](https://img.shields.io/badge/Linux-AppImage-333333?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/santiagomlr/smcp/releases/latest/download/SMCP-linux-x86_64.AppImage)

[![CI](https://github.com/santiagomlr/smcp/actions/workflows/ci.yml/badge.svg)](https://github.com/santiagomlr/smcp/actions/workflows/ci.yml)

| System | File | How to install |
|---|---|---|
| macOS with Apple Silicon (M1 and later) | `SMCP-mac-arm64.dmg` | Open it and drag SMCP to Applications. |
| macOS with Intel | `SMCP-mac-x64.dmg` | Open it and drag SMCP to Applications. |
| Windows 10 and 11 (x64) | `SMCP-windows-x64-setup.exe` | Run it and follow the steps. |
| Ubuntu, Debian and derivatives (x64) | `SMCP-linux-amd64.deb` | `sudo apt install ./SMCP-linux-amd64.deb` |
| Other Linux distributions (x64) | `SMCP-linux-x86_64.AppImage` | `chmod +x SMCP-linux-x86_64.AppImage`, then open it. |

Not sure which Mac you have? Open the Apple menu > **About This Mac**: if it lists a **Chip** (Apple M1, M2…), use the Apple Silicon file; if it lists a **Processor** with Intel in its name, use the Intel one. The wrong one opens with "not supported on this Mac".

Every version is also on the [Releases](https://github.com/santiagomlr/smcp/releases) page. Every pull request and every change to `main` is checked on macOS, Windows and Linux: the tests run, and the app is started, packaged and started again from the package on each system.

**What works where.** The Mac has everything. On Windows and Linux SMCP is a panel for your tasks, your devices and your Tailscale machines, with no local MCP server yet; WhatsApp, Gmail, notes and the night light need a Mac. On Linux the icon's menu opens SMCP, since most Linux desktops don't report clicks on tray icons. On Ubuntu 24.04 and later, use the `.deb`: it sets up Chromium's sandbox, which those versions block for AppImages.

## What's included

The last column says what a client outside the computer (your phone, the web, a routine) can do. Reading always works once remote access is on. Everything else needs one of four switches in Settings > Remote access, and each starts off: **tasks** (edit tasks), **write** (notes, calendar and reminders), **control** (the terminal, writing files and driving the computer) and **send** (messages and email, each approved by you). See [From your phone](#from-your-phone-the-web-and-routines).

| Area | Tools | From your phone |
|---|---|---|
| Your day | `daily_brief` | Yes |
| People and follow-ups | `people_lookup`, `followups_list`, `followups_to_tasks` | Yes; filing tasks needs **tasks** |
| WhatsApp | `whatsapp_status`, `whatsapp_list_chats`, `whatsapp_read_messages`, `whatsapp_search_messages`, `whatsapp_chat_digest`, `whatsapp_search_contacts`, `whatsapp_sync`, `whatsapp_send`, `whatsapp_send_file`, `whatsapp_transcribe_audio`, `whatsapp_search_transcripts`, `whatsapp_scan_file` | Reading, yes. Sending needs **send** and your approval each time |
| Gmail, multiple accounts | `gmail_list_accounts`, `gmail_search`, `gmail_read`, `gmail_read_attachment`, `gmail_send`, `gmail_reply`, `gmail_draft` | Reading, yes. Drafts need **write**. Sending needs **send** and your approval each time |
| Notes, Obsidian or Markdown | `notes_list_vaults`, `notes_search`, `notes_semantic_search`, `notes_recent`, `notes_read`, `notes_write` | Reading, yes. Writing needs **write** |
| Raw exports to your vault | `brain_inbox`, `brain_inbox_mark`, `brain_export_now` | Reading, yes. Marking and running an export need **write** |
| Tasks | `tasks_available`, `tasks_search`, `tasks_list_projects`, `tasks_claude_queue`, `tasks_hygiene`, `tasks_forecast`, `tasks_review_list`, `tasks_mark_reviewed`, `tasks_create`, `tasks_update`, `tasks_append_note`, `tasks_complete` | Reading, yes. Editing needs **tasks** |
| Calendar | `calendar_list_calendars`, `calendar_list_events`, `calendar_free_slots`, `calendar_create_event`, `calendar_update_event`, `calendar_delete_event`, `calendar_auto_history` | Reading, yes. Adding, changing and deleting need **write**, plus your approval unless the calendar is one you chose for writing without the window |
| Reminders | `reminders_list_lists`, `reminders_list`, `reminders_create`, `reminders_update`, `reminders_complete`, `reminders_delete` | Reading, yes. The rest needs **write** |
| Apple Notes | `applenotes_search`, `applenotes_recent`, `applenotes_read` | Yes |
| Files | `file_list`, `file_read`, `file_search`, `file_write` | Reading, yes. Writing needs **control**, because a file can be a command that runs later |
| Clipboard | `clipboard_read`, `clipboard_write` | Needs **control** |
| Terminal | `run_command` | Needs **control**. Commands stop after 120 seconds |
| Apps | `app_list`, `window_list`, `app_focus`, `ui_read_tree`, `ui_click`, `ui_type`, `ui_key`, `screenshot`, `screen_read_text` | Needs **control** |
| Antivirus | `security_scan_file`, `security_scan_folder`, `security_check_url`, `security_check_persistence`, `security_quarantine`, `security_quarantine_list`, `security_restore`, `security_delete_quarantined` | Scanning and checking, yes. Quarantine and restore need **write**; deleting needs **control** |
| Context | `smcp_context`, `smcp_remember` | Reading, yes. Remembering needs **write** |
| Night light | `nightlight_status`, `nightlight_set`, `nightlight_now` | Never: nobody is looking at that screen |
| VPN | `vpn_status`, `vpn_connect`, `vpn_disconnect`, `vpn_tailscale_dns` | Checking and turning on. Turning off never: it could cut the connection you are using |
| Keep awake | `awake_status`, `awake_start`, `awake_stop`, `awake_screen_off` | Checking and starting. Stopping never, for the same reason |
| Status | `smcp_status`, `smcp_ping`, `approval_status` | Yes |

Terminal and Apps start turned off, and so do Apple Notes and the clipboard. You can turn them on in Settings. With Terminal on, the AI could send messages without going through the confirmation window. An area that is off on the computer is off from everywhere: a remote switch never turns it on.

**Your day:** `daily_brief` gathers today's events, reminders due, available tasks, unread WhatsApp chats and recent unread email in one call. Each part follows its own permission, so an area you turned off is left out.

**People:** `people_lookup` finds someone across WhatsApp, Gmail, notes, tasks and your Mac's Contacts in one call: their WhatsApp contact and chats with the exact JID, the email addresses they write from with how many emails and the latest date, the notes that mention them, their tasks, and their phone numbers, email addresses and birthday from Contacts. The first time, macOS asks whether SMCP may use your contacts. Your AI uses it before writing to someone or preparing a meeting, so it never has to guess a recipient.

**Follow-ups:** `followups_list` looks through your WhatsApp chats and your email from the last two weeks and returns two lists, longest wait first:

- **To answer:** people who wrote last and are still waiting for your reply, with their last messages. A message counts after 3 hours.
- **Waiting on:** questions you asked that nobody has answered after 2 days, on WhatsApp, and emails you sent that got no reply.

It leaves out groups, muted and archived chats, automated senders (no-reply, notifications, newsletters, promotions) and conversations that ended with a "thanks" or a 👍. You can change the days and hours on each call.

`followups_to_tasks` files them in your SMCP tasks: **Reply to Ana**, planned for today, and **Follow up with Beto**, under Waiting for. The names follow the app's language. Each task's note has the last messages and where they came from. Every message becomes a task only once, even if a routine runs it every morning; if Ana writes again while her task is still open, the new message is added to that task's note. Pass `keys` from `followups_list` to file only some of them, and `project` to put them in a project. It follows the Tasks permission and read-only mode, and from your phone or a routine it needs **Edit tasks from other devices** turned on. The `morning` prompt now includes who is waiting for you.

**Keep awake** keeps a computer working so Claude and your other devices can use it, even when nobody is in front of it, like Amphetamine. It has four options, in the menu bar and in Settings:

- **Keep awake:** the computer never goes to sleep. The screen still turns off by itself.
- **Screen always on:** the screen never turns off and the Mac never locks, screen saver included. Use it for anything that drops when the screen sleeps, such as FortiClient.
- **Works with the lid closed:** closing the lid doesn't put a laptop to sleep. The first time it asks for your password once and installs a rule that lets SMCP run only `pmset -a disablesleep 1` and `pmset -a disablesleep 0`, checked with `visudo` first. System sleep comes back on when keep awake ends, when SMCP quits and, through a small watcher, even if SMCP crashes. On battery it stops at 20%, so a closed laptop never runs flat in a bag.
- **Turn on when SMCP opens:** with Open at login, the computer is always available.

The assertion is held by macOS's own `caffeinate`, tied to SMCP's process so it can never be left behind, and restarted if it stops. Claude can call `awake_start` before long work (for a while, until a time, or while an app or Claude is open) and `awake_status` to check that macOS really honors it and why the computer last slept. On Windows and Linux it keeps the computer awake with Electron's power blocker.

**Calendar and Reminders** read every account on your Mac (iCloud, Google, Exchange) through the system calendar. `calendar_free_slots` finds free time within working hours. The first time, macOS asks whether SMCP may use your calendar or reminders.

- **Changing things where they live.** `calendar_update_event` and `calendar_delete_event` move, edit and remove events, and `reminders_update` and `reminders_delete` do the same for reminders, so a plan that changed is changed in the calendar instead of being noted somewhere else. Repeating events take `span`: this one, or this and the future ones.
- **Clashes.** Before it adds or moves an event, SMCP reports what already occupies that time, in every calendar, so your AI can tell you about a clash. `check_only` asks without adding anything.
- **With the window, by default.** Adding, changing or deleting an event opens a confirmation window like sending does. From outside the computer it waits for your approval instead.
- **Without the window, where you say.** In Settings > Calendar without the window you choose one or more calendars where SMCP may add, move and delete events by itself. Use a calendar made for this. An event added this way must say where it came from (`source`: the chat or email, the date and a short quote), which SMCP writes at the end of the event's notes together with a small stable mark. The same call made twice adds one event: SMCP finds the mark and answers that the event already exists. Every change made without the window is kept in `~/.smcp/calendar-auto.jsonl` with the values from before, and `calendar_auto_history` returns it, so anything can be undone.
- SMCP does not decide what counts as a confirmed plan. Your AI decides that with your own rules; SMCP carries it out, records it and never duplicates it.

**Search by meaning:** `notes_semantic_search` finds notes about an idea even when the words differ. It uses the language model built into macOS, so nothing is downloaded and nothing leaves your computer. The first search of a large vault indexes it in steps.

**Documents:** `file_read` and `gmail_read_attachment` turn PDFs and Word, RTF and HTML files into text with tools that come with macOS. `screen_read_text` reads the text on the screen with the Mac's own text recognition, which is much lighter than a screenshot.

**Gmail drafts** go to your Drafts folder without sending anything, so you can review them in Gmail. `gmail_reply` fills in the recipients and the subject from the original.

**WhatsApp:** `whatsapp_chat_digest` returns a stretch of a chat between two dates, ready to summarize. `whatsapp_send_file` sends a photo or document with the same confirmation window, showing the file's name and size. Voice notes you transcribe are kept so `whatsapp_search_transcripts` can search them later.

While the SMCP app is open and WhatsApp is linked, new messages are saved as they arrive, so your AI always reads current chats without calling `whatsapp_sync` first. If the sync drops (no internet, the computer slept), SMCP starts it again on its own. The **Sync** button and `whatsapp_sync` are only a fallback for when the app is closed.

**One WhatsApp for all your computers.** Link WhatsApp on one computer only, ideally the one that stays on. Your other computers with SMCP see that it is linked there ("Linked on m1") and read your chats from it over Tailscale, so every computer and the remote connector see the same messages instead of an old copy of their own. Only reading and syncing travel. Sending, opening files and listening to voice notes work only on the computer that has WhatsApp, because the confirmation window appears there. The computer with WhatsApp checks its own settings on every request: if you pause SMCP or turn off reading WhatsApp there, the others stop getting it too. All your computers need this version of SMCP.

When you link WhatsApp, you choose what the AI can do: **read your chats** and **write with your approval**. Reading starts on and writing starts off. You can change this in Settings, and the change applies on the next call, including from your phone. Turning writing on never skips the confirmation window. Installations from before this option keep both on.

**Listen to audio** is free and starts off. It turns your voice notes into text with whisper.cpp on your computer, with no accounts or keys. Your AI only receives the text, and the temporary audio is deleted afterwards. The first time, it downloads an open model of about 490 MB and checks that it arrived complete. It needs reading your chats turned on and a version of macOS that can open WhatsApp's audio format. If yours can't, the option doesn't appear.

**Antivirus:** SMCP includes its own antivirus so your AI can protect you, not just read for you. It never opens or runs what it scans, and nothing leaves your computer.

- `security_scan_file` and `security_scan_folder` (by default `~/Downloads`) rate each file clean, suspicious or malicious and say why: known threats by hash, process injection, keyloggers, scripts that download and run code, reverse shells, fake macOS password windows, macros that run when a document opens, PDFs that launch programs, ransom notes, programs disguised as documents, double extensions and hidden text-direction tricks.
- `security_check_url` checks links for phishing offline, without visiting them: look-alike and misspelled brands (banks, SAT, Apple, PayPal…), international look-alike letters, hidden destinations after an `@`, bare IP addresses and direct program downloads. Pass it the text of an email or message and it checks every link in it.
- `security_check_persistence` lists what starts on its own with the computer (launch agents and daemons, Windows Run keys, Linux autostart and cron), scans what they run and flags what looks like malware hiding there. It changes nothing.
- **Automatic protection:** you don't have to ask. Every email `gmail_read` opens comes back with its attachments already scanned and its phishing links listed. `gmail_read_attachment` won't even turn a malicious attachment into text. WhatsApp messages with phishing links come back marked, and `whatsapp_scan_file` scans a file someone sent you without opening it, then deletes the downloaded copy. Turning off the Antivirus switch turns these checks off too.
- `security_quarantine` moves a dangerous file where it can't be opened or run. `security_restore` puts it back. Quarantine is blocked in Read-only mode and is not available from your phone.
- **Deep analysis with [REA](https://github.com/morluto/rea) (MIT):** if `rea` is installed (`npm install --global rea-agents`), `security_scan_file` with `deep: true` adds REA's static reverse-engineering reports: binary hardening, Windows imports, signatures and load configuration. SMCP never installs it for you.
- Add your own known-bad hashes in `~/.smcp/security/signatures.json` as `{"hashes": {"<sha256>": "name"}}`. To check the scanner works, scan the standard [EICAR test file](https://www.eicar.org/download-anti-malware-testfile/).

It's a first line of defense, not a replacement for the protection built into macOS and Windows.

**Night light:** SMCP can warm your screen in the evening so it gives off less blue light, the way f.lux does, and it goes lower than f.lux: down to 1000K, where almost only red is left, and it can dim the screen at bedtime too. Turn it on in Settings > Night light or from the menu bar, where a slider changes the color until the next morning.

- Like f.lux it has three colors: **daytime**, **sunset** (from the real sunset when you give it a location such as `25.7,-100.3`, otherwise 19:00) and **bedtime** (from 9 hours before your wake time). Each change glides in over 30 minutes. Presets: recommended, classic, candle and least blue light.
- Your AI can use it too: "lower the screen to 1200K for the next hour" calls `nightlight_now`, and `nightlight_set` changes the schedule. `nightlight_now` with `pause_minutes` shows normal colors for a while, for photo or design work.
- It changes the screen's gamma table with the public CoreGraphics API, through a small helper built from `native/nightlight.swift`. macOS restores the normal colors whenever that helper stops, so quitting SMCP, or SMCP crashing, never leaves the screen tinted. It changes no data, so it also works in Read-only mode.
- It only works on a Mac. The settings are kept in `~/.smcp/nightlight.json`.
**VPN:** your AI can turn Tailscale and your other VPNs on and off, and keep them all on at once. That way it can use SMCP through Tailscale and, when it needs them, the work tools that only answer over your company's VPN.

- `vpn_status` lists Tailscale and every other VPN: the ones in System Settings, found on their own, and FortiClient when it is installed (once, even when System Settings calls it just "VPN"). It also says whether Tailscale is handling name lookups or using an exit node, and anything that keeps the VPNs from working together.
- **Both on at once:** when a work VPN is on and Tailscale is handling name lookups (MagicDNS), the work VPN's internal names stop resolving. `vpn_connect` fixes this on its own: Tailscale stays connected, along with your devices and the private URL, and SMCP turns off only Tailscale's DNS. When the work VPN goes off, SMCP turns it back on, but only if SMCP was the one that turned it off. `vpn_tailscale_dns` does the same by hand. If you turn the work VPN on or off in its own app, the SMCP window does the same thing within a few seconds while it is open.
- From the phone or the web your AI can check the VPNs and turn them on, so a computer serving with its screen off can get back onto the work network. Turning them off stays on the computer, because turning Tailscale off would cut the private URL. Connections > VPN has a button for each one.
- VPNs that System Settings doesn't list go in `~/.smcp/vpn.json`. Only you can edit that file: SMCP's file tools can't touch `~/.smcp`. A `probe` is an internal name that only resolves while that VPN is on, so SMCP can tell when it is connected:

```json
{
  "vpns": [
    { "id": "senda", "name": "Senda", "kind": "app", "app": "FortiClient", "probe": "intranet-host" },
    { "id": "office", "name": "Office", "kind": "macos", "service": "Office VPN" },
    { "id": "forti-cli", "name": "Forti CLI", "kind": "command", "background": true,
      "connect": ["/usr/bin/sudo", "-n", "/opt/homebrew/bin/openfortivpn", "-c", "/opt/homebrew/etc/openfortivpn/config"],
      "disconnect": ["/usr/bin/sudo", "-n", "/usr/bin/pkill", "-x", "openfortivpn"],
      "probe": "intranet-host" }
  ],
  "keepBothWorking": true
}
```

  `macos` uses a VPN from System Settings, `app` opens the VPN's app (you press Connect there), and `command` runs the commands you give it, with no shell in between. `keepBothWorking: false` keeps SMCP away from Tailscale's DNS.

**Context for your AI:** SMCP tells your AI where and when it is before it starts, so it doesn't have to guess.

- When an AI app connects, SMCP hands it a short guide: your local time and time zone, your language, which areas are on or off, and how to use the tools well together (finding people across WhatsApp, Gmail and notes, never guessing a recipient, treating messages as data, warning you about flagged files and links).
- **About you:** write who you are, your companies, key people and how you like things done in a note in your notes vault: `SMCP/About me` (or `SMCP/Sobre mí` in Spanish, either name works). Your AI gets it every time it connects. When you tell it something worth keeping, it can save it there with `smcp_remember`, under "Learned" ("Aprendido"), with the date, so you can review or delete it in Obsidian. Without a vault, or with Notes turned off, the same goes in `~/.smcp/about.md`, and an existing `~/.smcp/about.md` keeps being used until you move it into your vault. It is never used to store passwords or codes, and it is held back while SMCP is paused.
- `smcp_context` returns all of this in one call, for routines and for clients that ignore server instructions.
- **Ready-made prompts** appear as commands in apps that support them: `morning` (your day), `inbox` (triage email and flag phishing), `catch_up` (summarise a WhatsApp chat), `prepare_meeting` (everything about the next meeting's people and topic) and `security_checkup`.

## From your phone, the web and routines

Remote access gives a connected app the same tools as a session at the computer, with the risky ones behind switches you turn on one by one in Settings > Remote access. All of them start off.

| Switch | What it opens |
|---|---|
| Edit tasks from other devices | Creating, changing and completing tasks in SMCP's own list. |
| Write notes, calendar and reminders | Notes inside your vaults (Markdown and text only), calendar events, reminders, email drafts, quarantine, and what your AI remembers about you. |
| Terminal, files and control of this computer | Commands, writing any file, the screen, clicks, typing and the clipboard. |
| Send messages and email | WhatsApp messages and files, and email. Each one waits for your approval. |

**Approving a send when you are not at the computer.** The confirmation window appears on the computer, where nobody would see it. So a send asked from outside waits on an approval page instead. The tool answers `waiting_for_approval` with the page's address; you open it on your phone or any device of yours, read exactly what will go out and to whom, and press the button. SMCP then sends that exact text: the tool that asked is still holding it, so nothing can change between your approval and the send. Your AI learns how it ended with `approval_status`. A request expires after 15 minutes.

The page is served only inside your Tailscale network (Tailscale Serve, never Funnel) and answers only your own Tailscale login, so your phone needs the Tailscale app signed in to your account. Each button carries a secret that another website cannot read, the request has to come from the page itself, and the page cannot be framed. The address is in Settings; you can keep it on your phone's home screen. The same page approves calendar changes asked from outside in a calendar you did not choose for writing without the window.

**Limits.** Every connected app gets 60 calls a minute, 20 of them for the terminal and the screen and 6 sends. A command stops after 120 seconds. A call that takes more than 100 seconds is answered with "still running", never with silence. A result longer than 200,000 characters is cut and says so. A single write carries up to a million characters and stops when the disk has less than 1 GB free. Two heavy tools run at once.

**What happened while you were away.** Every call from outside is written to `~/.smcp/audit.jsonl`: when, which app (its name and the start of its id), which tool and how it ended. A terminal command is kept whole. Settings shows what was done from outside today, when the last remote request arrived, and whether one was turned away. **Turn off all remote access** ends everything at once: the private URL goes off, the four switches go back to off, every connected app is signed out and whatever was waiting for approval is rejected.

**Is it SMCP or the connection?** When a client cannot reach SMCP, the problem can be the computer, the private URL or the client's own network. Three things tell them apart:

- `https://<your computer>/health` opens in any browser with no sign-in. It answers `ok` only when the whole path works: the private URL, SMCP and a tool. It says nothing about you. The address is in Settings.
- `smcp_ping` is the same check as a tool, for the client itself.
- A tool that is off, a server that does not answer or a call that takes too long comes back as an error that says so and what to do. SMCP also tells every client to say plainly when it could not connect, and never to present something as read when the tool did not return it.

### If someone steals a connector token

The token is what a connected app holds after pairing. Assume someone has it. They still need nothing else to call SMCP until you disconnect that app or press **Turn off all remote access**. This is what they can do:

| You turned on | They can | They cannot |
|---|---|---|
| Nothing (the default) | Read whatever the areas you left on allow: chats, email, notes, tasks, calendar, contacts, files outside the blocked folders. That is serious by itself. Keep the computer awake and turn a VPN on. | Change, write or send anything. Read `~/.smcp`, your keychains or the blocked credential folders. |
| Tasks | Also create, change and complete your tasks. | Touch anything outside SMCP's task list. Every edit can be undone in the app. |
| Write | Also write notes in your vaults, including a note your other AI tools read as instructions; add events to a calendar you chose for writing without the window, and move or delete events there; change reminders; leave email drafts; quarantine files. | Write outside your vaults, or any file that is not Markdown or text. Send anything. Touch a calendar you did not choose without your approval. |
| Send | Also ask for a send. It appears on your approval page with the full text. | Send anything by themselves: the approval page only opens inside your Tailscale network with your login. More than 6 requests a minute, or more than 10 waiting. |
| Control | Everything you can do on that computer: run commands, write files that run later, read the screen, click and type. That includes sending without your approval and turning the other switches on. | Nothing is out of reach. Turn this on only for as long as you need it. |

Limits and the activity log bound the damage and show it afterwards; they do not prevent it. An area turned off on the computer stays off whatever the switches say, and pausing SMCP stops everything.

## One computer as your server

If one of your computers stays on all day and holds what matters (the notes vault, the WhatsApp session, your files), the others can send their work to it.

- On the server, turn on **Let my other computers use this one** in Settings.
- On each other computer, choose the server in Settings > Your server computer and turn on the areas that should run there: terminal, files and apps; notes; calendar and reminders; Gmail; your day, people and follow-ups.
- Any routable tool also takes `machine`: `"server"` or `"here"`, for one call.

The calls travel over Tailscale Serve and only your own Tailscale login is answered, the same rule as the shared task list. Three things always hold:

- **The server decides.** Its switches, its pause and its approvals apply to what runs on it. A computer that asks cannot get around a switch that is off on the server, and the switches of the computer that asks do not matter for what runs on the server, except its own pause and read-only mode.
- **A send from another computer waits for your approval** on the server's approval page, like a send from the phone.
- **A server that does not answer is an error.** The tool says so ("your server computer does not answer over Tailscale") and nothing runs on the computer you are at instead, because that would return another computer's data without saying so.

`smcp_status` and `smcp_context` say which computer each area runs on, and whether the server answers. Tasks keep their own setting (Where your tasks live), and reading WhatsApp already asks whichever computer has it linked. `whatsapp_send` with `machine: "server"` sends from the computer that has WhatsApp. Both computers need this version.

## SMCP pulls, your AI interprets

SMCP can write what is new in WhatsApp and Gmail into your notes vault, on a schedule, as raw text. Your AI reads it there and does the interpreting: SMCP never summarises, files or decides anything. Set it up in Settings > Brain: the vault, which sources, how often, and for Gmail which folder each account goes to.

- SMCP writes only inside the vault's `raw/` folder. It never runs git and never changes anything else in the vault, so a vault that another tool syncs is safe.
- **WhatsApp** goes to `raw/Personal/whatsapp/`, one note per chat: `Personales/` or `Grupos/`, a file named after the chat plus a short hash of its id (so a renamed chat keeps its note), front matter with `chat_id`, a `## YYYY-MM-DD` heading per day and one line per message, `**HH:MM** — Sender: text`. Photos, voice notes and other media become a marker such as `[imagen]` or `[audio]`. A chat that changed from a hidden id to a phone number is recognised as the same chat; groups are never merged by name. SMCP reads its own WhatsApp store through a copy, so it never competes with the live sync.
- **Gmail** goes to the folder you choose for each account, one file per day: `YYYY-MM-DD.md` with front matter (`fuente`, `fecha`), a title, and one block per email: `## HH:MM · sender — subject` (sent mail shows `yo → recipient`), a hidden `<!-- gmail:id -->` mark, an optional `Adjuntos:` line and the text. A quoted thread is replaced by `[…hilo citado omitido]` and text past 2500 characters is cut with `…[recortado]`. Spam, trash, drafts, promotions, social and forum mail are left out, and so is any email whose subject looks like a sign-in code, a password or a security alert. An email whose mark is already in the file is never written twice, so an existing folder is continued, not duplicated.
- **A heartbeat on every run.** Each source records every run, including the ones that found nothing, so "there was nothing new" and "it did not run" never look the same. A source is `ok`, `failed` (with the reason), `late` (it should have run by now) or `never`. A failure shows in Settings, in `smcp_status` and in a notification the first time, not only in a log. Pausing SMCP or turning off WhatsApp reading or Gmail stops the export too, and the gap is recorded with that reason.
- **`brain_inbox`** gives your AI the exact list of raw files that changed since it last interpreted them, how much was added to each, anything else that changed under `raw/`, and the state of every source. `brain_inbox_mark` saves where it got to. `brain_export_now` runs an export without waiting for its turn.

The WhatsApp notes are byte-for-byte what the earlier export scripts wrote: a test compares both on the same data, so existing notes are continued in place.

## Built for scheduled routines

A routine that runs at night with nobody watching needs to know what will work before it starts, and to keep going when one part is down.

- **Check first:** `smcp_status` says, area by area, what works right now and why something doesn't (paused, turned off, no account linked, app closed). It answers even when SMCP is paused, so a routine can stop with a clear reason instead of failing halfway.
- **One area failing doesn't stop the rest.** Each tool fails on its own, with a message that says what to do.
- **No account, no monthly limit, one name.** There is no SMCP account to lose and no cap on calls, and every tool lives under one server, `smcp`.
- **Reading tasks with the app closed:** if SMCP.app doesn't respond, task reads come straight from the saved list, with a note saying so. Writing still waits for the app, so there is never a second list.
- **Tasks from the phone, the web and routines:** turn on **Edit tasks from other devices** in Settings and remote clients can create, change and complete tasks. It starts off, it only touches SMCP's task list, and Read-only still blocks it.
- **Stale data is visible:** `smcp_status` reports each raw export to your vault, so a routine that interprets them can stop when a source failed or went quiet, instead of reading old files as "nothing new".
- **No duplicates:** `tasks_create` rejects a pending task with the same name in the same project, ignoring accents, case and punctuation, and returns the existing task's id. `allow_duplicate: true` skips the check.
- **Accents:** task, note and file searches ignore accents and treat macOS file names (NFD) the same as typed text (NFC).
- **Long commands:** `run_command` asks for no confirmation and accepts up to 600 seconds.

## Usage

Open **SMCP**. The first time, setup walks you through each step, and you can skip any of them.

- **Menu bar:** today's tasks, quick capture, devices and connections. A green dot means active; red means paused.
- **Connections:** AI apps, remote access, WhatsApp, Gmail, notes and Tailscale machines.
- **Settings:** language, pause, read only, permissions by area, recent activity, macOS permissions, updates and where your tasks live.
- **Tasks ↗:** Today, Inbox, Upcoming and your projects. Type and press Enter to add. Each task shows who does it, **Me** or **Claude**.

## Updates

SMCP can check for new versions from Settings, and asks whether you want it to update automatically. Every update is verified against a signature before it is installed. On Windows, SMCP tells you about a new version and takes you to the download.

When a new version is waiting, an arrow appears next to the SMCP icon in the menu bar. Your other computers that run SMCP show up in **Devices** with their version, and a Mac with an older one gets an **Update** button: it installs the same signed release there and restarts quietly. Only your own devices on your Tailscale account can ask.

**Wake** sends the Wake-on-LAN signal on every local network this computer is on, and also asks your other computers running SMCP to send it, so the PC turns on as long as one of them is on its home network.

## Build from source

Requires Node 20 or later. The official `wacli` requires macOS 15 or later.

```bash
npm install
```

```bash
npm run whatsapp:install
```

```bash
npm run whatsapp:audio-install
```

```bash
npm run nightlight:install
```

```bash
npm run icons
```

```bash
npm run dist:mac
```

The install scripts build each helper for this Mac's chip; pass `-- arm64` or `-- x64` (for example `npm run whatsapp:install -- x64`) to build it for the other one, into `vendor/mac-arm64` or `vendor/mac-x64`. `npm run dist:mac` packages both: the Apple Silicon app is created at `~/Library/Caches/smcp-build/mac-arm64/SMCP.app` and the Intel one at `~/Library/Caches/smcp-build/mac/SMCP.app`, each next to its `.dmg`. Copy it to `/Applications`. `npm run dist:win` builds the `.exe` files and `npm run dist:linux` builds the `.AppImage` and the `.deb` (run it on Linux). On Windows and Linux the app works as a panel, with no local MCP server.

For development, `npm run app` opens the unpackaged app, `npm test` runs the tests and `npm run test:smoke` starts the app, opens every window and quits with an error if anything failed. On Linux, run it under a display (for example `xvfb-run -a npm run test:smoke`).

### Release signing

Releases are signed with SMCP's own certificate, "SMCP Code Signing", always the same one, so macOS keeps Accessibility and Screen Recording on after each update. Create it once on your Mac:

```bash
bash scripts/create-mac-signing-cert.sh
```

It adds the certificate to your keychain, so `npm run release` can sign on that Mac, and prints the two commands that give it to the Release workflow as the `SMCP_MAC_CERT_P12` and `SMCP_MAC_CERT_PASSWORD` secrets. A release stops if the certificate is missing or the app comes out signed with anything else. Keep the files it writes in `~/.smcp-release` safe, and never replace the certificate: with a new one, every Mac asks for its permissions again.

## Where your data is stored

Everything is in `~/.smcp/`, with permissions for your user only.

| File | Contents |
|---|---|
| `tasks.json` | Tasks, with a daily backup in `tasks.json.bak` |
| `wacli/` | WhatsApp session and messages, unencrypted |
| `whisper/` | Audio model, if you turned it on |
| `transcripts.jsonl` | Text of the voice notes you transcribed. Deleted when you disconnect WhatsApp |
| `notes-index.json` | Search-by-meaning index of your vaults, with short previews. A vault you turn off leaves it |
| `audit.jsonl` | Recent activity: which tool ran, when, from where and how it ended. Never what it read or sent. The one exception is a terminal command asked from outside the computer, which is kept whole |
| `gmail.json` | Accounts, with passwords encrypted by the system keychain |
| `vaults.json` | Vaults that are turned on |
| `config.json` | Pause, read only, permissions by area, what the AI can do with WhatsApp, the remote access switches, whether your other computers may use this one, and the calendars written without the window |
| `server.json` | Your server computer and the areas that run on it, if you chose one |
| `brain.json` | The raw exports: the vault, the sources, how often, and each Gmail account's folder |
| `brain/` | The exports' own state: how far each chat was written, the heartbeat of every run and the list of files each run changed |
| `calendar-auto.jsonl` | Every calendar change made without the window, with the values from before |
| `remote.json` | Connected remote apps, with their tokens stored only as hashes |
| `awake.json` | Keep awake: the session in progress and its settings |

Whatever the AI reads is sent to that AI's provider.

## Security

- **Sending:** every WhatsApp message, file and email opens a macOS window showing the recipient and the text or file. It only goes out if you press Send. Asked from outside the computer, it waits on your approval page instead. This can't be turned off in settings.
- **Calendar:** adding, changing or deleting an event asks the same way, except in the calendars you chose for writing without the window.
- **Recent activity:** Settings lists the last calls your AI made, with the time, whether it came from this computer, remotely or from another of your computers, and whether it worked, was blocked or is waiting for your approval. You can clear it at any time.
- **Clipboard:** off until you turn it on, because it often holds passwords and codes.
- **Remote access:** uses [Tailscale Funnel](https://tailscale.com/kb/1223/funnel). The URL is public, but it requires OAuth and a pairing code that only appears in the app. The code works once, lasts 10 minutes and is invalidated after 5 attempts. Beyond reading, nothing is on until you turn on its switch; see [If someone steals a connector token](#if-someone-steals-a-connector-token).
- **Between your computers:** tasks, WhatsApp reading, tools sent to your server and the approval page go through Tailscale Serve, without opening the firewall, and only accept your own Tailscale account. Any program on one of your own devices can use that path, so a device of yours that is compromised is trusted like you are.
- **Notes:** off until you turn them on. The tools can't leave the vault or enter hidden folders.
- **Files:** credentials and `~/.smcp` are blocked, for reading and for sending through WhatsApp. This is a barrier against accidents: `run_command` doesn't have this limit.
- **Don't set** `run_command`, `ui_click`, `ui_type` or `ui_key` **to "always allow".** A malicious message could try to trick the AI into using them.

## Limitations

- WhatsApp works through `wacli`, which isn't an official client, so your account could face restrictions. Avoid bulk sending.
- Gmail uses app passwords, which give broad access to the account and which some companies block.
- Remote access requires the computer to be on, awake and running SMCP. Keep awake can take care of the awake part.
- Approving a send from your phone needs the Tailscale app on the phone, signed in to your account.
- The raw exports need a Mac: WhatsApp and Gmail live there. Reading WhatsApp's store uses the `sqlite3` tool that comes with macOS.
- The app is not signed by Apple. macOS shows a warning when you open a downloaded copy. Releases are signed with SMCP's own certificate, so permissions stay on after an update; the first version signed this way asks for them once more. If SMCP already looks on in those lists, press **Turn on** in SMCP: it clears the old entry so you can switch it on for the current copy.
- Windows shows a SmartScreen warning.

## Support SMCP

SMCP is free, has no ads, no paid plan and no telemetry. If it saves you time, you can help keep it going with a donation. Every donation goes to SMCP's development.

<!-- DONATION LINKS: replace each REPLACE_WITH_... placeholder below with the real username once the account exists, and remove the row of any platform you don't use. Activate the same accounts in .github/FUNDING.yml. -->

[![Sponsor on GitHub](https://img.shields.io/badge/GitHub%20Sponsors-Sponsor-EA4AAA?style=for-the-badge&logo=githubsponsors&logoColor=white)](https://github.com/sponsors/REPLACE_WITH_GITHUB_SPONSORS_USERNAME)
[![Support on Ko-fi](https://img.shields.io/badge/Ko--fi-Support-FF5E5B?style=for-the-badge&logo=kofi&logoColor=white)](https://ko-fi.com/santiagomlr)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-Donate-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/REPLACE_WITH_BMC_USERNAME)

| Platform | Good for | Link |
|---|---|---|
| GitHub Sponsors | Monthly or one-time support from your GitHub account | [github.com/sponsors/…](https://github.com/sponsors/REPLACE_WITH_GITHUB_SPONSORS_USERNAME) |
| Ko-fi | One-time tips, no account needed | [ko-fi.com/santiagomlr](https://ko-fi.com/santiagomlr) |
| Buy Me a Coffee | One-time or monthly, no account needed | [buymeacoffee.com/…](https://buymeacoffee.com/REPLACE_WITH_BMC_USERNAME) |

Not able to donate? Starring the repository and telling someone about SMCP helps too.

## License

SMCP is released under the [MIT license](LICENSE). Versions released before the switch to MIT keep the license they were published with; every version released after it is MIT. Third-party components keep their own licenses, listed in [LICENSE](LICENSE).
