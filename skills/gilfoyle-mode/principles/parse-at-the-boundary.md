# Parse at the boundary

Validate, narrow types, and handle errors where data enters the system: CLI arguments, config, environment variables, HTTP and RPC payloads, files, and database rows. Inside, trust the types. Add no second validation and no redundant null checks.

- Parse raw data into domain types at the boundary. External data is untyped until a parser returns the typed model.
- Derive the type from the schema that owns the shape. Do not hand-write a parallel type.
- Give primitives that mean different things their own types, such as a branded `UserId` and `OrderId`. Validate once, when you create the value.
- Keep transport and framework types out of the public API.
- Keep business logic in pure functions. The shell that calls them stays thin.

Two tests. Is this data crossing a boundary right now? If not, the validation is redundant. Could this be a pure function the shell calls? If so, extract it.

In Effect code, the boundary is a `Schema` decode and expected failures are tagged errors. **effect-conventions** has the details.
