# Model the domain

Encode the domain in a data structure instead of scattering it across conditionals. The right structure makes invalid states unrepresentable and deletes branches.

Use a state machine instead of scattered booleans or phase checks, a typed model instead of loose parameters, a map, registry, or tagged union instead of branches spread across files, a reducer instead of ad hoc mutations, and an index, queue, or normalized collection where the access pattern calls for one.

Do not force it. Keep boring code when the shape is clear, local, and unlikely to grow. Distrust an abstraction that adds indirection without removing branches or invalid states.

The sign you skipped this: a feature that adds one more branch to an if/else chain, or a second boolean that must stay in sync with the first.
