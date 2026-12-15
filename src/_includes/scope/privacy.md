# Scope privacy policy

Last updated: 14 December 2026

Scope is a disk space analyser for macOS, made by Ayeo Ltd. This policy explains what Scope does with your data. The short version: Scope collects nothing, sends nothing and has no way to do either.

## What Scope reads

Scope reads the file system of the volume you choose, so it can show you what takes the space. For each file and folder it reads the name, the size on disk, the modification date and the kind. It reads this only after you choose the volume in the open panel, which is how macOS grants a sandboxed app access to a folder.

If you grant Full Disk Access in System Settings, Scope can also read the folders macOS protects, such as Mail, Messages and Safari data. Without it, Scope shows those folders as "not readable" and does not guess at their contents. You can withdraw Full Disk Access at any time in System Settings > Privacy & Security.

While you watch a volume, Scope listens for file changes on it to see what is growing, and reads the volume's free space. It reads the same metadata and nothing more.

To explain the space a scan did not find, Scope reads the disk's volume figures and the list of local snapshots from macOS.

If you also install Scope for agents, the separate connector, it writes a log of what agents asked at `~/Library/Application Support/Scope/agent-log.jsonl`. Each entry names the agent, the folder it worked in, the paths of what it left and, when it asked whether a job fits, the job's size and the free space. Scope reads that log to show it in Window > Agent Log, and writes nothing to it. The Agent Log also lists the coding-agent worktrees your last scan found, from the scan alone.

Before it moves an entry to the Trash, Scope asks macOS whether a cloud service such as iCloud Drive, OneDrive or Dropbox syncs it, so the sheet can warn you. It also reads `~/.dropbox/info.json`, the file in which Dropbox records where its folders are.

Scope does not open your documents, photos or other files to read them. It reads their metadata only. The files it does open are records that tools keep about folders: git's record of a worktree (its `.git` file, `HEAD`, log and index), the Dropbox record above, the agent log above, and `HIBERNATED.md`, the receipt Scope itself writes when you hibernate a project.

There is one exception. To tell whether a git worktree holds work that is not committed, Scope compares each file git tracks with git's index. Where a file's date differs from the index, Scope reads the file to work out git's fingerprint of it, and compares the two. It keeps nothing of the file. It does this only for files in a worktree, so it can warn you before a move loses that work.

When you press Space or choose Quick Look, and when you select a file with the inspector shown, macOS's Quick Look draws the file or a small picture of it, in its own process, as it does in Finder. Scope shows the picture and keeps nothing of it.

When you ask Siri, Spotlight or Shortcuts about the disk, Scope answers from its newest saved scan and gives the answer to macOS, which shows it or speaks it. Apple's privacy policy covers Siri.

## What Scope stores

Scope keeps each finished scan on your Mac, in its own container (`~/Library/Containers/io.ayeo.scope/`), so the next launch shows your disk at once and so Colour by Change and the time-lapse can compare scans. It keeps the last ten scans of a volume and, before them, one a week for a year, within the space you set in Settings (5 GB until set), and deletes older ones. You can turn history off in Settings, and delete one scan or a volume's scans from Scan > History. A scan holds the paths, sizes and dates it read, and nothing else. Beside a scan, Scope can keep the labels Flow worked out from those paths: who wrote each file, what it is and whether it can come back. They are deleted with the scan.

Scope also stores its settings in the same container: the look, the view you chose, the colour mode, the number of levels, the workers per volume, the download speed, the dormant days, the Low space figure, the space to leave free, your standing orders, the folders you protect, the entries you chose to always keep, which volume is watched, and the permission you granted for each volume. It also keeps a record of what it moved to the Trash, with the paths and sizes, so it can empty only what it moved and so Activity can put a move back.

You can delete all of it by deleting Scope. Nothing is stored anywhere else.

## What Scope sends

Nothing. Scope makes no network connections. It runs under the macOS App Sandbox without the network entitlement, so the operating system blocks any connection the app might try to make. There is no analytics, no crash reporting, no account and no telemetry.

The download speed in Settings is a figure you type; Scope uses it to estimate how long a cleared download would take to fetch again, and makes no request to measure it.

The Help menu opens pages of ayeo.io in your browser. The browser makes that connection, as it does for any link, and Scope sends nothing with it.

Scope's App Store privacy label is "Data Not Collected", which matches this policy.

## What Scope notifies

If you watch a volume, Scope asks macOS for permission to notify you, and warns when the disk is forecast to fill or one file grows fast, and once a week when a standing-order review is ready, if you turn that on. These are local notifications made on your Mac; nothing passes through a server. You can turn them off in System Settings > Notifications, and Scope says so in its Watch sheet.

## What Scope changes

Scope changes your disk only when you ask it to:

- Move to Trash puts the item in the macOS Trash, where you can put it back. Empty What Scope Moved removes from the Trash only what Scope moved there, and asks first. Scope never deletes anything permanently without asking, and never what it did not move.
- The weekly review moves to the Trash only the entries you approve in it, and one Undo puts them back.
- Put Back, in the inspector's Activity list, moves what Scope moved to the Trash back where it was. It moves nothing over a file or folder now in its place.
- Hibernate moves a project's rebuildable folders to the Trash and writes one file, `HIBERNATED.md`, at the top of the project, which says what went and how to build it again. Undo removes the file and puts the folders back.
- Export Summary writes a file where you choose, or puts text on the clipboard, only when you ask.
- Reveal in Finder and Open With hand the item to Finder or the app you choose.

Scope never runs a command. Where a tool's own command would do a better job than the Trash, Scope shows it for you to copy.

## Purchases

Scope is sold through the Mac App Store. Apple handles the purchase and holds your payment details. Ayeo Ltd receives no personal data from the sale. Apple's privacy policy covers the App Store: https://www.apple.com/legal/privacy/

## Children

Scope has no account, no content and no communication features, and it collects no data from anyone, of any age.

## Changes to this policy

If Scope ever starts to collect or send data, this policy will say what, why and how to opt out, and the app's privacy label will change with it. The date at the top shows the last change.

## Contact

Ayeo Ltd
support@ayeo.io
