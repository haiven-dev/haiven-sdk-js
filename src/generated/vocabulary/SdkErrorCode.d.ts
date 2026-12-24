// Generated from the published Haiven contract schemas — do not edit by hand.
//
// The values are the `x-extensible-enum` published for this vocabulary in the
// Haiven contract schemas.
//
// The set is open: an unrecognised value is one this binding predates, not an
// invalid one. Never reject on it.
export type SdkErrorCode = "config_missing_integration_id" | "config_invalid_base_url" | "config_environment_unknown" | "environment_not_available" | "redirect_uri_localhost" | "redirect_port_in_use" | "login_cancelled" | "login_timeout" | "callback_not_delivered" | "state_mismatch" | "invalid_credential" | "realtime_opened_before_connect" | "main_thread_required" | "transport_unreachable" | "config_invalid_environment_id" | (string & {});
export declare const SDK_ERROR_CODE: {
    readonly ConfigMissingIntegrationId: "config_missing_integration_id";
    readonly ConfigInvalidBaseUrl: "config_invalid_base_url";
    readonly ConfigEnvironmentUnknown: "config_environment_unknown";
    readonly EnvironmentNotAvailable: "environment_not_available";
    readonly RedirectUriLocalhost: "redirect_uri_localhost";
    readonly RedirectPortInUse: "redirect_port_in_use";
    readonly LoginCancelled: "login_cancelled";
    readonly LoginTimeout: "login_timeout";
    readonly CallbackNotDelivered: "callback_not_delivered";
    readonly StateMismatch: "state_mismatch";
    readonly InvalidCredential: "invalid_credential";
    readonly RealtimeOpenedBeforeConnect: "realtime_opened_before_connect";
    readonly MainThreadRequired: "main_thread_required";
    readonly TransportUnreachable: "transport_unreachable";
    /** The SDK cannot identify the game because its environment ID is missing or invalid. */
    readonly ConfigInvalidEnvironmentId: "config_invalid_environment_id";
};
/** Whether this binding was compiled knowing the value. Never a parse gate. */
export declare function isRecognisedSdkErrorCode(value: string): boolean;
