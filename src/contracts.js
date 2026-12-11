// The client contract types this build was compiled against, as one import for
// hosts. They are emitted from the Haiven API contract schemas by
// codegen/emit_contracts.py; this module only re-exports them so a host depends
// on the package, not on the codegen tree's layout.
//
// Each contract major is a namespace (`V0.ChatMessage`). `export type *` does
// not re-export a namespace, so a game that moved one major would not see it.
export * from "./generated/contracts/index.js";
