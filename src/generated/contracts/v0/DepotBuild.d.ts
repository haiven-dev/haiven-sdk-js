// Generated from the published Haiven contract schemas. Do not edit by hand.
//
// The nullability of a presence discriminant is deliberate and is NOT derived
// from `required`.
/**
 * How the launcher starts the game.
 */
export type DepotBuildLaunch = {
    /**
     * Path of the file to start, relative to the install folder.
     */
    executable: string;
    /**
     * Arguments passed to the executable, in order, without a shell.
     */
    arguments: string[];
    /**
     * Folder the game starts in, relative to the install folder.
     */
    working_folder?: string;
};
/**
 * What Haiven signs when a depot of a game build passes its checks: the game, the depot, the manifest and how to start the game.
 */
export type DepotBuild = {
    /**
     * Shared contract schema name.
     */
    schema_name: unknown;
    /**
     * Shared contract schema version.
     */
    schema_version: unknown;
    /**
     * Game the build belongs to.
     */
    game_id: string;
    /**
     * Depot the manifest belongs to, such as windows.
     */
    depot: string;
    /**
     * SHA-256 digest of the bytes of the haiven.build.v0.DepotManifest protobuf message, as sha256: followed by lowercase hex.
     */
    manifest_id: string;
    /**
     * How the launcher starts the game.
     */
    launch: DepotBuildLaunch;
};
