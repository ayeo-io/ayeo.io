# Scope support

Scope shows you where your disk has gone. This page answers the questions we get most. If yours is not here, email support@ayeo.io with your macOS version and what you saw, and we will reply within two working days. Help > Scope Help in the app opens this page.

## Getting started

1. Open Scope. The start screen lists your volumes with their used and free space.
2. Choose a volume and press Scan, or choose Choose Folder… to scan one folder. macOS asks you to confirm the folder once, because Scope runs in the App Sandbox and can only read what you grant it.
3. The map appears within a second and fills in as the scan runs. Hover an entry to see its path, size, file count and date. Click an entry to select it. Double-click a folder, or pinch out over it, to zoom in; the breadcrumb takes you back up, and so does a pinch in.

Scope keeps each finished scan. Each time you open Scope, the start screen shows first and nothing scans until you choose. Open Saved Scan shows your last scan at once, with a banner that says when it was taken; Rescan Now in the banner scans again. Scan > Choose Volume or Folder… brings back the start screen.

## Full Disk Access

macOS protects some folders, such as Mail, Messages, Safari data and parts of ~/Library. Without Full Disk Access, Scope shows them as "not readable" and counts them as unknown rather than guessing.

To grant it: System Settings > Privacy & Security > Full Disk Access, turn on Scope, then scan again. Scope offers to open that page for you when it meets a protected folder, and Scope > Full Disk Access… opens the sheet at any time.

You can turn it off again at any time. Scope reads file names, sizes and dates, and sends nothing anywhere. The privacy policy lists the few files whose contents Scope reads.

## Looks and views

- **Two looks.** Modern is the default. Classic is the SpaceMonger-style map, with title strips and nested borders. Choose in Settings > General > Look, or View > Modern and View > Classic. A look changes the drawing only: your zoom, selection, filters and colour stay. Until you choose a colour, Modern colours by Origin and Classic by Depth.
- **Levels.** The toolbar's Levels control sets how many levels of folders the flat map draws, from 1 level to 6, then All levels. View > Show Fewer Levels (⌃⌘−) and Show More Levels (⌃⌘=) do the same. A folder at the last level is drawn as one item of its full size. Modern starts at 2 levels and Classic at All levels.
- **Four views.** The toolbar's view switch, or View > Flat Map (⌥⌘2), 3D Map (⌥⌘3), Flow (⌥⌘4) and List (⌥⌘5). Each launch opens in the flat map. All four share the zoomed folder, the selection and the filters.
- **Flow** shows the zoomed folder as three columns: who wrote it, what it is, and whether it can come back. Each column adds up to the folder's size, and ribbons join the columns. Choose a bar, by click or with the arrow keys, and the inspector lists what is in it. Flow counts every file once the scan ends, so it takes longer to show than the map, and it says how far it has got.
- **List** shows the zoomed folder's entries in a table, each folder open on its own entries, with Name, Kind, Share of volume and Size. Click a column heading to sort by it. Double-click a folder to zoom in.
- **The inspector** (View > Show Inspector, ⌥⌘I) is the column at the window's right edge. With nothing selected it shows the volume: its free space, Week by week, what Could come back with Review and Clear…, and Elsewhere on this disk. With an entry selected it shows what wrote it, a preview for a file, its details, "If you clear it" with its way back and what clearing frees, and the entries inside it by size. It follows the selection, not the pointer.
- **Quick Look.** Press Space, or choose Entry > Quick Look (⌘Y), to see the selected entry in the Quick Look panel, as in Finder. Space again closes it.

## Reading the map

- **Size** is the space a file takes on disk, in allocated blocks, so it can differ from the size Finder shows for sparse or compressed files. Where clearing an entry would free less than its size, because a clone or hard link elsewhere shares its blocks, the info strip says what clearing frees.
- **Colour by Depth** (⌘1) shows how deep each folder is. **Type** (⌘2) colours by kind: code, build output and caches, media, archives and images, apps, models and data. **Age** (⌘3) colours by modification date. **Clearable** (⌘4) picks out build output, package caches, virtual environments, agent worktrees and model stores that can be rebuilt, each with its way back. **Change** (⌘5) compares with a saved scan. **Growth** (⌘6) shows what is growing now while the volume is watched. **Origin** (⌘7) groups folders by the tool that wrote them.
- The **3D map** (View > 3D Map, ⌥⌘3) shows the same disk as a platter of blocks. Drag to orbit. Pinch or turn the mouse wheel to zoom. Slide two fingers on the trackpad to pan, or hold ⇧ or ⌥ and drag, and press ⌥⌘0 to reset the camera. Each block's height is its size, or its age if you choose.
- The **sidebar** (⌥⌘S) lists folders by size as an outline. Its **Developer** view lists the projects on the disk, with what could be cleared in each and when you last worked on it.
- **Online-only files.** A file or folder that iCloud Drive, OneDrive, Dropbox or another service keeps online-only takes no space on this Mac, so it reads 0 and the info strip says "not downloaded". A scan downloads nothing: Scope does not open an online-only folder.
- The summary above the map says what was found, what you could clear and how much of it comes back in under a minute, the size of the Trash, the space free and how many folders could not be read. While what Scope moved waits in the Trash, it says how much of what you could clear is in the Trash. Each part is a button that shows more.
- Dates and times follow your Mac's language and region settings.

## Filtering and asking

- **Filter** in the toolbar, and View > Filter, narrow the map by kind, by age, by Origin (the tool that wrote it) and by Comes Back (within minutes, slowly, or no way back). Each filter that is set shows as a token in the search field; remove a token to end that filter. Clear Filter ends them all.
- **The search field** (⌘F) takes a folder name, with `*` and `?` as wildcards, such as `node_modules` or `build*`. It also takes a sentence, such as "media older than a year" or "what coding agents left": press Return and Scope sets the filters the sentence names. Words it did not understand stay in the field, and the path bar names them.
- While filters are set, the inspector lists the results, largest first, with their total and what clearing them frees. Nothing is ticked for you. **Save as Standing Order…** turns the results into a rule, such as build output of projects not changed for 30 days.

## Why the total is less than Finder's "used" figure

Scope counts each file once per path and shows the sum of what it could read. Three things make its total smaller than the volume's used space:

- Folders Scope cannot read (shown as "not readable" and counted in the summary).
- Purgeable space and local snapshots: files macOS can remove on demand. The picker shows the purgeable figure separately.
- Files shared between paths by hard links or APFS clones, which Scope counts once per path.

The grey part of the capacity bar, the "Elsewhere on this disk" tile in the 3D map and the inspector's "Elsewhere on this disk" hold the difference. Click any of them for a breakdown: the disk's other volumes, the local snapshots by date, the folders Scope could not read, and what is left, which Scope names as such rather than guessing. The breakdown shows the command that removes a snapshot; Scope never runs it.

## Freeing space

- **Move to Trash** sends the item, or every item in a selection, to the macOS Trash. Press ⌘Z to put it back. The sheet says what you get back when you empty the Trash, and warns before a part of macOS, an app, or data and libraries your apps keep, and before a worktree with changes not yet committed. If the item is synced by iCloud Drive, OneDrive or Dropbox, the sheet says that the move deletes it from the service and from your other devices, and offers Reveal in Finder, where the service's own command frees the space and keeps the file. Just before each item moves, Scope checks it again and leaves it where it is if it changed since the sheet opened. The space comes back when the Trash is emptied: choose Entry > Empty What Scope Moved… to remove what Scope moved there, after an alert, or empty the whole Trash in Finder. Scope never removes what it did not move.
- **Review and Clear…**, in the inspector, lists everything you could clear, largest first, with a checkbox beside each. Nothing is ticked for you. Tick what goes and choose Move to Trash…, which opens the same Trash sheet. A chosen bar in Flow has its own Review and Clear… for what is in it. Over a saved scan, the list says its sizes are from that scan, and Rescan These Items reads the listed items again.
- **Activity**, under the list, shows the latest moves and reviews, newest first. **Put Back** moves a run back out of the Trash, also after Scope has quit. It puts back only what the Trash still holds, and never over something now in its place.
- **The way back.** Every clearable entry says what getting it back would cost: it rebuilds itself, one command, a build, or a download timed at the speed you set in Settings. Where the Trash would break the tool that owns a folder, such as an agent worktree or Docker's disk image, the sheet shows the tool's own command and a button, such as **Copy git Command**, copies it. Scope never runs a command.
- **Hibernate** (in the Developer view) moves a dormant project's rebuildable parts to the Trash, keeps your own files and anything not committed, and writes a receipt, `HIBERNATED.md`, at the top of the project with the build command. ⌘Z wakes it. A project that a cloud service syncs stays as it is. A project is dormant when its own files have not changed for the days set in Settings (90 until you change it).
- **Rescan Folder** (⌘R while zoomed in) scans one folder again and updates every size above it, so you do not rescan the whole volume after clearing something.
- **Reveal in Finder**, **Open With** and **Quick Look** are in the right-click menu, and in the Entry menu for the selected entry.

While a move runs, a message counts the items, and the window still answers. Scope does not scan or open a saved scan until the move ends.

Scope does not choose what to delete. It names what you could clear and what getting it back would cost, and does what you pick. There is no "optimise your Mac" and no one-press clean.

## Watching a volume

Scan > Watch Volume…, or the Watch button in the toolbar, keeps an eye on the volume after the scan. A menu bar item reads the free space and, when the disk is filling, says about when it will be full; its menu lists the five fastest-growing folders with their rate, and Colour by Growth shows them on the map. The window can be closed while Scope watches.

Scope warns by notification for two causes only: the forecast falling under the threshold you set, and one file growing past a threshold in a short time. Choosing the warning opens Scope at the cause, and the warning offers to ignore that file. To stop warnings about any file or folder, right-click it in the map and choose Don't Warn About This Folder; the same menu turns them on again. macOS asks for permission when you start watching; if notifications are off for Scope, the Watch sheet says so and opens the Notifications pane of System Settings.

## When the disk will be full

The inspector's **Week by week** card forecasts when the disk will be full from your saved scans: the fall in free space across the last 28 days. It needs at least three scans across at least 14 days, and says how many more it needs until then. When the disk is not filling it says so and gives no date. When the forecast date has passed, it says the forecast is out of date and asks you to scan again. While Scope watches the volume, the card also gives the hour-by-hour forecast.

## Standing orders and the weekly review

Settings > Standing Orders holds rules you write once: agent worktrees not changed for 14 days with nothing left to commit, build output of projects not changed for 60 days, and package folders of projects not changed for 90 days. All are off until you turn them on, and a rule moves nothing on its own. The inspector, under Review and Clear…, shows the same rules with a switch each and what each matches now, and Review Now… opens the review.

Scan > Weekly Review… lists what the rules match now, with what clearing each frees and its way back; you untick what stays, approve the rest, and one ⌘Z puts everything back. Under "Not moved" the review lists what a rule matched but keeps, each with its reason, such as work that is not committed. Under "Not old enough yet" it lists what will match later, such as "3 of 14 days". It lists a match that iCloud Drive, OneDrive, Dropbox or another service syncs under "Left out" and does not move it, because moving it deletes it from the service too. When nothing is ready, it says so.

- **Always Keep** on a row holds that entry out of the review until it changes. **Stop Keeping** takes the choice back.
- **Folders you protect**, in Settings > Standing Orders and in the inspector's Always kept list, are never cleared by a rule. You can still move an entry in one to the Trash yourself.
- With "Notify me when a review is ready" on and the volume watched, one notification a week says how many entries the review holds.

## Low space

When the volume's free space falls under the figure in Settings (1 GB until you change it), a panel above the map lists the quickest space to get back from your last saved scan, cheapest way back first. Under 1 GB of free space a scan still runs, but its result is held in memory and saved once the space is back.

## Saved scans, Change and time-lapse

Scope keeps the last ten scans of a volume and, before them, one a week for a year, within the space set in Settings (5 GB until you change it). Scan > History opens any of them by date and time; Scan > Compare With and Colour by Change show what grew, shrank, is new or is gone since. On a large disk, opening or comparing a saved scan takes a few seconds: a panel over the map shows how far it has got, and Cancel or Escape stops it. Play beside the scrubber steps through the saved scans, oldest first. Settings turns history off or deletes it.

## Export Summary

File > Export Summary… (⇧⌘E) writes a short account of the scan to paste into a chat or send to a colleague: the 300 largest folders as an outline that adds up to the total, the totals by clearable group and by origin, and what could not be read. "Full" writes every folder at or above 0.1% of the scan as JSON. "Hide names" replaces your folder names with stand-ins and keeps the names tools chose. Scope writes a file or the clipboard; nothing is sent.

## Siri, Spotlight and Shortcuts

Ask Siri or Spotlight, or use the actions in the Shortcuts app:

- "How much could Scope clear" gives what you could clear and how much of it comes back in under a minute.
- "Will a job fit, ask Scope" says whether a job of the size you give fits, keeping the space set in Settings > General > Leave free.
- "Find on disk with Scope" returns the entries that match a kind, an origin or how they come back, largest first.

Each answer comes from your newest saved scan and names its date. Without a saved scan, the answer says to open Scope and scan. No answer changes anything on the disk.

## Agent Log

Window > Agent Log shows what coding agents wrote on the disk. It lists each agent's runs as sessions on a line of days. A coding agent's worktree changed in the last seven days shows as a session marked "never asked". With the separate [Scope for agents](https://ayeo.io/scope/connector) connector, each session also shows what the agent asked Scope before it wrote and what it was told. Choose a session to see what it left behind; you can tick what could be cleared and move it to the Trash. Window > Agent Log as List lists every entry of the connector's log, newest first.

## Settings

- **General**: the look, Modern or Classic; whether sizes show in GB, as Finder does, or in GiB; the download speed used to time a download's way back (Scope makes no network request to find it); the days after which a project is dormant; when Low space shows; how much space Leave free keeps when Siri, Spotlight or Shortcuts asks whether a job fits; and scan history with its space.
- **Standing Orders**: the rules, the folders you protect and the review notification.

## Known limits

- Scope scans one volume at a time. Volumes mounted inside the one you scan (disk images, simulator runtimes) are shown as mount points and not entered.
- The 3D map needs Metal. A Mac without it stays in the flat map and says why.
- Scope never runs a command. The App Store app shows a tool's clean-up command for you to run; the separate [Scope for agents](https://ayeo.io/scope/connector) connector can run one with your approval.
- Scope needs macOS 14 or later.
- Scope is in English only.

## Something went wrong

If Scope quits, scans for much longer than expected or shows a figure you do not believe, email support@ayeo.io with:

- your macOS version and Mac model;
- the volume you scanned and roughly how many files it holds;
- what you expected and what you saw, with a screenshot if you can.

We do not receive crash reports automatically, so your report is the only way we hear about a problem.

## Refunds

Purchases go through the Mac App Store, so Apple handles refunds: https://reportaproblem.apple.com

## Contact

Ayeo Ltd
support@ayeo.io
Privacy policy: https://ayeo.io/scope/privacy
Accessibility: https://ayeo.io/scope/accessibility
