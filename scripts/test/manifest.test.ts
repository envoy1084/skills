import { NodeServices } from "@effect/platform-node"
import { assert, describe, it } from "@effect/vitest"
import { Effect, FileSystem, Path } from "effect"

import { readCollections } from "../vendor/Manifest.ts"

const collection = (name: string, skills: ReadonlyArray<string>) => ({
  name,
  repo: "owner/repo",
  commit: "ea36ce9a157adb2d05bcf9b7aa757e5c4b259edc",
  path: "skills",
  skills,
  description: "From owner/repo: test skills."
})

const writeManifest = Effect.fnUntraced(function*(collections: ReadonlyArray<ReturnType<typeof collection>>) {
  const fs = yield* FileSystem.FileSystem
  const path = yield* Path.Path
  const dir = yield* fs.makeTempDirectoryScoped({ prefix: "manifest-" })
  const file = path.join(dir, "vendor.json")
  yield* fs.writeFileString(file, JSON.stringify({ collections }))
  return file
})

describe("readCollections", () => {
  it.effect("returns the collections of a valid manifest", () =>
    Effect.gen(function*() {
      const file = yield* writeManifest([collection("pstack", ["tdd", "why"])])

      const collections = yield* readCollections(file, ["gilfoyle-mode"])

      assert.deepStrictEqual(collections.map((c) => c.skills), [["tdd", "why"]])
    }).pipe(Effect.provide(NodeServices.layer)))

  it.effect("rejects a skill name used by an own skill and a vendored one", () =>
    Effect.gen(function*() {
      const file = yield* writeManifest([collection("pstack", ["tdd", "reflect"])])

      const error = yield* Effect.flip(readCollections(file, ["reflect"]))

      assert.strictEqual(error._tag, "SetupError")
      assert.include(error.message, "must be unique: reflect")
    }).pipe(Effect.provide(NodeServices.layer)))

  it.effect("rejects a commit that is not a full 40-character SHA", () =>
    Effect.gen(function*() {
      const file = yield* writeManifest([{ ...collection("pstack", ["tdd"]), commit: "main" }])

      const error = yield* Effect.flip(readCollections(file, []))

      assert.strictEqual(error._tag, "SetupError")
    }).pipe(Effect.provide(NodeServices.layer)))
})
