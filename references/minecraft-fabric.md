# Minecraft Fabric Stack Notes

Read **only** when working on a Minecraft Fabric project.

- **Check mixin config before guessing paths:** Inspect `fabric.mod.json` and the referenced `*.mixins.json` first—never guess mixin package/file names.
- **Verify assets & registries:** Confirm exact resource paths (`assets/<modid>/...`), sound/event keys, and registry IDs before referencing or adding entries.
- **Keep scope tight:** Do not touch rendering, shaders, animations, or UI layout when the task only asks for logic, audio, data, or config changes.
- **Check environment separation:** Keep client-only code (`net.minecraft.client.*`, screens, keybinds, client sounds) strictly in client sources/entrypoints so dedicated servers stay safe.
- **Targeted build gate:** Run the project's Gradle build/check command (e.g., `./gradlew build` or targeted compile task) before reporting done. Only copy the single latest main artifact if deployment was requested (exclude `-sources`, `-dev`, `-javadoc`).
