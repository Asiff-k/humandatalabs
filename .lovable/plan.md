# Home page dome gallery

- Replace the home page POV marquee with the requested dome section, keeping the old marquee available but unused.
- Import the portfolio component and its license unchanged. The download has been verified: 1007 lines and the required idle-drift comment.
- Add the updated 13-workplace-task manifest and individually illustrated SVG placeholders with placeholder flags.
- Reproduce the updated desktop loading, half-screen sticky hold, root-mounted trailing cursor and toggle. Use an accessible image grid with task names, categories and dialog by default on phones and reduced-motion devices.
- Verify desktop dragging, opening and closing, mobile grid and dome switching, missing-image fallbacks, page errors and route tests.

## Technical details

- Install `@use-gesture/react@10.3.1`; lazy-load the unchanged vendor file only after mount.
- Keep all wrapper styles in the existing theme. Add the requested scroll lock.
- Use the latest requested `DomeGallery.tsx` filename, exact props and workplace-only imagery. No images are uploaded yet, so initially all tiles will be placeholders.
- Preserve the vendor component byte-for-byte, including its existing internal styling and motion logic.