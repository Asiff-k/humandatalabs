# Home page dome gallery

- Replace the home page POV marquee with the requested dome section, keeping the old marquee available but unused.
- Import the portfolio component and its license unchanged. The download has been verified: 1007 lines and the required idle-drift comment.
- Add the original 13-item reference manifest exactly, with setting/source/cleared fields and SVG fallbacks for missing uploads. Show the original POV DATA section copy and automatic reference-imagery pill and caption until every item is cleared.
- Reproduce the updated desktop loading, half-screen sticky hold, root-mounted trailing cursor and toggle. Use an accessible image grid and dialog by default on phones and reduced-motion devices.
- Verify desktop dragging, opening and closing, mobile grid and dome switching, missing-image fallbacks, page errors and route tests.

## Technical details

- Install `@use-gesture/react@10.3.1`; lazy-load the unchanged vendor file only after mount.
- Keep all wrapper styles in the existing theme. Add the requested scroll lock.
- Use the latest requested `DomeGallery.tsx` filename and exact dome props. The original reference manifest is a deliberate labeled exception to workplace-only imagery until real footage replaces it. No images are uploaded yet, so initially all tiles will be placeholders.
- Preserve the vendor component byte-for-byte, including its existing internal styling and motion logic.