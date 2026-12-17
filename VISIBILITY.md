# Optional section visibility

Edit `src/config/sections.json`, then build the owned static site.

- `published: false` excludes Sloth Mail's dialog and contact trigger from the built page.
- `published: true` includes the section and its visitor control.
- `initialState: "hidden"` starts closed; `"shown"` starts the published dialog open.

The default is published and closed. Scrolling no longer opens Sloth Mail automatically.
Visitors use Contact in the header or Contact the Sloth in the final chapter. The close
icon, Escape, or the backdrop closes the dialog.
Focus returns to the trigger after closing. A hidden/reopened dialog preserves an unfinished
message. Its Send behavior still opens the visitor's email draft; there is no new form backend.
Without JavaScript the contact trigger remains an ordinary mailto link; the draft form and
copy button are only shown after their handlers initialize. Send opens a mailto draft and
never claims a message was delivered. Copy email offers an alternative when no mail app is configured.

The config function and `data-section-dialog` / `data-section-trigger` behavior can be used by
other explicitly authored sections. This is build-time authoring configuration, not a Central
editor panel. It does not modify the sanitized landing-page importer or campaign behavior.
