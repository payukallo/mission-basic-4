# To Do List

**[Live Website](https://to-do-list-puce-sigma-78.vercel.app/)**

A lightweight and responsive task management web application
built with HTML, CSS, and vanilla JavaScript.

The application demonstrates fundamental frontend development,
DOM manipulation, browser-based persistence, input validation,
responsive design, and incremental software testing.

## Features

- Create and manage tasks.
- Assign Low, Medium, or High priority.
- Mark tasks as completed or restore them.
- Delete individual tasks.
- Confirm before deleting all tasks.
- Preserve tasks across page reloads using LocalStorage.
- Display individual task creation dates.
- Support responsive desktop and mobile layouts.
- Provide keyboard navigation and visible focus indicators.

## Technology Stack

| Technology   | Purpose                                |
| ------------ | -------------------------------------- |
| HTML         | Document structure and form controls   |
| CSS          | Responsive layout and visual styling   |
| JavaScript   | Application logic and DOM manipulation |
| LocalStorage | Persistent browser-based storage       |

No frameworks, backend services, external databases,
or runtime dependencies are required.

## Project Structure

    .
    ├── index.html
    ├── main.js
    ├── style.css
    ├── vercel.json
    ├── .gitignore
    └── README.md

## Application Architecture

The application consists of three logical layers:

1. Presentation: HTML and responsive CSS.
2. Application logic: JavaScript state management,
   validation, event handling, and DOM rendering.
3. Browser storage: LocalStorage persistence and
   stored data validation.

## Security and Data Integrity

- Safe DOM rendering using textContent.
- Whitespace-only input rejection.
- Maximum task length of 500 characters.
- Allowed priority validation.
- Unique task identifiers.
- Stored task structure validation.
- Duplicate identifier detection.
- Corrupted storage protection.
- Storage failure handling.
- Confirmation for bulk deletion.

## Running Locally

Clone the repository:

    git clone https://github.com/payukallo/mission-basic-4.git
    cd mission-basic-4

Start a local static server using Python 3:

    python3 -m http.server 8080 --bind 127.0.0.1

Open http://127.0.0.1:8080 in your browser.

No npm installation or compilation is required.

## Testing and Quality Assurance

The application was reviewed through incremental static,
functional, security, persistence, responsive, accessibility,
performance, and pre-deployment checks.

As of December 9, 2026:

| Verification                          | Result              |
| ------------------------------------- | ------------------- |
| Accumulated passed checks | 140 |
| Original baseline issues resolved     | 8/8                 |
| Security and persistence verification | 25/25               |
| Responsive verification               | Six viewport widths |
| Automated accessibility violations    | 0 after correction  |
| Final performance verification        | 10/10               |
| Pre-deployment audit | 5/5 |
| Repository preparation | 10/10 |
| Git release verification | 10/10 |
| Production source integrity | 3/3 |
| Production browser verification | 10/10 |

Responsive testing covered widths of 320, 390, 600, 768,
1024, and 1440 pixels.

Automated accessibility audits were performed at 390px
and 1440px using axe-core.

The accumulated count includes static checks, browser tests,
regression checks, and pre-deployment verification.
It does not represent 140 unique automated test cases.

Testing was conducted using Playwright, Chromium, axe-core,
and local verification scripts.

Historical verification scripts and reports are stored
outside this repository.

## Performance

Results from three local mobile benchmark measurements:

| Metric                    | Result                  |
| ------------------------- | ----------------------- |
| Median LCP                | 428 ms                  |
| Median FCP                | 428 ms                  |
| Maximum CLS               | 0                       |
| Median network transfer   | 15.98 KiB               |
| Application source size   | Approximately 15.10 KiB |
| Main application requests | 3                       |
| External network requests | 0                       |
| Runtime dependencies      | 0                       |

Benchmark conditions:

- Chromium browser.
- Mobile viewport: 390 x 844 pixels.
- Device pixel ratio: 2.
- CPU slowdown: 4x.
- Download speed: 1.6 Mbps.
- Upload speed: 750 Kbps.
- Network latency: 150 ms.
- Browser cache disabled.
- Local static HTTP server.

These are controlled local laboratory measurements,
not production field data.

## Deployment

The application is configured for static hosting on Vercel.

- Framework preset: Other.
- Build command: Not required.
- Install command: Not required.
- Output directory: Project root.
- Environment variables: Not required.

Production URL: https://to-do-list-puce-sigma-78.vercel.app/

The application has been deployed to Vercel and verified through public HTTPS access, production source integrity checks, and isolated browser smoke testing.

All three production application files matched the verified GitHub application release.

## Limitations

- Task data is stored in the current browser and origin.
- Cross-device synchronization is not implemented.
- Cross-tab synchronization is not implemented.
- Clearing browser storage removes saved task data.
- Automated accessibility testing does not establish
  complete WCAG conformance.

## Author

Tommy Payuk Allo

- GitHub: https://github.com/payukallo
- LinkedIn: https://www.linkedin.com/in/tommy-payuk-allo-8123b0172/
