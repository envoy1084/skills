# Encode lessons in structure

When you catch yourself writing the same instruction a second time, or the user corrects the same mistake again, encode the rule instead of writing more text. In order of preference: a design where the mistake cannot happen, a type, a lint whose error names the fix, a runtime check, a test, or a script.

If the fix is structural, use only the structural fix. Delete the instruction it replaces. The instruction was the symptom.

If the lesson needs judgment and cannot be encoded, make the instruction more prominent and add an example of the mistake.

**correct** runs this across a whole repository.
