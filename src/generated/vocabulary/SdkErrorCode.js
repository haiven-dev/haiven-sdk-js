// Generated from the published Haiven contract schemas — do not edit by hand.
//
// The values are the `x-extensible-enum` published for this vocabulary in the
// Haiven contract schemas.
//
// The set is open: an unrecognised value is one this binding predates, not an
// invalid one. Never reject on it.
export const SDK_ERROR_CODE = {
    ConfigMissingIntegrationId: "config_missing_integration_id",
    ConfigInvalidBaseUrl: "config_invalid_base_url",
    ConfigEnvironmentUnknown: "config_environment_unknown",
    EnvironmentNotAvailable: "environment_not_available",
    RedirectUriLocalhost: "redirect_uri_localhost",
    RedirectPortInUse: "redirect_port_in_use",
    LoginCancelled: "login_cancelled",
    LoginTimeout: "login_timeout",
    CallbackNotDelivered: "callback_not_delivered",
    StateMismatch: "state_mismatch",
    InvalidCredential: "invalid_credential",
    RealtimeOpenedBeforeConnect: "realtime_opened_before_connect",
    MainThreadRequired: "main_thread_required",
    TransportUnreachable: "transport_unreachable",
    /** The SDK cannot identify the game because its environment ID is missing or invalid. */
    ConfigInvalidEnvironmentId: "config_invalid_environment_id",
};
const REGISTERED = new Set(Object.values(SDK_ERROR_CODE));
/** Whether this binding was compiled knowing the value. Never a parse gate. */
export function isRecognisedSdkErrorCode(value) {
    return REGISTERED.has(value);
}
