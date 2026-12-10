# Redesign from first principles

When a new requirement fights the current design, do not bolt it on. Ask what you would build if the requirement had been there from the start, and build that.

- Read every affected file first.
- Limit the redesign to the code the requirement reaches. List what you would change outside it, and leave that code alone.
- Carry the change through every reference: types, docs, examples, and tests.
- Think through the whole redesign, then deliver it in small steps that each pass their checks.
