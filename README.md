# JavaScript SDK spike

The GitHub repository is [`haiven-sdk-js`](https://github.com/haiven-dev/haiven-sdk-js).

Sources under `src/` and `test/` are JavaScript. Each module has a sibling
`.d.ts` declaration file. Node runs the `.js` files directly.

## Install

Use Node.js 22.18 or later. From your project directory, install the published
SDK `0.1.0-preview.3` source archive, at its release tag, with npm.

```sh
npm install https://codeload.github.com/haiven-dev/haiven-sdk-js/tar.gz/refs/tags/v0.1.0-preview.3
```

For a local source checkout, clone the same release tag and install it from disk.

```sh
git clone --depth 1 --branch v0.1.0-preview.3 https://github.com/haiven-dev/haiven-sdk-js.git
npm install ./haiven-sdk-js
```

Import the SDK from `@haiven/sdk-ts` and commit your npm lockfile.

Each GitHub release of `haiven-sdk-js` carries the npm package as
`haiven-sdk-js-<version>-source.tgz`, with its digest in `SHA256SUMS` and a
`DOWNLOADS.md` that says which file to download. It holds what
`npm pack` would: `package.json`, `README.md`, `LICENSE` and the published
`src/` tree. Install a release by its asset URL.

```sh
npm install https://github.com/haiven-dev/haiven-sdk-js/releases/download/v<version>/haiven-sdk-js-<version>-source.tgz
```

<!-- generated:handcoding -->

## Hand-code Haiven features

**JavaScript / TypeScript:** [Set up and sign in](https://docs.haiven.gg/install/javascript) · [Chat](https://docs.haiven.gg/engines/javascript/chat) · [Message of the Day](https://docs.haiven.gg/engines/javascript/motd) · [Entitlements](https://docs.haiven.gg/engines/javascript/entitlements) · [Realtime and sessions](https://docs.haiven.gg/engines/javascript/realtime) · [Analytics and telemetry](https://docs.haiven.gg/engines/javascript/analytics) · [Account linking and credentials](https://docs.haiven.gg/engines/javascript/identity) · [Rewards](https://docs.haiven.gg/engines/javascript/rewards) · [Player access](https://docs.haiven.gg/engines/javascript/player-access) · [Browser quickstart](https://docs.haiven.gg/engines/javascript/browser) · [Node and desktop quickstart](https://docs.haiven.gg/engines/javascript/node) · [React Native quickstart](https://docs.haiven.gg/engines/javascript/react-native)

<!-- /generated:handcoding -->

## Quickstart

Install the package as shown under [Install](#install). This is a browser
page. The URLs are for https://haiven.gg. Ask the Haiven app owner for your public
integration id and a channel id, and register the redirect URL on the
integration exactly.

```js
import { HaivenChat, HaivenClient, browserHandoffHost } from "@haiven/sdk-ts";
import { ERROR_CODE, WS_ERROR_CODE } from "@haiven/sdk-ts/vocabulary";

let accessToken = null; // memory only; give the store a load() to keep it across reloads
const tokens = {
	read: () => accessToken,
	write: (token) => {
		accessToken = token;
	},
};
const chat = new HaivenChat({
	onOutgoingChanged: (message) => console.log("chat send:", message.state),
});
const connect = (url) => new WebSocket(url);
const vocabulary = [...Object.values(ERROR_CODE), ...Object.values(WS_ERROR_CODE)];
// The client's options, kept apart so each feature guide reuses them.
/** @type {import("@haiven/sdk-ts").HaivenClientOptions} */
const clientOptions = {
	baseUrl: "https://haiven.gg/v0",
	socketUrl: "wss://haiven.gg/v0/ws?integration_id=your-public-integration-id",
	fetch: (url, init) => fetch(url, init),
	connect,
	tokens,
	vocabulary,
	requestId: () => crypto.randomUUID(),
};
const client = new HaivenClient({
	...clientOptions,
	onEvent: (event) => chat.handle(event),
});

// Sign in: a same-tab redirect to Haiven's sign-in page, back to redirectUrl.
const redirectUrl = "https://your-game.example/haiven/callback";
const handoff = client.createHandoff({
	entryUrl: "https://haiven.gg/connect/game",
	integrationId: "your-public-integration-id",
	redirectUrl,
	host: browserHandoffHost(),
});

async function signIn() {
	if (location.href.startsWith(redirectUrl)) {
		const token = await handoff.complete(location.href);
		history.replaceState(null, "", "/"); // drop the one-use code, so a reload signs in again
		return token;
	}
	const saved = await handoff.resume(); // null when nothing valid is saved
	if (saved) return saved;
	await handoff.beginLogin(); // leaves the page; it loads again at redirectUrl
	return null;
}

if (await signIn()) {
	// One REST call.
	const tags = await client.rest.endpoints.getAppsTags();
	console.log(`${tags?.length ?? 0} public tags`);

	// One realtime message: queued until the session has authenticated.
	chat.attach(client.connect());
	chat.send("your-channel-id", "gg");
}
```

- `socketUrl` is opened exactly as written. This page is not on `haiven.gg`,
  so the URL includes `integration_id`. Without it Haiven does not look up
  the page's web origin and refuses the socket. A page served from the API
  host can omit the query. To use a deployment preset instead, remove both
  `baseUrl` and `socketUrl` and pass `environment` with `integrationId`.
  The client then adds the query. If the preset's REST root is not the one
  you want, set `apiBaseUrl`, not `baseUrl`.
- `browserHandoffHost` keeps the one-use verifier in `sessionStorage` and
  navigates the same tab, so the page must load again at `redirectUrl` to
  finish sign-in. The callback code works once, so the snippet replaces the
  callback URL after `complete`; point that at your game's page.
- The token store above keeps the token in memory only. Add a persistent
  `write` and a `load()` to keep players signed in across reloads.
- In TypeScript, the DOM `WebSocket` type does not match `SocketLike`. Cast it:
  `new WebSocket(url) as unknown as SocketLike`.
- There is no refresh token. After a WebSocket `auth.expired`, call
  `handoff.restartLogin("ws-expired")`. An authenticated REST `401` does that
  automatically.
- Revoking signs the player out of all games, not one game.

## The package

`package.json` points `exports` at `src/` and publishes that tree, except
`src/ws/live.js`, `src/rest/moderation-fixture.js`, `src/rest/handoff-fixture.js`
and their declarations. Those drivers spawn `go` and read a sibling checkout,
and no entry point reaches them. The tarball is the remaining sources, with
no build step:

| Entry point | Module |
| --- | --- |
| `@haiven/sdk-ts` | `src/client.js` |
| `@haiven/sdk-ts/contracts` | `src/contracts.js` (types only) |
| `@haiven/sdk-ts/vocabulary` | `src/vocabulary.js` |
| `@haiven/sdk-ts/testing` | `src/ws/fake-server.js` |

## The question

**What does binding the Haiven API from JavaScript, with TypeScript
declarations, actually cost, and which of those costs are the API's rather
than the language's?**

JavaScript goes first because it needs no engine toolchain. That isolates the
API surface from the target runtime: anything awkward here is awkward because of
the API, not because of Unity's IL2CPP stripping or Unreal's module system. It
is also the least hypothetical target: Haiven's own web, desktop and mobile
apps are real consumers, and the transport has already forked once between
them.

Three sub-questions, from `docs/findings.md`:

1. **(Q5) Is there anything a generator can consume**, or does a binding have to
   hand-write DTOs against 373 KB of Go?
2. **(Q6) Do the two published vocabularies survive codegen?** `wire/errorcode`
   and `wire/messagetype` are deliberately *open* string types so a client on an
   older contract can receive and forward a value minted after it shipped. Does
   that intent reach a consumer of the `.d.ts` files?
3. **(Q2, Q3) Does the in-band auth handshake bind cleanly**, and can
   `auth.expired` be answered on the live socket, or does a binding end up
   reconnecting when the server never asked it to?

## What this spike is and is not

It is a **reproduction harness**. Every claim in `docs/findings.md` that came
from here is produced by something in `test/` that can be re-run, and the
findings are meant to be changed by rerunning it rather than by editing the
conclusion.

The socket half runs **both ways**. `test/live.test.js` drives the scenarios
against a real server — the game service's websocket fixture, which is the real websocket
stack with only the identity provider, one user row and the pub/sub broker
stubbed — and `test/auth.test.js` drives the same scenarios against a model of
it (`src/ws/fake-server.js`) so they stay reachable without a Go toolchain.

The model is not an independent source of truth. Where the two disagree the
server is right and the model is a bug, and it was a bug: F9 records what a live
run corrected. Re-derive the model by running the live suite, not by adjusting
it until tests pass.

The live suite skips itself, loudly, when `HAIVEN_API_ROOT` names no API
checkout or `go` is absent. It covers both of the backend's expired-session
behaviours — the deployed one, which discards outbound frames, and an
unmerged change that parks and replays them — selecting by what
the fixture reports about itself.

The REST transport needs no model. Its 139 typed endpoint methods and 156
component types are generated from the public gaming OpenAPI description at the
pinned contracts commit. The older extractor remains only as the
reproduction harness for the historical missing-artifact finding.

## Running it

Node 22.18+ (24+ recommended). The modules are JavaScript, and each one has a
sibling `.d.ts`. Node runs the `.js` files directly, so there is no build step
and no runtime dependency. `npm run typecheck` checks the declarations.

```sh
node --test "test/**/*.test.js"
```

The client conformance suite the session runner reads ships in this repository,
under `conformance/`. The tests that measure the real backend need an API
checkout, named by `HAIVEN_API_ROOT`. Without one they skip, and say so. The
live socket suite also needs a Go toolchain, because it builds and runs the
fixture, and takes about 20s.

```sh
HAIVEN_API_ROOT=/path/to/api-checkout node --test "test/**/*.test.js"
```

Type checking uses the dev dependencies (`typescript` and `@types/node`):

```sh
npm install
npm run typecheck
```

`tsc` checks the declarations against each other. It does not read the `.js`
bodies, because a sibling `.d.ts` takes the place of its module. The tests are
what hold a module to its declaration.

### Game login handoff

`HaivenClient.createHandoff` creates a PKCE handoff coordinator over the same
`TokenStore` used by REST and WebSocket. A successful exchange writes the access
token and its absolute expiry before returning, so the next REST request and an
already-open socket's next authentication frame both read the new credential.

The target-independent state machine lives in `src/handoff/core.js`. Its host
boundary deliberately injects the parts JavaScript runtimes do not share:
secure random bytes, SHA-256, transient verifier storage, and URL launching.
The three supplied profiles are:

- `browserHandoffHost`: Web Crypto + `sessionStorage` + same-tab navigation;
- `nodeHandoffHost`: Node's global Web Crypto + an in-memory transaction store,
  with an optional launcher; and
- `reactNativeHandoffHost`: explicit crypto, `Linking.openURL`, and an
  AsyncStorage/SecureStore-shaped store, without importing React Native into the
  portable package.

The embedding app delivers its platform callback URL to `complete`. The
coordinator validates the configured callback target and one-use state before
posting the generated form exchange, rejects refresh credentials, and consumes
the verifier even when the exchange fails.

### Recovering an API description by hand

```sh
node scripts/extract-swagger.mjs                        # summarise
node scripts/extract-swagger.mjs '' /tmp/haiven.json    # and write it out
```

Reads the game service's generated swag `docs.go` under `HAIVEN_API_ROOT`; pass a path as the first
argument to point it elsewhere. This exists to **measure** the missing artifact,
not to become the supported way to get one — the supported fix is one flag on
the backend's `swag` task, which `docs/findings.md` spells out.

## Where this tree comes from

Everything here except `CONTRIBUTING.md`, `LICENSE`, `README.md`,
`package.json` and `tsconfig.json` is generated from the upstream TypeScript client and arrives by a promotion pull
request. Each one replaces the files the previous promotion wrote, and
`.haiven/promotion.json` records the source commit and every path it owns.
Fix a generated module upstream rather than here: a hand edit to one is
overwritten by the next promotion.

## License

Haiven's software is Apache-2.0. The source in this repository is licensed
under the Apache License, Version 2.0. The terms are in [`LICENSE`](LICENSE),
and `package.json` records the SPDX identifier `Apache-2.0`.
Contributions are accepted under that license, as
[CONTRIBUTING.md](CONTRIBUTING.md) says.

Source files do not carry per-file license headers. `LICENSE` covers every
file in the repository. `src/` and `test/` are compiled from the Haiven SDK
source, as [Where this tree comes from](#where-this-tree-comes-from) describes,
and that source has no headers, so a header added only here would be lost at
the next copy.

## Layout

```text
├── scripts/extract-swagger.mjs   Q5 — recover a description from swag's Go
├── src/handoff/                  PKCE coordinator + browser/Node/RN profiles
├── src/generated/                generated contract types and vocabularies
├── src/rest/client.js            hand-written host/session/error transport
├── src/rest/generated.js         generated component types + endpoint methods
├── src/wire/code.js              Q6 — the sealed and open bindings, side by side
├── src/ws/generated.js           generated frame types and event router
├── src/ws/protocol.js            the envelope, hand-written from Go
├── src/ws/fake-server.js         the server model, corrected by the live run
├── src/ws/live.js                the live fixture driver and a real-socket client
├── src/ws/session.js             Q2/Q3 — the client state machine
├── test/                         the findings, as assertions
├── conformance/                  the client corpus test/client-conformance.test.js runs
└── fixtures/docs-excerpt.go.txt  hermetic input for the extractor
```

Every `.js` module under `src/` and `test/` has a sibling `.d.ts`.

`src/ws/session.js` marks with `FORCED` every decision the protocol made for the
binding rather than left to it. Those comments are the finding; the code around
them is just what it took to get there.

<!-- features:start (generated by codegen/features.py; do not edit) -->

### Feature coverage

| Family | JavaScript | Browser | Node | React Native |
|---|:---:|:---:|:---:|:---:|
| Envelope | ~ | ~ | ~ | ~ |
| Session lifecycle | ~ | ~ | ~ | ~ |
| Request recovery | ✅ | ↑ | ✅ | ↑ |
| Open vocabularies | ~ | ~ | ~ | ~ |
| REST | ○ | ○ | ○ | ○ |
| Game login handoff | ~ | ~ | ~ | ~ |
| P2P sessions | ○ | ○ | ○ | ○ |
| Credential lifecycle | ✅ | ↑ | ✅ | ↑ |
| GUIDE | ✅ | ↑ | ✅ | ↑ |
| Chat | ○ | ○ | ○ | ○ |
| API surface | ✅ | ✅ | ✅ | ✅ |
| Product | ~ | ~ | ~ | ~ |
| Developer experience | ~ | ~ | ~ | ~ |

✅ shipped · `↑` inherited from the language SDK this target ships, proven only in that SDK's runner and not inside the engine · `~` partial · `—` absent · `○` not yet proven by any scenario · `⊘` not applicable. A family cell is ✅ only when every counted row is ✅, and `↑` when every counted row is ✅ or `↑`; `MAY` requirements and rows marked optional are not counted. Every row: the full Haiven SDK feature matrix.

<!-- features:end -->
