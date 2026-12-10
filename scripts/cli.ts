import { Command } from "effect/cli"

import { circular } from "./commands/circular.ts"
import { clean } from "./commands/clean.ts"
import { lint } from "./commands/lint.ts"
import { reportCommand } from "./commands/report.ts"
import { syncCommand } from "./commands/sync.ts"

/** `node scripts/bin.ts <command>`: the repository's tooling, run from the repository root. */
export const cli = Command.make("scripts").pipe(
  Command.withDescription("Repository tooling for envoy1084/skills, run from the repository root"),
  Command.withSubcommands([circular, clean, lint, reportCommand, syncCommand])
)
