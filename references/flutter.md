# Flutter Stack Notes

Read **only** when working on a Flutter / Dart project.

- **Reuse local widgets & theme:** Check existing widgets, `ThemeData` / color scheme, and text styles before creating custom components or hardcoding colors/spacing.
- **Keep state / MVVM separated:** Put business logic, API calls, and state transitions in controllers/viewmodels/services—keep widgets focused on layout and user events.
- **Avoid unnecessary rebuilds:** Scope state listeners/builders narrowly (`const` constructors where possible, localized `ValueListenableBuilder` / `Selector` / consumer slices instead of rebuilding whole screens).
- **Respect platform & null safety:** Keep boundary parsing typed and guarded; handle async loading/error/empty states without swallowing exceptions.
- **Targeted verification:** Run `flutter analyze` and relevant `flutter test <path>` checks; fix failures before reporting done.
