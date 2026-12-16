# Tenderfoot fitness log

A small, single-file web app for recording the Scouts BSA **Tenderfoot fitness requirements (6a–6c)**, with a tracker per scout.

- **6a – First test:** push-ups (60 s), sit-ups or curl-ups (60 s), back-saver sit-and-reach, 1-mile walk/run time.
- **6b – Plan and 30-day log:** a written plan for each activity and a tap-a-day calendar that records what was practiced (with optional notes).
- **6c – Retest:** the same four measurements, shown beside the first test with the change for each.

Extras: a 60-second tap counter for push-ups/sit-ups, a stopwatch for the mile, a "Copy summary" for each scout, a "Copy all" spreadsheet table (pastes into Excel/Sheets), and a text backup/restore.

It only records; it doesn't score or push. Statuses read *open / in progress / ready* so a leader can sign off in the troop's own system.

## Using it

**To sync between phones, run it from a Google Sheet. See [SETUP.md](SETUP.md).** The Sheet holds the data, and both phones use the same link.

Other ways to run it:
- Open `index.html` directly in a browser. Data stays in that browser only; use **Back up / restore** to move it.
- Host it as a Claude artifact. It saves to the artifact's shared database, so everyone it's shared with sees the same trackers.
