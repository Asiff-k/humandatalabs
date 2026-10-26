# Home page dome gallery

- Replace the home page POV marquee with the requested dome section, keeping the old marquee available but unused.
- Import the portfolio component and its license unchanged. The download has been verified: 1007 lines and the required idle-drift comment.
- Add the supplied 13-item manifest, SVG fallbacks for missing uploads, and automatic reference-imagery labeling until all items are cleared.
- Reproduce the requested desktop loading, dragging cursor and toggle. Use an accessible image grid and dialog by default on phones and reduced-motion devices.
- Verify desktop dragging, opening and closing, mobile grid and dome switching, missing-image fallbacks, page errors and route tests.

## Technical details

- Install `@use-gesture/react@10.3.1`; lazy-load the unchanged vendor file only after mount.
- Keep all wrapper styles in the existing theme. Add the requested scroll lock.
- Treat this request as an explicit exception to the earlier no-3D and workplace-only imagery rules for this reference gallery only. No images are uploaded yet, so initially all tiles will be placeholders.
- Preserve the vendor component byte-for-byte, including its existing internal styling and motion logic.