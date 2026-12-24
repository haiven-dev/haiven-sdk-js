// Generated from the published Haiven contract schemas. Do not edit by hand.
//
// The nullability of a presence discriminant is deliberate and is NOT derived
// from `required`.
/**
 * One item in steps. The setup steps in the order a developer does them.
 */
export type SetupManifestEnginesItemStepsItem = {
    /**
     * A stable step id: the engine id and a step slug joined by a dot.
     */
    id: string;
    /**
     * What the developer does in this step.
     */
    title: string;
    /**
     * Shell commands a person or agent can run for this step, with placeholders version, integration_id, environment, config_file and asset:<asset id>. Empty when the step happens in an editor or in Studio.
     */
    commands: string[];
    /**
     * The canonical config keys this step sets.
     */
    config_keys: string[];
    /**
     * How haiven setup check verifies the step, when it can.
     */
    check?: string;
    /**
     * The guidance ids shown when the step's check fails.
     */
    guidance?: string[];
    /**
     * The Studio anchor id where the step happens, when it happens in Studio.
     */
    studio?: string;
    /**
     * The docs path, relative to the Haiven deployment's docs origin, that explains the step.
     */
    docs: string;
};
/**
 * The install assets, recommended first.
 */
export type SetupManifestEnginesItemInstall = {
    /**
     * A release asset id: the release file name without its version and extension. Source assets end in -source.
     */
    recommended: string;
    /**
     * A release asset id: the release file name without its version and extension. Source assets end in -source.
     */
    advanced?: string;
};
/**
 * Where the game config Studio hands over lives in the project, and its format. It holds the canonical config keys, spelled as the manifest spells them.
 */
export type SetupManifestEnginesItemConfigFile = {
    /**
     * The file path, relative to the project root.
     */
    path: string;
    /**
     * json is one object with a member per key; ini is an Unreal config section with key="value" lines; godot-cfg is a Godot ConfigFile section with key="value" lines.
     */
    format: string;
    /**
     * The section that holds the keys, without brackets, for the ini and godot-cfg formats.
     */
    section?: string;
};
/**
 * One item in engines. The ordered setup steps for each engine.
 */
export type SetupManifestEnginesItem = {
    /**
     * The engine id.
     */
    id: string;
    /**
     * A display name.
     */
    title: string;
    /**
     * The SDK release target that resolves this engine's asset ids.
     */
    sdk_target: string;
    /**
     * The loopback redirect Studio registers for this engine by default, or null when the engine has no default.
     */
    default_redirect: unknown;
    /**
     * Where the game config Studio hands over lives in the project, and its format. It holds the canonical config keys, spelled as the manifest spells them.
     */
    config_file: SetupManifestEnginesItemConfigFile;
    /**
     * The install assets, recommended first.
     */
    install: SetupManifestEnginesItemInstall;
    /**
     * The setup steps in the order a developer does them.
     */
    steps: SetupManifestEnginesItemStepsItem[];
};
/**
 * One item in config_keys. The canonical game configuration keys. Engine-native config files spell them in their own style.
 */
export type SetupManifestConfigKeysItem = {
    /**
     * The canonical snake_case key.
     */
    key: string;
    /**
     * Whether every config must set it.
     */
    required: boolean;
    /**
     * What the key holds.
     */
    description: string;
};
/**
 * One item in environments. Every Haiven deployment preset a game can be configured for, including ones that are not available yet.
 */
export type SetupManifestEnvironmentsItem = {
    /**
     * The Haiven deployment preset name a game config uses.
     */
    id: string;
    /**
     * A display name.
     */
    title: string;
    /**
     * The Haiven deployment code for this preset: sbx, stg, or prd.
     */
    integration_environment: string;
    /**
     * Whether games can use this Haiven deployment now. An SDK refuses an unavailable one at construction with environment_not_available.
     */
    available: boolean;
    /**
     * The https origin serving the REST API, sign-in and exchange.
     */
    origin?: string;
    /**
     * The host serving the realtime socket.
     */
    host?: string;
    /**
     * The https origin of the docs for this Haiven deployment; guidance docs paths are appended to it.
     */
    docs_origin?: string;
    /**
     * Why the Haiven deployment is limited or unavailable.
     */
    note?: string;
};
/**
 * How an SDK derives each URL from an available Haiven deployment's origin and host.
 */
export type SetupManifestUrlTemplates = {
    /**
     * A URL template using the placeholders origin and host.
     */
    rest: string;
    /**
     * A URL template using the placeholders origin and host.
     */
    realtime: string;
    /**
     * A URL template using the placeholders origin and host.
     */
    sign_in: string;
    /**
     * A URL template using the placeholders origin and host.
     */
    exchange: string;
};
/**
 * The ordered setup a game developer follows per engine, and the Haiven deployment presets an SDK derives its URLs from, so the SDKs, the CLI, the docs and Studio show the same steps.
 */
export type SetupManifest = {
    /**
     * The guidance line this manifest belongs to.
     */
    guidance_version: unknown;
    /**
     * The Haiven deployment preset used when a config has no environment value.
     */
    default_environment: string;
    /**
     * How an SDK derives each URL from an available Haiven deployment's origin and host.
     */
    url_templates: SetupManifestUrlTemplates;
    /**
     * Every Haiven deployment preset a game can be configured for, including ones that are not available yet.
     */
    environments: SetupManifestEnvironmentsItem[];
    /**
     * The canonical game configuration keys. Engine-native config files spell them in their own style.
     */
    config_keys: SetupManifestConfigKeysItem[];
    /**
     * The ordered setup steps for each engine.
     */
    engines: SetupManifestEnginesItem[];
};
