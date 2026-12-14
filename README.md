# MEDHA — gameplay repair build

This package addresses the specific workflow defects reported in the Tug of War, Live Quiz and Question Bank screens.

## Key workflow repairs

- The Tug of War and Live Quiz sidebar entries no longer erase the active room code or joined players.
- Each dedicated game dashboard now has its own room-creation panel. The admin can create a room from the game screen, see the code and share the correct player links.
- Tug of War shows separate Team A and Team B joining codes/links. Live Quiz has one individual-player joining link.
- The Question Bank has quick selection controls; select any number of questions for Tug of War (the quick-select button selects the first five visible questions). Live Quiz uses the selected set, or all questions when none are selected.
- Questions saved in the bank are included in the question payload sent to the game server when a room is created.
- The player screen waits for the actual server-released question, lets the player select one of four options, and requires an explicit Submit answer action. It no longer substitutes the demo seed question when the server payload is missing.
- Question form saving normalizes text, answer indexes, coin rewards and clue prices. CSV parsing supports quoted commas, answer letters A-D or numeric answers 1-4, and optional clue/clue-price columns.
- The backend validates question text, exactly four non-empty options, correct-answer index, non-negative coin reward, and clue text/prices before creating a game room.

## Requirements

- Node.js 22 or later
- npm 10 or later
- Internet access for dependency installation

## Install and verify

```bash
chmod +x INSTALL-AND-VERIFY.sh
./INSTALL-AND-VERIFY.sh
```

The script installs dependencies, runs backend syntax and frontend JSX/gameplay-path checks, and runs the Vite production build. The checks are designed to fail fast if a required gameplay path is missing.

## Start locally

Terminal 1:

```bash
npm run server
```

Terminal 2:

```bash
npm run dev
```

Open the Vite URL printed in Terminal. Backend health check: `http://localhost:4000/api/health`.

## Admin

Preconfigured local development admin password: `medha123` in the included project-root `.env` file. The backend now loads this exact file even if you launch the server while your terminal is inside the `server` folder. Run commands from the `medha-update` project root: Terminal 1: `npm install` then `npm run server`; Terminal 2: `npm run dev`. Do not run `npm start` expecting the frontend; `npm start` starts only the backend API. No email or phone number is required; sign in using only this ADMIN_KEY password. The `.env.example` file is also provided as a template; no email or phone number is requested. The key and active room code are retained only in the current browser session, so the admin can reconnect to the active in-memory room after a page reload while the backend remains running. Change `ADMIN_KEY` before deployment. The included `.env` is for local development only and must not be used as a public production secret. This prototype still sends the admin key from the browser to the backend; do not treat it as production-grade authentication.

## Game behavior

- Tug of War has 1–5 players per team. Each player receives a private shuffled sequence containing every selected question exactly once. A correct answer awards one team point and moves the admin-only rope; a wrong answer awards no points and does not move it. The match completes after every player finishes. Ties use total team answer time.
- Live Quiz releases one shared question to all players. Players select and submit one answer. Correct answers receive 500 base points plus a speed bonus proportional to time remaining (up to the question time limit in seconds); wrong/late answers receive zero. The admin advances the round. The final leaderboard uses score then total answer time.
- Each question has three coin-priced clues. If MEDHA_AI_ENABLED=true and the AI provider credentials are configured, the backend asks the AI to generate progressively helpful clues without revealing the answer. If AI is unavailable, it falls back to generic study prompts. MEDHA AI chat uses the same provider configuration.

## Important limitations

This is still a development prototype, not a production-certified multiplayer platform. Browser-local coins/themes/streaks are not a secure shared wallet; clue purchase validation is not yet a fully server-authoritative atomic transaction; Tug of War question order is independently shuffled for every player; DynamoDB persistence, AI credentials, generated QR images, full rigged 3D rope characters, reconnection/load testing and OTP-based production authentication requires further implementation. Do not claim those items are production-ready.
