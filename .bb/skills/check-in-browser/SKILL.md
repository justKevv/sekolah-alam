---
name: check-in-browser
description: Open this project in a real browser, exercise the requested page or flow, check desktop animation behavior and console/layout issues, and show screenshots.
---

# Check this app in a browser

Use this skill when asked to check the app in a browser or verify its animations. Honor any values the user gives in the current request over the defaults below. Do not commit, push, or deploy unless explicitly asked.

## Defaults for this project

- App URL: `http://localhost:3000`
- Dev server command (from `package.json`): `pnpm dev` (`vite dev --port 3000`)
- Sign-in required: no
- Screen size: desktop, 1440px wide (use a 900px viewport height unless the user specifies otherwise)
- Browser machine: `host_wuxbk3jh5b` (MacBook Pro; verify it is connected before use)
- Default animation flow: index page `/` and about page `/about`; scroll through and inspect their animations.

At the start, briefly tell the user what you will do. Ask one at a time for any missing or changed choices: App URL, flow, screen sizes, and whether sign-in is required. Skip values already supplied in the request. Suggest the defaults above. Summarize the agreed plan in three bullets and wait for confirmation before browser setup. If they have already confirmed the plan, continue without asking again.

## Workflow

### 1. Prepare browser access

Read `bb guide browser` and `bb browser-automation --help` (and command-specific help as needed). Run `bb plugin list`; install Browser Automation with `bb plugin install browser-automation --yes` if missing, enable it with `bb plugin enable browser-automation` if disabled, and enable Agent Annotations with `bb plugin enable agent-annotations` if disabled. Check `bb status --json` and `bb machine list`, then verify both plugins are running and the chosen machine is connected.

If a browser setup step fails, stop and report the exact failure rather than bypassing security checks or changing unrelated system configuration.

### 2. Start and open the app

If the URL needs a dev server, check whether it is already running. Otherwise start the documented command in a BB terminal in this environment and retain its terminal ID. Check the app URL responds before opening a browser. If localhost is served on a different machine than the browser, use a URL reachable from the browser machine.

For a flow that does not need sign-in, open headless Chrome on the connected machine:

```sh
bb browser-automation open --backend local --headless --machine <host-id> --json
```

Keep the returned session ID and emit its `previewDirective` once if present. Use `bb browser-automation run` with a named page (for example, `main`) to navigate and take an initial snapshot. Use the DevBrowser script API (`const page = await browser.getPage("main");`) and follow `bb guide browser` / the installed dev-browser help for script syntax. Set the requested viewport explicitly (default 1440×900) before evaluating layout.

For a signed-in flow, use the desktop Browser instead: list instances with `bb browser instances --host <desktop-host-id> --json`, select a connected instance, and open with `--backend desktop --machine <desktop-host-id> --desktop <instance-id> --json`. If the intended instance is ambiguous, ask the user. Verify the expected account after navigation. If signed out, run `bb browser import-sources` with the exact host/instance/generation, ask which source/profile to use, then `bb browser import-cookies` using those exact values. Never read or print cookie values. Stop and explain the next action if the source browser must be quit, an OS prompt needs user input, or login is still required. Cookie import is desktop-only and does not populate headless sessions.

**Check:** The intended app and route are visible, at the expected account when sign-in is needed, and at the selected viewport. If a wait times out, retry it, up to three total attempts; then stop and report the timeout.

### 3. Exercise the flow and check animation performance

Take a fresh snapshot before acting. Exercise the requested flow with element references from the latest snapshot and verify visible results after each navigation or meaningful interaction. For animation checks, inspect the relevant source/components when useful to identify what should animate; then scroll through the route in the browser so scroll-driven behavior actually runs. Capture initial and representative scrolled states.

Check console errors and warnings, failed requests, and layout at every requested viewport. For animation performance, gather bounded, reproducible browser-side observations while the animation is active (for example, requestAnimationFrame interval samples during a controlled scroll, long tasks if supported, and obvious dropped/stalled frames). Report method, viewport, and limitations. A screenshot or a clean console is not an animation performance test; do not claim a measured FPS or pass unless it was actually measured. Headless timing is directional and can vary with machine load; distinguish observed behavior from an objective performance guarantee. Explain console errors that are benign or unrelated rather than silently ignoring them.

Take screenshots using `bb browser-automation screenshot <session-id> --page <name> --json` and inspect the returned images. If the browser is on another host, retrieve them with `bb file read`. Show the relevant screenshots in the thread as images. If a check fails, stop, report what failed, and only fix issues within the user's requested change; then repeat the affected flow and checks.

**Check:** The requested flow was actually exercised, animation behavior and its performance observations are reported accurately, all requested layouts were checked, console findings are explained, and screenshots were inspected and shown.

### 4. Leave the app ready for feedback

Close the automation session with `bb browser-automation close <session-id>` and leave the preview server running. Check that the URL still responds. On a connected desktop instance, open a BB Browser tab with the selected host, instance, generation, current thread, URL, and `--reveal`, following `bb guide browser`. If no desktop instance is connected, say that element annotations require the desktop app and give the user the app URL. Tell them to choose **Annotate elements**, click an element, write the change, and choose **Add to prompt**. When they send an annotation, use its element context to make the requested change and verify it in a new browser session.

**Check:** The automation session is closed, the preview route responds, and the feedback tab is open when desktop Browser is available.

## Report

Summarize the routes and interactions actually exercised, performance measurement method/results and limitations, viewport(s), console findings, and screenshots. Include app URL, dev-server terminal ID (if started), browser machine, automation-session state, and anything not verified. Offer to save or update this skill only if it does not already exist; this skill itself does not authorize extra changes.
