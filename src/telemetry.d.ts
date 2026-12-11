import type { TelemetryAnnotation } from "./rest/generated.js";
/**
 * The telemetry consent mode. The host application sets it after applying its
 * own notice, consent, age-gating, region and platform rules; the SDK never
 * infers it.
 *
 * - `disabled`: nothing is queued or sent. The default.
 * - `essential`: only minimal operational events that need no consent prompt,
 *   with no player or session identifier. A diagnostic report is never
 *   essential, so {@link TelemetryReporter} sends nothing in this mode.
 * - `extended`: set only after the player opts in. One opt-in covers product
 *   analytics and diagnostic reports, so a game shows one prompt, not two.
 *
 * @experimental Part of {@link TelemetryReporter}; see its note.
 */
export type TelemetryConsent = "disabled" | "essential" | "extended";
export type TelemetryPlatform = "unity" | "unreal" | "godot" | "web" | "node" | "react-native" | "roblox";
export type TelemetryEnvironment = "development" | "staging" | "production";
export type TelemetryRuntime = {
    integrationId: string;
    sdk: {
        name: string;
        version: string;
    };
    platform: TelemetryPlatform;
    environment: TelemetryEnvironment;
};
export type TelemetryErrorDetails = {
    /** Stable operation name such as `chat.send`; never a URL or request body. */
    operation: string;
    /** Optional stable error code. An Error's string `code` is used when omitted. */
    code?: string;
    /**
     * Explicit message override. Supplying it opts this report into transmitting
     * message text even when the reporter's `includeErrorMessages` is false.
     */
    message?: string;
    annotations?: readonly TelemetryAnnotation[];
};
export type TelemetryDiagnostic = {
    kind: "invalid-input" | "report-failed";
    error: unknown;
};
/** @experimental Options for {@link TelemetryReporter}; see its note. */
export type TelemetryReporterOptions = {
    rest: TelemetryTransport;
    runtime: TelemetryRuntime;
    /**
     * The consent mode the host has recorded for this player. Defaults to
     * `disabled`. Reports are sent only under `extended`, which the host sets
     * only after the player opts in. Change it later with
     * {@link TelemetryReporter.setConsent}.
     */
    consent?: TelemetryConsent;
    /** A caller-generated UUID grouping this process or gameplay session. */
    sessionId: string;
    /** A fresh UUID for each report. Injected for portable and deterministic hosts. */
    eventId: () => string;
    now?: () => Date;
    /** Exception messages are omitted by default because they often contain data. */
    includeErrorMessages?: boolean;
    /** Local-only observation. Exceptions from this callback are ignored. */
    onDiagnostic?: (diagnostic: TelemetryDiagnostic) => void;
};
export type TelemetryTransport = {
    request(path: string, init: {
        method?: string;
        body?: unknown;
    }): Promise<unknown>;
};
/**
 * Privacy-bounded SDK error reporting.
 *
 * @experimental Not covered by the SDK's compatibility promise yet. The consent
 * gating below is settled, but the error-report route and its report shape still
 * await their own decision and approvals, so they may change or be removed. Do
 * not set `extended` in a shipped game yet.
 *
 * An error report is a diagnostic report, so it is sent only while the consent
 * mode is `extended`, which the host sets after the player opts in. Under the
 * default `disabled` mode, and under `essential`, `report` sends nothing and
 * returns false. A report carries no log lines and is held to a proposed cap of
 * 1 MiB in total.
 *
 * `report` absorbs every reporting failure and returns false. `capture` starts a
 * report and immediately rethrows the exact original value, so telemetry can
 * neither replace the application failure nor make it wait on the network.
 */
export declare class TelemetryReporter {
    private readonly options;
    private consentMode;
    constructor(options: TelemetryReporterOptions);
    /** The consent mode currently in force. */
    get consent(): TelemetryConsent;
    /**
     * Records a new consent mode from the host, effective for the next report.
     * Withdrawing consent stops reporting at once. An unrecognised value is
     * treated as `disabled`.
     */
    setConsent(consent: TelemetryConsent): void;
    report(error: unknown, details: TelemetryErrorDetails): Promise<boolean>;
    capture<T>(operation: string, work: () => T | Promise<T>, details?: Omit<TelemetryErrorDetails, "operation">): Promise<T>;
    private toRequest;
    private diagnostic;
}
