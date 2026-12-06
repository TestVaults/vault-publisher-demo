var OSP_OVERLAY_CSS="\n:host { all: initial; }\n\n/* The page's zoom while it is not 100%: a click goes back. */\n.osp-overlay .co-zoom {\n  all: unset; position: fixed; left: 12px; bottom: 12px; z-index: 5; box-sizing: border-box; height: 26px; padding: 0 10px;\n  border-radius: 13px; background: var(--co-bg); color: var(--co-fg); box-shadow: var(--co-shadow); font: 600 12px/26px system-ui, -apple-system, sans-serif;\n  font-variant-numeric: tabular-nums; cursor: pointer;\n}\n.osp-overlay .co-zoom[hidden] { display: none; }\n.osp-overlay .co-zoom:focus-visible { outline: 2px solid var(--co-pin); outline-offset: 2px; }\n.osp-overlay {\n  /* Correction ink. White on it is 4.57:1, so the numerals inside a pin\n     clear AA on the one surface that is never the reviewer's to restyle. */\n  --co-pin: #d4421e;\n  --co-pin-soft: rgba(212, 66, 30, 0.1);\n  --co-ink: #b3351a;\n  --co-done: #6b7076;\n  --co-bg: #ffffff;\n  --co-bg-2: #f2f3f5;\n  --co-fg: #15181c;\n  --co-fg-2: #596069;\n  --co-fg-3: #6e757d;\n  --co-line: #e1e4e8;\n  --co-danger: #8e1d10;\n\n  /* The three priorities, each its own hue.\n     Deliberately none of them the pin's vermilion: that one already means\n     \"open, not yet dealt with\", and a priority wearing it would make a\n     high-priority comment and an unresolved one the same colour. So high is\n     a crimson rather than an orange-red, which is far enough from the number\n     badge beside it in a panel row to be told apart at a glance. Each pill\n     still carries its arrow as well, because a reader who cannot separate\n     the hues has to be able to read the level anyway. */\n  --co-pri-high-fg: #a3123f;\n  --co-pri-high-bg: #fdeaf0;\n  --co-pri-high-line: #f3bdd0;\n  --co-pri-medium-fg: #7a4e00;\n  --co-pri-medium-bg: #fdf2dc;\n  --co-pri-medium-line: #efd9a4;\n  --co-pri-low-fg: #1f5b7a;\n  --co-pri-low-bg: #e6f2f8;\n  --co-pri-low-line: #bbd9e9;\n\n  /* The outline over the block the cursor is on. Quieter than the mark: it\n     follows the pointer, and anything at full strength that moves with the\n     pointer is a flicker rather than a hint. */\n  --co-aim-line: rgba(212, 66, 30, 0.5);\n\n  --co-r-1: 6px;\n  --co-r-2: 8px;\n  --co-r-3: 12px;\n\n  --co-shadow:\n    0 1px 2px rgba(16, 18, 22, 0.06),\n    0 8px 24px -6px rgba(16, 18, 22, 0.18);\n  --co-shadow-pin:\n    drop-shadow(0 1px 1px rgba(0, 0, 0, 0.18))\n    drop-shadow(0 3px 6px rgba(0, 0, 0, 0.16));\n\n  /* Exponential ease-out: everything starts at speed and settles, which is\n     what makes a 180ms transition read as instant rather than as animation. */\n  --co-ease: cubic-bezier(0.22, 1, 0.36, 1);\n\n  font: 13px/20px Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif;\n  color: var(--co-fg);\n}\n\n.osp-overlay[data-theme=\"dark\"] {\n  --co-pin-soft: rgba(212, 66, 30, 0.18);\n  --co-ink: #f2603a;\n  --co-done: #7d858e;\n  --co-bg: #16181c;\n  --co-bg-2: #1e2126;\n  --co-fg: #e6e9ed;\n  --co-fg-2: #9ba3ac;\n  --co-fg-3: #7d858e;\n  --co-line: #2e333a;\n  --co-aim-line: rgba(242, 96, 58, 0.55);\n  /* The same three hues lightened for ink on a dark ground, over a wash of\n     themselves rather than a solid: a saturated chip at this size glows on\n     a dark panel, where the light theme's does not. */\n  --co-pri-high-fg: #ff9ab8;\n  --co-pri-high-bg: rgba(224, 37, 94, 0.16);\n  --co-pri-high-line: rgba(224, 37, 94, 0.42);\n  --co-pri-medium-fg: #f2c468;\n  --co-pri-medium-bg: rgba(201, 146, 24, 0.16);\n  --co-pri-medium-line: rgba(201, 146, 24, 0.42);\n  --co-pri-low-fg: #8cc8e8;\n  --co-pri-low-bg: rgba(56, 150, 200, 0.18);\n  --co-pri-low-line: rgba(56, 150, 200, 0.45);\n  --co-shadow:\n    0 1px 2px rgba(0, 0, 0, 0.5),\n    0 12px 32px -8px rgba(0, 0, 0, 0.6);\n}\n\n.osp-overlay * { box-sizing: border-box; margin: 0; padding: 0; }\n.osp-overlay [hidden] { display: none !important; }\n.osp-overlay button { font: inherit; cursor: pointer; }\n.osp-overlay svg { flex: none; display: block; }\n\n/* Numbers that sit in a fixed box have to be one width, or a pin reading 1\n   and a pin reading 11 are optically off-centre from each other. */\n.osp-overlay .co-num,\n.osp-overlay .co-time,\n.osp-overlay .co-pin span,\n.osp-overlay .co-pop-pos,\n.osp-overlay .co-filter b { font-variant-numeric: tabular-nums; }\n\n/* --- the surfaces the browser draws ---------------------------------- */\n\n/*\n * Selection, caret, focus ring and scrollbar all ship with defaults that\n * belong to no design system, and inside a shadow root they are ours to\n * set. Leaving them is the difference between a thing that was built and a\n * thing that was assembled.\n */\n.osp-overlay ::selection { background: var(--co-pin-soft); color: var(--co-fg); }\n.osp-overlay textarea,\n.osp-overlay input { caret-color: var(--co-pin); }\n\n.osp-overlay :focus-visible {\n  outline: 2px solid var(--co-pin);\n  outline-offset: 2px;\n}\n.osp-overlay textarea:focus-visible,\n.osp-overlay .co-field:focus-visible { outline: none; }\n\n.osp-overlay .co-list,\n.osp-overlay .co-pop {\n  scrollbar-width: thin;\n  scrollbar-color: var(--co-line) transparent;\n}\n.osp-overlay .co-list::-webkit-scrollbar,\n.osp-overlay .co-pop::-webkit-scrollbar { width: 10px; }\n.osp-overlay .co-list::-webkit-scrollbar-track,\n.osp-overlay .co-pop::-webkit-scrollbar-track { background: transparent; }\n.osp-overlay .co-list::-webkit-scrollbar-thumb,\n.osp-overlay .co-pop::-webkit-scrollbar-thumb {\n  background: var(--co-line);\n  border: 3px solid transparent;\n  background-clip: content-box;\n  border-radius: 999px;\n}\n.osp-overlay .co-list::-webkit-scrollbar-thumb:hover,\n.osp-overlay .co-pop::-webkit-scrollbar-thumb:hover { background: var(--co-fg-3); background-clip: content-box; }\n\n/* --- the notch -------------------------------------------------------- */\n\n.osp-overlay .co-notch {\n  position: fixed;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 4px;\n  pointer-events: auto;\n  background: var(--co-bg);\n  border: 1px solid var(--co-line);\n  border-radius: 24px;\n  box-shadow: var(--co-shadow);\n  z-index: 1;\n  /* Picked up by the bar itself; its buttons keep their own cursor. */\n  cursor: grab;\n  touch-action: none;\n  user-select: none;\n}\n\n/* The six docks, each a fixed inset from the window's edges. A centred dock\n   stays in the middle of the window whether the panel is open or not; a\n   reader who wants it elsewhere drags it. */\n.osp-overlay .co-notch[data-dock^=\"bottom\"] { bottom: 24px; }\n.osp-overlay .co-notch[data-dock^=\"top\"] { top: 24px; }\n.osp-overlay .co-notch[data-dock$=\"-left\"] { left: 24px; }\n.osp-overlay .co-notch[data-dock$=\"-right\"] { right: 24px; }\n.osp-overlay .co-notch[data-dock=\"top\"],\n.osp-overlay .co-notch[data-dock=\"bottom\"] {\n  left: 50%;\n  transform: translateX(-50%);\n}\n.osp-overlay .co-notch[data-dragging] { cursor: grabbing; }\n.osp-overlay .co-notch[data-snapping] {\n  transition: left 0.2s var(--co-ease), top 0.2s var(--co-ease);\n}\n.osp-overlay .co-notch button { cursor: pointer; }\n\n.osp-overlay .co-notch-btn {\n  width: 32px;\n  height: 32px;\n  border: 0;\n  border-radius: 50%;\n  background: transparent;\n  color: var(--co-fg-2);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background 0.15s, color 0.15s;\n}\n.osp-overlay .co-notch-btn:hover { background: var(--co-bg-2); color: var(--co-fg); }\n.osp-overlay .co-notch-btn[data-open] { background: var(--co-bg-2); color: var(--co-fg); }\n\n.osp-overlay .co-notch-div { width: 1px; height: 20px; background: var(--co-line); }\n\n/* The three modes, as one control with a chip that slides between them --\n   which is what makes them read as a choice of one rather than three\n   independent toggles. */\n.osp-overlay .co-modes {\n  position: relative;\n  display: flex;\n  padding: 2px;\n  border: 1px solid var(--co-line);\n  border-radius: 16px;\n  background: var(--co-bg-2);\n}\n.osp-overlay .co-mode-slider {\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: calc(33.333% - 2px);\n  height: calc(100% - 4px);\n  background: var(--co-pin);\n  border-radius: 14px;\n  transition: transform 0.22s var(--co-ease);\n  pointer-events: none;\n}\n.osp-overlay .co-mode-slider[data-at=\"1\"] { transform: translateX(100%); }\n.osp-overlay .co-mode-slider[data-at=\"2\"] { transform: translateX(200%); }\n/* Two stops, on a published build where commenting is off. The chip is\n   sized from the number of modes rather than assuming three, or it would\n   cover a third of a control with two buttons in it. */\n.osp-overlay .co-modes[data-modes=\"2\"] .co-mode-slider { width: calc(50% - 2px); }\n/* Four, in a local preview of an as-is page, where Edit joins them. */\n.osp-overlay .co-mode-slider[data-at=\"3\"] { transform: translateX(300%); }\n.osp-overlay .co-modes[data-modes=\"4\"] .co-mode-slider { width: calc(25% - 1px); }\n\n.osp-overlay .co-mode {\n  position: relative;\n  z-index: 1;\n  padding: 5px 10px;\n  border: 0;\n  border-radius: 14px;\n  background: transparent;\n  color: var(--co-fg-2);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: color 0.2s;\n}\n.osp-overlay .co-mode[data-active] { color: #fff; }\n/* The open-comment count on the review button. Sits over the button's top\n   right corner, outside the chip, so it reads the same whichever mode is on. */\n.osp-overlay .co-mode-badge {\n  position: absolute;\n  top: -7px;\n  right: -5px;\n  min-width: 16px;\n  height: 16px;\n  padding: 0 4px;\n  box-sizing: border-box;\n  border-radius: 8px;\n  background: var(--co-pin);\n  border: 1.5px solid var(--co-bg);\n  color: #fff;\n  font-size: 10px;\n  font-weight: 600;\n  line-height: 13px;\n  text-align: center;\n  pointer-events: none;\n  font-variant-numeric: tabular-nums;\n}\n.osp-overlay .co-mode-badge[hidden] { display: none; }\n.osp-overlay .co-mode[data-active] .co-mode-badge { background: var(--co-fg); }\n.osp-overlay .co-mode:not([data-active]):hover { background: var(--co-bg); color: var(--co-fg); }\n\n/* --- the notch menu --------------------------------------------------- */\n\n.osp-overlay .co-menu {\n  position: absolute;\n  bottom: calc(100% + 8px);\n  left: 0;\n  min-width: 190px;\n  padding: 4px;\n  background: var(--co-bg);\n  border: 1px solid var(--co-line);\n  border-radius: var(--co-r-3);\n  box-shadow: var(--co-shadow);\n  animation: co-rise 0.16s var(--co-ease);\n  z-index: 1;\n}\n/* A notch docked at the top opens its menu downwards, and one docked at the\n   right lines the menu up with its right edge, so it stays on screen. */\n.osp-overlay .co-notch[data-dock^=\"top\"] .co-menu { bottom: auto; top: calc(100% + 8px); }\n.osp-overlay .co-notch[data-dock$=\"-right\"] .co-menu { left: auto; right: 0; }\n.osp-overlay .co-menu-item {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 7px 10px;\n  border: 0;\n  border-radius: var(--co-r-2);\n  background: transparent;\n  color: var(--co-fg);\n  white-space: nowrap;\n  text-align: left;\n  transition: background 0.15s;\n}\n.osp-overlay .co-menu-item svg { color: var(--co-fg-2); }\n.osp-overlay .co-menu-item:hover { background: var(--co-bg-2); }\n.osp-overlay .co-menu-item:hover svg { color: var(--co-fg); }\n/* Offered but not available, rather than missing: a row that disappears\n   when there is nothing to export leaves the reviewer wondering whether\n   exporting is a thing this does at all. */\n.osp-overlay .co-menu-item[disabled] { color: var(--co-fg-3); cursor: default; }\n.osp-overlay .co-menu-item[disabled] svg { opacity: 0.5; }\n.osp-overlay .co-menu-item[disabled]:hover { background: transparent; }\n.osp-overlay .co-menu-item[disabled]:hover svg { color: var(--co-fg-2); }\n.osp-overlay .co-menu-rule { height: 1px; margin: 4px 0; background: var(--co-line); }\n.osp-overlay .co-menu-key {\n  margin-left: auto;\n  padding-left: 16px;\n  color: var(--co-fg-3);\n  font-size: 11px;\n}\n\n/* --- pins ------------------------------------------------------------- */\n\n/* The container sits at the document origin, so a pin's coordinates are\n   document coordinates and scrolling moves nothing. */\n.osp-overlay .co-pins { position: absolute; top: 0; left: 0; }\n\n/*\n * The mark. A disc on a stem whose tip is the point that was clicked, drawn\n * with a ring in the overlay's own ground so it separates from whatever the\n * reviewer's page put underneath it -- body text, a photograph, a dark\n * callout. A pin that needs the page to be a particular colour to be\n * readable is a pin that fails on the page it was most needed.\n */\n.osp-overlay .co-pin {\n  position: absolute;\n  width: 32px;\n  height: 32px;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  pointer-events: auto;\n  /* The sharp corner is at (5, 27) inside the box, so this puts that corner\n     -- not the box, and not the tag's middle -- on the point that was\n     clicked, and growing from the same origin drops it onto the point. */\n  transform: translate(-5px, -27px);\n  transform-origin: 5px 27px;\n  filter: var(--co-shadow-pin);\n  transition: filter 0.18s var(--co-ease);\n  -webkit-user-select: none;\n  user-select: none;\n}\n.osp-overlay .co-pin svg { position: absolute; inset: 0; width: 100%; height: 100%; }\n/* The ring that holds the mark off the reviewer's own content. It lives\n   here rather than on the element so it follows the theme. */\n.osp-overlay .co-pin svg path { stroke: var(--co-bg); }\n.osp-overlay .co-pin span {\n  position: absolute;\n  left: 5px;\n  top: 3px;\n  width: 24px;\n  height: 24px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  font-size: 12px;\n  font-weight: 650;\n  line-height: 1;\n  letter-spacing: -0.01em;\n  pointer-events: none;\n}\n.osp-overlay .co-pin:hover {\n  filter:\n    drop-shadow(0 1px 1px rgba(0, 0, 0, 0.2))\n    drop-shadow(0 6px 12px rgba(0, 0, 0, 0.22));\n}\n.osp-overlay .co-pin[data-selected] { z-index: 2; }\n.osp-overlay .co-pin:focus-visible { outline-offset: 1px; border-radius: 999px; }\n\n/* The mark being written, before it is a comment. */\n.osp-overlay .co-ghost { pointer-events: none; animation: co-pin-drop 0.24s var(--co-ease); }\n\n@keyframes co-pin-drop {\n  from { transform: translate(-5px, -33px) scale(0.4); opacity: 0; }\n  to { transform: translate(-5px, -27px) scale(1); opacity: 1; }\n}\n\n@keyframes co-rise {\n  from { opacity: 0; transform: translateY(4px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n\n/* --- the block under the cursor --------------------------------------- */\n\n/*\n * Which block a click would mark. It sits at the document origin like the\n * pins, so it travels with the text and needs no scroll handler, and it is\n * drawn in here rather than on the page's own element so that nothing about\n * the article being reviewed is changed by looking at it.\n *\n * The transition is on the box itself, so moving between two paragraphs\n * glides rather than cuts -- which is what makes it read as one pointer\n * rather than as two separate highlights appearing.\n */\n.osp-overlay .co-aim {\n  position: absolute;\n  pointer-events: none;\n  border-radius: 5px;\n  background: var(--co-pin-soft);\n  box-shadow: inset 0 0 0 1.5px var(--co-aim-line);\n  transition:\n    left 0.12s var(--co-ease),\n    top 0.12s var(--co-ease),\n    width 0.12s var(--co-ease),\n    height 0.12s var(--co-ease),\n    box-shadow 0.12s var(--co-ease);\n}\n/* Chosen, not hovered. Firmer, because the decision has been made and the\n   outline now says what the comment being written is about. */\n.osp-overlay .co-aim[data-locked] {\n  box-shadow: inset 0 0 0 2px var(--co-pin);\n}\n\n/* --- the capture layer ------------------------------------------------ */\n\n/* Comment mode takes every click so that dropping a pin on a link does not\n   also follow the link. The cursor carries the mode, so there is never a\n   question of which one you are in. */\n.osp-overlay .co-capture {\n  position: fixed;\n  inset: 0;\n  pointer-events: auto;\n  cursor: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' viewBox='0 0 32 32'%3E%3Cpath d='M13 3 L21 3 A8 8 0 0 1 29 11 L29 19 A8 8 0 0 1 21 27 L5 27 L5 11 A8 8 0 0 1 13 3 Z' fill='%23d4421e' stroke='%23ffffff' stroke-width='5' stroke-linejoin='round' paint-order='stroke'/%3E%3Cpath d='M17 10v10M12 15h10' stroke='%23ffffff' stroke-width='2.4' stroke-linecap='round'/%3E%3C/svg%3E\") 4 25, crosshair;\n}\n\n/* --- the side panel --------------------------------------------------- */\n\n.osp-overlay .co-panel {\n  position: fixed;\n  top: 8px;\n  height: calc(100vh - 16px);\n  width: 320px;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  pointer-events: auto;\n  background: var(--co-bg);\n  border: 1px solid var(--co-line);\n  border-radius: var(--co-r-3);\n  box-shadow: var(--co-shadow);\n  font-size: 11px;\n  z-index: 1;\n}\n.osp-overlay .co-panel[data-side=\"right\"] {\n  right: 8px;\n  animation: co-slide-right 0.2s var(--co-ease);\n}\n.osp-overlay .co-panel[data-side=\"left\"] {\n  left: 8px;\n  animation: co-slide-left 0.2s var(--co-ease);\n}\n\n@keyframes co-slide-right {\n  from { opacity: 0; transform: translateX(12px); }\n  to { opacity: 1; transform: translateX(0); }\n}\n@keyframes co-slide-left {\n  from { opacity: 0; transform: translateX(-12px); }\n  to { opacity: 1; transform: translateX(0); }\n}\n\n/* Edit mode's inspector in the same shell: the review list's parts step aside. */\n.osp-overlay .co-edit-slot { display: none; }\n.osp-overlay .co-panel[data-content=\"edit\"] .co-edit-slot { display: flex; flex-direction: column; flex: 1; min-height: 0; }\n.osp-overlay .co-panel[data-content=\"edit\"] > .co-panel-head,\n.osp-overlay .co-panel[data-content=\"edit\"] > .co-controls,\n.osp-overlay .co-panel[data-content=\"edit\"] > .co-list { display: none; }\n\n.osp-overlay .co-resizer {\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  width: 6px;\n  cursor: ew-resize;\n  background: transparent;\n  transition: background 0.1s;\n  z-index: 2;\n}\n.osp-overlay .co-panel[data-side=\"right\"] .co-resizer { left: 0; }\n.osp-overlay .co-panel[data-side=\"left\"] .co-resizer { right: 0; }\n.osp-overlay .co-resizer:hover,\n.osp-overlay .co-resizer[data-dragging] { background: var(--co-pin); opacity: 0.3; }\n\n/*\n * The head says how much work is left, not what the panel is called.\n *\n * It was a centred title reading \"Review comments\", which is a label for a\n * thing already on screen: by the time it can be read the reviewer has\n * opened the panel and knows what it is. The one question a review panel is\n * asked first is how much is still open, and the second is how old the\n * newest mark is, so those are the two lines, left-aligned and read as a\n * sentence rather than centred as a caption.\n *\n * The two buttons are taken out of the flow. Left in the row they shortened\n * every line beneath them, which clipped the end off the meta line; pinned\n * to the corner they shorten the first line only.\n */\n.osp-overlay .co-panel-head {\n  position: relative;\n  flex: none;\n  padding: 11px 8px 10px 16px;\n  border-bottom: 1px solid var(--co-line);\n}\n.osp-overlay .co-panel-tally {\n  padding-right: 56px;\n  color: var(--co-fg);\n  font-size: 14px;\n  font-weight: 600;\n  line-height: 18px;\n  letter-spacing: -0.01em;\n}\n.osp-overlay .co-panel-meta {\n  margin-top: 2px;\n  color: var(--co-fg-3);\n  font-size: 11px;\n  line-height: 15px;\n}\n.osp-overlay .co-panel-acts {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n  display: flex;\n  gap: 2px;\n}\n\n.osp-overlay .co-icon-btn {\n  width: 24px;\n  height: 24px;\n  flex: none;\n  border: 0;\n  border-radius: var(--co-r-1);\n  background: transparent;\n  color: var(--co-fg-2);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background 0.12s, color 0.12s;\n}\n.osp-overlay .co-icon-btn:hover { background: var(--co-bg-2); color: var(--co-fg); }\n\n/* The filter and the order on one line. With a two-line head above it,\n   a filter row and an order row of their own made three bands of chrome\n   before the first comment.\n\n   The margin underneath is the list's breathing space, held here rather\n   than as padding on the list itself: see co-list for why a scroll\n   container's top padding is a strip a sticky heading cannot cover. */\n.osp-overlay .co-controls {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: none;\n  margin: 8px 8px 7px;\n}\n\n.osp-overlay .co-filters {\n  position: relative;\n  display: flex;\n  flex: 1;\n  min-width: 0;\n  padding: 2px;\n  border: 1px solid var(--co-line);\n  border-radius: 14px;\n  background: var(--co-bg-2);\n}\n.osp-overlay .co-filter-slider {\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: calc(33.333% - 2px);\n  height: calc(100% - 4px);\n  background: var(--co-pin);\n  border-radius: 12px;\n  transition: transform 0.22s var(--co-ease);\n  pointer-events: none;\n}\n.osp-overlay .co-filter-slider[data-at=\"1\"] { transform: translateX(100%); }\n.osp-overlay .co-filter-slider[data-at=\"2\"] { transform: translateX(200%); }\n.osp-overlay .co-filter {\n  position: relative;\n  z-index: 1;\n  flex: 1;\n  padding: 4px 0;\n  border: 0;\n  border-radius: 12px;\n  background: transparent;\n  color: var(--co-fg-2);\n  font-size: 11px;\n  line-height: 16px;\n  text-align: center;\n  transition: color 0.15s;\n}\n/* The count rides inside the label, so the scope of a filter is readable\n   before it is chosen rather than after. */\n.osp-overlay .co-filter b { font-weight: 550; opacity: 0.75; }\n.osp-overlay .co-filter[data-active] { color: #fff; }\n.osp-overlay .co-filter[data-active] b { opacity: 0.85; }\n.osp-overlay .co-filter:not([data-active]):hover { color: var(--co-fg); }\n\n/*\n * The order the list is in: one chip on the end of the filter row.\n *\n * It has been three things. A small grey word right-aligned in a row of its\n * own, naming the order it would switch *to* -- unseen as a control, and\n * backwards once seen. Then a labelled pair built like the filter row, which\n * fixed both but cost a whole band of chrome, and once the head above it\n * grew to two lines that was three layers before the first comment.\n *\n * So: a chip, on the line the filters already own. It names the order in\n * force rather than the one it would switch to, and the arrows carry the\n * toggle. A bordered chip at the pill's own height reads as a control where\n * a bare word in an empty row did not, which was the original complaint.\n */\n.osp-overlay .co-sort {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  flex: none;\n  padding: 4px 9px;\n  border: 1px solid var(--co-line);\n  border-radius: 14px;\n  background: var(--co-bg-2);\n  color: var(--co-fg-2);\n  font-size: 11px;\n  line-height: 16px;\n  white-space: nowrap;\n  transition: color 0.14s, border-color 0.14s;\n}\n.osp-overlay .co-sort:hover { color: var(--co-fg); border-color: var(--co-fg-3); }\n.osp-overlay .co-sort svg { opacity: 0.7; }\n\n/*\n * No padding at the top, deliberately.\n *\n * A sticky child is held inside the scroll container's *content* box, not\n * its padding box -- so with `padding-top: 4px` here, a heading asking for\n * `top: 0` came to rest 4px down, and rows scrolled past in the strip of\n * bare panel above it. The breathing space the padding gave the first\n * element belongs above the scroll container instead, as a margin under the\n * controls -- space nothing can scroll through, rather than space the list\n * owns and a stuck heading cannot cover.\n */\n.osp-overlay .co-list { flex: 1; overflow-y: auto; padding: 0 0 8px; }\n\n/*\n * The page a run of rows belongs to.\n *\n * Sticky, because the list is now long enough to scroll past the heading\n * that says which page the rows under the cursor are about -- which is the\n * one fact a grouped list must never make the reader scroll back for. The\n * page being read is named \"This page\" rather than by its filename: it is\n * the group that needs no identifying, and saying so is shorter than\n * saying which.\n */\n.osp-overlay .co-group {\n  position: sticky;\n  top: 0;\n  z-index: 1;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 16px 4px;\n  background: var(--co-bg);\n  color: var(--co-fg-3);\n  font-size: 10px;\n  font-weight: 550;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.osp-overlay .co-group[data-here] { color: var(--co-fg-2); }\n.osp-overlay .co-group-name {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.osp-overlay .co-group-count {\n  flex: none;\n  font-variant-numeric: tabular-nums;\n  letter-spacing: 0;\n}\n/* The kind, as a glyph in front of the name: a file for a note, a window for\n   a page that was published as it was found. Dimmer than the name, which is\n   the part being read. */\n.osp-overlay .co-group svg { opacity: 0.7; }\n\n.osp-overlay .co-row { display: block; padding: 2px 8px; cursor: pointer; }\n/* A row for another page is an anchor, so it arrives wearing the browser's\n   link colour and underline. */\n.osp-overlay a.co-row { color: inherit; text-decoration: none; }\n.osp-overlay .co-row-card {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 8px;\n  border-radius: var(--co-r-2);\n  transition: background 0.12s;\n}\n.osp-overlay .co-row:hover .co-row-card { background: var(--co-bg-2); }\n.osp-overlay .co-row[data-selected] .co-row-card { background: var(--co-pin-soft); }\n.osp-overlay .co-row[data-resolved] .co-row-name strong {\n  color: var(--co-fg-2);\n  font-weight: 450;\n}\n.osp-overlay .co-row[data-resolved] .co-row-text { color: var(--co-fg-3); }\n\n.osp-overlay .co-num {\n  flex: none;\n  width: 22px;\n  height: 22px;\n  border-radius: 999px;\n  background: var(--co-pin);\n  color: #fff;\n  font-size: 11px;\n  font-weight: 650;\n  line-height: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.osp-overlay .co-row[data-resolved] .co-num,\n.osp-overlay .co-row[data-orphan] .co-num { background: var(--co-done); }\n\n.osp-overlay .co-row-body { flex: 1; min-width: 0; }\n.osp-overlay .co-row-name {\n  display: flex;\n  align-items: baseline;\n  gap: 6px;\n  min-width: 0;\n}\n.osp-overlay .co-row-name strong {\n  font-weight: 550;\n  font-size: 13px;\n  line-height: 22px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  min-width: 0;\n}\n/*\n * The pill on a comment no person typed. Deliberately not coloured: it is a\n * fact about where a comment came from, not a judgement about it, and the\n * one hue in here is spoken for.\n */\n.osp-overlay .co-tag {\n  flex: none;\n  padding: 1px 6px;\n  border: 1px solid var(--co-line);\n  border-radius: 999px;\n  background: var(--co-bg-2);\n  color: var(--co-fg-2);\n  font-size: 10px;\n  font-weight: 550;\n  line-height: 14px;\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n}\n\n/*\n * The same pill carrying an issue number instead of a word, so it keeps the\n * number's own casing and is drawn in the ink: it is the one thing in a row\n * that leads somewhere off the page.\n */\n.osp-overlay a.co-tag[data-ext] {\n  color: var(--co-ink);\n  text-transform: none;\n  letter-spacing: 0;\n  text-decoration: none;\n}\n.osp-overlay a.co-tag[data-ext]:hover { border-color: var(--co-ink); }\n\n.osp-overlay .co-time { flex: none; white-space: nowrap; color: var(--co-fg-2); font-size: 11px; }\n/* In a panel row the time goes to the far edge, so the dates line up in a\n   column of their own instead of sitting wherever the name and the pills\n   happen to end. It is the one thing in a row nobody reads on purpose. */\n.osp-overlay .co-row-name .co-time { margin-left: auto; }\n\n.osp-overlay .co-row-text {\n  margin: 1px 0 0;\n  color: var(--co-fg-2);\n  font-size: 11px;\n  line-height: 16px;\n  display: -webkit-box;\n  -webkit-line-clamp: 3;\n  line-clamp: 3;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n/*\n * The foot of a row: where the comment went, and what it is about.\n *\n * The priority spent a while down here, against the quote, and the issue\n * pill sat on the top line beside the name. They have swapped. The popup\n * puts the level in its title bar, at the top of the card, and a reviewer\n * moving between the list and the card should find the same fact in the\n * same place in both -- so the level goes up and the issue comes down,\n * where it is also out of the way of the name and the date.\n */\n.osp-overlay .co-row-foot {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  min-width: 0;\n  margin-top: 5px;\n}\n/* One line here, whatever it is elsewhere: a row is a summary, and three\n   lines of quoted prose in it would bury the comment above them. */\n.osp-overlay .co-row-foot .co-quote {\n  flex: 1;\n  min-width: 0;\n  margin-top: 0;\n  font-style: italic;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.osp-overlay .co-row-meta { margin-top: 4px; color: var(--co-fg-3); font-size: 11px; }\n\n.osp-overlay .co-quote {\n  padding-left: 7px;\n  border-left: 1px solid var(--co-line);\n  color: var(--co-fg-2);\n  font-size: 11px;\n  line-height: 16px;\n  overflow-wrap: break-word;\n}\n.osp-overlay .co-row .co-quote { margin-top: 5px; }\n.osp-overlay .co-warn { color: var(--co-ink); font-size: 11px; line-height: 16px; }\n.osp-overlay .co-row .co-warn { margin-top: 4px; }\n\n.osp-overlay .co-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n  padding: 48px 28px;\n  text-align: center;\n  color: var(--co-fg-2);\n}\n.osp-overlay .co-empty svg { color: var(--co-fg-3); opacity: 0.55; }\n.osp-overlay .co-empty-title { color: var(--co-fg); font-size: 13px; font-weight: 550; }\n.osp-overlay .co-empty-text { font-size: 11px; line-height: 17px; max-width: 24ch; }\n\n/*\n * Which page a row is on, when the list is one flat queue and the headings\n * are not there to say it.\n *\n * Above the author rather than beside them: it is where the comment is, not\n * who wrote it, and a row whose first line answers \"where\" reads in the\n * order the question is asked.\n */\n.osp-overlay .co-row-page {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  margin-bottom: 2px;\n  color: var(--co-fg-3);\n  font-size: 10px;\n  line-height: 14px;\n  min-width: 0;\n}\n.osp-overlay .co-row-page span {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.osp-overlay .co-row-page svg { opacity: 0.8; }\n/*\n * Which screen of an application a comment was left on.\n *\n * Set in the monospace face and boxed, because it is an address rather than\n * a name: \"#/settings\" read in the panel has to be recognisable as the thing\n * in the address bar when the reviewer gets there. It is the one label in a\n * row that is not prose, so it is the one that should not be set like prose.\n */\n.osp-overlay .co-row-screen {\n  flex: none;\n  max-width: 55%;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  padding: 0 4px;\n  border: 1px solid var(--co-line);\n  border-radius: 4px;\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: 9px;\n  line-height: 13px;\n  color: var(--co-fg-2);\n}\n\n/* A row that leads to another page rather than opening a pin on this one.\n   Said with the number badge, which is the part that means \"there is a mark\n   over there wearing this\": hollow here, because the mark is not on screen\n   to be pointed at. */\n.osp-overlay .co-row[data-away] .co-num {\n  background: transparent;\n  border: 1px solid var(--co-line);\n  color: var(--co-fg-2);\n}\n.osp-overlay a.co-row[data-away]:hover .co-num { border-color: var(--co-fg-3); color: var(--co-fg); }\n/* A comment with no page recorded against it -- one written into the review\n   file by hand. It is listed, but there is nowhere for it to lead. */\n.osp-overlay div.co-row[data-away] { cursor: default; }\n\n/* --- the comment popup ------------------------------------------------ */\n\n.osp-overlay .co-pop {\n  position: absolute;\n  width: 360px;\n  max-height: 400px;\n  overflow-y: auto;\n  pointer-events: auto;\n  background: var(--co-bg);\n  border: 1px solid var(--co-line);\n  border-radius: var(--co-r-3);\n  box-shadow: var(--co-shadow);\n  color: var(--co-fg);\n  animation: co-rise 0.15s var(--co-ease);\n  z-index: 2;\n}\n\n/*\n * Stepping from one mark to the next, as a move rather than a cut.\n *\n * The arrows swapped the card's contents where it stood, which left a\n * reviewer to work out for themselves that the card was now about\n * something else -- and about words that were often not on screen at all.\n * So the card travels to the next pin while the page scrolls it into view,\n * and its new contents fade up rather than appearing mid-flight. The two\n * movements are the same length, so they read as one.\n *\n * Only while a step is in progress: the attribute is set by the script for\n * the duration and dropped afterwards, so the card still follows a reflow\n * instantly, and still rises into place rather than sliding in when it is\n * opened for the first time.\n */\n.osp-overlay .co-pop[data-gliding] {\n  transition: left 0.34s var(--co-ease), top 0.34s var(--co-ease);\n}\n.osp-overlay .co-pop[data-gliding] > * { animation: co-fade 0.3s var(--co-ease); }\n@keyframes co-fade {\n  from { opacity: 0; }\n  to { opacity: 1; }\n}\n\n/*\n * The title bar: what this is, how much it is asking for, and what can be\n * done to it. Three things, left to right, and the actions pushed to the far\n * edge so the eye has one place to look for a button rather than a row that\n * reflows as a quotation gets longer.\n */\n.osp-overlay .co-pop-head {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  min-height: 40px;\n  padding: 6px 8px 6px 14px;\n  border-bottom: 1px solid var(--co-line);\n  background: var(--co-bg-2);\n}\n/*\n * Which mark this is, and how many the page has.\n *\n * It said \"Comment\", which the thing it titles is self-evidently already.\n * The number is the pin's own -- comments are numbered by age within a page\n * and so is this -- so the head ties the card to the mark under it and says\n * how far through the page the reviewer is, which is what the arrows beside\n * it are for.\n */\n.osp-overlay .co-pop-pos {\n  flex: none;\n  font-size: 13px;\n  font-weight: 600;\n  letter-spacing: 0.01em;\n}\n.osp-overlay .co-pop-pos span { color: var(--co-fg-3); font-weight: 450; }\n.osp-overlay .co-pop-acts {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  flex: none;\n  margin-left: auto;\n}\n\n/*\n * Priority as three hues, each carrying its arrow.\n *\n * Three levels read as a scale, and a scale is read fastest by colour, so\n * each level is drawn in its own: crimson, amber, blue. None of them is the\n * pin's vermilion, which already means \"open, not dealt with\" -- see the\n * tokens above for why that boundary is worth keeping. The arrow stays in\n * every pill, because colour alone is not a label: a reader who cannot\n * separate crimson from amber still has to be able to tell high from medium.\n *\n * One rule set serves the pill in the popup, the three buttons in the draft,\n * the rows of the priority menu and the chip in a panel row, so a level is\n * the same colour wherever it appears.\n */\n.osp-overlay .co-pri,\n.osp-overlay .co-pri-opt,\n.osp-overlay .co-row-pri {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  flex: none;\n  padding: 2px 9px;\n  border: 1px solid var(--co-line);\n  border-radius: 999px;\n  background: var(--co-bg-2);\n  color: var(--co-fg-2);\n  font: inherit;\n  font-size: 11px;\n  font-weight: 550;\n  line-height: 15px;\n  transition: background 0.14s, color 0.14s, border-color 0.14s;\n}\n.osp-overlay .co-pri-mark {\n  width: 8px;\n  text-align: center;\n  font-weight: 700;\n}\n\n/* The one place the hue is named, so every pill of a level matches. */\n.osp-overlay [data-level=\"high\"] {\n  --co-pri-fg: var(--co-pri-high-fg);\n  --co-pri-bg: var(--co-pri-high-bg);\n  --co-pri-line: var(--co-pri-high-line);\n}\n.osp-overlay [data-level=\"medium\"] {\n  --co-pri-fg: var(--co-pri-medium-fg);\n  --co-pri-bg: var(--co-pri-medium-bg);\n  --co-pri-line: var(--co-pri-medium-line);\n}\n.osp-overlay [data-level=\"low\"] {\n  --co-pri-fg: var(--co-pri-low-fg);\n  --co-pri-bg: var(--co-pri-low-bg);\n  --co-pri-line: var(--co-pri-low-line);\n}\n\n.osp-overlay .co-pri[data-level],\n.osp-overlay .co-row-pri[data-level] {\n  background: var(--co-pri-bg);\n  border-color: var(--co-pri-line);\n  color: var(--co-pri-fg);\n}\n.osp-overlay .co-pri[data-level]:hover { border-color: var(--co-pri-fg); }\n\n/* A comment on another page is read in the panel rather than against its\n   pin, so the chip is the only thing saying how much it is asking for. It\n   is quieter than the popup's pill -- the row already carries a number, a\n   name and sometimes an issue -- and says the level with its arrow and hue\n   rather than repeating the word. */\n.osp-overlay .co-row-pri {\n  padding: 1px 6px;\n  font-size: 10px;\n  line-height: 14px;\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n}\n.osp-overlay .co-row[data-resolved] .co-row-pri {\n  background: var(--co-bg-2);\n  border-color: var(--co-line);\n  color: var(--co-fg-3);\n}\n\n/*\n * What the comment is attached to, quoted above it.\n *\n * A band rather than a line of text, so \"this is the page talking\" and \"this\n * is a person talking\" are told apart before either is read.\n */\n.osp-overlay .co-pop-sel {\n  display: flex;\n  align-items: flex-start;\n  margin: 12px 16px 0;\n  padding: 8px 10px;\n  border-left: 2px solid var(--co-pin);\n  border-radius: 0 var(--co-r-1) var(--co-r-1) 0;\n  background: var(--co-pin-soft);\n}\n/* Drained, like the pin, once there is nothing left to do about it. */\n.osp-overlay .co-pop-sel[data-resolved],\n.osp-overlay .co-pop-sel[data-orphan] {\n  border-left-color: var(--co-done);\n  background: var(--co-bg-2);\n}\n.osp-overlay .co-pop-quote {\n  flex: 1;\n  min-width: 0;\n  color: var(--co-fg-2);\n  font-size: 12px;\n  line-height: 17px;\n  font-style: italic;\n  overflow-wrap: break-word;\n  display: -webkit-box;\n  -webkit-line-clamp: 3;\n  line-clamp: 3;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.osp-overlay .co-pop-btn {\n  width: 26px;\n  height: 26px;\n  border: 0;\n  border-radius: var(--co-r-1);\n  background: transparent;\n  color: var(--co-fg-2);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background 0.12s, color 0.12s;\n}\n.osp-overlay .co-pop-btn:hover { background: var(--co-bg-2); color: var(--co-fg); }\n.osp-overlay .co-pop-btn[data-on] { color: var(--co-pin); }\n\n/*\n * An arrow with nowhere to go, and an arrow that leaves the page.\n *\n * The arrows walk the whole review, so the next mark is often on another\n * page -- a navigation rather than a scroll, which is a bigger thing than\n * the control looks like it does. The title says which page, but a title is\n * read only by somebody who already wondered; the dot is what makes them\n * wonder, and it costs four pixels.\n */\n.osp-overlay .co-pop-btn:disabled { opacity: 0.3; }\n.osp-overlay .co-pop-btn:disabled:hover { background: transparent; color: var(--co-fg-2); }\n.osp-overlay .co-pop-btn[data-away] { position: relative; }\n.osp-overlay .co-pop-btn[data-away]::after {\n  content: \"\";\n  position: absolute;\n  top: 4px;\n  right: 4px;\n  width: 4px;\n  height: 4px;\n  border-radius: 50%;\n  background: var(--co-pin);\n}\n.osp-overlay .co-pop-btn:disabled::after { display: none; }\n\n.osp-overlay .co-pop-threads {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 12px 0;\n}\n.osp-overlay .co-pop-sel + .co-pop-threads { padding-top: 10px; }\n.osp-overlay .co-pop-row {\n  position: relative;\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 0 16px;\n  min-width: 0;\n}\n.osp-overlay .co-avatar {\n  flex: none;\n  width: 24px;\n  height: 24px;\n  border-radius: 999px;\n  background: var(--co-bg-2);\n  border: 1px solid var(--co-line);\n  color: var(--co-fg-2);\n  font-size: 11px;\n  font-weight: 650;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n}\n.osp-overlay .co-pop-wrap { display: flex; flex-direction: column; flex: 1; min-width: 0; }\n.osp-overlay .co-pop-name {\n  display: flex;\n  align-items: baseline;\n  gap: 6px;\n  min-width: 0;\n}\n.osp-overlay .co-pop-name strong {\n  font-weight: 550;\n  font-size: 13px;\n  line-height: 24px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  min-width: 0;\n}\n.osp-overlay .co-pop-body { line-height: 21px; white-space: pre-wrap; word-break: break-word; }\n\n.osp-overlay .co-pop-note {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  margin: 0 16px 12px;\n  padding: 9px 10px;\n  border-radius: var(--co-r-2);\n  background: var(--co-bg-2);\n}\n\n.osp-overlay .co-resolved-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 9px 16px;\n  border-top: 1px solid var(--co-line);\n  color: var(--co-fg-2);\n  font-size: 12px;\n}\n.osp-overlay .co-resolved-row > span:first-child {\n  flex: none;\n  width: 24px;\n  height: 24px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--co-done);\n}\n\n/*\n * Why a filing did not happen, under the comment it was attempted on.\n *\n * Built like the resolved row it sits beside, because the two say the same\n * kind of thing: not what the comment is, but what has become of it. Where\n * a comment *did* go is the foot's own button now -- see co-act[data-filed]\n * below -- so this row is only ever a refusal.\n */\n.osp-overlay .co-filed {\n  display: flex;\n  align-items: baseline;\n  flex-wrap: wrap;\n  gap: 6px;\n  padding: 9px 16px;\n  border-top: 1px solid var(--co-line);\n  color: var(--co-fg-2);\n  font-size: 12px;\n}\n.osp-overlay .co-filed .co-warn { flex-basis: 100%; }\n/* A comment still being posted to GitHub, and the thread that lives there. */\n.osp-overlay .co-pin[data-pending] { opacity: 0.55; }\n.osp-overlay .co-shared-note {\n  flex-direction: row;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n.osp-overlay .co-shared-acts { display: flex; flex: none; gap: 6px; }\n.osp-overlay .co-signin { margin: 8px 12px; }\n/* A comment inside something shut, and the tap that would open it again. */\n.osp-overlay .co-shut {\n  flex-direction: row;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n.osp-overlay .co-reopen {\n  flex: none;\n  padding: 4px 10px;\n  border: 1px solid var(--co-line);\n  border-radius: var(--co-r-2);\n  background: var(--co-bg);\n  color: var(--co-fg);\n  font: inherit;\n  font-size: 12px;\n  font-weight: 550;\n  cursor: pointer;\n}\n.osp-overlay .co-reopen:hover { border-color: var(--co-fg-2); }\n.osp-overlay .co-pop-note > .co-reopen { align-self: flex-start; }\n.osp-overlay .co-shut-text { display: flex; flex-direction: column; gap: 4px; min-width: 0; }\n.osp-overlay .co-shut-why { color: var(--co-fg-3); font-size: 11px; line-height: 16px; }\n/*\n * A link that leaves the page, drawn in the ink wherever it appears.\n *\n * The colour was dropped from here when the filed-issue button took it over\n * through `co-act[data-filed]`, which left the one other user of this class\n * -- the address an export tells a reviewer to send the file to -- wearing\n * the browser's default blue and underline inside an overlay that has\n * neither anywhere else.\n */\n.osp-overlay .co-ext {\n  color: var(--co-ink);\n  font-weight: 550;\n  text-decoration: none;\n}\n/* The underline is for a link sitting in a sentence. The filed-issue button\n   wears this class too and has a stroke of its own on all four sides, which\n   a bottom border of its own would fight. */\n.osp-overlay .co-ext:not(.co-act) { border-bottom: 1px solid transparent; }\n.osp-overlay .co-ext:not(.co-act):hover { border-bottom-color: currentColor; }\n\n/*\n * The foot: what can be done about this comment, as words.\n *\n * Resolve and the overflow used to be icons in the title bar, beside the\n * close, where the one button that ends a comment's life looked exactly\n * like the one that dismisses the card. Down here they are a labelled\n * primary and a quiet overflow, which is the ordinary shape of a dialog and\n * takes no learning.\n */\n.osp-overlay .co-pop-foot {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 14px;\n  border-top: 1px solid var(--co-line);\n}\n/*\n * The overflow is pinned to the far end and never shrinks.\n *\n * It holds Edit and Delete, which are the only way to either, so it going\n * missing is worse than any label in here going short. The foot does not\n * wrap -- two rows of buttons under a card this size reads as two separate\n * questions -- so a label that cannot fit is ellipsized instead, and this\n * button keeps its 26px whatever the rest comes to.\n */\n.osp-overlay .co-pop-foot .co-pop-btn { flex: none; margin-left: auto; }\n.osp-overlay .co-act {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex: 0 1 auto;\n  min-width: 0;\n  padding: 7px 14px;\n  border: 1px solid var(--co-line);\n  border-radius: var(--co-r-2);\n  background: var(--co-bg);\n  color: var(--co-fg);\n  font-size: 12px;\n  font-weight: 550;\n  text-decoration: none;\n  transition: border-color 0.14s, background 0.14s, filter 0.14s;\n}\n.osp-overlay .co-act:hover { border-color: var(--co-fg-3); }\n/* The icon stays; the word gives way. A button whose label is cut short\n   still says which button it is, where one pushed off the card says\n   nothing at all. */\n.osp-overlay .co-act svg { flex: none; }\n.osp-overlay .co-act span {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n/* The primary keeps its label whole. Its three wordings are known and\n   short; what has to give way is the issue key beside it, which is as long\n   as somebody's repository happens to be. */\n.osp-overlay .co-act[data-primary] {\n  flex: none;\n  background: var(--co-pin);\n  border-color: var(--co-pin);\n  color: #fff;\n}\n.osp-overlay .co-act[data-primary]:hover { filter: brightness(1.06); }\n/*\n * Filed, and saying so in the ink.\n *\n * The action and its result were the same button in two states that looked\n * alike, so whether an issue already existed had to be read off the label.\n * The stroke answers it first, and the ink is the same one the issue key\n * wears everywhere else: this is the one control in the overlay that leaves\n * the page.\n */\n.osp-overlay .co-act[data-filed] {\n  border-color: var(--co-ink);\n  color: var(--co-ink);\n}\n.osp-overlay .co-act[data-filed]:hover {\n  background: var(--co-pin-soft);\n  border-color: var(--co-ink);\n}\n.osp-overlay .co-act[disabled] { opacity: 0.5; cursor: default; }\n.osp-overlay .co-act[disabled]:hover { border-color: var(--co-line); }\n\n.osp-overlay .co-pop-reply {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 10px 16px;\n  border-top: 1px solid var(--co-line);\n}\n.osp-overlay .co-pop-reply .co-avatar { margin-top: 2px; }\n.osp-overlay .co-pop-reply .co-input { flex: 1; }\n.osp-overlay .co-pop-reply .co-input textarea { max-height: 120px; }\n\n.osp-overlay .co-pop-menu {\n  position: absolute;\n  padding: 4px;\n  background: var(--co-bg);\n  border: 1px solid var(--co-line);\n  border-radius: var(--co-r-2);\n  box-shadow: var(--co-shadow);\n  white-space: nowrap;\n  animation: co-rise 0.14s var(--co-ease);\n  z-index: 10;\n}\n.osp-overlay .co-pop-menu-item {\n  display: block;\n  width: 100%;\n  padding: 6px 12px;\n  border: 0;\n  border-radius: var(--co-r-1);\n  background: transparent;\n  color: var(--co-fg);\n  font-size: 12px;\n  text-align: left;\n  transition: background 0.12s;\n}\n.osp-overlay .co-pop-menu[data-pri] .co-pop-menu-item {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 6px 14px 6px 10px;\n}\n.osp-overlay .co-pop-menu[data-pri] .co-pop-menu-item .co-pri-mark {\n  color: var(--co-pri-fg);\n}\n.osp-overlay .co-pop-menu[data-pri] .co-pop-menu-item[data-on] {\n  background: var(--co-pri-bg);\n  color: var(--co-pri-fg);\n  font-weight: 550;\n}\n.osp-overlay .co-pop-menu-item:hover { background: var(--co-bg-2); }\n.osp-overlay .co-pop-menu-item[data-danger]:hover { background: var(--co-danger); color: #fff; }\n\n/* --- the draft, and the field it shares with replies ------------------ */\n\n.osp-overlay .co-draft {\n  position: absolute;\n  width: 288px;\n  max-width: calc(100vw - 16px);\n  padding: 10px;\n  pointer-events: auto;\n  background: var(--co-bg);\n  border: 1px solid var(--co-line);\n  border-radius: var(--co-r-3);\n  box-shadow: var(--co-shadow);\n  animation: co-rise 0.16s var(--co-ease);\n  z-index: 2;\n}\n\n/* The words the pin is about, so the comment is written with them in view\n   rather than behind the box being typed into. */\n.osp-overlay .co-draft-quote {\n  margin-bottom: 8px;\n  padding-left: 8px;\n  border-left: 2px solid var(--co-aim-line);\n  color: var(--co-fg-2);\n  font-size: 11px;\n  line-height: 16px;\n  overflow-wrap: break-word;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n\n.osp-overlay .co-draft-foot { display: flex; gap: 4px; margin-top: 8px; }\n/* Three buttons, one of them chosen. Only the chosen one wears its hue: all\n   three coloured at once would be a row of swatches to decode rather than a\n   question with an answer already in it. */\n.osp-overlay .co-pri-opt {\n  padding: 2px 8px;\n  background: transparent;\n  border-color: transparent;\n  color: var(--co-fg-3);\n  cursor: pointer;\n}\n.osp-overlay .co-pri-opt:hover { color: var(--co-pri-fg); border-color: var(--co-pri-line); }\n.osp-overlay .co-pri-opt[data-on] {\n  background: var(--co-pri-bg);\n  border-color: var(--co-pri-line);\n  color: var(--co-pri-fg);\n}\n\n.osp-overlay .co-input {\n  position: relative;\n  min-height: 30px;\n  border-radius: var(--co-r-2);\n  background: var(--co-bg-2);\n  border: 1px solid transparent;\n  transition: border-color 0.14s, background 0.14s;\n}\n.osp-overlay .co-input:focus-within { border-color: var(--co-pin); background: var(--co-bg); }\n.osp-overlay .co-input textarea {\n  display: block;\n  width: 100%;\n  min-height: 28px;\n  max-height: 200px;\n  padding: 4px 34px 4px 9px;\n  border: 0;\n  border-radius: var(--co-r-2);\n  background: transparent;\n  color: var(--co-fg);\n  font: inherit;\n  line-height: 20px;\n  resize: none;\n  outline: none;\n  overflow: hidden;\n}\n.osp-overlay .co-input textarea::placeholder { color: var(--co-fg-3); }\n.osp-overlay .co-input[data-filled] { min-height: 58px; }\n.osp-overlay .co-input[data-filled] textarea { padding-right: 9px; padding-bottom: 30px; }\n\n.osp-overlay .co-send {\n  position: absolute;\n  right: 4px;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 23px;\n  height: 23px;\n  padding: 0;\n  border: 0;\n  border-radius: 50%;\n  background: var(--co-pin);\n  color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background 0.14s, transform 0.14s var(--co-ease);\n}\n.osp-overlay .co-input[data-filled] .co-send { top: auto; bottom: 5px; transform: none; }\n.osp-overlay .co-send:hover:not(:disabled) { background: var(--co-ink); }\n.osp-overlay .co-send:disabled { background: var(--co-line); color: var(--co-fg-3); cursor: default; }\n\n/* --- the modal, for a name and for a confirmation --------------------- */\n\n.osp-overlay .co-scrim {\n  position: fixed;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  pointer-events: auto;\n  background: rgba(10, 12, 15, 0.45);\n  z-index: 3;\n}\n.osp-overlay .co-modal {\n  width: 380px;\n  max-width: calc(100vw - 32px);\n  background: var(--co-bg);\n  border: 1px solid var(--co-line);\n  border-radius: var(--co-r-3);\n  box-shadow: var(--co-shadow);\n  animation: co-rise 0.18s var(--co-ease);\n}\n.osp-overlay .co-modal-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  height: 42px;\n  padding: 0 8px 0 16px;\n  border-bottom: 1px solid var(--co-line);\n}\n.osp-overlay .co-modal-head h3 { font-size: 13px; font-weight: 550; }\n.osp-overlay .co-modal-body { padding: 14px 16px 16px; }\n.osp-overlay .co-modal-body p {\n  margin-bottom: 14px;\n  color: var(--co-fg-2);\n  line-height: 19px;\n}\n/* The part of an answer nobody asked for but is owed anyway: what the\n   import left out, and why the number is smaller than expected. */\n.osp-overlay .co-modal-body .co-modal-note {\n  margin-top: -6px;\n  color: var(--co-fg-3);\n  font-size: 11px;\n  line-height: 17px;\n}\n\n.osp-overlay .co-field {\n  width: 100%;\n  height: 34px;\n  margin-bottom: 12px;\n  padding: 0 10px;\n  border: 1px solid var(--co-line);\n  border-radius: var(--co-r-2);\n  background: var(--co-bg-2);\n  color: var(--co-fg);\n  font: inherit;\n  outline: none;\n  transition: border-color 0.14s, background 0.14s;\n}\n.osp-overlay .co-field::placeholder { color: var(--co-fg-3); }\n.osp-overlay .co-field:focus { border-color: var(--co-pin); background: var(--co-bg); }\n\n.osp-overlay .co-submit {\n  width: 100%;\n  height: 34px;\n  border: 0;\n  border-radius: var(--co-r-2);\n  background: var(--co-pin);\n  color: #fff;\n  font: inherit;\n  font-weight: 550;\n  transition: background 0.14s, opacity 0.14s;\n}\n.osp-overlay .co-submit:hover:not(:disabled) { background: var(--co-ink); }\n.osp-overlay .co-submit:disabled { opacity: 0.45; cursor: not-allowed; }\n/* Deeper and duller than the mark ink, so the one irreversible button in\n   here is never mistaken for the colour that merely means \"open\". */\n.osp-overlay .co-submit[data-danger] { background: var(--co-danger); }\n.osp-overlay .co-submit[data-danger]:hover:not(:disabled) { background: #751509; }\n\n/* --- motion, for people who have asked for less of it ------------------ */\n\n@media (prefers-reduced-motion: reduce) {\n  .osp-overlay *,\n  .osp-overlay *::before,\n  .osp-overlay *::after {\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.01ms !important;\n  }\n}\n";
(function () {
  var holder = document.querySelector('meta[name="osp-review"]');
  if (!holder) return;

  // Not inside a frame the site itself drew: a prototype embedded in a note
  // or shown as a thumbnail on the prototypes page. A toolbar per frame is
  // clutter, and a pin left at a scaled-down width lands nowhere useful;
  // the frame's "Open full page" is where a page is reviewed. Reading
  // frameElement throws across origins, which means it is not ours.
  try {
    var host = window.frameElement;
    if (host && host.closest && host.closest(".osp-html-embed, .osp-proto-card")) return;
    /*
     * Nor inside a page that is itself being reviewed: the screen of a
     * prototype drawn in a phone or tablet frame, which is a second page in
     * an <iframe> of the first. Both carry the overlay, so both drew a
     * toolbar. The outer one reaches into this document itself (see
     * `reviewFrames`), so its pins land on what is on the screen, and this
     * copy has nothing left to do.
     */
    if (host && host.ownerDocument.querySelector('meta[name="osp-review"]')) return;
  } catch (e) {}

  var config;
  try {
    config = JSON.parse(holder.getAttribute("content") || "{}");
  } catch (e) {
    return;
  }
  if (!config || !config.sourcePath) return;

  var SOURCE_PATH = config.sourcePath;
  var PAGE = config.page || "";
  var SITE = config.site || "";
  /*
   * The tracker a comment can be filed in, by name, or empty for none.
   *
   * A name rather than a flag because the only thing done with it is a menu
   * label. The page is told nothing else about it -- not the repository, not
   * the token, not the endpoint -- since the plugin is what talks to it.
   */
  var TRACKER = config.tracker || "";
  var STORE_KEY = "osp-overlay-comments";
  var NAME_KEY = "osp-overlay-user";
  var PREFS_KEY = "osp-overlay-prefs";
  /*
   * How the panel asks another page to open one of its comments.
   *
   * A query parameter rather than a fragment. The fragment belongs to the
   * site -- it is how a heading is linked -- and an id in there would be
   * read by the page's own anchor handling as a heading that does not
   * exist. A query is ignored by a file:// URL and dropped by the plugin's
   * server before it resolves a path, so the same link works both ways a
   * preview is opened.
   */
  var DEEP_PARAM = "osp-comment";
  var BLOCK_ATTR = "data-osp-block";
  var TEXT_LIMIT = 80;
  var SCHEMA = 11;
  /*
   * Whether this page's blocks are ours to mark, and keep marking.
   *
   * True for a page the build published without rendering it -- the vault's
   * own HTML, which may be an application. It changes three things: the
   * marking happens here rather than at build time, it happens again every
   * time the document changes, and a comment records which screen of the
   * application it was left on.
   */
  var STAMP_AT_RUNTIME = config.stamp === true;

  /*
   * Whether the reader of this page may write comments.
   *
   * False on a published build whose owner has not invited the public to
   * write into it, which is the default. The overlay is still here and
   * still worth having: the pins and the panel show whatever review was
   * imported, and the import and export in the settings menu are how a
   * review gets in and out of a site with no plugin behind it.
   *
   * What it turns off is authoring, in all four places it happens --
   * dropping a pin, replying, editing, and setting a priority -- rather
   * than only hiding the mode button and leaving the rest reachable by
   * keyboard. Resolving stays: it is triage of comments that already
   * exist, it writes nothing a reader did not already have, and it is what
   * makes an imported review usable as a checklist.
   *
   * Absent means true, which is what every page built before this existed
   * meant by saying nothing.
   */
  var CAN_COMMENT = config.comments !== false;

  /*
   * This page is part of a published site rather than a preview.
   *
   * It exists for one reason, and it is a mistake worth describing. Whether
   * the plugin is on the other end used to be decided from the protocol
   * alone -- http or https meant served, file: meant not. That was true
   * while the overlay shipped in previews only. A published site is https
   * too, so the same test said "served" about a static host with no plugin
   * anywhere near it, and every save would POST the reader's entire review
   * to /api/comments on the site's own origin. It would 404 and nothing
   * would appear to be wrong, which is exactly the problem: a reader's
   * private notes leaving their browser on every keystroke, into whatever
   * logs the host keeps.
   *
   * So the page says which kind of build it is, and the protocol is only
   * consulted for the kind that can have a plugin behind it.
   */
  var PUBLISHED = config.published === true;

  /*
   * Where this published site keeps its shared comments: a public
   * repository whose issues every visitor reads and any reader can add to,
   * through GitHub's own form. See `overlay/shared.ts` for the marker that
   * makes an issue a review comment. Null on a preview, and on a site that
   * does not share.
   */
  var SHARED =
    PUBLISHED &&
    config.shared &&
    typeof config.shared.owner === "string" &&
    typeof config.shared.repo === "string" &&
    config.shared.owner &&
    config.shared.repo
      ? {
          owner: config.shared.owner,
          repo: config.shared.repo,
          // github.com unless the site is on an Enterprise Server.
          api: String(config.shared.api || "https://api.github.com").replace(/\/+$/, ""),
          web: String(config.shared.web || "https://github.com").replace(/\/+$/, ""),
          // The owner's own sign-in Worker, when there is one.
          signin:
            typeof config.shared.signin === "string" && /^https:\/\//.test(config.shared.signin)
              ? config.shared.signin.replace(/\/+$/, "")
              : "",
          // Readable only signed in.
          private: config.shared.private === true,
        }
      : null;

  /*
   * Where a reader should send a review they have exported.
   *
   * A published site has no way back. The file is the whole channel, and a
   * file in somebody's Downloads folder with no idea where to send it is
   * not a channel at all -- so whoever published the site says here who to
   * send it to, and the export repeats it at the moment it matters.
   */
  var CONTACT = typeof config.contact === "string" ? config.contact : "";

  /*
   * Make the opening tap without asking, when a comment is opened from the
   * panel and the popup or sheet it was left in is shut.
   *
   * On in the plugin's settings unless the owner turned it off, which is
   * written into the page only when it is on. The tap runs the prototype's
   * own code, and in an application the tap that raised a confirmation can
   * be the one that deletes something; in a clickable prototype it is nearly
   * always harmless, and a button standing between the reviewer and the pin
   * is only in the way. See `reopenButton`.
   */
  var AUTO_REOPEN = config.autoReopen === true;

  /*
   * Stamping block anchors here, for a page the build did not render.
   *
   * A note's page arrives with every block already carrying BLOCK_ATTR,
   * stamped by `stampBlockIds` while the rendered DOM was still live. A page
   * published as-is arrives with none: it was never parsed, which is the
   * whole point of that path, so there was no DOM to stamp.
   *
   * It can be done here instead because the anchor is derived from content
   * rather than position -- a hash of the block's tag and its normalized
   * text. That is computable from the live document in the browser, and it
   * agrees with what the build would have produced because it is the same
   * function over the same text in the same document order. `anchor.ts` holds
   * the other copy, and a test asserts the two agree; if they ever drift, a
   * pin on an as-is page reattaches to nothing.
   *
   * Runs before anything reads BLOCK_ATTR, so a restored pin finds its block.
   *
   * `squash` further down does the same thing to a string and is
   * deliberately not used here. That one is for display -- clipping a line of
   * context to fit a panel -- and this one is half of the anchor contract, so
   * sharing them would mean a tweak made for a tooltip silently moving every
   * anchor on every as-is page. The TypeScript side keeps them apart for the
   * same reason.
   */
  function normalizeBlockText(value) {
    return value.replace(/\s+/g, " ").trim();
  }

  function hashBlockText(value) {
    var hash = 0x811c9dc5;
    for (var i = 0; i < value.length; i++) {
      hash ^= value.charCodeAt(i);
      hash =
        (hash +
          ((hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24))) >>>
        0;
    }
    return hash.toString(36);
  }

  /*
   * What a pin may anchor to on a page the build did not render.
   *
   * The first line is `BLOCK_SELECTOR` from `anchor.ts`, character for
   * character, and has to stay that way: a note's page is stamped by that
   * copy and this one, and an anchor stored by either must resolve in the
   * other.
   *
   * The second line is the part a prototype needs, and it exists because
   * the first line is a vocabulary for prose. A hand-written page is
   * paragraphs and headings; an application prototype is buttons, fields,
   * cards, a dialog and a nav, and not one of those is a `p`. So a pin
   * dropped on a prototype found no block to hold on to -- `nearestBlock`
   * walked up to the body and gave up -- and the comment was stored as a
   * pair of document coordinates with nothing attached to it. A point
   * cannot be hidden with the thing it was about, because a point is not
   * about anything, which is how a comment on a dialog stayed on screen
   * after the dialog closed.
   *
   * Only ever added to, never reordered, and the runtime side only: a
   * block's id is a hash of its tag and its text, so a tag that was not
   * stamped before cannot change the id of one that was, and duplicate
   * numbering counts per hash, so it cannot renumber one either. That is
   * what makes widening this safe for reviews already written.
   *
   * `div` and `span` are deliberately absent. They name nothing, they nest
   * without limit, and stamping them would hash most of the document
   * several times over for anchors that move whenever a wrapper is added.
   * `[role]` covers the ones that do say what they are.
   */
  var PROSE_BLOCKS =
    "p, h1, h2, h3, h4, h5, h6, li, blockquote, table, figure, pre, .callout";
  var UI_BLOCKS =
    "main, header, footer, nav, aside, section, article, dialog, form, " +
    "fieldset, details, summary, button, a, label, td, th, [role]";

  function stampBlocks(doc) {
    var selector = PROSE_BLOCKS + ", " + UI_BLOCKS;
    var nodes = (doc || document).querySelectorAll(selector);
    var seen = {};
    for (var i = 0; i < nodes.length; i++) {
      var text = normalizeBlockText(nodes[i].textContent || "");
      if (!text) continue;
      /* The tag joins the text through a separator that cannot occur in
         either, so an <li> and the <p> it wraps do not hash alike. */
      var base = hashBlockText(nodes[i].tagName.toLowerCase() + "\u0000" + text);
      var key = "k" + base;
      var count = Object.prototype.hasOwnProperty.call(seen, key) ? seen[key] : 0;
      seen[key] = count + 1;
      nodes[i].setAttribute(BLOCK_ATTR, count === 0 ? base : base + "-" + count);
    }

    /*
     * The rows of anything that scrolls.
     *
     * An application's list is rarely a `ul`: it is a scrolling `div` or
     * `main` of `div` rows, none of which is in the vocabulary above. So a
     * pin on a row anchored to the scroller around it, and stayed where it
     * was while the list scrolled underneath -- on a different row a flick
     * later. A box that scrolls is the one place where "which child" is
     * exactly what a reviewer meant, so its children are stamped too, by
     * the same hash of tag and text and after everything else, which keeps
     * every id the pass above gives out unchanged.
     */
    var scrollers = scrollersIn(doc || document);
    for (var s = 0; s < scrollers.length; s++) {
      var rows = scrollers[s].children;
      for (var r = 0; r < rows.length; r++) {
        var row = rows[r];
        if (row.hasAttribute(BLOCK_ATTR)) continue;
        var rowText = normalizeBlockText(row.textContent || "");
        if (!rowText) continue;
        var rowBase = hashBlockText(row.tagName.toLowerCase() + "\u0000" + rowText);
        var rowKey = "k" + rowBase;
        var n = Object.prototype.hasOwnProperty.call(seen, rowKey) ? seen[rowKey] : 0;
        seen[rowKey] = n + 1;
        row.setAttribute(BLOCK_ATTR, n === 0 ? rowBase : rowBase + "-" + n);
      }
    }
  }

  /*
   * The elements that scroll their own content, found by asking the computed
   * style of the candidates that can: anything with two or more children.
   * Capped, because it runs on somebody else's page on a timer.
   */
  var SCROLLER_SCAN_LIMIT = 1500;

  function scrollersIn(doc) {
    var out = [];
    var view = doc.defaultView || window;
    if (!view.getComputedStyle) return out;
    // A static list, not a live collection: reading a live one by index
    // costs a walk of the page per read in some DOMs (jsdom's, at least).
    var all = doc.body ? doc.body.querySelectorAll("*") : [];
    var asked = 0;
    for (var i = 0; i < all.length && asked < SCROLLER_SCAN_LIMIT; i++) {
      var el = all[i];
      if (el.children.length < 2 || el.id === "osp-overlay-host") continue;
      asked++;
      var style = view.getComputedStyle(el);
      if (!style) continue;
      var y = style.overflowY;
      var x = style.overflowX;
      if (y === "auto" || y === "scroll" || x === "auto" || x === "scroll") out.push(el);
    }
    return out;
  }

  if (STAMP_AT_RUNTIME) stampBlocks();

  /*
   * Which screen of an application a comment belongs to.
   *
   * A single-page application is one published file, so every screen in it
   * shares one URL as far as the build is concerned -- and `page` therefore
   * cannot tell them apart. Ten comments from five screens would all come
   * back on whichever screen happened to load.
   *
   * What does tell them apart is the address bar, which every router writes
   * to whatever it is built on. Reading `location` rather than asking a
   * framework is the whole point: there is nothing here that knows one from
   * another, and nothing to keep up with when the next one arrives.
   *
   * Recorded only on a page stamped at runtime. A page the build rendered is
   * one document at one URL, and recording a route for it would mean a
   * comment made while reading the preview through the review server was
   * hidden when the same file was opened from disk, where the path differs.
   *
   * **Relative to the page, not to the host.** A route used to be the whole
   * of `location.pathname` plus the query and fragment, and a pathname is
   * not portable: the preview serves a prototype at `/app/index.html`, the
   * published site at `/<repo>/app/`, and a pin left on one was hidden on
   * the other -- as was a pin left at `/app/` when the page was opened as
   * `/app/index.html` on the same host. So when the browser is on the
   * page's own file, the path is dropped and the route is `./` followed by
   * the query and fragment, which reads the same wherever the file is
   * served. A path that is not the page's own (a router that routes on the
   * path) still records the old absolute form, which is all there is to go
   * on there. `sameRoute` reads both forms, so a review written before this
   * matches as it did.
   */
  function currentRoute() {
    if (!STAMP_AT_RUNTIME) return null;
    var search = location.search;
    if (search) {
      // Our own deep link is how one page's panel opens a comment on
      // another, so a pin must not be hidden by the link that points at it.
      var kept = [];
      var parts = search.slice(1).split("&");
      for (var i = 0; i < parts.length; i++) {
        if (parts[i] && parts[i].split("=")[0] !== DEEP_PARAM) kept.push(parts[i]);
      }
      search = kept.length ? "?" + kept.join("&") : "";
    }
    return portableRoute(location.pathname + search + location.hash);
  }

  /*
   * Whether a pathname is this page's own file, however it was asked for:
   * `.../app/index.html`, `.../app/`, or `.../notes/plan` for a host that
   * serves `plan.html` without its extension. Matched on the end of the
   * path, so the prefix the host adds -- a repository name, a preview
   * folder, a directory on disk -- does not matter.
   */
  function isOwnPath(pathname) {
    var path = String(pathname || "");
    try {
      path = decodeURIComponent(path);
    } catch (err) {
      // A malformed escape: compare it as it stands.
    }
    var file = String(PAGE || "");
    if (!file) return false;
    var dir = file.slice(0, file.lastIndexOf("/") + 1);
    var bare = file.replace(/\.html?$/i, "");
    var candidates = ["/" + file, "/" + bare];
    if (/(^|\/)index\.html?$/i.test(file)) candidates.push("/" + dir);
    for (var i = 0; i < candidates.length; i++) {
      var tail = candidates[i];
      if (path === tail || path.slice(-tail.length) === tail) return true;
      // A page at the site root, served from a host that adds no prefix.
      if (tail === "/" && path === "/") return true;
    }
    return false;
  }

  /* The page-relative form of a route, where it has one. */
  function portableRoute(route) {
    if (!route) return route;
    var text = withoutPreviewToken(String(route));
    if (text.slice(0, 2) === "./") return text;
    var cut = text.search(/[?#]/);
    var path = cut === -1 ? text : text.slice(0, cut);
    var rest = cut === -1 ? "" : text.slice(cut);
    return isOwnPath(path) ? "./" + rest : text;
  }

  /*
   * The preview server's access token, taken out of a route.
   *
   * The server now moves the token out of the address bar as soon as it has
   * set its cookie, but before it did, the first page a reviewer opened
   * carried `?t=<token>` -- and a prototype records its address as the
   * screen a comment is on. The token is new every time the server starts,
   * so those comments were hidden in every later session and on the
   * published site. Only a `t` that has the token's own shape is removed,
   * so an application's own `?t=dark` is left alone.
   */
  function withoutPreviewToken(route) {
    return route
      .replace(/([?&])t=[a-z0-9]{24,32}(&|(?=#)|$)/, function (all, lead, tail) {
        return tail === "&" ? lead : "";
      })
      .replace(/\?(?=#|$)/, "");
  }

  function sameRoute(a, b) {
    return routeKey(a) === routeKey(b);
  }

  /*
   * A route as compared: page-relative, with its query parameters sorted.
   *
   * An application that keeps several things in the query writes them in
   * the order they were last set, so `?week=2&tab=home` and
   * `?tab=home&week=2` are one screen reached two ways. Compared as
   * strings they were two: the pin was hidden on the second, and a click on
   * its comment reloaded the page it was already on.
   */
  function routeKey(route) {
    var text = portableRoute(route);
    if (!text) return text;
    var cut = text.indexOf("#");
    var hash = cut === -1 ? "" : text.slice(cut);
    var rest = cut === -1 ? text : text.slice(0, cut);
    var q = rest.indexOf("?");
    if (q === -1) return text;
    var params = rest.slice(q + 1).split("&").filter(Boolean).sort();
    return rest.slice(0, q) + (params.length ? "?" + params.join("&") : "") + hash;
  }

  /*
   * A route as somewhere to send the browser. The page-relative form is
   * aimed at the page's own file by name rather than at `./`, which for a
   * page that is not an `index.html` would be its folder.
   */
  function routeHref(base) {
    var text = String(base || "");
    if (text.slice(0, 2) !== "./") return text;
    var file = String(PAGE || "").split("/").pop() || "";
    return encodeURIComponent(file) + text.slice(2);
  }

  /*
   * A comment with no route is from a page that is one document, or from a
   * review written before routes were recorded. Both are shown everywhere,
   * which is what they meant when they were written.
   */
  function onThisRoute(comment) {
    if (!comment.route) return true;
    return sameRoute(comment.route, currentRoute());
  }

  /* --- screens in frames ------------------------------------------- */

  /*
   * A prototype drawn inside a device.
   *
   * The common way to show an app "on a phone" is a page that draws the
   * phone and puts the app in an <iframe> as its screen. Both pages carry
   * this script, and until now each ran its own overlay: two toolbars, and
   * neither could pin anything across the glass -- the outer one saw only
   * an <iframe>, and the inner one was a toolbar squeezed into the screen.
   *
   * So the outer page reviews both. The inner copy stands down when it sees
   * it is framed by a reviewed page (the top of this script), and the outer
   * one reaches in: it hit-tests through the frame, stamps the screen's
   * blocks, measures them in its own coordinates and redraws when the
   * screen scrolls, changes or navigates. A comment left on the screen
   * carries `frame` (which <iframe>) and `froute` (where that frame was), as
   * a comment on a page carries `route`, so a pin left on screen two of the
   * app does not appear over screen one.
   *
   * Same origin only, which is what a published site is: the frame's own
   * document cannot be read otherwise, and such a frame is left alone.
   */
  var FRAME_DEPTH = 3;

  /** The window an element belongs to. */
  function viewOf(node) {
    var doc = node && (node.nodeType === 9 ? node : node.ownerDocument);
    return (doc && doc.defaultView) || window;
  }

  /** A frame's document, or null when it is not ours to read. */
  function frameDoc(frame) {
    try {
      var doc = frame.contentDocument;
      return doc && doc.documentElement ? doc : null;
    } catch (e) {
      return null;
    }
  }

  /*
   * The <iframe> a document is shown in, for a document this overlay reviews
   * through one, or null at the top. Takes a node or a document.
   */
  function frameOf(node) {
    var doc = node && (node.nodeType === 9 ? node : node.ownerDocument);
    if (!doc || doc === document) return null;
    try {
      var frame = doc.defaultView && doc.defaultView.frameElement;
      return frame || null;
    } catch (e) {
      return null;
    }
  }

  /*
   * What an <iframe> is called among its siblings, by the same preference
   * order as a page of a deck: what its author named it, then where it is.
   */
  function frameNameOf(frame) {
    if (frame.id) return "#" + frame.id;
    var name = frame.getAttribute("name");
    if (name) return "name=" + name;
    var title = frame.getAttribute("title");
    if (title) return "title=" + title;
    var all = frame.ownerDocument.getElementsByTagName("iframe");
    for (var i = 0; i < all.length; i++) {
      if (all[i] === frame) return "iframe:" + i + "/" + all.length;
    }
    return "iframe";
  }

  /** The key of the frame a document is in: names joined outermost first. */
  function frameKeyOf(doc) {
    var names = [];
    var frame = frameOf(doc);
    while (frame) {
      names.unshift(frameNameOf(frame));
      frame = frameOf(frame);
    }
    return names.length ? names.join(" > ") : null;
  }

  /*
   * Every same-origin frame under this page, nested ones included, as
   * `{ frame, doc, key }`.
   */
  function reviewFrames() {
    var out = [];
    (function walk(doc, depth) {
      if (depth > FRAME_DEPTH) return;
      var frames = doc.getElementsByTagName("iframe");
      for (var i = 0; i < frames.length; i++) {
        var inner = frameDoc(frames[i]);
        if (!inner || !inner.body) continue;
        out.push({ frame: frames[i], doc: inner, key: frameKeyOf(inner) });
        walk(inner, depth + 1);
      }
    })(document, 1);
    return out;
  }

  /** The document a comment was left in: the page's, or a frame's. */
  function docFor(comment) {
    if (!comment || !comment.frame) return document;
    var frames = reviewFrames();
    for (var i = 0; i < frames.length; i++) {
      if (frames[i].key === comment.frame) return frames[i].doc;
    }
    return null;
  }

  /*
   * Where a framed document is, relative to this page's folder.
   *
   * The screen of a device frame usually navigates between files of its
   * own -- `screens/home.html` to `screens/cart.html` -- while the <iframe>
   * element stays the same, so the frame alone does not say which screen a
   * comment is on. Relative, for the reason `route` is: the preview and the
   * published site put the folder under different prefixes.
   */
  function frameRouteOf(doc) {
    var view = doc && doc.defaultView;
    if (!view) return null;
    var place;
    try {
      place = view.location;
    } catch (e) {
      return null;
    }
    var path = String(place.pathname || "");
    var top = String(location.pathname || "");
    var dir = top.slice(0, top.lastIndexOf("/") + 1);
    if (dir && path.indexOf(dir) === 0) path = path.slice(dir.length);
    try {
      path = decodeURIComponent(path);
    } catch (e) {
      // Compared as it stands.
    }
    return path + String(place.search || "") + String(place.hash || "");
  }

  /** Whether a framed comment's frame is showing the screen it was left on. */
  function onFrameRoute(comment) {
    if (!comment.frame) return true;
    var doc = docFor(comment);
    if (!doc) return false;
    if (!comment.froute) return true;
    return frameRouteOf(doc) === comment.froute;
  }

  /*
   * Whether a framed comment's frame is showing the page it was left on,
   * for a prototype whose screens are siblings shown one at a time.
   *
   * The address is not enough there: such a prototype swaps screens without
   * changing it, so every screen has the same `froute`, and a click on a
   * comment had nowhere to go. `fview` is the frame's own deck key, the
   * same thing `view` is for a deck at the top, and it is matched the same
   * way -- see `onThisView`. A comment without one is on every screen of
   * its route, which is what it meant when it was written.
   */
  function onFrameView(comment) {
    if (!comment.frame || !comment.fview) return true;
    var doc = docFor(comment);
    if (!doc) return false;
    if (currentViewKey(doc) === comment.fview) return true;
    if (viewPagesShowing(comment.fview, doc)) return true;
    // As for a deck at the top; see `anchorOnShownPage`.
    return anchorOnShownPage(comment);
  }

  /* The frame is on the comment's address and on its page. */
  function onFrameScreen(comment) {
    return onFrameRoute(comment) && onFrameView(comment);
  }

  /*
   * A frame's content box in its parent window's coordinates, and how much
   * the frame is scaled. A device mockup commonly shrinks its screen with a
   * CSS transform, so a frame 390 wide may be drawn 300 wide, and every
   * point inside it has to be scaled on the way out.
   */
  function frameBox(frame) {
    var box = frame.getBoundingClientRect();
    var scale = frame.offsetWidth ? box.width / frame.offsetWidth : 1;
    if (!scale || !isFinite(scale)) scale = 1;
    var pad = { left: 0, top: 0 };
    var view = viewOf(frame);
    if (view.getComputedStyle) {
      var style = view.getComputedStyle(frame);
      pad.left = parseFloat(style.paddingLeft) || 0;
      pad.top = parseFloat(style.paddingTop) || 0;
    }
    var left = box.left + ((frame.clientLeft || 0) + pad.left) * scale;
    var top = box.top + ((frame.clientTop || 0) + pad.top) * scale;
    var width = (frame.clientWidth ? frame.clientWidth - pad.left : box.width / scale) * scale;
    var height = (frame.clientHeight ? frame.clientHeight - pad.top : box.height / scale) * scale;
    return { left: left, top: top, width: width, height: height, scale: scale };
  }

  /* A frame's content box -- its glass -- in this window's coordinates. */
  function glassOf(frame) {
    var near = frameBox(frame);
    var outer = frameOf(frame);
    if (!outer) return near;
    var lift = topRect(frame);
    var raw = frame.getBoundingClientRect();
    var k = raw.width ? lift.width / raw.width : 1;
    return {
      left: lift.left + (near.left - raw.left) * k,
      top: lift.top + (near.top - raw.top) * k,
      width: near.width * k,
      height: near.height * k,
      scale: near.scale * k,
    };
  }

  /*
   * An element's box in this window's coordinates, however many frames
   * deep it is. For an element of this page it is its own box.
   */
  function topRect(node) {
    var r = node.getBoundingClientRect();
    var rect = { left: r.left, top: r.top, width: r.width, height: r.height };
    var frame = frameOf(node);
    while (frame) {
      var outer = frameBox(frame);
      rect.left = outer.left + rect.left * outer.scale;
      rect.top = outer.top + rect.top * outer.scale;
      rect.width *= outer.scale;
      rect.height *= outer.scale;
      frame = frameOf(frame);
    }
    rect.right = rect.left + rect.width;
    rect.bottom = rect.top + rect.height;
    return rect;
  }

  /*
   * The part of the window an element can be seen through, in this window's
   * coordinates, or null for "not clipped by anything worth asking about".
   *
   * This is what keeps a pin with the thing it is on when that thing is
   * moved out of sight rather than hidden. A bottom sheet parked below the
   * window with a transform, a drawer slid off the side, a menu scrolled out
   * of its list: each is still displayed, opaque and in the document, so
   * every other test here says it is showing. What says otherwise is that
   * the point the pin would sit on is outside everything the element is
   * seen through -- an ancestor that clips its overflow, the window for
   * something held to the window, and the glass of a device frame.
   *
   * The document itself is not a clip. A paragraph below the fold is on the
   * page, and its pin scrolls into view with it.
   */
  function clipOf(node) {
    var clip = null;
    function cut(box) {
      if (!clip) {
        clip = { left: box.left, top: box.top, right: box.right, bottom: box.bottom };
        return;
      }
      clip.left = Math.max(clip.left, box.left);
      clip.top = Math.max(clip.top, box.top);
      clip.right = Math.min(clip.right, box.right);
      clip.bottom = Math.min(clip.bottom, box.bottom);
    }

    var el = node;
    while (el) {
      var doc = el.ownerDocument;
      var view = viewOf(el);
      var fixed = false;
      for (var at = el.parentNode; at && at.nodeType === 1; at = at.parentNode) {
        if (at === doc.body || at === doc.documentElement) break;
        if (!view.getComputedStyle) break;
        var style = view.getComputedStyle(at);
        if (!style) continue;
        if (style.position === "fixed") fixed = true;
        if (
          (style.overflowX && style.overflowX !== "visible") ||
          (style.overflowY && style.overflowY !== "visible")
        ) {
          var box = topRect(at);
          if (box.width || box.height) cut(box);
        }
      }
      if (!fixed && view.getComputedStyle) {
        var own = view.getComputedStyle(el);
        if (own && own.position === "fixed") fixed = true;
      }
      var frame = frameOf(el);
      if (frame) {
        // Inside a frame everything is clipped by the glass.
        var glass = glassOf(frame);
        cut({
          left: glass.left,
          top: glass.top,
          right: glass.left + glass.width,
          bottom: glass.top + glass.height,
        });
      } else if (fixed && hasLayout()) {
        var w = window.innerWidth || document.documentElement.clientWidth;
        var h = window.innerHeight || document.documentElement.clientHeight;
        if (w && h) cut({ left: 0, top: 0, right: w, bottom: h });
      }
      el = frame;
    }
    return clip;
  }

  /*
   * Whether a point, in this window's coordinates, can be seen. A little
   * slack, because a pin dropped on the very edge of a sheet should not
   * flicker as the sheet settles by a pixel.
   */
  function seenAt(clip, x, y) {
    if (!clip) return true;
    if (clip.right <= clip.left || clip.bottom <= clip.top) return false;
    var slack = 2;
    return (
      x >= clip.left - slack &&
      x <= clip.right + slack &&
      y >= clip.top - slack &&
      y <= clip.bottom + slack
    );
  }

  /* --- which page of a deck that is one file ------------------------- */

  /*
   * A deck or a prototype whose pages are not URLs.
   *
   * `currentRoute` above covers the applications that route through the
   * address bar, and misses the commonest single-file deck entirely: every
   * slide is in the document at once and one of them is shown, by a class,
   * a `hidden` attribute or a style. The address bar never moves, so every
   * comment in the file carried the same route, `onThisRoute` said yes to
   * all of them, and every pin in the deck drew at once -- over whichever
   * slide was up, and at the top-left corner for all the ones whose blocks
   * were hidden, since a `display:none` block measures as a zero box at the
   * document origin. That is the pile-up on the first page.
   *
   * What tells the pages apart is the thing the deck is already doing:
   * exactly one of a run of siblings is laid out and the rest are not. That
   * is a structural signature rather than a convention, so it reads a deck
   * built by hand, by a generator or by a framework without knowing which --
   * the same reason `currentRoute` reads `location` instead of asking a
   * router. Where the signature does not hold, nothing here fires and the
   * overlay behaves exactly as it did.
   */

  /*
   * A node's element children, as an array, without our own.
   *
   * The exclusion belongs here rather than at the two call sites, which is
   * the lesson of getting it wrong once: the scan skipped the host and the
   * naming did not, so a deck was found and then named `div:0/3` for two
   * slides. Both questions are asked of the same list, so there is one list.
   *
   * What it excludes is the overlay's host, a `div` appended to the body. On
   * a deck whose slides are also `div`s at the top level it would otherwise
   * sit in their group as a second shown member and one-of-many would never
   * hold -- the overlay would have hidden the pins by being there.
   */
  function childElements(node) {
    var kids = node && node.children ? node.children : [];
    var out = [];
    for (var i = 0; i < kids.length; i++) {
      if (kids[i].id === "osp-overlay-host") continue;
      // A deck's slide library (Edit mode's Insert offers its layouts) is
      // hidden beside the slides, and is not one of them.
      if (kids[i].hasAttribute && kids[i].hasAttribute("data-slide-library")) continue;
      out.push(kids[i]);
    }
    return out;
  }

  /*
   * Whether there is any layout here to measure.
   *
   * A box of no size is a good second opinion about a hidden element in a
   * browser and a wrong answer everywhere else: a document without a layout
   * engine reports no boxes for anything, so measuring would call every
   * element on the page hidden and suppress every pin. So the measurement
   * is only consulted where a measurement means something.
   *
   * Latched on rather than sampled each time, because the answer only ever
   * goes one way: a document that has been laid out once does not stop
   * being laid out, and an element that genuinely has no box would
   * otherwise keep the question open forever.
   */
  var sawLayout = false;
  /** Latched by `showing` when a pin's anchor turns out not to scroll. */
  var sawFixed = false;
  function hasLayout() {
    if (sawLayout) return true;
    var body = document.body;
    sawLayout = !!(
      body &&
      (body.offsetWidth || body.offsetHeight || body.getClientRects().length)
    );
    return sawLayout;
  }

  /*
   * Whether this element itself is shown, saying nothing about its parents.
   *
   * A deck hides a page in several ways that do not answer each other --
   * `display:none`, the `hidden` attribute, `aria-hidden`, a page faded out
   * with `visibility` or `opacity` -- and the faded one is why the computed
   * style has to be read at all: it has boxes in exactly the usual place and
   * would otherwise read as the page on screen.
   *
   * Self only, because the one caller that walks over many elements already
   * knows the parent is shown: it only ever descends into shown children.
   * An ancestor walk per element would multiply the whole scan by the depth
   * of the document for an answer already in hand.
   */
  function shownSelf(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.hasAttribute("hidden")) return false;
    if (el.getAttribute("aria-hidden") === "true") return false;

    // The element's own window: one inside a frame is styled by that
    // frame's stylesheets, and asking this window about it is asking the
    // wrong document.
    var view = viewOf(el);
    if (view.getComputedStyle) {
      var style = view.getComputedStyle(el);
      if (style) {
        if (style.display === "none") return false;
        if (style.visibility === "hidden" || style.visibility === "collapse") {
          return false;
        }
        if (style.opacity === "0") return false;
      }
    }

    if (hasLayout()) {
      if (!(el.offsetWidth || el.offsetHeight || el.getClientRects().length)) {
        return false;
      }
    }

    return true;
  }

  /*
   * Whether this element is shown, parents included.
   *
   * For the one place that asks about a single element out of context -- a
   * pin's own block, which may be anywhere -- where a slide hidden three
   * levels up is exactly the case that matters.
   */
  function showing(el) {
    var node = el;
    while (node) {
      for (; node && node.nodeType === 1; node = node.parentNode) {
        if (!shownSelf(node)) return false;
        if (!sawFixed && node.ownerDocument === document && heldToViewport(node)) {
          sawFixed = true;
        }
      }
      // Out of a frame's document and on through the <iframe> it is in: a
      // phone frame that is hidden hides everything on its screen.
      node = frameOf(node);
    }
    return true;
  }

  /*
   * Whether anything a pin hangs from is held to the viewport rather than to
   * the page.
   *
   * The pins are drawn in document space, and the comment on the listener
   * for reflow says positions are "already scroll-invariant" because the
   * layer scrolls with the document. That is true of a paragraph and false
   * of a dialog: `position: fixed` means the element does not move in the
   * window and therefore *does* move on the page, so a pin on a modal
   * stayed where the page said while the modal stayed where the window said,
   * and the two came apart by exactly the scroll distance. Measured in a
   * browser: a dialog sitting still at 189px while its two pins went from
   * 302 and 300 down to -139 and -141.
   *
   * Noticed here because this walk is already happening -- `showing` reads
   * the computed style of every ancestor of every pin's anchor -- and
   * latched, so the question is asked until the answer is yes and never
   * again. A page with nothing fixed on it never pays for the scroll
   * listener below, which is most pages the overlay is on.
   */
  function heldToViewport(node) {
    var view = viewOf(node);
    if (!view.getComputedStyle) return false;
    var style = view.getComputedStyle(node);
    if (!style) return false;
    return style.position === "fixed" || style.position === "sticky";
  }

  /*
   * What a page of a deck is called, preferring whatever the author wrote.
   *
   * An `id` first, because that is what a deck gives its slides and what a
   * link to one uses, so it survives the edits a hash of the slide's own
   * words would not -- a pin should not be lost because a typo on the slide
   * got fixed. Then the attributes generators write.
   *
   * The position is the last resort and the only positional thing in here,
   * which the rest of this file is at some pains to avoid. It carries the
   * tag and the sibling count beside it so that inserting a slide above
   * changes every key below rather than quietly handing one slide's name to
   * the next: a lost pin is reported, and a pin moved onto somebody else's
   * slide is not.
   */
  var VIEW_ATTRS = [
    "data-osp-view",
    "data-slide",
    "data-page",
    "data-view",
    "data-step",
    "data-index",
    "name",
    "aria-label",
  ];

  function viewKeyOf(el) {
    if (el.id) return "#" + el.id;
    for (var i = 0; i < VIEW_ATTRS.length; i++) {
      var value = el.getAttribute(VIEW_ATTRS[i]);
      if (value) return VIEW_ATTRS[i] + "=" + value;
    }
    var kids = childElements(el.parentNode);
    var at = 0;
    for (var k = 0; k < kids.length; k++) if (kids[k] === el) at = k;
    return el.tagName.toLowerCase() + ":" + at + "/" + kids.length;
  }

  /*
   * How much of somebody else's document this will walk before giving up.
   *
   * It runs on a timer over a page nobody here wrote, so it has to have a
   * ceiling. Breadth first, so the ceiling costs the right thing: a deck's
   * pages are siblings a level or two down and are always reached, and what
   * a budget runs out on is the depths of the one page that is open, where
   * there is nothing left to find.
   */
  var VIEW_SCAN_LIMIT = 600;

  /*
   * The page showing now, as a key, or "" when this document is not a deck.
   *
   * Every level with one child shown and at least one hidden contributes its
   * shown child's name, so a deck inside a tab panel reads as both and the
   * two are told apart. Anything less clear-cut than one-of-many is not a
   * deck: a list with one hidden row is a list, and guessing at it would
   * hide pins on an ordinary page, which is a worse bug than the one this
   * fixes.
   */
  /*
   * Every run of siblings in the document that behaves like a deck.
   *
   * Returns `{ members, shown }` per run: the pages, and the one of them
   * that is up. Both questions the overlay asks about pages are answered
   * from this one walk -- which page is showing, and which element is a
   * given page -- so the two cannot disagree about what a deck is.
   */
  function deckGroups(inDoc) {
    var doc = inDoc || document;
    /*
     * A framed screen is an application whatever the page around it is, as
     * in `contextOf`: a phone prototype whose screens are siblings shown
     * one at a time is a deck to this walk, inside its frame.
     */
    if (doc === document && !STAMP_AT_RUNTIME) return [];
    if (!doc.body) return [];

    var found = [];
    var queue = [doc.body];
    var seen = 0;

    while (queue.length && seen < VIEW_SCAN_LIMIT) {
      var kids = childElements(queue.shift());

      /*
       * Grouped by tag name before anything is decided.
       *
       * A deck's pages are alike -- a run of `section`s, a run of `div`s --
       * and what sits beside them is not: the footer that stays put, the
       * nav, the progress bar. Asking the question of a whole level failed
       * exactly there, because two shown children is not one-of-many, so a
       * deck with a persistent footer read as no deck at all. Asking it of
       * each run of same-tag siblings separately puts the footer in a group
       * of its own, where it is ignored for being alone.
       */
      var groups = Object.create(null);
      var order = [];
      var shown = [];

      for (var i = 0; i < kids.length; i++) {
        seen++;
        // Self only: this level's parent is already known to be shown,
        // since the walk never descends into one that is not.
        var up = shownSelf(kids[i]);
        if (up) shown.push(kids[i]);

        var tag = "t" + kids[i].tagName.toLowerCase();
        if (!groups[tag]) {
          groups[tag] = { shown: [], members: [] };
          order.push(tag);
        }
        groups[tag].members.push(kids[i]);
        if (up) groups[tag].shown.push(kids[i]);
      }

      for (var g = 0; g < order.length; g++) {
        var group = groups[order[g]];
        var hidden = group.members.length - group.shown.length;
        if (group.shown.length === 1 && hidden >= 1) {
          found.push({ members: group.members, shown: group.shown[0] });
        }
      }

      for (var j = 0; j < shown.length; j++) queue.push(shown[j]);
    }

    return found;
  }

  function currentViewKey(inDoc) {
    var groups = deckGroups(inDoc);
    var parts = [];
    for (var i = 0; i < groups.length; i++) parts.push(viewKeyOf(groups[i].shown));

    // Sorted, so the key is about which pages are open and not about the
    // order a walk happened to meet them in.
    parts.sort();
    return parts.join(">");
  }

  /** The key as of the last check. Read by everything; written by `checkView`. */
  var viewKey = currentViewKey();

  /** True when the page on screen changed, having recorded that it did. */
  function checkView() {
    var next = currentViewKey();
    if (next === viewKey) return false;
    viewKey = next;
    return true;
  }

  /*
   * A comment belongs to the page of the deck that was showing when it was
   * dropped -- not to the page its block happens to sit in. The two differ
   * for a block the deck shows on every page, a footer or a slide number,
   * and the page that was on screen is the honest answer there: the comment
   * was about the footer *on slide three*.
   *
   * No view means a document that was not a deck when the pin was dropped,
   * or a review written before this existed. Both are shown wherever their
   * page is shown, which is what they meant at the time.
   */
  function onThisView(comment) {
    if (!comment.view) return true;
    if (comment.view === viewKey) return true;
    if (viewPagesShowing(comment.view)) return true;
    return anchorOnShownPage(comment);
  }

  /*
   * The comment's own block is on screen, inside the page that is showing.
   *
   * A view key names the shown member of *every* one-of-many run in the
   * document, and in an application most of those runs are incidental: a
   * banner that rotates, an empty state beside its list, a sheet that was
   * open when the pin went down. Any one of them differing later made the
   * key differ, and the pin was hidden on the very screen it was left on --
   * while the card, which is placed off the block, opened beside the spot
   * where it should have been.
   *
   * A block that is showing, inside a page that is showing, is on that
   * page; that is the whole of what the key was standing in for. Only
   * inside one: a block outside every page -- a deck's footer, shown on all
   * of them -- proves nothing about which page it was left on, and keeps
   * the key's answer.
   */
  /*
   * Whether the comment's own block is on screen: the test of having
   * arrived, rather than whether a pin is drawn. On an application a pin is
   * drawn at its stored point when its block is missing (see `spot`), so
   * a pin says nothing about which screen is up.
   */
  function reached(comment) {
    if (comment.block) {
      var target = anchorFor(comment);
      return !!target && showing(target);
    }
    if (comment.context) return contextOpen(comment);
    return true;
  }

  function anchorOnShownPage(comment) {
    var target = anchorFor(comment);
    if (!target || !showing(target)) return false;
    var groups = deckGroups(target.ownerDocument);
    for (var i = 0; i < groups.length; i++) {
      if (groups[i].shown.contains(target)) return true;
    }
    return false;
  }

  /*
   * Whether the pages a view key names are on screen, asked of the document
   * rather than of the key.
   *
   * The key is a comparison of *sets*: which pages are up, all of them, in
   * one string. That is the right thing for turning a deck and the wrong
   * thing for deciding whether one pin belongs here, and a prototype is
   * where the difference shows. Two dialogs as siblings of the screen are a
   * run of same-tag siblings with one of them shown, so they read as a deck
   * -- and the moment the reviewer opens the second one, two are shown, the
   * run stops looking like a deck, the key goes empty, and a pin on a panel
   * that is plainly open in front of them disappears. Found in a browser;
   * jsdom cannot show it, since it was the second dialog opening that did it.
   *
   * So a key that does not match is asked the narrower question: is the
   * element each part of it names in the document and on screen? Only ever
   * turning a no into a yes, and only on the evidence of the element itself.
   *
   * A positional part -- `section:1/7`, a slide nobody named -- cannot be
   * resolved on its own, which is as it should be: the whole reason that
   * form carries the tag and the count is that an index is not an identity.
   * Those keep the comparison they had.
   */
  function viewPagesShowing(key, inDoc) {
    var parts = String(key).split(">");
    for (var i = 0; i < parts.length; i++) {
      if (!contextNode(parts[i], inDoc)) return false;
    }
    return true;
  }

  /* --- what a comment is inside ------------------------------------- */

  /*
   * The thing a pin was dropped inside, which is what it shows and hides
   * with.
   *
   * `view` above answers this for a deck, where the pages are siblings and
   * exactly one of them is up. A prototype is not shaped like that. A
   * dialog, a side panel, a menu, a sheet, a toast: each one is shown *over*
   * the screen rather than instead of it, so two things are laid out at once
   * and nothing in the deck signature fires. Then it closes, and it closes
   * in one of two ways -- hidden where it stands, or taken out of the
   * document altogether -- and a pin left in it used to survive both:
   *
   *   - A pin anchored to a block inside it was already handled for the
   *     first way, since `showing` walks the ancestors. The second way fell
   *     through to the point the pin was dropped on, because a block that is
   *     not in the document reads exactly like a block whose text has
   *     changed, and that is a case we deliberately keep the pin for.
   *   - A pin on a *control* had no anchor at all, which was the larger
   *     half: the vocabulary we stamped was prose, and a dialog is buttons.
   *     `UI_BLOCKS` is the other half of this fix.
   *
   * So a comment records what it was inside as well as what it was on: the
   * nearest ancestor that can be named without counting siblings -- an
   * `id`, or one of the attributes a generator writes. Named rather than
   * positional because a context has to be found again in a document that
   * has been re-rendered since, where an index is a different element and a
   * name is the same one.
   *
   * The rule that follows is the whole feature, and it is one line in
   * `spot`: **a pin draws only while its context is in the document and on
   * screen.** Hidden in place, hidden three levels up, or unmounted -- all
   * three are "not showing" to the same function.
   *
   * It is also what makes the stored point meaningful again. A point in
   * document space is a claim about where the page was, and a dialog is
   * centred in the viewport rather than placed on the page -- so the
   * coordinates of a pin in one are wrong as soon as anything scrolls. The
   * fraction across its context is not, which is `cx`/`cy`, and it is the
   * same reasoning as `rx`/`ry` against a block one level up.
   *
   * A comment with no context behaves exactly as it did: either nothing
   * above it could be named, or it was written before this existed.
   */

  /*
   * How far up to look. A context is a dialog or a panel, which is a handful
   * of levels above whatever was clicked; walking to the root of a deeply
   * wrapped application would find the outermost frame every time, which
   * names a context that can never close and is therefore no context at all.
   */
  var CONTEXT_LIMIT = 12;

  function contextKeyOf(el) {
    if (el.id) return "#" + el.id;
    for (var i = 0; i < VIEW_ATTRS.length; i++) {
      var value = el.getAttribute(VIEW_ATTRS[i]);
      if (value) return VIEW_ATTRS[i] + "=" + value;
    }
    return popupKeyOf(el);
  }

  /*
   * A name for a sheet, a popup or a menu that its author did not name.
   *
   * Most of them are not named: a bottom sheet is a `div class="sheet"`, a
   * popover a `div class="popover is-open"`. Without a key, a pin dropped
   * in one had no context, and when the sheet was taken out of the document
   * on close -- which is how most frameworks close one -- the pin fell back
   * to the point it was dropped on and stayed there, over the page the
   * sheet had covered.
   *
   * So something that *says* it comes and goes is keyed by what it says it
   * is: its tag and its classes, without the ones that only describe its
   * state, since `sheet is-open` and `sheet` are the same sheet open and
   * shut. Or by its role, when that is all there is. Only these: keying any
   * unnamed `div` would make every wrapper a context, and a wrapper never
   * closes.
   */
  var POPUP_ROLES = /^(dialog|alertdialog|menu|listbox|tooltip)$/;
  var POPUP_CLASS =
    /(^|[-_])(modal|sheet|bottomsheet|drawer|popup|popover|dialog|dropdown|menu|toast|tooltip|overlay|lightbox|snackbar)([-_]|$)/i;
  var STATE_CLASS =
    /^(is|has)-|(^|[-_])(open|opened|active|show|shown|showing|visible|in|out|enter|entering|entered|leave|leaving|exit|exiting|hidden|closed|closing|expanded|collapsed|on|off|up|down|animating|animated|transition|transitioning)$/i;

  function stableClasses(el) {
    var raw = String(el.getAttribute("class") || "").split(/\s+/);
    var out = [];
    for (var i = 0; i < raw.length; i++) {
      if (raw[i] && !STATE_CLASS.test(raw[i])) out.push(raw[i]);
    }
    return out.sort();
  }

  function popupKeyOf(el) {
    var tag = el.tagName.toLowerCase();
    var role = el.getAttribute("role") || "";
    var classes = stableClasses(el);
    var says =
      tag === "dialog" ||
      POPUP_ROLES.test(role) ||
      el.getAttribute("aria-modal") === "true" ||
      el.hasAttribute("popover");
    for (var i = 0; !says && i < classes.length; i++) {
      if (POPUP_CLASS.test(classes[i])) says = true;
    }
    if (!says) return "";
    if (classes.length) return "~" + tag + "." + classes.join(".");
    if (role) return "~" + tag + "[role=" + role + "]";
    return "~" + tag;
  }

  /* Whether an element is what a `~` key describes. */
  function matchesPopupKey(el, key) {
    return popupKeyOf(el) === key;
  }

  /*
   * What a point is inside, as a key, or null for a point inside nothing
   * that can be named.
   *
   * Recorded only on a page stamped at runtime, like `route` and `view`:
   * a page the build rendered is one document that is all on screen at once,
   * and there is nothing in it that opens and closes.
   */
  function contextOf(node) {
    var doc = node && node.ownerDocument ? node.ownerDocument : document;
    /*
     * A framed screen is an application whatever the page around it is: a
     * prototype embedded in a note opens sheets and popups exactly as it
     * does on a page of its own, though the note around it does not.
     */
    if (!STAMP_AT_RUNTIME && doc === document) return null;
    var up = 0;
    for (var el = node; el && el.nodeType === 1; el = el.parentNode) {
      if (el === doc.body || el === doc.documentElement) break;
      if (++up > CONTEXT_LIMIT) break;
      var key = contextKeyOf(el);
      if (key) return key;
    }
    return null;
  }

  /*
   * The element a context key names and that is on screen now, or null.
   *
   * Matched by reading the attribute rather than by building a selector
   * from the key: a value may hold a quote, a bracket or a space, and
   * escaping somebody else's attribute value into CSS correctly is a job
   * with no upside here.
   *
   * Where a key names more than one element -- two panels with the same
   * `aria-label`, which is somebody else's bug and not ours to fail on --
   * the one that is showing wins. Erring that way on purpose: a pin drawn
   * for a context that is open somewhere is the behaviour this had before,
   * and a pin wrongly hidden is a comment the reviewer cannot find.
   */
  function contextNode(key, inDoc) {
    var nodes = contextNodes(key, inDoc);
    for (var j = 0; j < nodes.length; j++) {
      if (showing(nodes[j]) && inSight(nodes[j])) return nodes[j];
    }
    return null;
  }

  /* Every element a context key names, shown or not. */
  function contextNodes(key, inDoc) {
    if (!key) return [];
    var doc = inDoc || document;
    var text = String(key);
    var nodes = [];

    if (text.charAt(0) === "#") {
      var one = doc.getElementById(text.slice(1));
      if (one) nodes.push(one);
    } else if (text.charAt(0) === "~") {
      var tag = text.slice(1).split(/[.\[]/)[0] || "*";
      var candidates = doc.getElementsByTagName(tag);
      for (var c = 0; c < candidates.length; c++) {
        if (matchesPopupKey(candidates[c], text)) nodes.push(candidates[c]);
      }
    } else {
      var eq = text.indexOf("=");
      if (eq === -1) return [];
      var name = text.slice(0, eq);
      var value = text.slice(eq + 1);
      var found = doc.querySelectorAll("[" + name + "]");
      for (var i = 0; i < found.length; i++) {
        if (found[i].getAttribute(name) === value) nodes.push(found[i]);
      }
    }

    return nodes;
  }

  /*
   * Whether any of an element can be seen through what clips it.
   *
   * A sheet closed by sliding it below the window is still displayed and
   * opaque, so `showing` calls it open -- and a comment in it was listed
   * as if its pin were on screen, with nothing to say where it had gone.
   * Its box lies wholly outside the window it is held to, which is what
   * "closed" means for something that closes by moving.
   */
  function inSight(el) {
    if (!hasLayout()) return true;
    var clip = clipOf(el);
    if (!clip) return true;
    var box = topRect(el);
    var w = Math.min(box.right, clip.right) - Math.max(box.left, clip.left);
    var h = Math.min(box.bottom, clip.bottom) - Math.max(box.top, clip.top);
    return w > 1 && h > 1;
  }

  /* --- bringing back what a comment is about ------------------------ */

  /*
   * A comment opened from the panel whose sheet, drawer or popup is shut.
   *
   * The pin cannot be drawn, and "sheet (closed)" says where it is without
   * showing it. So the overlay puts the thing back on screen, in one of two
   * ways depending on how the prototype shut it.
   *
   * **Still in the page, hidden or parked.** Most sheets and drawers close
   * by a class or a style, and stay in the document. When a pin is dropped
   * in one, the attributes that make it open are recorded -- on it and on a
   * few ancestors, since the open state is often on a wrapper -- and opening
   * the comment writes them back. The same trick as turning a deck to a
   * slide: the result is a state the prototype itself produced, in its own
   * vocabulary. It is undone when the card closes, and only where the
   * prototype has not since changed the attribute itself.
   *
   * **Taken out of the page.** A popup a script built on a tap and removed
   * on the next can only be built again by the prototype. So the tap that
   * was made just before the pin was dropped is remembered, and the card
   * offers to make it again. Offered rather than done, because it runs the
   * prototype's own code, and the tap that opened a confirmation may be the
   * one that deletes something.
   */
  var REVEAL_ATTRS = [
    "class",
    "style",
    "hidden",
    "open",
    "inert",
    "aria-hidden",
    "aria-expanded",
    "data-state",
    "data-open",
    "data-visible",
  ];
  var REVEAL_DEPTH = 4;
  var REVEAL_VALUE_LIMIT = 600;

  /* The open state of a context: its own attributes, then its ancestors'. */
  function revealStateOf(holder) {
    var doc = holder.ownerDocument;
    var out = [];
    var el = holder;
    for (var level = 0; level < REVEAL_DEPTH; level++) {
      if (!el || el.nodeType !== 1 || el === doc.body || el === doc.documentElement) break;
      var attrs = {};
      for (var i = 0; i < REVEAL_ATTRS.length; i++) {
        var value = el.getAttribute(REVEAL_ATTRS[i]);
        if (value !== null) attrs[REVEAL_ATTRS[i]] = String(value).slice(0, REVEAL_VALUE_LIMIT);
      }
      out.push(attrs);
      el = el.parentNode;
    }
    return out;
  }

  var peek = null;

  /* Puts a closed context back the way it was when the pin was dropped. */
  function peekFor(comment) {
    if (peek && peek.id === comment.id) return true;
    endPeek();
    if (!comment.context || !comment.reveal || !comment.reveal.length) return false;
    if (!contextClosed(comment)) return false;
    var doc = docFor(comment);
    if (!doc) return false;
    // Of several sheets with the same key, the one the comment's block is in.
    var holders = contextNodes(comment.context, doc);
    var target = anchorFor(comment);
    var holder = holders[0];
    for (var h = 0; target && h < holders.length; h++) {
      if (holders[h].contains(target)) holder = holders[h];
    }
    if (!holder) return false;

    var changes = [];
    var el = holder;
    for (var level = 0; level < comment.reveal.length; level++) {
      if (!el || el.nodeType !== 1 || el === doc.body) break;
      var saved = comment.reveal[level] || {};
      for (var i = 0; i < REVEAL_ATTRS.length; i++) {
        var name = REVEAL_ATTRS[i];
        var want = Object.prototype.hasOwnProperty.call(saved, name) ? saved[name] : null;
        var have = el.getAttribute(name);
        if (want === have) continue;
        changes.push({ el: el, name: name, before: have, after: want });
        if (want === null) el.removeAttribute(name);
        else el.setAttribute(name, want);
      }
      el = el.parentNode;
    }
    if (!changes.length) return false;
    peek = { id: comment.id, changes: changes };
    return true;
  }

  /*
   * Undoes a peek, newest change first. An attribute the prototype has
   * written since is the prototype's, and is left as it is.
   */
  function endPeek() {
    if (!peek) return;
    var changes = peek.changes;
    peek = null;
    for (var i = changes.length - 1; i >= 0; i--) {
      var change = changes[i];
      if (!change.el.isConnected) continue;
      if (change.el.getAttribute(change.name) !== change.after) continue;
      if (change.before === null) change.el.removeAttribute(change.name);
      else change.el.setAttribute(change.name, change.before);
    }
  }

  /*
   * The last tap a reviewer made on the page, as the block it landed on. It
   * is what a pin dropped a moment later in something that had just opened
   * records as that thing's opener.
   */
  /*
   * A few taps, not one. The tap that raised a sheet is often followed by
   * taps inside it -- a switch flipped, a field focused -- before the pin
   * goes down, and keeping only the last one lost the opener to them.
   *
   * Ten minutes, not two: reading a sheet and deciding what to say about it
   * takes longer than two, and the opener was being dropped for it.
   */
  var taps = [];
  var TAP_MEMORY_MS = 600000;
  // Room for a trail and the taps around it; see `trailTo`.
  var TAP_LIMIT = 16;
  var TRAIL_LIMIT = 6;

  function noteTap(event) {
    if (mode !== "view") return;
    var target = event.target;
    if (!target || target.nodeType !== 1 || target === host) return;
    var block = nearestBlock(target);
    if (!block) return;
    taps.push({
      node: block,
      block: block.getAttribute(BLOCK_ATTR),
      text: clip(block.textContent),
      doc: block.ownerDocument,
      // Where it was made, read before the tap has had any effect.
      place: placeOf(block.ownerDocument),
      at: Date.now(),
    });
    if (taps.length > TAP_LIMIT) taps.shift();
  }

  /*
   * The address a document is at, as a trail compares it: the page's own
   * route at the top, the frame and its screen inside one.
   */
  function placeOf(doc) {
    if (doc === document) return String(routeKey(currentRoute()) || "");
    return (frameKeyOf(doc) || "") + "@" + frameRouteOf(doc);
  }

  /*
   * The taps that led from the comment's address to the screen it was left
   * on: every recent tap made since the address was last what it is now,
   * oldest first.
   *
   * The address is the one way back the overlay has, and it reaches only
   * what the address names. A prototype that opens a detail screen or a
   * step without changing its address has screens the address cannot tell
   * apart, and the only way to one of them is the taps that got there. So
   * they are kept, and made again when the comment is opened (`chaseMark`)
   * -- only while the comment's block is not yet on screen, so a trail is
   * never walked for a comment already in sight.
   *
   * Left out: taps inside the sheet the pin is in, which were on the sheet
   * and not on the way to it. The tap that opened the sheet stays in, as
   * the last step: a "context" is any named ancestor, and one that never
   * closes -- an app's `#app` wrapper -- has the last tap for its opener
   * when that tap was really the step to this screen. The walk hands over
   * to the opener only while the context is actually shut.
   */
  function trailTo(doc, holder) {
    var here = placeOf(doc);
    var now = Date.now();
    var out = [];
    for (var i = taps.length - 1; i >= 0; i--) {
      var tap = taps[i];
      if (tap.doc !== doc) continue;
      if (now - tap.at >= TAP_MEMORY_MS) break;
      // Made at another address: the trail starts after it.
      if (tap.place !== here) break;
      if (!tap.block) continue;
      if (holder && tapInside(tap, holder)) continue;
      out.unshift({ block: tap.block, text: tap.text });
    }
    return out.slice(-TRAIL_LIMIT);
  }

  function tapInside(tap, holder) {
    return tap.node.isConnected
      ? holder.contains(tap.node)
      : !!holder.querySelector("[" + BLOCK_ATTR + '="' + cssQuote(tap.block) + '"]');
  }

  /*
   * The tap that opened `holder`: the newest recent tap on its screen that
   * was outside it.
   *
   * The tapped element is not required to still be in the page. A
   * prototype that redraws its controls on every change -- a toolbar
   * that sets its own innerHTML -- has replaced the button by the time the
   * pin goes down, and that is no reason to forget the tap: the opener is
   * kept as a block id and looked up again when it is replayed. For such a
   * tap "outside" is asked of the id instead, so a redrawn button inside
   * the sheet is still not taken for the one that raised it.
   */
  function openerTap(holder, doc) {
    var now = Date.now();
    for (var i = taps.length - 1; i >= 0; i--) {
      var tap = taps[i];
      if (tap.doc !== doc || !tap.block) continue;
      if (now - tap.at >= TAP_MEMORY_MS) break;
      if (!tapInside(tap, holder)) return tap;
    }
    return null;
  }

  function cssQuote(value) {
    return String(value).replace(/["\\]/g, "\\$&");
  }

  document.addEventListener("click", noteTap, true);

  /* The element a comment's opener names, now, in the comment's document. */
  function openerNode(comment) {
    if (!comment.opener || !comment.opener.block) return null;
    return tappedNode(comment, comment.opener.block);
  }

  /* The element a recorded tap landed on, now, in the comment's document. */
  function tappedNode(comment, id) {
    var doc = docFor(comment);
    if (!doc) return null;
    var map = comment.frame ? blocksFor(comment) : blocks;
    var direct = map[id];
    if (direct) return direct;
    // Renumbered, as a row's buttons are when the list above them changes:
    // the same rule as an anchor, one candidate or none.
    var base = baseOf(id);
    var found = null;
    for (var key in map) {
      if (!Object.prototype.hasOwnProperty.call(map, key)) continue;
      if (baseOf(key) !== base && key !== base) continue;
      if (found) return null;
      found = map[key];
    }
    return found;
  }

  /* Makes the opening tap again, then waits for the pin to appear. */
  function replayOpener(comment) {
    if (!tapOpener(comment)) return false;
    chaseMark(comment, true);
    return true;
  }

  /* The opening tap alone, for a caller that is already waiting on the pin. */
  function tapOpener(comment) {
    return tapNode(openerNode(comment));
  }

  function tapNode(node) {
    if (!node) return false;
    if (typeof node.click === "function") node.click();
    else node.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    return true;
  }

  /** Whether a comment's context is on screen, or it has none to be in. */
  function contextOpen(comment) {
    if (!comment.context) return true;
    return !!holderFor(comment);
  }

  /*
   * The on-screen element a comment's context names, for this comment.
   *
   * A `#id` or attribute key names one thing. A `~` key does not: every
   * bottom sheet in a prototype is a `div.sheet`, so "is a `~div.sheet`
   * showing" was answered yes by whichever sheet was up. A comment left in
   * the filters sheet then read as open while the share sheet was showing,
   * found no block, and told the reviewer its block had been rewritten --
   * with no offer to open the sheet it was really in.
   *
   * So for a `~` key the comment's own block decides, when it can be found:
   * the context is open only if a showing match holds it (or, for a pin on
   * a popover's padding anchored to the section around it, is held by it).
   * A block that cannot be found at all decides nothing, and the first
   * showing match stands, as before -- the sheet may be the right one with
   * its text rewritten, and `whyLost` says both possibilities.
   */
  function holderFor(comment) {
    if (!comment.context) return null;
    var doc = docFor(comment);
    if (!doc) return null;
    var key = String(comment.context);
    if (key.charAt(0) !== "~" || !comment.block) return contextNode(key, doc);
    var target = anchorFor(comment);
    if (!target) return contextNode(key, doc);
    var nodes = contextNodes(key, doc);
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      if (!(node.contains(target) || target.contains(node))) continue;
      if (showing(node) && inSight(node)) return node;
    }
    return null;
  }

  /** The one case a reviewer needs told: it is in something, and it is shut. */
  function contextClosed(comment) {
    // On a screen the frame is not showing, nothing about it is known --
    // "closed" would send the reviewer looking for a dialog to open.
    if (comment.frame && !onFrameScreen(comment)) return false;
    return !!comment.context && !contextOpen(comment);
  }

  /*
   * Which contexts are open, as a key, so a change can be noticed.
   *
   * The same shape as `viewKey` and for the same reason: a dialog opening
   * is a change to what the overlay should be drawing, and nothing in the
   * document tells us so directly. Only the contexts comments were actually
   * left in are asked about, so a page with no comments in anything costs
   * nothing per check.
   */
  function contextSignature() {
    var rows = mine();
    var keys = [];
    var seenKey = Object.create(null);

    var probe = Object.create(null);
    for (var i = 0; i < rows.length; i++) {
      if (!rows[i].context) continue;
      // The frame is part of the key: the same `#menu` on two screens is two
      // menus.
      var key = (rows[i].frame ? rows[i].frame + " | " : "") + rows[i].context;
      if (seenKey[key]) continue;
      seenKey[key] = true;
      keys.push(key);
      probe[key] = rows[i];
    }

    keys.sort();
    var out = [];
    for (var k = 0; k < keys.length; k++) {
      out.push(keys[k] + (contextOpen(probe[keys[k]]) ? "+" : "-"));
    }
    // Which screen each frame is on, so a frame navigating is a change too.
    var frames = reviewFrames();
    for (var f = 0; f < frames.length; f++) {
      // And which of its pages, for a screen that swaps them in place.
      out.push(
        frames[f].key + "@" + frameRouteOf(frames[f].doc) + "|" + currentViewKey(frames[f].doc),
      );
    }
    return out.join(">");
  }

  var contextState = "";

  /** True when something a comment was left in opened or closed. */
  function checkContexts() {
    var next = contextSignature();
    if (next === contextState) return false;
    contextState = next;
    return true;
  }

  /*
   * Turning the deck to one of its pages.
   *
   * The overlay cannot ask the deck to do this. A deck is somebody else's
   * script with its own idea of which slide is up, and there is no method
   * to call: the only thing it ever does is change an attribute on the
   * pages themselves. So that is what this does -- it reproduces the change
   * rather than inventing one.
   *
   * The state is **swapped** rather than written. Whatever makes the page
   * that is up shown becomes the target's, and whatever makes the target
   * hidden becomes the old one's, across the handful of attributes a deck
   * carries it on. Two things follow from doing it that way and neither
   * holds if the overlay writes its own `display` instead. The vocabulary
   * is the deck's own, so nothing here has to know whether this deck hides
   * a page with a class, a style, an attribute or `aria-hidden`. And the
   * result is a state the deck itself could have produced, so the deck is
   * not broken by having been moved: its own counter is now out of step,
   * and the reviewer's next Prev or Next rewrites every page and puts it
   * back in step. An inline `display` of ours would outrank a class the
   * deck toggles and break its navigation for good.
   *
   * What it costs: where two pages differ in some *other* way carried on
   * one of these attributes -- a theme class on the same `class` attribute
   * -- that swaps too. A deck that does this is rare, the effect is visible
   * rather than silent, and the next page turn clears it.
   */
  var VIEW_STATE_ATTRS = [
    "class",
    "style",
    "hidden",
    "open",
    "aria-hidden",
    "aria-selected",
    "aria-current",
    "aria-expanded",
    "data-active",
    "data-state",
    "data-current",
    "data-visible",
  ];

  function swapAttr(a, b, name) {
    var from = a.getAttribute(name);
    var to = b.getAttribute(name);
    if (from === to) return;
    if (to === null) a.removeAttribute(name);
    else a.setAttribute(name, to);
    if (from === null) b.removeAttribute(name);
    else b.setAttribute(name, from);
  }

  function swapViewState(from, to) {
    for (var i = 0; i < VIEW_STATE_ATTRS.length; i++) {
      swapAttr(from, to, VIEW_STATE_ATTRS[i]);
    }
  }

  /*
   * Shows the page a key names, and says whether it got there.
   *
   * A round per level, because a page nested inside another deck cannot be
   * reached until the deck holding it is on the right page: showing the
   * outer one is what puts the inner group in the document's shown tree,
   * where the next round finds it. Four is more levels of deck than anyone
   * builds, and the loop stops early the moment a round changes nothing.
   */
  function turnToView(target, inDoc) {
    if (!target) return true;
    var doc = inDoc || document;
    // The top document's key is kept in `viewKey`, which the rest of the
    // overlay reads; a frame's is asked for fresh, since nothing stores it.
    var now = function () {
      if (doc !== document) return currentViewKey(doc);
      checkView();
      return viewKey;
    };
    if (now() === target) return true;

    var wanted = String(target).split(">");

    for (var round = 0; round < 4; round++) {
      var groups = deckGroups(doc);
      var moved = false;

      for (var g = 0; g < groups.length; g++) {
        var group = groups[g];
        // Already showing one of the pages asked for: this level is done.
        if (wanted.indexOf(viewKeyOf(group.shown)) !== -1) continue;

        for (var m = 0; m < group.members.length; m++) {
          var member = group.members[m];
          if (member === group.shown) continue;
          if (wanted.indexOf(viewKeyOf(member)) === -1) continue;
          swapViewState(group.shown, member);
          moved = true;
          break;
        }
      }

      if (!moved) break;
      if (now() === target) return true;
    }

    return now() === target;
  }

  /*
   * A deck's page, in as few characters as name it.
   *
   * The key is built to be compared, not read: `#slide-3` where the author
   * named the slide, `section:2/7` where nobody did. Both have a readable
   * form and the second one is the reason this exists -- "3 of 7" is a page
   * of a deck, and "section:2/7" is a bug report.
   */
  /* "~section.sheet" is a sheet; "~div[role=dialog]" a dialog. */
  function popupLabel(key) {
    var body = String(key).slice(1);
    var role = /\[role=([^\]]+)\]/.exec(body);
    var bits = body.replace(/\[.*$/, "").split(".");
    for (var i = 1; i < bits.length; i++) {
      var said = POPUP_CLASS.exec(bits[i]);
      if (said) return said[2].toLowerCase();
    }
    if (role) return role[1];
    return bits[1] || bits[0] || "popup";
  }

  /* "screens/cart.html#step-2" as "cart #step-2". */
  function frameScreenLabel(froute) {
    var text = String(froute || "");
    if (!text) return "";
    var cut = text.search(/[?#]/);
    var path = cut === -1 ? text : text.slice(0, cut);
    var rest = cut === -1 ? "" : text.slice(cut);
    var file = path.split("/").pop() || path;
    var name = file.replace(/\.html?$/i, "");
    if (name === "index" || !name) {
      var dirs = path.split("/");
      name = dirs.length > 1 ? dirs[dirs.length - 2] || "index" : "index";
    }
    return rest ? name + " " + rest : name;
  }

  function viewLabel(key) {
    var parts = String(key).split(">");
    var out = [];

    for (var i = 0; i < parts.length; i++) {
      var part = parts[i];
      if (part.charAt(0) === "#") {
        out.push(part.slice(1));
        continue;
      }
      // An unnamed popup (see `popupKeyOf`): by the word that says what it
      // is -- "sheet", "popover" -- rather than by its markup.
      if (part.charAt(0) === "~") {
        out.push(popupLabel(part));
        continue;
      }
      var eq = part.indexOf("=");
      if (eq !== -1) {
        out.push(part.slice(eq + 1));
        continue;
      }
      var colon = part.indexOf(":");
      var slash = part.indexOf("/");
      if (colon !== -1 && slash > colon) {
        var at = parseInt(part.slice(colon + 1, slash), 10);
        if (!isNaN(at)) {
          out.push(at + 1 + " of " + part.slice(slash + 1));
          continue;
        }
      }
      out.push(part);
    }

    return out.join(" / ");
  }

  /*
   * The mark: a tag with three rounded corners and one sharp one, and the
   * sharp corner is the point being marked. It sits at (5, 27) in a 32 unit
   * box, which is where the offset in the stylesheet comes from.
   *
   * A tag rather than a disc or a droplet. Round marks read as people --
   * avatars, map pins, the badge on an app icon -- and a comment here is
   * not a person standing somewhere, it is a label attached to a particular
   * phrase. The square shoulders say label, and the one corner left sharp
   * says which words.
   *
   * One path, not a body plus a pointer, because the mark is ringed in the
   * overlay's ground to hold it off the reviewer's own content and two
   * ringed shapes would draw that ring down the seam between them.
   */
  var MARK = "M13 3 L21 3 A8 8 0 0 1 29 11 L29 19 A8 8 0 0 1 21 27 L5 27 L5 11 A8 8 0 0 1 13 3 Z";

  /*
   * The three priorities, highest first, which is the order the panel sorts
   * in. Each carries a mark as well as a word: a pill that said what it meant
   * only by being a different colour would say nothing at all to a reader who
   * cannot tell the two colours apart.
   */
  var PRI = {
    high: { label: "High", mark: "\u2191" },
    medium: { label: "Medium", mark: "\u2013" },
    low: { label: "Low", mark: "\u2193" },
  };
  var PRI_ORDER = ["high", "medium", "low"];

  /*
   * The middle level was called "normal" until schema 6. A browser carries
   * comments in localStorage and a vault carries them in a file, so both can
   * hand one back long after this build replaced it -- and it is the same
   * level under a worse name, so it is read across rather than dropped. It
   * doubles as the fallback for anything unrecognised, which it already was.
   */
  function priOf(value) {
    return value === "high" || value === "low" ? value : "medium";
  }

  function priRank(value) {
    var at = PRI_ORDER.indexOf(priOf(value));
    return at === -1 ? 1 : at;
  }

  /* Lucide's message-circle, for the comment-mode button and empty states. */
  var BUBBLE =
    "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719";

  /* --- storage ------------------------------------------------------ */

  /*
   * Fills in what an older file does not carry.
   *
   * Comments written before the drop point existed anchor to a block and
   * nothing finer, so they come back at the block's top-left corner rather
   * than nowhere. Everything else defaults to the empty case.
   */
  function tidy(row) {
    if (!row || typeof row !== "object") return null;
    if (!row.id || typeof row.text !== "string") return null;
    row.replies = Array.isArray(row.replies) ? row.replies : [];
    row.x = typeof row.x === "number" ? row.x : 0;
    row.y = typeof row.y === "number" ? row.y : 0;
    row.rx = typeof row.rx === "number" ? row.rx : null;
    row.ry = typeof row.ry === "number" ? row.ry : null;
    row.block = typeof row.block === "string" ? row.block : null;
    // Which screen of an application this was left on, when it was one.
    row.route = typeof row.route === "string" && row.route ? row.route : null;
    // Which page of a single-file deck, for the screens the address bar
    // does not tell apart.
    row.view = typeof row.view === "string" && row.view ? row.view : null;
    // On a screen inside a frame (see `reviewFrames`). Removed rather than
    // nulled when absent, so a comment that never had one stores as before.
    if (typeof row.frame === "string" && row.frame) {
      row.froute = typeof row.froute === "string" ? row.froute : null;
      // Which page of a screen that swaps pages in place; see `onFrameView`.
      if (typeof row.fview !== "string" || !row.fview) delete row.fview;
      row.fx = typeof row.fx === "number" ? row.fx : null;
      row.fy = typeof row.fy === "number" ? row.fy : null;
    } else {
      delete row.frame;
      delete row.froute;
      delete row.fview;
      delete row.fx;
      delete row.fy;
    }
    if (row.pending !== true) delete row.pending;
    if (row.awaitingSignin !== true) delete row.awaitingSignin;
    if (!Array.isArray(row.reveal)) delete row.reveal;
    if (!row.opener || typeof row.opener.block !== "string") delete row.opener;
    if (Array.isArray(row.trail)) {
      row.trail = row.trail
        .filter(function (step) {
          return step && typeof step.block === "string" && step.block;
        })
        .slice(-TRAIL_LIMIT);
    }
    if (!Array.isArray(row.trail) || !row.trail.length) delete row.trail;
    row.blockText = typeof row.blockText === "string" ? row.blockText : "";
    row.resolved = row.resolved === true;
    row.priority = priOf(row.priority);
    // A comment an agent wrote into the review file by hand. Nothing in here
    // ever sets it; reading it is the whole of the support for it.
    row.agent = typeof row.agent === "string" && row.agent ? row.agent : null;
    // Where a comment came in from, for one this browser did not make.
    row.imported = typeof row.imported === "string" && row.imported ? row.imported : null;
    row.external = extOf(row.external);
    return row;
  }

  /*
   * The issue a comment was filed as, checked rather than trusted.
   *
   * This arrives from a file in the vault, which a tool or a person may have
   * written by hand, and it ends up as a link somebody clicks. So a record
   * missing its key or its address is treated as no record at all, and the
   * address has to be http -- a stored "javascript:" would otherwise be a
   * script the overlay invites the reviewer to run on their own page.
   */
  /* The trackers a record may name. Anything else is read as GitHub. */
  var PROVIDERS = { github: true, jira: true, asana: true };

  function extOf(value) {
    if (!value || typeof value !== "object") return null;
    if (typeof value.key !== "string" || !value.key) return null;
    if (typeof value.url !== "string") return null;
    if (value.url.indexOf("https://") !== 0 && value.url.indexOf("http://") !== 0) {
      return null;
    }
    return {
      provider: PROVIDERS[value.provider] ? value.provider : "github",
      key: value.key,
      url: value.url,
      filedAt: typeof value.filedAt === "string" ? value.filedAt : "",
    };
  }

  /*
   * What the pill says.
   *
   * A GitHub issue is spoken as "#41" and a Jira issue as its key, both of
   * which are short enough to sit in a row of a panel. An Asana task has no
   * short name at all -- what identifies it is sixteen digits -- so the pill
   * says where it went and the tooltip says which one.
   */
  function issueMark(ext) {
    if (ext.provider === "asana") return "Asana";
    var hash = ext.key.indexOf("#");
    return hash === -1 ? ext.key : ext.key.slice(hash);
  }

  function readAll() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      var out = [];
      for (var i = 0; i < parsed.length; i++) {
        var row = tidy(parsed[i]);
        if (row) out.push(row);
      }
      return out;
    } catch (e) {
      // Corrupt, or storage refused. Starting empty beats refusing to run;
      // the reviewer loses notes they could not have read back anyway.
      return [];
    }
  }

  /*
   * The comments this browser made, without the ones read from the site's
   * shared issues. Those live on GitHub: storing or exporting them would
   * hand the reader a copy of everybody else's comments as their own.
   */
  function ownRows() {
    var out = [];
    for (var i = 0; i < all.length; i++) if (!all[i].shared) out.push(all[i]);
    return out;
  }

  function writeAll() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(ownRows()));
    } catch (e) {}
    // localStorage first and unconditionally: it is the copy that survives
    // the plugin not running, and it must not depend on a request.
    sync();
  }

  function readName() {
    try {
      return localStorage.getItem(NAME_KEY) || config.reviewer || "";
    } catch (e) {
      return config.reviewer || "";
    }
  }

  function writeName(value) {
    try {
      localStorage.setItem(NAME_KEY, value);
    } catch (e) {}
  }

  function readPrefs() {
    try {
      var parsed = JSON.parse(localStorage.getItem(PREFS_KEY) || "{}");
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function writePrefs() {
    try {
      localStorage.setItem(
        PREFS_KEY,
        JSON.stringify({
          theme: themeChoice,
          side: side,
          width: width,
          sort: sortBy,
          dock: dock,
        })
      );
    } catch (e) {}
  }

  var all = readAll();
  var author = readName();
  var prefs = readPrefs();
  /*
   * Light or dark, and nothing else.
   *
   * There is no "follow the page" setting, but the first run should still
   * land somewhere sensible, so the page's own theme seeds the choice once
   * and the reviewer's pick takes over from there. Seeding is not following:
   * once a value is stored, the page switching themes leaves the overlay
   * where the reviewer put it.
   */
  var themeChoice = prefs.theme === "light" || prefs.theme === "dark" ? prefs.theme : pageTheme();

  function pageTheme() {
    var theme = document.documentElement.getAttribute("data-theme");
    if (theme === "light" || theme === "dark") return theme;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  var side = prefs.side === "left" ? "left" : "right";
  /*
   * 320 rather than the 280 it was. The panel carries a filter row, a
   * labelled order row and rows that now say which page they are on, and at
   * 280 the order control had nowhere to go but a corner. A reviewer who has
   * dragged it to a width of their own keeps that width; this is only where
   * it starts.
   */
  var width = typeof prefs.width === "number" ? prefs.width : 320;
  var sortBy = prefs.sort === "priority" ? "priority" : "time";
  /*
   * Where the notch is docked. Six places, each a fixed inset from the
   * window's edges, so a docked notch stays put through a resize and can
   * never be left half off screen by one.
   */
  var DOCKS = ["top-left", "top", "top-right", "bottom-left", "bottom", "bottom-right"];
  var dock = DOCKS.indexOf(prefs.dock) >= 0 ? prefs.dock : "bottom";

  /* --- the vault, when it is reachable ------------------------------ */

  /*
   * The page is served by the plugin, so the comments can live in the vault
   * instead of only in this browser. When it is opened as a bare file
   * instead -- straight out of the preview folder, with no plugin running --
   * every call here fails and the overlay carries on against localStorage
   * alone. That is a degraded mode, not a broken one, so none of it reports
   * an error to the reader.
   *
   * A published build is never served, whatever its protocol: there is no
   * plugin behind a static host, and asking anyway would send the reader's
   * review to somebody else's origin. See PUBLISHED above.
   */
  var API = "/api/comments";
  var served =
    !PUBLISHED && (location.protocol === "http:" || location.protocol === "https:");
  var syncing = false;
  var syncAgain = false;

  /*
   * Issues whose comment has just been deleted here.
   *
   * The plugin closes them and then drops them from the document, so this is
   * a handover and not a record: it is held only until a save lands, and it
   * is in memory because the save goes out in the same tick as the delete.
   * A page closed in between loses the deletion and the comment with it,
   * which is the same outcome as never having deleted anything.
   */
  var withdrawn = [];

  function withdraw(comment) {
    if (!comment || !comment.external) return;
    withdrawn.push({
      id: comment.id,
      external: comment.external,
      at: new Date().toISOString(),
    });
  }

  function payload() {
    return JSON.stringify({
      version: SCHEMA,
      site: SITE,
      exportedAt: new Date().toISOString(),
      comments: ownRows(),
      withdrawn: withdrawn,
    });
  }

  /*
   * Pushes the whole set to the vault, one request at a time.
   *
   * Serialized rather than fired per change: resolving three comments quickly
   * would otherwise race three writes of the same file against each other,
   * and the last to land would not reliably be the newest.
   */
  function sync() {
    if (!served) return;
    if (syncing) {
      syncAgain = true;
      return;
    }
    syncing = true;
    // What this save is handing over. Anything deleted while the request is
    // in flight is appended after these, and goes with the next one.
    var handed = withdrawn.length;
    fetch(API, {
      method: "POST",
      // text/plain keeps this a simple request. application/json would earn
      // a preflight, and a preflight is a second thing that can fail.
      headers: { "Content-Type": "text/plain" },
      body: payload(),
    })
      .then(function (response) {
        // Kept on a failure, so a deletion that never reached the vault is
        // still waiting to be handed over.
        if (response && response.ok) withdrawn.splice(0, handed);
      })
      .catch(function () {})
      .then(function () {
        syncing = false;
        if (syncAgain) {
          syncAgain = false;
          sync();
        }
      });
  }

  /*
   * Merges what the vault holds into what this browser holds.
   *
   * A comment this browser already knows about wins: the person sitting here
   * is the one who just acted on it, and their resolve should not be undone
   * by a copy saved before they did. The two exceptions are the fields only
   * the plugin writes -- the issue a comment was filed as, and a resolve
   * that came from that issue being finished -- and neither can undo
   * anything done here. Anything the vault has and this browser does not is
   * new here -- another browser, another machine, or this one before its
   * storage was cleared -- and is taken as is.
   */
  function adopt(incoming) {
    if (!incoming || !incoming.length) return false;
    var known = Object.create(null);
    for (var i = 0; i < all.length; i++) known[all[i].id] = true;

    var added = false;
    for (var j = 0; j < incoming.length; j++) {
      var row = tidy(incoming[j]);
      if (!row) continue;
      if (known[row.id]) {
        // Two fields the vault is authoritative for. Only the plugin ever
        // sets them, so a local copy without one is out of date rather than
        // disagreeing, and taking either cannot undo anything done here.
        var held = byId(row.id);
        if (held && !held.external && row.external) {
          held.external = row.external;
          added = true;
        }
        // A resolve travels one way only. The plugin sets this when the
        // tracker says the work is done, and a resolve cannot undo a
        // resolve; reopening stays the decision of whoever is looking at
        // the page.
        if (held && !held.resolved && row.resolved) {
          held.resolved = true;
          added = true;
        }
        continue;
      }
      all.push(row);
      known[row.id] = true;
      added = true;
    }
    return added;
  }

  function pull() {
    if (!served) return;
    fetch(API, { headers: { Accept: "application/json" } })
      .then(function (response) {
        return response.ok ? response.json() : null;
      })
      .then(function (data) {
        if (!data || !data.comments) return;
        var changed = adopt(data.comments);
        if (changed) {
          writeAll();
          render();
        }
        // The comment a link asked for may have arrived only just now.
        showWanted();
        // Pushed back whether or not anything arrived, so comments made
        // against a bare file earlier reach the vault the first time the
        // page is opened through the plugin.
        if (all.length) sync();
      })
      .catch(function () {});
  }

  /* --- filing a comment in a tracker ------------------------------- */

  /*
   * Asks the plugin to file this comment, and writes down what comes back.
   *
   * The key is saved here as well as by the plugin, deliberately. This
   * browser saves the whole document every time anything changes, and a save
   * made after the issue existed but before the page knew about it would put
   * the comment back without its key -- which would mean the next Send filed
   * a second issue for the same comment.
   */
  var RELAY_API = "/api/relay";
  var relaying = null;
  var relayError = null;

  function relay(comment) {
    if (!served || !TRACKER || comment.external || relaying) return;
    relaying = comment.id;
    relayError = null;
    renderPopup();

    fetch(RELAY_API, {
      method: "POST",
      // text/plain for the same reason as the save: a simple request, with no
      // preflight to fail separately.
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({ id: comment.id }),
    })
      .then(function (response) {
        // Read whatever the status, since a refusal carries its reason in the
        // body and the reason is the whole of what the reviewer needs.
        return response.json();
      })
      .catch(function () {
        return null;
      })
      .then(function (data) {
        relaying = null;
        var ext = data && data.ok ? extOf(data.external) : null;
        if (ext) {
          comment.external = ext;
          writeAll();
          render();
          return;
        }
        relayError = {
          id: comment.id,
          message: (data && data.error) || "Could not reach the plugin.",
        };
        renderPopup();
      });
  }

  function byAge(a, b) {
    return String(a.createdAt).localeCompare(String(b.createdAt));
  }

  /*
   * The comments on one page, oldest first, which is the order its pins are
   * numbered in.
   *
   * Keyed on the note rather than on the built URL. A URL can change under a
   * comment -- a note renamed, a homepage promoted to index.html -- and the
   * note the comment was written about does not.
   */
  function pageRows(sourcePath) {
    var out = [];
    for (var i = 0; i < all.length; i++) {
      if (all[i] && all[i].sourcePath === sourcePath) out.push(all[i]);
    }
    out.sort(byAge);
    return out;
  }

  /** The comments on the page being read. The pins are drawn from these. */
  function mine() {
    return pageRows(SOURCE_PATH);
  }

  /** Every comment in the review, oldest first. The panel lists these. */
  function everything() {
    return all.slice().sort(byAge);
  }

  function byId(id) {
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }

  /* --- helpers ------------------------------------------------------ */

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function squash(value) {
    return String(value == null ? "" : value).replace(/\s+/g, " ").trim();
  }

  function clip(value) {
    var text = squash(value);
    return text.length > TEXT_LIMIT ? text.slice(0, TEXT_LIMIT - 1) + "\u2026" : text;
  }

  function uid() {
    return "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function initial(name) {
    var text = squash(name);
    return text ? text.charAt(0).toUpperCase() : "?";
  }

  function when(iso) {
    var then = new Date(iso).getTime();
    if (!then) return "";
    var mins = Math.floor((Date.now() - then) / 60000);
    if (mins < 1) return "just now";
    if (mins < 60) return mins + "m ago";
    var hours = Math.floor(mins / 60);
    if (hours < 24) return hours + "h ago";
    var days = Math.floor(hours / 24);
    if (days < 7) return days + "d ago";
    return new Date(then).toLocaleDateString();
  }

  function count(n, noun) {
    return n + " " + noun + (n === 1 ? "" : "s");
  }

  /* --- icons -------------------------------------------------------- */

  var NS = "http://www.w3.org/2000/svg";

  function icon(spec, size) {
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("width", String(size || 16));
    svg.setAttribute("height", String(size || 16));
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    for (var i = 0; i < spec.length; i++) {
      var node = document.createElementNS(NS, spec[i][0]);
      var attrs = spec[i][1];
      for (var key in attrs) node.setAttribute(key, attrs[key]);
      svg.appendChild(node);
    }
    return svg;
  }

  var ICONS = {
    /* Lucide's settings: the gear, for the row of settings behind it. */
    gear: [
      [
        "path",
        {
          d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
        },
      ],
      ["circle", { cx: "12", cy: "12", r: "3" }],
    ],
    /* Lucide's file, for the row that says which page a comment is on. */
    note: [
      ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }],
      ["path", { d: "M14 2v5h6" }],
    ],
    /*
     * Lucide's app-window, for a page the build copied rather than rendered.
     *
     * A browser chrome rather than a file, because that is the difference the
     * glyph is carrying: the row above it is a note somebody wrote, and this
     * one is a page that arrived finished -- a prototype, an export, an
     * application with its own screens inside it.
     */
    app: [
      ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" }],
      ["path", { d: "M2 9h20" }],
      ["path", { d: "M6 6.5h.01" }],
      ["path", { d: "M9 6.5h.01" }],
    ],
    sort: [
      ["path", { d: "m3 16 4 4 4-4" }],
      ["path", { d: "M7 20V4" }],
      ["path", { d: "m21 8-4-4-4 4" }],
      ["path", { d: "M17 4v16" }],
    ],
    cursor: [
      [
        "path",
        {
          d: "M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",
        },
      ],
    ],
    bubble: [
      ["path", { d: BUBBLE }],
      ["path", { d: "M8 12h.01" }],
      ["path", { d: "M12 12h.01" }],
      ["path", { d: "M16 12h.01" }],
    ],
    panel: [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M15 3v18" }]],
    /* Lucide's pencil, for edit mode. */
    pencil: [
      [
        "path",
        {
          d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
        },
      ],
      ["path", { d: "m15 5 4 4" }],
    ],
    toLeft: [
      ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }],
      ["path", { d: "M9 3v18" }],
      ["path", { d: "m14 9-3 3 3 3" }],
    ],
    toRight: [
      ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }],
      ["path", { d: "M15 3v18" }],
      ["path", { d: "m10 15 3-3-3-3" }],
    ],
    close: [["path", { d: "M18 6 6 18" }], ["path", { d: "m6 6 12 12" }]],
    /* Chevrons for the two arrows that walk this page's marks. */
    chevUp: [["path", { d: "m18 15-6-6-6 6" }]],
    chevDown: [["path", { d: "m6 9 6 6 6-6" }]],
    /* A plain tick for the labelled Resolve, where the bubble-and-tick of
       `resolve` was carrying "this is about a comment" that the button it
       now sits in says in words. */
    check: [["path", { d: "M20 6 9 17l-5-5" }]],
    /* Lucide's link, for copying the address of one comment. */
    link: [
      ["path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }],
      ["path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" }],
    ],
    /* Out of the browser, and back into it: the two halves of carrying a
       review between builds. */
    download: [
      ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }],
      ["path", { d: "m7 10 5 5 5-5" }],
      ["path", { d: "M12 15V3" }],
    ],
    upload: [
      ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }],
      ["path", { d: "m17 8-5-5-5 5" }],
      ["path", { d: "M12 3v12" }],
    ],
    /* Out of the page: the one action here that ends up somewhere else. */
    issue: [
      ["path", { d: "M15 3h6v6" }],
      ["path", { d: "M10 14 21 3" }],
      ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }],
    ],
    more: [
      ["circle", { cx: "12", cy: "12", r: "1" }],
      ["circle", { cx: "19", cy: "12", r: "1" }],
      ["circle", { cx: "5", cy: "12", r: "1" }],
    ],
    resolve: [["path", { d: BUBBLE }], ["path", { d: "m9 12 2 2 4-4" }]],
    send: [["path", { d: "m5 12 7-7 7 7" }], ["path", { d: "M12 19V5" }]],
    user: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" }],
      ["circle", { cx: "12", cy: "7", r: "4" }],
    ],
    trash: [
      ["path", { d: "M3 6h18" }],
      ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" }],
      ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" }],
    ],
    light: [
      ["circle", { cx: "12", cy: "12", r: "4" }],
      ["path", { d: "M12 2v2" }],
      ["path", { d: "M12 20v2" }],
      ["path", { d: "m4.93 4.93 1.41 1.41" }],
      ["path", { d: "m17.66 17.66 1.41 1.41" }],
      ["path", { d: "M2 12h2" }],
      ["path", { d: "M20 12h2" }],
      ["path", { d: "m6.34 17.66-1.41 1.41" }],
      ["path", { d: "m19.07 4.93-1.41 1.41" }],
    ],
    dark: [["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9" }]],
    hide: [
      [
        "path",
        {
          d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
        },
      ],
      ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242" }],
      [
        "path",
        {
          d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
        },
      ],
      ["path", { d: "m2 2 20 20" }],
    ],
  };

  /*
   * The mark, filled in its ink and ringed in the overlay's own ground.
   *
   * A paint-order of "stroke" is what makes the ring sit outside the shape:
   * SVG paints fill then stroke by default, so a 5 unit stroke would eat
   * 2.5 units into the ink and leave a thin sliver of it. Painted first,
   * the fill covers the inner half and the visible ring is the outer 2.5.
   */
  function markSvg(ink) {
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 32 32");
    svg.setAttribute("fill", "none");
    var path = document.createElementNS(NS, "path");
    path.setAttribute("d", MARK);
    path.setAttribute("fill", ink);
    // The ring colour comes from the stylesheet, not from here: a custom
    // property in a presentation attribute is not reliably resolved.
    path.setAttribute("stroke-width", "5");
    path.setAttribute("stroke-linejoin", "round");
    path.setAttribute("paint-order", "stroke");
    svg.appendChild(path);
    return svg;
  }

  /* --- the shadow root --------------------------------------------- */

  var host = document.createElement("div");
  host.id = "osp-overlay-host";
  host.style.cssText = "position:absolute;top:0;left:0;width:0;height:0;z-index:2147483000;";
  var shadow = host.attachShadow({ mode: "open" });

  var sheet = document.createElement("style");
  sheet.textContent = OSP_OVERLAY_CSS;
  shadow.appendChild(sheet);

  var wrap = el("div", "osp-overlay");
  shadow.appendChild(wrap);

  // Order matters: the capture sheet is first so everything after it paints
  // over the top and stays clickable in comment mode.
  var capture = el("div", "co-capture");
  capture.hidden = true;
  wrap.appendChild(capture);

  /*
   * The outline over the block the cursor is on, which becomes the outline
   * over the block a comment is being written about. Before the pins, so a
   * pin standing on a block is never behind its own highlight.
   */
  var aim = el("div", "co-aim");
  aim.hidden = true;
  wrap.appendChild(aim);

  var pins = el("div", "co-pins");
  wrap.appendChild(pins);

  /* --- the field shared by the draft, replies and edits -------------- */

  /*
   * One field, three jobs. A reviewer who has learned that Enter sends and
   * Escape backs out has learned it everywhere, which is the only reason
   * these are not three slightly different boxes.
   */
  function field(placeholder, onSend, onCancel) {
    var box = el("div", "co-input");
    var input = document.createElement("textarea");
    input.setAttribute("placeholder", placeholder);
    input.setAttribute("rows", "1");
    var send = el("button", "co-send");
    send.setAttribute("title", "Send");
    send.appendChild(icon(ICONS.send, 12));
    send.disabled = true;
    box.appendChild(input);
    box.appendChild(send);

    function refresh() {
      var text = input.value.trim();
      send.disabled = !text;
      input.style.height = "auto";
      input.style.height = (input.scrollHeight || 20) + "px";
      if (text) box.setAttribute("data-filled", "");
      else box.removeAttribute("data-filled");
    }

    function fire() {
      var text = input.value.trim();
      if (!text) return;
      onSend(text);
    }

    input.addEventListener("input", refresh);
    // The reason this is here and not on document: see the note at the top
    // about retargeting. Without it the site's "/" shortcut fires on every
    // slash a reviewer types, and this script's own V / C / R shortcuts fire
    // on every one of those letters.
    input.addEventListener("keydown", function (event) {
      event.stopPropagation();
      if (event.key === "Escape") {
        event.preventDefault();
        if (onCancel) onCancel();
        return;
      }
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        fire();
      }
    });
    send.addEventListener("click", fire);

    return { box: box, input: input, refresh: refresh };
  }

  /* --- the draft ---------------------------------------------------- */

  var draft = el("div", "co-draft");
  draft.hidden = true;
  var draftPoint = null;

  /*
   * What is about to be commented on, repeated in the draft.
   *
   * The outline says where on the page it is; this says what it says. The
   * two are not redundant: the draft opens beside the point and can easily
   * cover the words it is about, and a reviewer who has to move a box to
   * remember what they were objecting to will stop reading it.
   */
  var draftQuote = el("div", "co-draft-quote");
  draft.appendChild(draftQuote);

  var draftField = field(
    "Add a comment...",
    function (text) {
      commit(text);
    },
    function () {
      closeDraft();
    }
  );
  draft.appendChild(draftField.box);

  /*
   * Priority, set while the comment is being written rather than after it is
   * filed. A reviewer knows whether something blocks the page at the moment
   * they notice it, and asking later is asking them to look at it twice.
   */
  var draftPri = "medium";
  var draftFoot = el("div", "co-draft-foot");
  var priBtns = [];
  for (var q = 0; q < PRI_ORDER.length; q++) {
    var priBtn = el("button", "co-pri-opt");
    priBtn.setAttribute("data-level", PRI_ORDER[q]);
    priBtn.setAttribute("title", PRI[PRI_ORDER[q]].label + " priority");
    priBtn.appendChild(el("span", "co-pri-mark", PRI[PRI_ORDER[q]].mark));
    priBtn.appendChild(el("span", null, PRI[PRI_ORDER[q]].label));
    draftFoot.appendChild(priBtn);
    priBtns.push(priBtn);
  }
  draft.appendChild(draftFoot);

  for (var qq = 0; qq < priBtns.length; qq++) {
    (function (level) {
      priBtns[qq].addEventListener("click", function () {
        draftPri = level;
        paintDraftPri();
        draftField.input.focus();
      });
    })(PRI_ORDER[qq]);
  }

  function paintDraftPri() {
    for (var i = 0; i < priBtns.length; i++) {
      if (PRI_ORDER[i] === draftPri) priBtns[i].setAttribute("data-on", "");
      else priBtns[i].removeAttribute("data-on");
    }
  }

  wrap.appendChild(draft);

  /* --- the popup ---------------------------------------------------- */

  var popup = el("div", "co-pop");
  popup.hidden = true;
  wrap.appendChild(popup);

  /* --- the side panel ----------------------------------------------- */

  var panel = el("div", "co-panel");
  panel.hidden = true;
  panel.setAttribute("data-side", side);
  panel.style.width = width + "px";
  wrap.appendChild(panel);

  var resizer = el("div", "co-resizer");
  panel.appendChild(resizer);

  var panelHead = el("div", "co-panel-head");
  var panelTally = el("h2", "co-panel-tally");
  var panelMeta = el("p", "co-panel-meta");
  panelHead.appendChild(panelTally);
  panelHead.appendChild(panelMeta);
  var panelActs = el("div", "co-panel-acts");
  var sideBtn = el("button", "co-icon-btn");
  var panelClose = el("button", "co-icon-btn");
  panelClose.setAttribute("title", "Exit review mode");
  panelClose.appendChild(icon(ICONS.close));
  panelActs.appendChild(sideBtn);
  panelActs.appendChild(panelClose);
  panelHead.appendChild(panelActs);
  panel.appendChild(panelHead);

  var controls = el("div", "co-controls");
  var filters = el("div", "co-filters");
  var filterSlider = el("div", "co-filter-slider");
  filters.appendChild(filterSlider);
  var FILTERS = ["all", "open", "resolved"];
  var filterBtns = [];
  var filterCounts = [];
  for (var f = 0; f < FILTERS.length; f++) {
    var btn = el("button", "co-filter");
    btn.setAttribute("data-filter", FILTERS[f]);
    btn.appendChild(
      document.createTextNode(FILTERS[f].charAt(0).toUpperCase() + FILTERS[f].slice(1) + " ")
    );
    // The count rides in the label so the size of each scope is known
    // before it is chosen, rather than discovered by choosing it.
    var tally = el("b");
    btn.appendChild(tally);
    filters.appendChild(btn);
    filterBtns.push(btn);
    filterCounts.push(tally);
  }
  controls.appendChild(filters);

  /*
   * Two orders, in one chip on the end of the filter row.
   *
   * Mark order is the default because it is the order the numbers on the
   * page are in, so the list and the pins can be read against each other;
   * it groups by page, since those numbers only count within one. Priority
   * order is for working through: one queue over the whole review,
   * answering "what is worth doing first", which the pins cannot say at all.
   *
   * The chip names the order in force rather than the one it would switch
   * to -- see the stylesheet for the three shapes this control has had and
   * why it is not a labelled pair any more.
   */
  var ORDERS = [
    ["time", "Mark order", "Grouped by page, in the order that page's pins are numbered"],
    ["priority", "Priority", "One queue across every page, blockers first"],
  ];

  var sortBtn = el("button", "co-sort");
  controls.appendChild(sortBtn);
  panel.appendChild(controls);

  var list = el("div", "co-list");
  panel.appendChild(list);

  /*
   * The same panel holds Edit mode's inspector. The two never show at once,
   * so they share one shell: one side, one width, one resize handle, and
   * the notch keeps clear of it the same way. Edit mode draws into this
   * slot; the review list's parts are hidden while it does.
   */
  var editSlot = el("div", "co-edit-slot");
  panel.appendChild(editSlot);

  /* --- the notch ---------------------------------------------------- */

  var notch = el("div", "co-notch");

  var menuBtn = el("button", "co-notch-btn");
  menuBtn.setAttribute("title", "Settings");
  menuBtn.appendChild(icon(ICONS.gear));
  notch.appendChild(menuBtn);

  notch.appendChild(el("div", "co-notch-div"));

  var modes = el("div", "co-modes");
  var modeSlider = el("div", "co-mode-slider");
  modes.appendChild(modeSlider);

  var MODES = CAN_COMMENT
    ? [
        ["view", ICONS.cursor, "View mode \u2014 read and click the page (V)"],
        ["comment", ICONS.bubble, "Comment mode \u2014 click to drop a pin (C)"],
        ["review", ICONS.panel, "Review mode \u2014 step through and resolve"],
      ]
    : [
        ["view", ICONS.cursor, "View mode \u2014 read and click the page (V)"],
        ["review", ICONS.panel, "Review mode \u2014 read the comments"],
      ];
  /*
   * Edit mode, when the page came with the edit notch in it.
   *
   * Nothing here knows how to edit. The review server adds the edit script
   * to an as-is page in a local preview, and only there; that script leaves
   * `window.__ospEdit` behind, and this adds a mode that hands it the
   * shadow root to draw in. A build never contains it, so on a published
   * site this is always false.
   */
  var EDIT = window.__ospEdit && typeof window.__ospEdit.enter === "function" ? window.__ospEdit : null;
  if (EDIT) MODES.push(["edit", ICONS.pencil, EDIT.title]);
  // The sliding chip is sized off this, so it has to be told how many stops
  // it has rather than assuming three.
  modes.setAttribute("data-modes", String(MODES.length));
  var modeBtns = [];
  for (var m = 0; m < MODES.length; m++) {
    var modeBtn = el("button", "co-mode");
    modeBtn.setAttribute("data-mode", MODES[m][0]);
    modeBtn.setAttribute("title", MODES[m][2]);
    modeBtn.setAttribute("aria-label", MODES[m][2]);
    modeBtn.appendChild(icon(MODES[m][1]));
    modes.appendChild(modeBtn);
    modeBtns.push(modeBtn);
  }
  /*
   * How many comments are still open, on the review button, so a reader in
   * View or Comment mode can see there is something to step through without
   * opening the panel. Drawn with the panel's own tallies in renderPanel.
   */
  var reviewBtn = modes.querySelector('[data-mode="review"]');
  var reviewBadge = el("span", "co-mode-badge");
  reviewBadge.setAttribute("aria-hidden", "true");
  reviewBadge.hidden = true;
  if (reviewBtn) reviewBtn.appendChild(reviewBadge);
  var reviewTitle = reviewBtn ? reviewBtn.getAttribute("title") : "";
  function showOpenCount(open) {
    if (!reviewBtn) return;
    reviewBadge.hidden = open === 0;
    reviewBadge.textContent = open > 99 ? "99+" : String(open);
    var label = open ? reviewTitle + " (" + open + " open)" : reviewTitle;
    reviewBtn.setAttribute("title", label);
    reviewBtn.setAttribute("aria-label", label);
  }
  notch.appendChild(modes);
  wrap.appendChild(notch);

  /* --- moving the notch ---------------------------------------------- */

  /*
   * The notch can be dragged out of the way of whatever it covers, and it
   * always comes to rest in one of six docks: top or bottom, at the left,
   * the centre or the right. While it is held it follows the pointer
   * freely; let go, it slides to the dock nearest where it was dropped,
   * judged by thirds across the window and halves down it.
   *
   * It is picked up by the bar, not by its buttons, so every button still
   * clicks; and a press only becomes a drag once it has moved a few pixels,
   * so a click with a slightly unsteady hand is still a click.
   *
   * The comment panel and the notch never share a side. Dock the notch on
   * the side the panel is on and the panel moves across; move the panel
   * onto the notch's side with its own button and the notch moves instead.
   * A notch docked in the centre is centred in the space the panel leaves
   * rather than in the window, so it cannot end up underneath the panel
   * either.
   */
  var NOTCH_INSET = 24;
  var DRAG_THRESHOLD = 3;
  var snapTimer = null;

  function dockSide(name) {
    if (/-left$/.test(name)) return "left";
    if (/-right$/.test(name)) return "right";
    return null;
  }

  function mirrorDock(name) {
    if (/-left$/.test(name)) return name.replace(/-left$/, "-right");
    if (/-right$/.test(name)) return name.replace(/-right$/, "-left");
    return name;
  }

  function viewportSize() {
    var root = document.documentElement;
    return {
      w: root.clientWidth || window.innerWidth,
      h: root.clientHeight || window.innerHeight,
    };
  }

  // The dock nearest a point: thirds across, halves down.
  function nearestDock(x, y) {
    var size = viewportSize();
    var col = x < size.w / 3 ? "-left" : x > (size.w * 2) / 3 ? "-right" : "";
    return (y < size.h / 2 ? "top" : "bottom") + col;
  }

  // Where a notch of this size sits in a dock, as left and top in pixels.
  function dockPoint(name, w, h) {
    var size = viewportSize();
    var s = dockSide(name);
    var left =
      s === "left"
        ? NOTCH_INSET
        : s === "right"
          ? size.w - NOTCH_INSET - w
          : size.w / 2 - w / 2;
    var top = /^top/.test(name) ? NOTCH_INSET : size.h - NOTCH_INSET - h;
    return { left: left, top: top };
  }

  // Hands the notch back to the stylesheet's dock rules.
  function placeNotch() {
    notch.setAttribute("data-dock", dock);
    notch.style.left = "";
    notch.style.top = "";
    notch.style.right = "";
    notch.style.bottom = "";
    notch.style.transform = "";
  }

  // Holds the notch at a pixel position, for a drag or a slide.
  function holdNotch(left, top) {
    notch.style.left = left + "px";
    notch.style.top = top + "px";
    notch.style.right = "auto";
    notch.style.bottom = "auto";
    notch.style.transform = "none";
  }

  // The panel moves off the notch's side, never the other way round here.
  function clearPanelOfNotch() {
    var s = dockSide(dock);
    if (s && s === side) {
      side = s === "right" ? "left" : "right";
      panel.setAttribute("data-side", side);
    }
  }

  // Slides the notch from wherever it is now into a dock.
  function snapNotch(next) {
    var rect = notch.getBoundingClientRect();
    holdNotch(rect.left, rect.top);
    dock = next;
    clearPanelOfNotch();
    writePrefs();
    var to = dockPoint(next, rect.width, rect.height);
    // A frame at the old position first, or the browser has nothing to
    // animate from and simply jumps.
    void notch.offsetWidth;
    notch.setAttribute("data-snapping", "");
    holdNotch(to.left, to.top);
    if (snapTimer !== null) clearTimeout(snapTimer);
    snapTimer = setTimeout(function () {
      snapTimer = null;
      notch.removeAttribute("data-snapping");
      placeNotch();
    }, 220);
  }

  notch.addEventListener("pointerdown", function (event) {
    if (event.button !== 0) return;
    if (event.target && event.target.closest && event.target.closest("button, .co-menu")) return;
    var rect = notch.getBoundingClientRect();
    var startX = event.clientX;
    var startY = event.clientY;
    var offsetX = startX - rect.left;
    var offsetY = startY - rect.top;
    var dragging = false;
    var pointerId = event.pointerId;
    // No text selection while the bar is held.
    event.preventDefault();

    function move(moveEvent) {
      if (moveEvent.pointerId !== pointerId) return;
      if (!dragging) {
        if (
          Math.abs(moveEvent.clientX - startX) < DRAG_THRESHOLD &&
          Math.abs(moveEvent.clientY - startY) < DRAG_THRESHOLD
        ) {
          return;
        }
        dragging = true;
        closeMenu();
        if (snapTimer !== null) {
          clearTimeout(snapTimer);
          snapTimer = null;
          notch.removeAttribute("data-snapping");
        }
        notch.setAttribute("data-dragging", "");
        // Pointer capture keeps the drag alive over an iframe, which would
        // otherwise swallow the moves. Not every environment has it.
        if (notch.setPointerCapture) {
          try {
            notch.setPointerCapture(pointerId);
          } catch (e) {}
        }
      }
      var size = viewportSize();
      var left = Math.max(0, Math.min(size.w - rect.width, moveEvent.clientX - offsetX));
      var top = Math.max(0, Math.min(size.h - rect.height, moveEvent.clientY - offsetY));
      holdNotch(left, top);
    }

    function up(upEvent) {
      if (upEvent.pointerId !== pointerId) return;
      window.removeEventListener("pointermove", move, true);
      window.removeEventListener("pointerup", up, true);
      window.removeEventListener("pointercancel", up, true);
      if (!dragging) return;
      notch.removeAttribute("data-dragging");
      var now = notch.getBoundingClientRect();
      snapNotch(nearestDock(now.left + now.width / 2, now.top + now.height / 2));
    }

    window.addEventListener("pointermove", move, true);
    window.addEventListener("pointerup", up, true);
    window.addEventListener("pointercancel", up, true);
  });

  clearPanelOfNotch();
  placeNotch();

  var menu = null;

  /* --- the modal ---------------------------------------------------- */

  var scrim = el("div", "co-scrim");
  scrim.hidden = true;
  var modal = el("div", "co-modal");
  scrim.appendChild(modal);
  wrap.appendChild(scrim);

  document.body.appendChild(host);

  /* --- zoom --------------------------------------------------------- */

  /*
   * Pinch to zoom on a preview, the same in Chrome and in the Terminus
   * browser.
   *
   * A trackpad pinch reaches a page as a wheel event with ctrlKey set.
   * Chrome would zoom the whole view natively, overlay and all, and
   * Obsidian's Electron pane does not zoom at all. Here the pinch zooms the
   * page's own content with CSS zoom, so its layout reflows the way the
   * browser's own page zoom does, while the notch, the panel and the
   * comment pins stay at their size and stay on what they point at (they
   * are placed from the page's own rects, which zoom moves with it). The
   * point under the fingers stays put.
   *
   * The zoom is a constructed stylesheet adopted by the document: it
   * touches no element of the page and is not one of document.styleSheets,
   * so Edit mode never takes it for one of the page's own rules or a
   * script's change. A pill shows the level while it is not 100%; a click
   * on it goes back. The level is kept per page for the tab's session, so a
   * reload after an edit keeps it.
   *
   * Previews only: a published site leaves pinching to the browser.
   */
  var ZOOM_MIN = 0.25;
  var ZOOM_MAX = 4;
  var zoomLevel = 1;
  var zoomSheet = null;
  var zoomPill = null;
  var ZOOM_KEY = "osp-zoom:" + location.pathname;

  function zoomSupported() {
    try {
      return typeof CSSStyleSheet !== "undefined" && "adoptedStyleSheets" in document && !!new CSSStyleSheet().replaceSync;
    } catch (e) {
      return false;
    }
  }

  function setZoom(level, atX, atY) {
    level = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, level));
    if (Math.abs(level - 1) < 0.02) level = 1;
    var was = zoomLevel;
    if (level === was) return;
    if (!zoomSheet) {
      zoomSheet = new CSSStyleSheet();
      document.adoptedStyleSheets = document.adoptedStyleSheets.concat([zoomSheet]);
    }
    var root = document.scrollingElement || document.documentElement;
    var x = atX === undefined ? window.innerWidth / 2 : atX;
    var y = atY === undefined ? window.innerHeight / 2 : atY;
    var docX = root.scrollLeft + x;
    var docY = root.scrollTop + y;
    var anchor = zoomAnchor(x, y);
    zoomLevel = level;
    // Back at 100% nothing is shifted; zoomed, keepAnchor or the point
    // below moves the shift with the zoom.
    if (level === 1) {
      shiftX = 0;
      shiftY = 0;
    } else {
      clampShift();
    }
    var wasWide = anchor && !anchor.range ? anchor.el.getBoundingClientRect().width : 0;
    paintZoom();
    // A box sized by the window (a fixed deck's slide at inset: 0) keeps
    // its size through a zoom while its words grow, so where the point
    // falls in it says nothing: zoom about the point instead.
    if (anchor && wasWide && Math.abs(anchor.el.getBoundingClientRect().width - wasWide) < 1) anchor = null;
    if (anchor) {
      keepAnchor(anchor, x, y);
    } else {
      var r = level / was;
      if (rootScrolls(root, "x")) root.scrollLeft = docX * r - x;
      else if (level !== 1) shiftX = x - (x - shiftX) * r;
      if (rootScrolls(root, "y")) root.scrollTop = docY * r - y;
      else if (level !== 1) shiftY = y - (y - shiftY) * r;
      clampShift();
      paintZoom();
    }
    try {
      if (level === 1) sessionStorage.removeItem(ZOOM_KEY);
      else sessionStorage.setItem(ZOOM_KEY, String(level));
    } catch (e) {}
    showZoom();
    try {
      if (typeof reposition === "function") reposition();
    } catch (e) {}
  }

  /*
   * The adopted sheet, from the level and the pan. Zoomed in, snapping and
   * smooth scrolling are off: snapping would pull a pan back to a slide's
   * edge, and a smooth scroll would leave a pan's step unfinished when the
   * next one is measured.
   */
  function paintZoom() {
    if (!zoomSheet) return;
    var css = "";
    if (zoomLevel !== 1) {
      css = "body > :not(#osp-overlay-host) { zoom: " + zoomLevel + " !important;";
      // A length on a zoomed element is zoomed with it, so the shift, in
      // screen pixels, is divided by the level.
      if (shiftX || shiftY) css += " translate: " + shiftX / zoomLevel + "px " + shiftY / zoomLevel + "px !important;";
      css += " }";
    }
    if (zoomLevel > 1) css += " html, html * { scroll-snap-type: none !important; scroll-behavior: auto !important; }";
    if (pan && pan.moved) {
      css += " html, html * { cursor: grabbing !important; user-select: none !important; -webkit-user-select: none !important; }";
    } else if (panHeld && zoomLevel > 1) {
      css += " html, html * { cursor: grab !important; }";
    }
    zoomSheet.replaceSync(css);
  }

  /* --- moving around a zoomed page ----------------------------------- */

  /*
   * Zoomed in, the page is bigger than the window, and a deck or a
   * one-screen layout usually has no scrolling of its own to get to the
   * rest of it (overflow: hidden, 100vh sections). So while the level is
   * over 100% the overlay does the scrolling: a wheel or a two-finger
   * swipe moves the nearest thing under the pointer that can move that
   * way, hidden overflow included, and the page itself last. Holding Space
   * and dragging does the same with the pointer, as in Figma.
   *
   * Space alone keeps its meaning in Edit mode (use the page while held):
   * a Space-click still reaches the page, and only a press that moves more
   * than a few pixels becomes a pan, whose click is then swallowed.
   */
  var panHeld = false;
  var pan = null;

  /*
   * A deck pinned to the window (position: fixed, slides at inset: 0) has
   * nothing that scrolls once zoomed: zoom makes its words bigger inside a
   * box that stays the window's size, and the rest spills past the edge
   * where neither the page nor the deck can scroll to it. There the
   * overlay moves the zoomed content itself, by a translate in screen
   * pixels, kept within the window as zoomed: from 0 to -(level - 1) x
   * its size. Only on an axis the root cannot scroll at all, so a long
   * page at its end is not pushed on into nothing.
   */
  var shiftX = 0;
  var shiftY = 0;

  function clampShift() {
    shiftX = Math.min(0, Math.max(-(zoomLevel - 1) * window.innerWidth, shiftX));
    shiftY = Math.min(0, Math.max(-(zoomLevel - 1) * window.innerHeight, shiftY));
  }

  function rootScrolls(root, axis) {
    return axis === "x" ? root.scrollWidth > root.clientWidth + 1 : root.scrollHeight > root.clientHeight + 1;
  }

  /* Moves the zoomed content by delta on axis; true if it moved. */
  function shiftBy(axis, delta) {
    if (zoomLevel <= 1) return false;
    var before = axis === "x" ? shiftX : shiftY;
    if (axis === "x") shiftX -= delta;
    else shiftY -= delta;
    clampShift();
    if ((axis === "x" ? shiftX : shiftY) === before) return false;
    paintZoom();
    return true;
  }

  function fromOverlay(event) {
    return !!(event.composedPath && event.composedPath().indexOf(host) !== -1);
  }

  function typingInto() {
    var a = document.activeElement;
    if (a === host) a = shadow.activeElement;
    return !!(a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA" || a.tagName === "SELECT" || a.isContentEditable));
  }

  function roomToScroll(node, axis, delta) {
    var style = window.getComputedStyle(node);
    var overflow = axis === "x" ? style.overflowX : style.overflowY;
    if (overflow === "visible" || overflow === "clip") return false;
    if (axis === "x") {
      return delta < 0 ? node.scrollLeft > 0 : node.scrollLeft + node.clientWidth < node.scrollWidth - 1;
    }
    return delta < 0 ? node.scrollTop > 0 : node.scrollTop + node.clientHeight < node.scrollHeight - 1;
  }

  /*
   * Scrolls by dx, dy from the element under the pointer outwards. A
   * candidate that does not actually move (a body whose overflow went to
   * the viewport says it has room and has none) is passed over.
   */
  function scrollAlong(start, dx, dy) {
    var root = document.scrollingElement || document.documentElement;
    var first = start && start.nodeType === 1 ? start : start && start.parentElement;
    [["x", dx], ["y", dy]].forEach(function (step) {
      var axis = step[0];
      var delta = step[1];
      if (!delta) return;
      var prop = axis === "x" ? "scrollLeft" : "scrollTop";
      for (var node = first; node && node !== root; node = node.parentElement) {
        if (!roomToScroll(node, axis, delta)) continue;
        var before = node[prop];
        // Inside the zoomed content a scroll offset is in unzoomed pixels,
        // so a screen pixel of swipe is a smaller step there. The body,
        // which is not zoomed, is in screen pixels.
        node[prop] = before + (node === document.body ? delta : delta / zoomLevel);
        if (node[prop] !== before) return;
      }
      if (rootScrolls(root, axis)) root[prop] = root[prop] + delta;
      else shiftBy(axis, delta);
    });
  }

  /*
   * What is under the fingers when a zoom starts, as an element and where
   * in it the point falls. Measuring the root's scroll alone kept the point
   * only on pages the root scrolls; on a deck, whose slides scroll inside a
   * container or not at all, the zoom ran off to the top-left. An element's
   * own rect after the zoom says where the point went, whatever scrolls.
   */
  function zoomAnchor(x, y) {
    var under = document.elementsFromPoint ? document.elementsFromPoint(x, y) : [];
    for (var i = 0; i < under.length; i++) {
      var node = under[i];
      if (node === host || host.contains(node)) continue;
      if (node === document.documentElement || node === document.body) return null;
      var rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) continue;
      return charAnchor(node, x, y) || { el: node, fx: (x - rect.left) / rect.width, fy: (y - rect.top) / rect.height };
    }
    return null;
  }

  /*
   * Over text, the character under the pointer: zoom re-wraps lines, so a
   * word moves inside its paragraph and only the character itself says
   * where the point went.
   */
  function charAnchor(el, x, y) {
    if (!document.caretRangeFromPoint) return null;
    try {
      var caret = document.caretRangeFromPoint(x, y);
      var text = caret && caret.startContainer;
      if (!text || text.nodeType !== 3 || !el.contains(text)) return null;
      var range = document.createRange();
      var at = Math.min(caret.startOffset, text.length - 1);
      if (at < 0) return null;
      range.setStart(text, at);
      range.setEnd(text, at + 1);
      var rect = range.getBoundingClientRect();
      if (!rect.height || x < rect.left - rect.height || x > rect.right + rect.height || y < rect.top || y > rect.bottom) return null;
      return { el: el, range: range, ox: (x - rect.left) / (rect.width || 1), oy: (y - rect.top) / rect.height };
    } catch (e) {
      return null;
    }
  }

  /* Scrolls the anchor's point back under (x, y); twice, for nested scrollers. */
  function keepAnchor(anchor, x, y) {
    for (var pass = 0; pass < 2; pass++) {
      if (!anchor.el.isConnected) return;
      var rect = anchor.range ? anchor.range.getBoundingClientRect() : anchor.el.getBoundingClientRect();
      var dx = rect.left + (anchor.range ? anchor.ox : anchor.fx) * rect.width - x;
      var dy = rect.top + (anchor.range ? anchor.oy : anchor.fy) * rect.height - y;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
      scrollAlong(anchor.el, dx, dy);
    }
  }

  function endPan() {
    var moved = pan && pan.moved;
    pan = null;
    if (moved) paintZoom();
    return moved;
  }

  function swallowClick(event) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }

  function showZoom() {
    if (!zoomPill) {
      zoomPill = el("button", "co-zoom");
      zoomPill.type = "button";
      zoomPill.title = "Pinch to zoom the page; scroll or Space-drag to move around it. Click to go back to 100%.";
      zoomPill.addEventListener("click", function (event) {
        event.stopPropagation();
        setZoom(1);
      });
      wrap.appendChild(zoomPill);
    }
    zoomPill.hidden = zoomLevel === 1;
    zoomPill.textContent = Math.round(zoomLevel * 100) + "%";
    zoomPill.setAttribute("aria-label", "Page zoom " + zoomPill.textContent + ", back to 100%");
  }

  if (!PUBLISHED && zoomSupported()) {
    // A pinch sends small pixel deltas; a mouse wheel, lines.
    function wheelUnit(event) {
      return event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
    }
    window.addEventListener("wheel", function (event) {
      if (!event.ctrlKey || event.defaultPrevented) return;
      event.preventDefault();
      setZoom(zoomLevel * Math.exp(-event.deltaY * wheelUnit(event) * 0.01), event.clientX, event.clientY);
    }, { passive: false });

    /*
     * Zoomed in, a plain scroll is the overlay's, taken at the window on
     * the way down so the page never sees it. A deck that turns slides on
     * the wheel (and cancels it) would otherwise get there first, and the
     * zoomed page would not move. stopPropagation and not the immediate
     * kind, so Edit mode's own capture listeners on the window still run.
     */
    window.addEventListener("wheel", function (event) {
      if (event.ctrlKey || zoomLevel <= 1 || fromOverlay(event)) return;
      event.preventDefault();
      event.stopPropagation();
      var unit = wheelUnit(event);
      var dx = event.deltaX * unit;
      var dy = event.deltaY * unit;
      // Shift turns a plain mouse wheel sideways where the system does not.
      if (event.shiftKey && !dx) {
        dx = dy;
        dy = 0;
      }
      scrollAlong(event.target, dx, dy);
    }, { capture: true, passive: false });

    /*
     * Before Edit mode's own keys, which stop Space where they take it.
     * Zoomed in, Space is the pan key and goes no further than the window:
     * a deck that turns the slide on Space would otherwise turn it on every
     * press and every key repeat of a pan. In View mode nothing else stops
     * it. stopPropagation, so Edit mode's listeners on the window still see
     * it and Space still means "use the page" there.
     */
    window.addEventListener("keydown", function (event) {
      if (event.key !== " " || event.metaKey || event.ctrlKey || event.altKey) return;
      if (zoomLevel <= 1 || typingInto()) return;
      event.preventDefault();
      event.stopPropagation();
      if (!panHeld) {
        panHeld = true;
        paintZoom();
      }
    }, true);
    window.addEventListener("keypress", function (event) {
      if (event.key === " " && panHeld) event.stopPropagation();
    }, true);
    window.addEventListener("keyup", function (event) {
      if (event.key !== " " || !panHeld) return;
      event.stopPropagation();
      panHeld = false;
      paintZoom();
    }, true);
    window.addEventListener("blur", function () {
      panHeld = false;
      endPan();
      paintZoom();
    });

    window.addEventListener("pointerdown", function (event) {
      if (!panHeld || zoomLevel <= 1 || event.button !== 0 || fromOverlay(event)) return;
      pan = { id: event.pointerId, x: event.clientX, y: event.clientY, target: event.target, moved: false };
    }, true);
    window.addEventListener("pointermove", function (event) {
      if (!pan || event.pointerId !== pan.id) return;
      var dx = event.clientX - pan.x;
      var dy = event.clientY - pan.y;
      if (!pan.moved) {
        if (Math.abs(dx) + Math.abs(dy) < 4) return;
        pan.moved = true;
        try {
          window.getSelection().removeAllRanges();
        } catch (e) {}
        paintZoom();
      }
      event.preventDefault();
      event.stopImmediatePropagation();
      scrollAlong(pan.target, -dx, -dy);
      pan.x = event.clientX;
      pan.y = event.clientY;
    }, true);
    window.addEventListener("pointerup", function (event) {
      if (!pan || event.pointerId !== pan.id) return;
      if (!endPan()) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      // The click this press would make lands nowhere.
      window.addEventListener("click", swallowClick, true);
      setTimeout(function () {
        window.removeEventListener("click", swallowClick, true);
      }, 0);
    }, true);
    window.addEventListener("pointercancel", function (event) {
      if (pan && event.pointerId === pan.id) endPan();
    }, true);
    // Once the rest of the overlay is up, the level this page had.
    setTimeout(function () {
      try {
        var keptZoom = parseFloat(sessionStorage.getItem(ZOOM_KEY) || "");
        if (keptZoom && keptZoom !== 1) setZoom(keptZoom, 0, 0);
      } catch (e) {}
    }, 0);
  }

  /* --- theme -------------------------------------------------------- */

  function paintTheme() {
    wrap.setAttribute("data-theme", themeChoice);
  }
  paintTheme();

  /* --- blocks ------------------------------------------------------- */

  function blockIndex(doc) {
    var map = Object.create(null);
    var nodes = (doc || document).querySelectorAll("[" + BLOCK_ATTR + "]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute(BLOCK_ATTR);
      if (key && !map[key]) map[key] = nodes[i];
    }
    if (!doc) frameBlocks = Object.create(null);
    return map;
  }

  /*
   * The blocks of a framed screen, indexed when first asked for and kept
   * until the page's own index is rebuilt -- which every path that changes
   * anything already does -- so a pass over the pins indexes each frame once.
   */
  var frameBlocks = Object.create(null);

  function blocksFor(comment) {
    if (!comment || !comment.frame) return blocks;
    var key = comment.frame;
    if (frameBlocks[key]) return frameBlocks[key];
    var doc = docFor(comment);
    var map = doc ? blockIndex(doc) : Object.create(null);
    frameBlocks[key] = map;
    return map;
  }

  function nearestBlock(node) {
    var current = node;
    var body = node && node.ownerDocument ? node.ownerDocument.body : document.body;
    while (current && current !== body) {
      if (current.nodeType === 1 && current.hasAttribute(BLOCK_ATTR)) return current;
      current = current.parentNode;
    }
    return null;
  }

  /*
   * What is under a point, with the overlay taken out of the way.
   *
   * Comment mode's capture sheet covers the viewport and the pins sit over
   * the top of it, so without this the answer is always a piece of the
   * overlay and every pin anchors to nothing.
   *
   * It hides the host with display:none rather than dropping pointer events
   * on it. Pointer events inherit, so turning them off on the host looks
   * like it should take the whole shadow tree out of hit-testing -- and it
   * does not, because the sheet and the pins each set pointer-events to auto
   * for their own sake, and that beats the inherited value. Taking the host
   * out of rendering altogether has nothing to override it. It costs no
   * reflow worth measuring: the host is a 0x0 absolutely positioned box, so
   * the document around it does not move, and nothing is painted between
   * the two lines.
   */
  function hitAt(clientX, clientY) {
    var saved = host.style.display;
    host.style.display = "none";
    var node = document.elementFromPoint(clientX, clientY);
    host.style.display = saved;
    /*
     * Through the glass. A point over an <iframe> whose document can be read
     * is asked again of that document, in its own coordinates -- scaled,
     * for a screen a mockup has shrunk -- so a pin on a phone's screen is a
     * pin on the button under it, not on the frame.
     */
    var x = clientX;
    var y = clientY;
    for (var depth = 0; node && node.tagName === "IFRAME" && depth < FRAME_DEPTH; depth++) {
      var inner = frameDoc(node);
      if (!inner || !inner.elementFromPoint) break;
      var glass = frameBox(node);
      x = (x - glass.left) / glass.scale;
      y = (y - glass.top) / glass.scale;
      var below = inner.elementFromPoint(x, y);
      if (!below) break;
      node = below;
    }
    return node;
  }

  function blockAt(clientX, clientY) {
    return nearestBlock(hitAt(clientX, clientY));
  }

  /* --- the block under the cursor ----------------------------------- */

  /*
   * The outline follows the cursor, and measuring what is under it on every
   * mouse move would mean a hit test -- and the host hidden and
   * shown around it -- per pixel. So the block's own box is kept, and a move
   * that stays inside it answers itself without asking the document
   * anything. Only crossing out of the current block costs a hit test, which
   * is roughly once per paragraph rather than once per pixel.
   */
  var aimTarget = null;
  var aimBox = null;

  function setAim(target) {
    aimTarget = target;
    if (!target) {
      aimBox = null;
      aim.hidden = true;
      return;
    }
    var base = host.getBoundingClientRect();
    var box = topRect(target);
    // The measured box is kept exactly, since it is what the next mouse move
    // is tested against. What is drawn is 3px wider all round: an outline
    // hugging the glyphs reads as an error state rather than as a target.
    aimBox = box;
    aim.style.left = box.left - base.left - 3 + "px";
    aim.style.top = box.top - base.top - 3 + "px";
    aim.style.width = box.width + 6 + "px";
    aim.style.height = box.height + 6 + "px";
    aim.hidden = false;
  }

  function aimAt(clientX, clientY) {
    if (
      aimBox &&
      clientX >= aimBox.left &&
      clientX <= aimBox.right &&
      clientY >= aimBox.top &&
      clientY <= aimBox.bottom
    ) {
      return;
    }
    setAim(blockAt(clientX, clientY));
  }

  /* --- state -------------------------------------------------------- */

  var mode = "view";
  var hidden = false;
  var filter = "all";
  var selected = null;
  var blocks = blockIndex();

  /* --- where a pin goes --------------------------------------------- */

  /*
   * A comment's point in document space, or null when it has none to show.
   *
   * Anchored comments are measured off their block every time rather than
   * stored in pixels, which is what lets the pin follow the words when the
   * page is rebuilt or the window is a different width.
   */
  function spot(comment) {
    var base = host.getBoundingClientRect();

    /*
     * Inside something that is not on screen: a dialog that has been
     * dismissed, a side panel that has slid shut, a menu that has closed --
     * whether it was hidden where it stood or taken out of the document
     * altogether. There is nowhere honest to draw this, and drawing it
     * anyway is the bug: a comment about a dialog stayed on the page after
     * the dialog was gone, over whatever the dialog had been covering. The
     * panel still lists it, under the name of the thing it is in.
     */
    if (!contextOpen(comment)) return null;

    /*
     * On a screen in a frame: the frame has to be here, showing, and on the
     * screen the comment was left on.
     */
    var inFrame = null;
    if (comment.frame) {
      var doc = docFor(comment);
      if (!doc || !onFrameScreen(comment)) return null;
      inFrame = frameOf(doc);
      if (!inFrame || !showing(inFrame)) return null;
    }

    var target = anchorFor(comment);

    /*
     * The block is in the document but not on the page being shown: it is
     * on another slide of the deck, or inside something collapsed on this
     * one. A hidden element measures as a zero box, so drawing this would
     * put the pin at the document's top-left corner -- which is precisely
     * how a deck's pins came to pile up on the first page. The panel still
     * lists it, under its own page.
     */
    if (target && !showing(target)) return null;

    /*
     * A block that holds the context rather than sitting inside it: a pin
     * dropped on a popover's text, which is no block, anchored to the page
     * section the popover was put in. The popover is the nearer thing, and
     * its own box is what the pin should move with.
     */
    if (target && comment.context && typeof comment.cx === "number") {
      var nearer = holderFor(comment);
      if (nearer && nearer !== target && target.contains(nearer)) target = null;
    }

    if (target) {
      var box = topRect(target);
      var rx = typeof comment.rx === "number" ? comment.rx : 0;
      var ry = typeof comment.ry === "number" ? comment.ry : 0;
      var px = box.left + rx * box.width;
      var py = box.top + ry * box.height;
      /*
       * Out of sight without being hidden: a sheet parked below the window,
       * a drawer slid off the side, a row scrolled out of its list or off a
       * phone's screen. See `clipOf`.
       */
      if (!seenAt(clipOf(target), px, py)) return null;
      return { left: px - base.left, top: py - base.top };
    }

    /*
     * An anchor that was there and is not any more.
     *
     * On a page the build rendered, that means the block was rewritten:
     * there is no honest place to draw this, so it is reported in the panel
     * instead, with the text it was about.
     *
     * On a page stamped at runtime the document belongs to an application,
     * where a block's text changes for reasons that have nothing to do with
     * anyone editing it -- a counter, a filter, a field somebody typed in.
     * Dropping the pin there would mean a reviewer watching their comments
     * disappear as they used the thing they were reviewing, so the point it
     * was dropped on is shown instead. It is still reported as lost in the
     * panel, which is the honest half: the pin says where, and the panel
     * says the text it was about has changed.
     */
    // A framed screen is an application, whatever the page around it is.
    if (comment.block && !STAMP_AT_RUNTIME && !comment.frame) return null;

    /*
     * The same reasoning, for a deck that mounts one page at a time rather
     * than hiding the others: the block is not in the document at all, and
     * the point stored beside it is a point on a page that is not the one
     * on screen. Falling back to it is what put slide five's pin on slide
     * one. A comment with no view predates this and keeps the old
     * behaviour, which is the right one for the application that case was
     * written for -- a pin that stays put while a counter it was left on
     * ticks.
     */
    if (!onThisView(comment)) return null;

    /*
     * Measured off the context instead, where the pin has one and the block
     * it was on is gone.
     *
     * This is the case a stored point is worst at. A dialog is placed
     * against the viewport rather than on the page, so the document
     * coordinates of a pin inside one describe where the window happened to
     * be scrolled to when it was dropped -- and a prototype re-renders the
     * contents of a panel constantly, so a pin in one reaches here often.
     * The fraction across the context survives all of that, exactly as
     * `rx`/`ry` do for a block.
     */
    if (comment.context && typeof comment.cx === "number") {
      var holder = holderFor(comment);
      if (holder) {
        var area = topRect(holder);
        var hx = area.left + comment.cx * area.width;
        var hy = area.top + comment.cy * area.height;
        if (!seenAt(clipOf(holder), hx, hy)) return null;
        return { left: hx - base.left, top: hy - base.top };
      }
    }

    /*
     * A point on a framed screen is kept as a fraction of the glass, since
     * the frame moves with the page around it and a document coordinate
     * would not.
     */
    if (inFrame) {
      if (typeof comment.fx !== "number") return null;
      var glass = glassOf(inFrame);
      return {
        left: glass.left - base.left + comment.fx * glass.width,
        top: glass.top - base.top + comment.fy * glass.height,
      };
    }

    return { left: comment.x, top: comment.y };
  }

  /*
   * A block id without its occurrence suffix.
   *
   * `stampBlocks` numbers blocks whose text is identical: `H`, `H-1`,
   * `H-2`, in document order. The hash is what the text is; the suffix is
   * only which of several identical ones this was at the moment of the
   * pass, so stripping it leaves the part that means something.
   */
  function baseOf(id) {
    var cut = id.lastIndexOf("-");
    return cut === -1 ? id : id.slice(0, cut);
  }

  /*
   * The block a comment is about, looking past a suffix that renumbered.
   *
   * The problem this solves: the suffix depends on how many identical
   * blocks sit *earlier in the document*, so a block's id changes when a
   * sibling it has nothing to do with appears or disappears. Remove the
   * first of two "Continue" buttons and the survivor restamps from `H-1`
   * to `H` -- the comment on `H-1` is orphaned, and nothing about the
   * block it was left on changed. On an application, where lists grow and
   * shrink on every render, this happens constantly.
   *
   * So a miss is retried against the base hash. Same hash means same tag
   * and same text, which is the whole of what the anchor ever asserted;
   * the suffix was always bookkeeping.
   *
   * **Only one candidate counts.** If two blocks with that text are still
   * on the page and unclaimed, there is no way to tell which one the
   * reviewer meant, and picking either would silently move a comment onto
   * the wrong paragraph. That case stays orphaned and is reported as the
   * ambiguity it is, rather than guessed at.
   *
   * Candidates already claimed by another comment's exact id are taken out
   * first, so two comments on two identical blocks do not both recover
   * onto the same one.
   */
  function recovered(comment) {
    if (!comment.block) return null;
    var blocks = blocksFor(comment);
    var base = baseOf(comment.block);
    var claimed = Object.create(null);
    for (var i = 0; i < all.length; i++) {
      // Only claims in the same document: a screen in a frame numbers its
      // blocks on its own.
      if ((all[i].frame || null) !== (comment.frame || null)) continue;
      if (all[i].block && blocks[all[i].block]) claimed[all[i].block] = true;
    }
    var found = null;
    for (var key in blocks) {
      if (!Object.prototype.hasOwnProperty.call(blocks, key)) continue;
      if (baseOf(key) !== base && key !== base) continue;
      if (claimed[key]) continue;
      // A second candidate is an ambiguity, not a better answer.
      if (found) return null;
      found = key;
    }
    return found;
  }

  /*
   * The element a comment points at, or null.
   *
   * One lookup for the pin and the warning both, so the two can never
   * disagree -- a pin drawn on a block the panel calls lost is a bug that
   * only shows up to the person using it.
   */
  function anchorFor(comment) {
    if (!comment.block) return null;
    var blocks = blocksFor(comment);
    var direct = blocks[comment.block];
    if (direct) return direct;
    var moved = recovered(comment);
    return moved ? blocks[moved] : null;
  }

  function orphaned(comment) {
    // A screen the frame is not showing cannot be searched, which is not
    // the same thing as the block being gone from it.
    if (comment.frame && !onFrameScreen(comment)) return false;
    // Inside something that is shut: the block went with it, and the panel
    // says so by naming what it is in. "Rewritten" would be untrue.
    if (contextClosed(comment)) return false;
    return !!comment.block && !anchorFor(comment);
  }

  /*
   * Why an anchor could not be placed, for a reviewer who has to act on it.
   *
   * "This block has been rewritten since" was the only answer, and on a
   * page that renders itself it is frequently untrue: the text is still
   * there, in two places, and the comment could not be put on either
   * without guessing. Sending somebody to look for an edit that nobody
   * made is worse than saying nothing.
   *
   * So the two cases are told apart by the thing that distinguishes them,
   * which is whether the text is still on the page at all.
   */
  function whyLost(comment) {
    if (!comment.block) return "";
    var blocks = blocksFor(comment);
    var base = baseOf(comment.block);
    var copies = 0;
    for (var key in blocks) {
      if (!Object.prototype.hasOwnProperty.call(blocks, key)) continue;
      if (baseOf(key) === base || key === base) copies++;
    }
    if (copies > 1) {
      return "Anchor lost: this text is now on the page more than once, so the comment could not be placed.";
    }
    /*
     * In a sheet named only by its tag and class, and one like it is up.
     * Whether it is this comment's sheet with the text changed, or another
     * sheet altogether, cannot be told from here, so both are said.
     */
    if (comment.context && String(comment.context).charAt(0) === "~") {
      return (
        "Anchor lost: this block is not in the " +
        viewLabel(comment.context) +
        " showing now. It may be in a different one, or it has been rewritten since."
      );
    }
    return "Anchor lost: this block has been rewritten since.";
  }

  /*
   * The button that makes the opening tap again, or null when there is no
   * tap to make: none was recorded, or the control it was is not on this
   * screen.
   */
  function reopenButton(comment) {
    if (!comment.opener || !openerNode(comment)) return null;
    var again = el("button", "co-reopen", "Reopen");
    again.setAttribute("data-reopen", "");
    again.setAttribute(
      "title",
      "Taps “" + (comment.opener.text || "the control") + "” again, as it was tapped to open this",
    );
    again.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      replayOpener(comment);
    });
    return again;
  }

  /* Why `reopenButton` gave nothing, in terms the reviewer can act on. */
  function whyNoReopen(comment) {
    if (comment.opener && comment.opener.text) {
      return (
        "Reopen taps “" +
        comment.opener.text +
        "”, which is not on this screen. Go to where it is, or open the " +
        viewLabel(comment.context) +
        " yourself."
      );
    }
    return (
      "No tap was recorded that opened it, so it cannot be reopened from here. Open the " +
      viewLabel(comment.context) +
      " in the prototype to see the pin."
    );
  }

  /*
   * Whether any comment's anchor has found or lost its block since the last
   * time this was asked.
   *
   * The panel decides `lost` once, when it builds a row. On a page the
   * build rendered that is the end of it, because the document never
   * changes underneath. On a page that renders itself the document changes
   * constantly, and the row's answer goes stale the moment the application
   * mounts -- so the restamp path asks this, and redraws only when the
   * answer somebody is looking at has actually stopped being true.
   *
   * A signature rather than a count: two comments, one finding its block in
   * the same pass as the other loses its own, is a change the panel has to
   * show and a count would miss.
   *
   * Only anchored comments are in it. A comment about the page as a whole
   * has no block to lose and would add a constant to every signature.
   *
   * Erring towards a redraw is deliberate. Another path may have rebuilt
   * the panel without asking -- `viewTurned` and `contextsTurned` both do
   * -- which leaves this holding an older signature and costs one redundant
   * redraw the next time something moves. The opposite error is the bug
   * this exists to fix.
   */
  var lastAnchors = null;

  function anchorsChanged() {
    var parts = [];
    for (var i = 0; i < all.length; i++) {
      if (all[i].block) parts.push(all[i].id + (anchorFor(all[i]) ? "1" : "0"));
    }
    var now = parts.join(",");
    if (now === lastAnchors) return false;
    lastAnchors = now;
    return true;
  }

  /*
   * A comment's number on its own page, counting from one in the order the
   * comments were made. The pin, the panel row and the popup all read it
   * from here, so a mark is the same number wherever it is seen.
   *
   * The comment's page, not this one: the panel lists the whole review, and
   * a comment from another page has to show the number it wears over there
   * rather than a position in a list it is only visiting.
   */
  function markNumber(comment) {
    var rows = pageRows(comment.sourcePath);
    for (var i = 0; i < rows.length; i++) if (rows[i].id === comment.id) return i + 1;
    return 0;
  }

  /* --- the other pages ---------------------------------------------- */

  function elsewhere(comment) {
    return comment.sourcePath !== SOURCE_PATH;
  }

  /*
   * Whether a row can lead anywhere.
   *
   * A comment carries the page it was left on, but one written into the
   * review file by hand may not, and a link built from a missing page is a
   * link to this page's own folder. So a row without one is listed and
   * labelled like any other and simply does not go anywhere: it is still the
   * reviewer's note, and a dead link would be a worse answer than none.
   */
  function reachable(comment) {
    return elsewhere(comment) && !!comment.page;
  }

  /*
   * The file a comment is held against, which is what names its page.
   *
   * The note rather than the built URL, for the reason `pageRows` keys on
   * the same thing: a URL can change under a comment and the file it was
   * written about does not.
   */
  function pageKey(comment) {
    return comment.sourcePath || comment.page || "";
  }

  /** A path as segments, with the extension off the last one. */
  function keyParts(key) {
    var parts = String(key).split("/");
    var out = [];
    for (var i = 0; i < parts.length; i++) if (parts[i]) out.push(parts[i]);
    if (!out.length) return [];
    out[out.length - 1] = out[out.length - 1].replace(/\.(md|html?)$/i, "");
    return out;
  }

  /** The last `take` segments of a path, joined. */
  function tail(parts, take) {
    return parts.slice(Math.max(0, parts.length - take)).join("/");
  }

  /*
   * Filenames that name nothing on their own.
   *
   * `index` is the one that matters and the rest are the same mistake by
   * other spellings. Every application built for the web produces one, so a
   * review of a site that publishes four of them had four pages called
   * "index" and no way to tell which thread was about which -- and the
   * folder above each one is exactly what a person calls them: the React
   * one, the Angular one, the demo.
   *
   * So a page with one of these names is always qualified by its folder,
   * whether or not anything else in the review shares the name. One "index"
   * in a list is no clearer than four: it still does not say what it is the
   * index of.
   */
  var VAGUE = {
    index: 1,
    home: 1,
    main: 1,
    app: 1,
    page: 1,
    readme: 1,
    "default": 1,
    untitled: 1,
  };

  /*
   * What to call each page in the review.
   *
   * The shortest tail of its path that no other page in the review wears --
   * the filename alone where that is enough, `charts/trend` where it is
   * not. It is computed over the whole review rather than per comment,
   * because being ambiguous is not a property of a page: it is a property of
   * a page sitting in a list beside another one.
   *
   * This is the same rule an editor uses for two tabs with one name, and it
   * is right here for the same reason. A filename is what the reviewer knows
   * a note as, so paying path segments for every row would be a panel full
   * of folders nobody needed; paying them only where the name does not
   * decide is a label that is as short as it can be and still true.
   */
  var labels = Object.create(null);

  function relabel(rows) {
    var keys = [];
    var parts = Object.create(null);
    for (var i = 0; i < rows.length; i++) {
      var key = pageKey(rows[i]);
      if (parts[key] === undefined) {
        parts[key] = keyParts(key);
        keys.push(key);
      }
    }

    labels = Object.create(null);
    for (var k = 0; k < keys.length; k++) {
      var mine_ = parts[keys[k]];
      if (!mine_.length) {
        labels[keys[k]] = "Untitled";
        continue;
      }
      // A vague filename starts one folder up, so it is qualified even when
      // it is the only one of its name here.
      var from = VAGUE[mine_[mine_.length - 1].toLowerCase()] && mine_.length > 1 ? 2 : 1;
      var label = tail(mine_, mine_.length);
      for (var take = from; take <= mine_.length; take++) {
        var candidate = tail(mine_, take);
        var clash = false;
        for (var o = 0; o < keys.length; o++) {
          if (o === k) continue;
          // The other page's tail at the same depth, or all of it when it is
          // shallower -- a shorter path cannot collide with a longer tail.
          if (tail(parts[keys[o]], take) === candidate) clash = true;
        }
        if (!clash) {
          label = candidate;
          break;
        }
      }
      labels[keys[k]] = label;
    }
  }

  /*
   * What to call the page a comment is on.
   *
   * Read from the labels computed over the review. The fallback is the bare
   * filename, for a caller that asks before the panel has been drawn: a
   * label that is ambiguous is better than no label at all.
   */
  function pageName(comment) {
    var key = pageKey(comment);
    if (labels[key]) return labels[key];
    var parts = keyParts(key);
    return parts.length ? parts[parts.length - 1] : "Untitled";
  }

  /*
   * Whether a page is one the build rendered or one it copied as it found it.
   *
   * The file's own extension says it: a note is Markdown, and a page
   * published as-is is the `.html` file somebody put in the vault. It is
   * worth a different glyph in the panel because the two are different
   * things to go and look at -- one is a note to edit, the other is an
   * application to open -- and because it is the as-is pages that collide by
   * name, so the icon is also a hint about why a row carries a folder.
   */
  function pageKind(comment) {
    return /\.html?$/i.test(pageKey(comment)) ? "app" : "note";
  }

  /*
   * Which screen of an application a comment was left on, in as few
   * characters as say it.
   *
   * `route` is the whole address the pin was dropped at, which is mostly the
   * path to the page -- and the page is already named beside it. What is left
   * once that is taken away is the part that differs between two threads on
   * one published file: the fragment a hash router writes, the query a
   * framework reads, or the last path segment where routing is done on the
   * path.
   *
   * Empty for a page the build rendered, which has no screens, and for an
   * application sitting on its own entry point, where there is no second
   * screen to be told apart from.
   */
  function screenName(comment) {
    var route = comment.route ? withoutPreviewToken(String(comment.route)) : "";

    /*
     * A screen inside a device frame is named by its own file, which is
     * what the app calls it: `screens/cart.html` is "cart". It leads,
     * because it is the screen the reviewer has to be on to see the pin.
     */
    var framed = comment.frame ? frameScreenLabel(comment.froute) : "";

    /*
     * The deck's page first, where there is one.
     *
     * It beats the address bar because it cannot be wrong: a view is only
     * ever recorded for a document that really was a deck, and it names the
     * page that really was on screen. What is in the address bar may be a
     * router's answer or may be noise -- a cache-busting query, a tracking
     * parameter, the fragment of a heading somebody linked -- and nothing
     * here can tell those apart. Tried the other way round first, and a
     * deck opened with a `?` on the end of its URL labelled every comment
     * in it with that query instead of the slide it was left on.
     */
    /*
     * The deck's page, then -- only while it is shut -- the thing on the
     * page the comment is inside.
     *
     * The context earns a place here for one reason: it is the only answer
     * to "why is there no pin for this row". A closed dialog's comments are
     * listed like any others and draw nothing, and without the name of the
     * dialog beside them that reads as the overlay having lost them.
     *
     * And only while it is shut, which is the other half. A context is the
     * nearest ancestor that could be named, so on a page where everything
     * sits in one wrapper that is the wrapper -- true, useless, and on
     * every row. Naming it only when it is closed says the one thing the
     * reviewer cannot see for themselves, and says nothing the rest of the
     * time. `contextOpen` is read live rather than stored, and the panel is
     * redrawn when the answer changes -- see `contextsTurned`.
     */
    var where = [];
    if (framed) where.push(framed);
    // The page of the screen, for a framed prototype that swaps them in place.
    if (comment.frame && comment.fview) where.push(viewLabel(comment.fview));
    if (comment.view) where.push(viewLabel(comment.view));
    if (contextClosed(comment)) {
      where.push(viewLabel(comment.context) + " (closed)");
    }
    if (where.length) return where.join(" / ");

    // A router's own address, which for a page that is not a deck is the
    // one thing that separates two threads on it.
    if (route) {
      var at = route.search(/[?#]/);
      if (at !== -1) return route.slice(at);
    }

    // Routing done on the path, where the last segment is the screen and
    // the file it sits in is already named beside this.
    if (route) {
      var parts = route.split("/");
      var last = parts[parts.length - 1];
      var file = String(pageKey(comment)).split("/").pop();
      if (last && last !== file) return "/" + last;
    }

    return "";
  }

  /*
   * A link from here to another page, aimed at one comment on it.
   *
   * Relative, because a preview is opened two ways -- served by the plugin,
   * or straight off disk -- and only a relative href works in both. The
   * depth comes from this page's own URL, which is the one thing a page
   * knows about where it sits in the site. Each segment of the target is
   * encoded, since a note may be called anything a filesystem allows.
   */
  function pageHref(comment) {
    var depth = PAGE.split("/").length - 1;
    var up = "";
    for (var i = 0; i < depth; i++) up += "../";
    var parts = String(comment.page || "").split("/");
    for (var j = 0; j < parts.length; j++) parts[j] = encodeURIComponent(parts[j]);
    return up + parts.join("/") + "?" + DEEP_PARAM + "=" + encodeURIComponent(comment.id);
  }

  /* --- pins --------------------------------------------------------- */

  function renderPins() {
    clear(pins);
    var rows = mine();

    for (var i = 0; i < rows.length; i++) {
      var comment = rows[i];
      // A comment from another screen of the same application: its pin
      // belongs over there, and drawing it here would put it over whatever
      // happens to be in the same place now.
      if (!onThisRoute(comment)) continue;
      // And the same for a deck, whose pages one URL cannot tell apart.
      if (!onThisView(comment)) continue;
      var at = spot(comment);
      if (!at) continue;

      var pin = el("button", "co-pin");
      pin.setAttribute("data-comment", comment.id);
      pin.setAttribute("title", squash(comment.text));
      if (comment.resolved) pin.setAttribute("data-resolved", "");
      // Not on GitHub yet: drawn faded until the issue it becomes is read.
      if (comment.pending) pin.setAttribute("data-pending", "");
      if (comment.id === selected) pin.setAttribute("data-selected", "");
      // Correction ink while it is open, graphite once it is dealt with, so
      // what is left to do on a page is readable from the pins alone.
      pin.appendChild(markSvg(comment.resolved ? "#6b7076" : "#d4421e"));
      // `markNumber` rather than this loop's index, so a mark keeps the
      // number the panel gives it even when the screen shows only some of
      // the page's comments. The two were the same list until routes.
      pin.appendChild(el("span", null, String(markNumber(comment))));
      pin.style.left = at.left + "px";
      pin.style.top = at.top + "px";
      pin.addEventListener("click", openFromPin);
      pins.appendChild(pin);
    }
  }

  function openFromPin(event) {
    event.preventDefault();
    event.stopPropagation();
    openPopup(this.getAttribute("data-comment"));
  }

  /* --- the panel ---------------------------------------------------- */

  function passes(comment) {
    if (filter === "open") return !comment.resolved;
    if (filter === "resolved") return comment.resolved;
    return true;
  }

  /*
   * The panel's order. Only the panel's: a pin's number is its place in the
   * order the comments were made, and sorting the list must not renumber the
   * page underneath it.
   */
  function queued(rows) {
    return rows.slice().sort(function (a, b) {
      var by = priRank(a.priority) - priRank(b.priority);
      if (by !== 0) return by;
      return byAge(a, b);
    });
  }

  /*
   * The comments split by the page they are on, the page being read first
   * and the rest by name.
   *
   * Mark order is a per-page order -- it is the numbers on the pins -- so a
   * flat list of every page's comments in it would run 1, 2, 1, 2, 3 with
   * nothing saying why. Grouping is what makes the order mean something
   * again: inside a group it is the order that page's pins are numbered in,
   * and this page leads because its pins are the ones on screen.
   */
  function groupByPage(rows) {
    var groups = [];
    var at = Object.create(null);
    for (var i = 0; i < rows.length; i++) {
      var key = pageKey(rows[i]);
      if (at[key] === undefined) {
        at[key] = groups.length;
        groups.push({
          key: key,
          here: key === SOURCE_PATH,
          name: pageName(rows[i]),
          kind: pageKind(rows[i]),
          url: rows[i].page || "",
          rows: [],
        });
      }
      groups[at[key]].rows.push(rows[i]);
    }
    groups.sort(function (a, b) {
      if (a.here !== b.here) return a.here ? -1 : 1;
      return a.name.localeCompare(b.name);
    });
    return groups;
  }

  /*
   * A group's heading: what the page is, what it is called, and how many.
   *
   * The glyph is the kind, which is the part a heading cannot say in words
   * at this size -- a note to edit or a page that was copied in whole. The
   * page being read is still "This page" rather than its name, because it is
   * the one group that needs no identifying; the glyph beside it is not
   * redundant even there, since an application published as-is and a note
   * look identical from inside the panel.
   *
   * The title carries both the vault path and the published URL. That is the
   * long answer to "which index is this", and a heading narrow enough to
   * ellipsis is exactly where somebody will go looking for it.
   */
  function groupHead(group) {
    var head = el("div", "co-group");
    head.setAttribute("data-kind", group.kind);
    if (group.here) head.setAttribute("data-here", "");
    head.setAttribute("title", group.url ? group.key + "\n" + group.url : group.key);
    head.appendChild(icon(ICONS[group.kind === "app" ? "app" : "note"], 11));
    head.appendChild(el("span", "co-group-name", group.here ? "This page" : group.name));
    head.appendChild(el("span", "co-group-count", String(group.rows.length)));
    return head;
  }

  /*
   * What the list says when it has nothing to show, which depends on whether
   * there is nothing or merely nothing matching.
   *
   * Said of the whole review rather than of this page, since that is what the
   * panel now lists: "all clear" with four open comments one page over would
   * be a lie told confidently.
   */
  function emptyState(total) {
    var empty = el("div", "co-empty");
    empty.appendChild(icon(ICONS.bubble, 26));
    if (!total) {
      empty.appendChild(el("div", "co-empty-title", "Nothing marked yet"));
      empty.appendChild(
        el("div", "co-empty-text", "Press C, then click the words you want to say something about.")
      );
    } else if (filter === "open") {
      empty.appendChild(el("div", "co-empty-title", "All clear"));
      empty.appendChild(
        el("div", "co-empty-text", "Every mark in this review has been dealt with.")
      );
    } else {
      empty.appendChild(el("div", "co-empty-title", "Nothing resolved yet"));
      empty.appendChild(
        el("div", "co-empty-text", "Marks you resolve are kept here rather than deleted.")
      );
    }
    return empty;
  }

  /*
   * The panel, which lists the whole review rather than the page it is open
   * on.
   *
   * It used to show this page's comments only, which made it a second way of
   * reading the pins already on screen. The thing a reviewer actually wants
   * from a list is the part they cannot see: what is still open on the nine
   * pages they are not looking at. So the counts, the filters and the rows
   * are all over every page, and a row belonging to somewhere else is a link
   * to that page rather than to a pin that is not here.
   */
  /*
   * The second line of the head: how far the review reaches, and how fresh.
   *
   * The pages are counted over the whole review rather than this page, for
   * the reason the panel lists the whole review: what a reviewer cannot
   * already see is the part worth saying out loud. The newest mark is the
   * last of `rows`, which arrives oldest first.
   */
  function panelSummary(rows) {
    var keys = [];
    for (var i = 0; i < rows.length; i++) {
      var key = pageKey(rows[i]);
      if (keys.indexOf(key) === -1) keys.push(key);
    }
    var said = "Across " + count(keys.length, "page");
    var last = rows.length ? when(rows[rows.length - 1].createdAt) : "";
    return last ? said + " · last mark " + last : said;
  }

  function renderPanel() {
    var rows = everything();
    // Before anything is labelled: which pages need a folder to tell them
    // apart is a fact about the whole list, so it is settled once per draw
    // rather than asked per row.
    relabel(rows);
    var open_ = 0;
    for (var t = 0; t < rows.length; t++) if (!rows[t].resolved) open_++;
    var tallies = [rows.length, open_, rows.length - open_];
    showOpenCount(open_);

    for (var i = 0; i < filterBtns.length; i++) {
      if (FILTERS[i] === filter) filterBtns[i].setAttribute("data-active", "");
      else filterBtns[i].removeAttribute("data-active");
      filterCounts[i].textContent = String(tallies[i]);
    }
    filterSlider.setAttribute("data-at", String(FILTERS.indexOf(filter)));

    panelTally.textContent = rows.length
      ? open_ + " open, " + (rows.length - open_) + " resolved"
      : "Nothing marked yet";
    panelMeta.textContent = sharedError || panelSummary(rows);
    panelMeta.hidden = !rows.length && !sharedError;

    var now = sortBy === "priority" ? ORDERS[1] : ORDERS[0];
    var other = sortBy === "priority" ? ORDERS[0] : ORDERS[1];
    clear(sortBtn);
    sortBtn.appendChild(icon(ICONS.sort, 13));
    sortBtn.appendChild(el("span", null, now[1]));
    sortBtn.setAttribute("data-order", now[0]);
    sortBtn.setAttribute("title", now[2] + " — switch to " + other[1].toLowerCase());

    clear(sideBtn);
    sideBtn.setAttribute("title", side === "right" ? "Move to the left" : "Move to the right");
    sideBtn.appendChild(icon(side === "right" ? ICONS.toLeft : ICONS.toRight));

    clear(list);
    /*
     * Signing in, offered where the comments are: on a private repository
     * it is the only way to see any, and on a public one the way to post
     * without a GitHub tab each time.
     */
    if (SHARED && SHARED.signin && !signedIn()) {
      var invite = el("div", "co-pop-note co-shared-note co-signin");
      invite.appendChild(
        el(
          "div",
          "co-warn",
          authNote ||
            (SHARED.private
              ? "Sign in with GitHub to see and post comments."
              : "Sign in with GitHub to post from this page."),
        ),
      );
      var inviteBtn = el("button", "co-reopen", "Sign in");
      inviteBtn.addEventListener("click", signIn);
      invite.appendChild(inviteBtn);
      list.appendChild(invite);
    }
    var shown = [];
    for (var j = 0; j < rows.length; j++) if (passes(rows[j])) shown.push(rows[j]);

    if (!shown.length) {
      list.appendChild(emptyState(rows.length));
      return;
    }

    if (sortBy === "priority") {
      // One queue over the whole review, so each row has to say for itself
      // which page it is on.
      var queue = queued(shown);
      for (var q = 0; q < queue.length; q++) {
        list.appendChild(panelRow(queue[q], markNumber(queue[q]), true));
      }
      return;
    }

    // Grouped, so the heading says the page and the rows need not repeat it.
    var groups = groupByPage(shown);
    for (var g = 0; g < groups.length; g++) {
      list.appendChild(groupHead(groups[g]));
      for (var r = 0; r < groups[g].rows.length; r++) {
        list.appendChild(panelRow(groups[g].rows[r], markNumber(groups[g].rows[r]), false));
      }
    }
  }

  /*
   * One row of the panel.
   *
   * showPage is set when the list is one flat queue, where a row is the only
   * thing that can say which page it belongs to. Under a group heading it is
   * off, because the heading has just said it.
   */
  function panelRow(comment, number, showPage) {
    var away = elsewhere(comment);
    var leads = reachable(comment);
    /*
     * A row for another page is a real link, not a div that navigates when
     * clicked. A pin over there cannot be opened from here, so the row's job
     * is to go to the page -- and written as an anchor it also behaves like
     * one: the browser shows where it leads, and a middle- or command-click
     * opens that page in a tab of its own, which is exactly how someone
     * works through a list of things to fix.
     */
    var row = el(leads ? "a" : "div", "co-row");
    row.setAttribute("data-comment", comment.id);
    if (comment.resolved) row.setAttribute("data-resolved", "");
    if (comment.id === selected && !away) row.setAttribute("data-selected", "");
    if (away) row.setAttribute("data-away", "");
    if (leads) {
      row.setAttribute("href", pageHref(comment));
      row.setAttribute("title", "Go to " + pageName(comment));
    }
    var lost = !away && orphaned(comment);
    if (lost) row.setAttribute("data-orphan", "");

    var card = el("div", "co-row-card");
    card.appendChild(el("span", "co-num", String(number)));

    var body = el("div", "co-row-body");

    /*
     * Where the comment is: which page, when the list is not already grouped
     * by it, and which screen of it whenever the comment names one.
     *
     * The screen is shown under a group heading too, where the page is not.
     * Grouping is by published file, and an application is one file however
     * many screens it has -- so the rows a heading gathers are exactly the
     * ones the heading cannot tell apart, and the fragment is the only thing
     * that does.
     */
    var screen = screenName(comment);
    if ((showPage && away) || screen) {
      var where = el("div", "co-row-page");
      if (showPage && away) {
        where.setAttribute("data-kind", pageKind(comment));
        where.appendChild(icon(ICONS[pageKind(comment) === "app" ? "app" : "note"], 11));
        where.appendChild(el("span", null, pageName(comment)));
      }
      if (screen) {
        var at = el("span", "co-row-screen", screen);
        // A deck's page is not in the route -- the route is the same line
        // for the whole file -- so repeating it here would answer a
        // different question than the label asks.
        // Mirrors whichever of the two the label came from, so the
        // tooltip cannot describe a different thing than the row shows.
        at.setAttribute(
          "title",
          contextClosed(comment)
            ? "Left inside " +
              viewLabel(comment.context) +
              ", which is closed -- open it to see the pin"
            : comment.frame
              ? "Left on this screen of the prototype: " + (comment.froute || comment.frame)
              : comment.view && screen === viewLabel(comment.view)
                ? "Left on this page of the deck: " + viewLabel(comment.view)
                : "Left on this screen: " + comment.route,
        );
        where.appendChild(at);
      }
      body.appendChild(where);
    }

    var name = el("div", "co-row-name");
    /*
     * Who said it, then how much they are asking for, then -- pushed to the
     * far edge -- when. A row answers in the order the questions are asked,
     * and the timestamp is the one part nobody reads deliberately, so it
     * sits in a column of its own at the right rather than in the middle of
     * the line where it pushes the pills about as the dates age.
     */
    name.appendChild(el("strong", null, comment.author || "Anonymous"));
    /*
     * How much it is asking for, beside the name.
     *
     * It spent a while in the foot against the quote, which read well on
     * its own and badly beside the popup: that card puts the level in its
     * title bar, at the top, and a reviewer moving between the list and the
     * card should not have to look in two different places for the same
     * fact. So the list says it where the card says it.
     *
     * Only when it is one: a chip on every row saying "MEDIUM" is a word
     * the eye reads past on every row to find the two that are not.
     */
    if (comment.priority !== "medium") {
      var level = el("span", "co-row-pri");
      level.setAttribute("data-level", comment.priority);
      level.setAttribute("title", PRI[comment.priority].label + " priority");
      level.appendChild(el("span", "co-pri-mark", PRI[comment.priority].mark));
      level.appendChild(el("span", null, PRI[comment.priority].label));
      name.appendChild(level);
    }
    /*
     * Who wrote a comment without reading the page, which nothing else in a
     * row says.
     */
    if (comment.agent) {
      var tag = el("span", "co-tag", "Agent");
      tag.setAttribute("title", "Filed by " + comment.agent);
      name.appendChild(tag);
    }
    /*
     * A comment that came in from a file rather than from this browser.
     *
     * Worth saying for the same reason the agent pill is: the author field
     * carries a name either way, and a name does not say whether the person
     * was looking at this build. An imported comment may have been written
     * against a different one, which is the difference between "this is
     * wrong" and "this was wrong when they read it".
     */
    // A shared comment is not imported from anywhere: it is an issue on the
    // site's repository, read live, and the issue link beside it says so.
    if (comment.imported && !comment.shared) {
      var came = el("span", "co-tag", "Imported");
      came.setAttribute("title", "Imported from " + comment.imported);
      name.appendChild(came);
    }
    name.appendChild(el("span", "co-time", when(comment.createdAt)));
    body.appendChild(name);
    body.appendChild(el("div", "co-row-text", comment.text));

    /*
     * Where it went, and what it is about.
     *
     * The issue, if there is one: a comment someone has already turned into
     * work is a comment to read differently, and the number is how it is
     * referred to everywhere else. It sat on the top line until the
     * priority took that place; down here it is still the one thing in a
     * row that leads off the page, and it no longer competes with the name
     * for the width the dates leave over.
     *
     * The quote on every row that has one, because a list of the whole
     * review is read without the pins beside it -- a comment on another page
     * is read here and nowhere else, so the row has to say what it points at.
     */
    var foot = el("div", "co-row-foot");
    if (comment.external) {
      var filed = el("a", "co-tag", issueMark(comment.external));
      filed.setAttribute("data-ext", "");
      filed.setAttribute("href", comment.external.url);
      filed.setAttribute("target", "_blank");
      filed.setAttribute("rel", "noreferrer noopener");
      filed.setAttribute("title", "Filed as " + comment.external.key);
      // The row opens the popup; the link opens the issue. Without this the
      // click would do both.
      filed.addEventListener("click", function (event) {
        event.stopPropagation();
      });
      foot.appendChild(filed);
    }
    // Not on an orphan: the warning underneath shows the same text, and the
    // point of showing it there is that it is all that is left of the anchor.
    if (comment.blockText && !lost) {
      foot.appendChild(el("span", "co-quote", comment.blockText));
    }
    if (foot.childNodes.length) body.appendChild(foot);

    var meta = [];
    if (comment.replies.length) {
      meta.push(comment.replies.length + (comment.replies.length === 1 ? " reply" : " replies"));
    }
    if (comment.resolved) meta.push("Resolved");
    if (meta.length) body.appendChild(el("div", "co-row-meta", meta.join(" \u00b7 ")));

    if (lost) {
      body.appendChild(el("div", "co-warn", whyLost(comment)));
      if (comment.blockText) body.appendChild(el("div", "co-quote", comment.blockText));
    }

    card.appendChild(body);
    row.appendChild(card);
    // Only this page's rows get a handler. The others are links, and the
    // overlay on the page they land on opens the comment they named.
    if (!away) {
      // Through `goToMark`, not straight to the card. These three lines
      // were the whole of what a row did, which is why a row for a comment
      // on another page of a deck opened its card over the page being read:
      // the one thing it never did was go there.
      row.addEventListener("click", function () {
        goToMark(comment);
      });
    }
    return row;
  }

  /* --- the popup ---------------------------------------------------- */

  var editing = null;
  var selectedContextOpen = true;

  function openPopup(id) {
    var comment = byId(id);
    if (!comment) return;
    selected = id;
    editing = null;
    /*
     * Whether the thing this comment is in was open at the moment the card
     * was opened, so that the card can follow it shut.
     *
     * A latch rather than a live question, because the two cases have to be
     * told apart: a dialog dismissed while its comment is being read, which
     * should take the card with it, and a comment deliberately opened from
     * the panel while its dialog is closed, which should stay open and be
     * readable. Both look identical to a check made after the fact.
     */
    /*
     * Brought back if it is shut, before the latch below is read, so a
     * reopened sheet counts as open: the prototype closing it again then
     * takes the card with it, as it would for any open sheet.
     */
    if (peek && peek.id !== id) endPeek();
    if (peekFor(comment)) frameBlocks = Object.create(null);
    selectedContextOpen = contextOpen(comment);
    // A refusal belongs to one attempt. Opening a popup starts again.
    relayError = null;
    renderPopup();
    renderPins();
    renderPanel();
    /*
     * Still shut, and the owner asked for the tap to be made rather than
     * offered. After the card is drawn: `chaseMark` gives up on a card that
     * is not showing, and it is what redraws this one once the sheet is up.
     */
    if (AUTO_REOPEN && !peek && contextClosed(comment) && openerNode(comment)) {
      replayOpener(comment);
    }
  }

  function closePopup() {
    selected = null;
    editing = null;
    endPeek();
    popup.hidden = true;
    closePopMenu();
    renderPins();
    renderPanel();
  }

  function renderPopup() {
    var comment = selected ? byId(selected) : null;
    if (!comment) {
      popup.hidden = true;
      return;
    }

    clear(popup);
    popup.hidden = false;

    var head = el("div", "co-pop-head");
    var lost = orphaned(comment);
    var siblings = pageRows(comment.sourcePath);

    /*
     * Which mark this is, out of how many the page has. The first number is
     * the pin's own -- both are a comment's place in its page by age -- so
     * the card, the pin under it and the panel row all say the same thing,
     * and the arrows beside it walk the same order the pins are numbered in.
     */
    var pos = el("span", "co-pop-pos");
    pos.appendChild(document.createTextNode(String(markNumber(comment))));
    pos.appendChild(el("span", null, " of " + siblings.length));
    head.appendChild(pos);

    /*
     * The priority, said and set in the same place. A pill that showed a
     * value but needed a menu somewhere else to change it is two things to
     * learn where one would do, and this is the only popup the comment has.
     */
    // A span rather than a button where nothing here may be changed: a
    // control that opens a menu to set a value, on a build that cannot set
    // it, is worse than the plain statement of the value.
    // A shared comment's priority is what its poster chose; nobody else's
    // browser can change it on GitHub.
    var setsPri = CAN_COMMENT && !comment.shared;
    var priBtn = el(setsPri ? "button" : "span", "co-pri");
    priBtn.setAttribute("data-level", comment.priority);
    priBtn.setAttribute("title", "Priority: " + PRI[comment.priority].label);
    priBtn.appendChild(el("span", "co-pri-mark", PRI[comment.priority].mark));
    priBtn.appendChild(el("span", null, PRI[comment.priority].label));
    if (setsPri) {
      priBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        togglePriMenu(comment, priBtn);
      });
    }
    head.appendChild(priBtn);

    var acts = el("div", "co-pop-acts");

    /*
     * The arrows walk the whole review, not only this page.
     *
     * A reviewer stepping through what they marked is working through a
     * list, and that list does not end at the foot of a page -- it ended
     * there only because the arrows were built from the page's own pins. The
     * last mark on a page was a dead end with more of the review still
     * waiting behind it, and the only way on was the panel.
     *
     * Where the next mark is on another page the step is a navigation, and
     * the title says so before it is pressed: leaving the page is a bigger
     * thing than moving down it, and an arrow that does it silently is an
     * arrow that loses the reviewer's place.
     */
    var queue = reviewOrder();
    var behind = neighbour(comment, -1, queue);
    var ahead = neighbour(comment, 1, queue);

    var prevBtn = el("button", "co-pop-btn");
    prevBtn.setAttribute("title", stepTitle(behind, "Previous"));
    prevBtn.appendChild(icon(ICONS.chevUp));
    prevBtn.addEventListener("click", function () {
      stepMark(-1);
    });

    var nextBtn = el("button", "co-pop-btn");
    nextBtn.setAttribute("title", stepTitle(ahead, "Next"));
    nextBtn.appendChild(icon(ICONS.chevDown));
    nextBtn.addEventListener("click", function () {
      stepMark(1);
    });

    // One mark in the whole review is not a queue, and an arrow that can
    // only land where it started is a control that lies about having
    // somewhere to go. Each side is asked separately, because a review of
    // two has one of each and neither arrow should be dead.
    if (!behind) prevBtn.disabled = true;
    if (!ahead) nextBtn.disabled = true;

    // Which page the step leaves for, for a reader rather than a pointer.
    if (behind && elsewhere(behind)) prevBtn.setAttribute("data-away", "");
    if (ahead && elsewhere(ahead)) nextBtn.setAttribute("data-away", "");

    var closeBtn = el("button", "co-pop-btn");
    closeBtn.setAttribute("title", "Close");
    closeBtn.appendChild(icon(ICONS.close));
    closeBtn.addEventListener("click", closePopup);

    acts.appendChild(prevBtn);
    acts.appendChild(nextBtn);
    // Published pages only: a preview's address is `localhost` or a file
    // on disk, which is no use to whoever the link would be sent to.
    if (PUBLISHED) acts.appendChild(copyLinkButton(comment));
    acts.appendChild(closeBtn);
    head.appendChild(acts);
    popup.appendChild(head);

    /*
     * What the comment is attached to, above the comment itself.
     *
     * The quote says what was marked, and it belongs above the thread
     * rather than in the title bar: a reviewer reads what the objection is
     * about before they read the objection, and a line of quoted prose
     * squeezed onto one ellipsized line between a title and three buttons
     * is not readable. The mark number that used to sit beside it is in the
     * head now, where it is also the position the arrows move through.
     */
    var sel = el("div", "co-pop-sel");
    if (comment.resolved) sel.setAttribute("data-resolved", "");
    if (lost) sel.setAttribute("data-orphan", "");
    sel.appendChild(
      el(
        "span",
        "co-pop-quote",
        comment.blockText || (comment.block ? "This block" : "About the page")
      )
    );
    popup.appendChild(sel);

    var threads = el("div", "co-pop-threads");
    threads.appendChild(thread(comment, comment.text, true));
    for (var i = 0; i < comment.replies.length; i++) {
      threads.appendChild(thread(comment.replies[i], comment.replies[i].text, false));
    }
    popup.appendChild(threads);

    /*
     * Shut, and not brought back by `peekFor`: say what it is in, and
     * offer to make the tap that opened it, naming the tap.
     */
    if (contextClosed(comment) && !(peek && peek.id === comment.id)) {
      var shut = el("div", "co-pop-note co-shut");
      var said = el("div", "co-shut-text");
      said.appendChild(
        el("div", "co-warn", "Left inside " + viewLabel(comment.context) + ", which is closed."),
      );
      var again = reopenButton(comment);
      /*
       * No button, and why. Leaving it out without a word read as the
       * feature being broken, and the reviewer is the one who can act: by
       * opening the thing in the prototype themselves.
       */
      if (!again) said.appendChild(el("div", "co-shut-why", whyNoReopen(comment)));
      shut.appendChild(said);
      if (again) shut.appendChild(again);
      popup.appendChild(shut);
    }

    if (orphaned(comment)) {
      var note = el("div", "co-pop-note");
      note.appendChild(el("div", "co-warn", whyLost(comment)));
      if (comment.blockText) note.appendChild(el("div", "co-quote", comment.blockText));
      // A different sheet of the same kind may be the one up: the tap that
      // opened this comment's is still worth offering.
      var retry = comment.context && String(comment.context).charAt(0) === "~" && reopenButton(comment);
      if (retry) note.appendChild(retry);
      popup.appendChild(note);
    }

    /*
     * Why the filing did not happen, when it did not.
     *
     * Where it *did* go is the foot's own button now -- it carries the
     * issue key in the ink and leads to it -- so a row reading "Filed as
     * VP-118" under a button reading VP-118 says the same thing twice, and
     * a row reading "Filing in Linear..." under a button already saying so
     * says it twice while it is happening. A refusal has nowhere else to
     * go, so it stays here, beside the control the attempt was made from.
     */
    var pending = relaying === comment.id;
    var failed = relayError && relayError.id === comment.id ? relayError.message : "";
    if (failed) {
      var filedRow = el("div", "co-filed");
      filedRow.appendChild(el("span", "co-warn", failed));
      popup.appendChild(filedRow);
    }

    if (comment.resolved) {
      var done = el("div", "co-resolved-row");
      var mark = el("span");
      mark.appendChild(icon(ICONS.resolve));
      done.appendChild(mark);
      done.appendChild(
        el(
          "span",
          null,
          comment.shared
            ? comment.declined
              ? "Closed on GitHub as not planned"
              : "Closed on GitHub"
            : "Resolved",
        ),
      );
      popup.appendChild(done);
    }

    /*
     * The box to answer in, where answering is allowed at all. On a
     * published build with commenting off there is nothing to put in it,
     * and an input that discards what is typed into it is worse than no
     * input.
     */
    if (comment.shared) {
      /*
       * A shared comment's thread is the issue's, on GitHub: reading it
       * there costs nothing, and fetching every issue's comments here would
       * cost a request each out of sixty an hour.
       */
      var talk = el("div", "co-pop-note co-shared-note");
      var count_ = comment.replyCount || 0;
      var link = el(
        "a",
        "co-ext",
        count_ === 1
          ? "1 reply on GitHub"
          : count_
            ? count_ + " replies on GitHub"
            : "Reply on GitHub",
      );
      link.setAttribute("href", comment.external ? comment.external.url : "#");
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener");
      talk.appendChild(link);
      popup.appendChild(talk);
    } else if (comment.pending) {
      var waiting = el("div", "co-pop-note co-shared-note");
      var failed = postErrors[comment.id];
      var viaForm = !SHARED.signin || (!signedIn() && !comment.awaitingSignin);
      waiting.appendChild(
        el(
          "div",
          "co-warn",
          failed
            ? failed
            : comment.awaitingSignin
              ? "Waiting for you to sign in with GitHub."
              : viaForm
                ? "Posting: finish in the GitHub tab. Everyone sees it once it is posted."
                : "Posting to GitHub…",
        ),
      );
      var acts_ = el("div", "co-shared-acts");
      if (SHARED.signin && failed && signedIn()) {
        var again_ = el("button", "co-reopen", "Try again");
        again_.addEventListener("click", function (event) {
          event.preventDefault();
          event.stopPropagation();
          postComment(comment);
          renderPopup();
        });
        acts_.appendChild(again_);
      }
      if (SHARED.signin && !signedIn()) {
        var login_ = el("button", "co-reopen", "Sign in");
        login_.addEventListener("click", function (event) {
          event.preventDefault();
          event.stopPropagation();
          comment.awaitingSignin = true;
          writeAll();
          signIn();
        });
        acts_.appendChild(login_);
      }
      if (viaForm || failed) {
        var retry = el("button", "co-reopen", viaForm && !failed ? "Open the form again" : "Use GitHub's form");
        retry.addEventListener("click", function (event) {
          event.preventDefault();
          event.stopPropagation();
          window.open(issueFormUrl(comment), "_blank", "noopener");
        });
        acts_.appendChild(retry);
      }
      waiting.appendChild(acts_);
      popup.appendChild(waiting);
    }

    if (CAN_COMMENT && !comment.shared && !SHARED) {
      var reply = el("div", "co-pop-reply");
      reply.appendChild(el("div", "co-avatar", initial(author)));
      var replyField = field(
        "Reply...",
        function (text) {
          comment.replies.push({
            id: uid(),
            author: author || "Anonymous",
            text: text,
            createdAt: new Date().toISOString(),
          });
          writeAll();
          render();
        },
        closePopup
      );
      reply.appendChild(replyField.box);
      popup.appendChild(reply);
    }

    /*
     * The foot: every action on this comment, as words.
     *
     * Resolve and the overflow were icons in the title bar, where the one
     * button that ends a comment's life sat beside the one that merely
     * dismisses the card and looked exactly like it. Filing was a line
     * inside that overflow, so whether an issue already existed could only
     * be found by opening a menu. Down here they are a labelled primary, a
     * labelled filing button that becomes the issue it made, and a quiet
     * overflow for the two things that are neither.
     */
    var foot = el("div", "co-pop-foot");

    // Resolving steps to the next mark, because that is what is done next.
    // Reopening does not: it is a correction to this comment, and moving
    // away from it would be answering a question nobody asked.
    var onward = !comment.resolved && siblings.length > 1;
    var resolveBtn = el("button", "co-act");
    // Closing the issue is how a shared comment is resolved, on GitHub.
    if (comment.shared || comment.pending) resolveBtn.hidden = true;
    resolveBtn.setAttribute("data-primary", "");
    resolveBtn.setAttribute("title", comment.resolved ? "Reopen" : "Resolve");
    resolveBtn.appendChild(icon(ICONS.check, 15));
    resolveBtn.appendChild(
      el("span", null, comment.resolved ? "Reopen" : onward ? "Resolve & next" : "Resolve")
    );
    resolveBtn.addEventListener("click", function () {
      resolveAndNext(comment);
    });
    foot.appendChild(resolveBtn);

    /*
     * The filing action and its result, as one button.
     *
     * Once an issue exists the button becomes that issue: the key, the ink
     * stroke, and a link to it. There is no state in which it would file a
     * second issue for the same comment, which is the thing that made this
     * a menu item hidden behind a condition before.
     */
    if (comment.external) {
      var filedBtn = el("a", "co-act co-ext");
      filedBtn.setAttribute("data-filed", "");
      filedBtn.setAttribute("href", comment.external.url);
      filedBtn.setAttribute("target", "_blank");
      filedBtn.setAttribute("rel", "noreferrer noopener");
      filedBtn.setAttribute("title", "Open " + comment.external.key);
      filedBtn.appendChild(icon(ICONS.issue, 14));
      /*
       * The short name, the same one the panel's pill wears.
       *
       * A GitHub key is `owner/repo#41` in full, which is as wide as the
       * whole card on a repository with a real name -- and a button that
       * wide pushed the overflow menu off the end of a foot that does not
       * wrap. The repository is not the question being answered here
       * anyway: the button says there is an issue and leads to it, and the
       * full key is in the tooltip for whoever wants it.
       */
      filedBtn.appendChild(el("span", null, issueMark(comment.external)));
      foot.appendChild(filedBtn);
    } else if (TRACKER) {
      var sendBtn = el("button", "co-act");
      sendBtn.setAttribute("title", "Send to " + TRACKER);
      sendBtn.appendChild(icon(ICONS.issue, 14));
      sendBtn.appendChild(el("span", null, pending ? "Filing..." : "Send to " + TRACKER));
      if (pending) sendBtn.disabled = true;
      sendBtn.addEventListener("click", function () {
        relay(comment);
      });
      foot.appendChild(sendBtn);
    }

    if (CAN_COMMENT && !comment.shared) {
      var moreBtn = el("button", "co-pop-btn");
      moreBtn.setAttribute("title", "More");
      moreBtn.appendChild(icon(ICONS.more));
      moreBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        togglePopMenu(comment, moreBtn);
      });
      foot.appendChild(moreBtn);
    }

    popup.appendChild(foot);

    placePopup(comment);
  }

  /*
   * Every comment in the review, in the order the arrows walk them.
   *
   * Grouped by page and ordered by age inside a page, which is the order the
   * pins are numbered in and the order the panel lists them in. Pages are
   * ordered by the name the panel shows them under.
   *
   * **The order does not depend on which page is being read.** The panel
   * hoists the current page to the top, because a list is read from the top
   * and the rows for the page in front of you are the ones you want first.
   * A walk cannot be hoisted the same way: the page would change under the
   * sequence at every step, so pressing next three times could land back
   * where it started. So this is the one ordering in the overlay that is the
   * same from every page, and stepping through a review from any comment in
   * it reaches every other one exactly once.
   *
   * Deliberately not filtered. The arrows walk the marks, and a mark exists
   * whatever the panel has been filtered to -- so stepping never skips one
   * the reviewer can see.
   */
  function reviewOrder() {
    // So `pageName` can answer for every row. The same set the panel labels,
    // so this computes the labels it would have computed anyway.
    relabel(all);

    var byPage = Object.create(null);
    var keys = [];
    for (var i = 0; i < all.length; i++) {
      if (!all[i]) continue;
      var key = pageKey(all[i]);
      if (byPage[key] === undefined) {
        byPage[key] = [];
        keys.push(key);
      }
      byPage[key].push(all[i]);
    }

    keys.sort(function (a, b) {
      var byName = String(labels[a] || a).localeCompare(String(labels[b] || b));
      // The key itself as a tiebreak, so two pages that happen to be called
      // the same thing still have one order rather than whichever one the
      // sort happened to leave first.
      return byName !== 0 ? byName : String(a).localeCompare(String(b));
    });

    var out = [];
    for (var k = 0; k < keys.length; k++) {
      var rows = byPage[keys[k]];
      rows.sort(byAge);
      for (var r = 0; r < rows.length; r++) out.push(rows[r]);
    }
    return out;
  }

  /*
   * Where one step from here lands, or null when there is nowhere to go.
   *
   * It walks rather than adding one, because a comment can be a mark with
   * nothing behind it: one written into the review file by hand may name no
   * page, and a step onto it would be a step that visibly did nothing. Those
   * are passed over, so an arrow either moves or is disabled -- it never
   * looks broken.
   *
   * Null when the only comment it could reach is the one already open, which
   * is what disables the arrows rather than leaving a control that can only
   * land where it started.
   */
  function neighbour(comment, step, rows) {
    var len = rows.length;
    if (len < 2) return null;

    var at = -1;
    for (var i = 0; i < len; i++) if (rows[i].id === comment.id) at = i;
    if (at === -1) return null;

    for (var n = 1; n <= len; n++) {
      var next = rows[(((at + step * n) % len) + len) % len];
      if (next.id === comment.id) return null;
      if (!elsewhere(next) || reachable(next)) return next;
    }
    return null;
  }

  /** What an arrow says it will do, which depends on where it goes. */
  function stepTitle(target, which) {
    if (!target) return which + " mark";
    return elsewhere(target)
      ? which + " mark — on " + pageName(target)
      : which + " mark on this page";
  }

  function stepMark(step) {
    var comment = selected ? byId(selected) : null;
    if (!comment) return;
    var next = neighbour(comment, step, reviewOrder());
    if (next) goToMark(next);
  }

  /*
   * The next mark on this page alone, for resolving.
   *
   * Resolving moves to what is done next, and what is done next is on the
   * page in front of you. Carrying the walk across a page boundary here
   * would mean a click on Resolve could navigate the browser, which is not
   * what that button offers to do -- the arrows are where somebody asks to
   * leave the page.
   */
  function stepWithinPage(step) {
    var comment = selected ? byId(selected) : null;
    if (!comment) return;
    var rows = pageRows(comment.sourcePath);
    if (rows.length < 2) return;
    var at = 0;
    for (var i = 0; i < rows.length; i++) if (rows[i].id === comment.id) at = i;
    goToMark(rows[(at + step + rows.length) % rows.length]);
  }

  /*
   * Arriving at a mark, as a move rather than a cut.
   *
   * The arrows used to swap the card's contents where they stood and leave
   * the page exactly where it was, which asked the reviewer to work out
   * from scratch, every time, which words on the page the new card was
   * about -- often words that were not on screen at all. So the page comes
   * to the mark and the card travels to it: `co-pop[data-gliding]` in the
   * stylesheet puts a transition on the card's position for as long as the
   * step lasts, and the scroll underneath it is the browser's own smooth
   * one, so the two move together.
   *
   * Both are dropped under `prefers-reduced-motion`, where the honest
   * answer is to be somewhere else immediately.
   */
  var glideTimer = null;

  function glide() {
    // Nothing to glide from. A card opening for the first time rises into
    // place where it is wanted; one asked to travel would set off from
    // wherever the last one happened to be standing.
    if (popup.hidden || !moving()) return;
    popup.setAttribute("data-gliding", "");
    if (glideTimer !== null) window.clearTimeout(glideTimer);
    glideTimer = window.setTimeout(function () {
      glideTimer = null;
      popup.removeAttribute("data-gliding");
    }, 600);
  }

  /** Whether this reviewer has asked for animation at all. */
  function moving() {
    if (!window.matchMedia) return true;
    try {
      return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {
      return true;
    }
  }

  /**
   * Bring a mark's pin into view. False when there is no pin to bring --
   * the comment belongs to a screen this one is not showing yet.
   */
  function revealMark(comment) {
    /*
     * On a framed screen the pin is only drawn while its block is on the
     * glass, so the screen is scrolled to the block first; the pin is then
     * there to be scrolled to like any other.
     */
    if (comment.frame) {
      var inside = anchorFor(comment);
      if (inside && inside.scrollIntoView) {
        inside.scrollIntoView({ block: "nearest" });
        renderPins();
      }
    }
    var pin = pins.querySelector('[data-comment="' + comment.id + '"]');
    if (!pin || !pin.scrollIntoView) return false;
    pin.scrollIntoView({ behavior: moving() ? "smooth" : "auto", block: "center" });
    return true;
  }

  function goToMark(next) {
    /*
     * Another page is a navigation, whatever its route says.
     *
     * This is the order the two checks have to be in. A comment with no
     * route reads as "show this wherever its page is shown", which
     * `onThisRoute` answers true for -- correctly, for a mark on the page
     * being read, and disastrously for one on a different page, where it
     * would open a card over a document that has no such pin on it. The
     * page is the coarser question and is therefore asked first.
     */
    if (elsewhere(next)) {
      leaveFor(next);
      return;
    }

    /*
     * Another screen of this application, by its address.
     *
     * Asked before the deck, because an application that keeps its screen
     * in the address -- `?tab=settings`, `#/cart` -- draws that screen
     * from it, and the address is the only way to ask for it. Its tabs may
     * also be siblings shown one at a time, which reads as a deck, and when
     * the deck was asked first the click swapped which tab panel was
     * visible and left the application where it was: the tab bar, the
     * query and everything drawn from it still on the old screen.
     *
     * A deck is not affected. Every comment in it carries the same route --
     * its pages were never in the address bar -- so this says nothing, and
     * the deck is turned below. Where both differ, the address is followed
     * and the page is turned once the screen has arrived (`chaseMark`).
     */
    if (!onThisRoute(next)) {
      crossTo(next);
      return;
    }

    /*
     * Another page of a deck, which is this document and not a navigation.
     *
     * Every comment in a deck carries the same route, so the route says
     * nothing here; this used to be missing, and the card opened over
     * whichever page happened to be up while the pin the reviewer had just
     * clicked was on another page the whole time.
     */
    /*
     * The same question the pin is drawn by, so the two cannot disagree. It
     * used to be a comparison of the key, which on a prototype meant that
     * clicking a comment in a panel the reviewer could see -- open, with no
     * pin on it, because of the bug above -- asked the overlay to *turn* to
     * it, and a turn swaps visibility between siblings. On a page whose
     * siblings are two dialogs that is state nobody asked for.
     */
    if (!onThisView(next)) {
      turnToDeckPage(next);
      return;
    }

    // On a screen the frame is not showing: send the frame there first.
    if (next.frame && !onFrameRoute(next) && sendFrameTo(next)) {
      glide();
      openPopup(next.id);
      chaseMark(next);
      return;
    }
    // On the right address but another of its pages: turn the screen, as
    // a deck is turned. See `onFrameView`.
    if (next.frame && !onFrameView(next)) {
      turnToFramePage(next);
      return;
    }
    glide();
    openPopup(next.id);
    // On the address and the page, and still not on the screen: a trail to
    // walk, a sheet to open, or a screen still drawing.
    if (!revealMark(next) || !reached(next)) chaseMark(next);
  }

  /*
   * Points a framed screen at the screen a comment was left on, as the
   * reviewer would by tapping through the app. True when it was sent.
   *
   * Only a frame whose own address can be set: the frame is found by the
   * key it was recorded under, and its `froute` is relative to this page's
   * folder, which is exactly what a relative URL from this page means.
   */
  function sendFrameTo(comment) {
    if (!comment.froute) return false;
    var frames = reviewFrames();
    for (var i = 0; i < frames.length; i++) {
      if (frames[i].key !== comment.frame) continue;
      try {
        frames[i].doc.defaultView.location.href = new URL(
          comment.froute,
          location.href,
        ).href;
        return true;
      } catch (e) {
        return false;
      }
    }
    return false;
  }

  /*
   * Off to a mark on another page of this deck.
   *
   * The turn, then the redraw, then the card. `viewTurned` is what moves
   * the pins onto the page now showing, and it has to run here rather than
   * being waited for: the attribute watcher would get to it, in its own
   * time, and the reviewer would watch the card arrive over a page with no
   * pin on it and then the pin appear underneath a tenth of a second later.
   *
   * `chaseMark` afterwards for the deck that animates its turn. The pages
   * swap state immediately, so the pin is there to be scrolled to -- but a
   * deck mid-transition moves it again as the slide settles, and chasing is
   * already how the overlay waits out a screen drawing itself.
   */
  /*
   * Off to a mark on another page of a framed screen: the same steps as
   * `turnToDeckPage`, in the frame's document.
   *
   * Turned before the card opens, so the card asks whether the comment's
   * sheet is shut on the page it was left on, and brings it back or taps
   * it open from there. That half stays best effort: the page is reached
   * whether or not the sheet on it can be.
   */
  function turnToFramePage(next) {
    var arrived = turnToView(next.fview, docFor(next));
    frameBlocks = Object.create(null);
    redrawForView();
    glide();
    openPopup(next.id);
    if (!revealMark(next) || !arrived || !reached(next)) chaseMark(next);
  }

  function turnToDeckPage(next) {
    var arrived = turnToView(next.view);
    // Unconditionally, not through `viewTurned`: the turn above has
    // already recorded the key it moved to, so the change detection would
    // find nothing changed and skip the one redraw this exists to cause.
    redrawForView();
    glide();
    openPopup(next.id);
    if (!revealMark(next) || !arrived || !reached(next)) chaseMark(next);
  }

  /*
   * Off to a mark on another page.
   *
   * `pageHref` is the relative link the panel's own rows use, and it
   * carries the comment in the query so the overlay on the other side opens
   * it on arrival. The route's fragment goes on the end, after the query, so
   * a step onto a particular screen of an application lands on that screen
   * rather than on the application's first one.
   */
  function leaveFor(next) {
    // Nothing to navigate to. A comment that names no page is not a place.
    if (!reachable(next)) return;
    location.href = pageHref(next) + splitRoute(next.route).hash;
  }

  /*
   * The next mark is on another screen of the same application.
   *
   * One published file can be any number of screens, so stepping through a
   * page's marks steps across them -- and a card opened over a screen that
   * has no such pin on it is the seam this is here to close. Where the two
   * differ by the fragment alone the router is listening to the address bar
   * and will draw the other screen without a reload, so the step stays on
   * this document and waits for the pin to appear. Where they differ by
   * more than that it is a real navigation, and the comment is asked for in
   * the link: the overlay on the other side opens it on arrival.
   */
  function crossTo(next) {
    var there = splitRoute(portableRoute(next.route));
    var here = splitRoute(currentRoute());
    if (routeKey(there.base) !== routeKey(here.base)) {
      var href = routeHref(there.base);
      location.href = href + deepQuery(href, next.id) + there.hash;
      return;
    }
    glide();
    openPopup(next.id);
    location.hash = there.hash;
    chaseMark(next);
  }

  /*
   * The address of one comment, to hand to somebody else.
   *
   * The page, the screen the comment was left on, and the comment itself in
   * the query, so the overlay on the other end opens it on arrival -- the
   * same deep link the panel uses between pages, made absolute. A route in
   * the page-relative form keeps its query too (`?variant=b`), since that
   * may be what tells two screens apart; an old absolute route keeps only
   * its fragment, because its path names whichever host it was left on.
   */
  function commentLink(comment) {
    var route = splitRoute(portableRoute(comment.route));
    var href;
    if (comment.page === PAGE && route.base.slice(0, 2) === "./") {
      var base = routeHref(route.base);
      href = base + deepQuery(base, comment.id);
    } else {
      href = pageHref(comment);
    }
    try {
      return new URL(href + route.hash, location.href).href;
    } catch (err) {
      return href + route.hash;
    }
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    // An insecure context has no async clipboard; the old command still
    // works there, from a field that exists only for the copy.
    return new Promise(function (resolve, reject) {
      var field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      var done = false;
      try {
        done = document.execCommand("copy");
      } catch (err) {
        done = false;
      }
      field.remove();
      if (done) resolve();
      else reject(new Error("copy refused"));
    });
  }

  function copyLinkButton(comment) {
    var btn = el("button", "co-pop-btn");
    btn.setAttribute("title", "Copy link to this comment");
    btn.setAttribute("data-copy-link", "");
    btn.appendChild(icon(ICONS.link));
    btn.addEventListener("click", function (event) {
      event.stopPropagation();
      var link = commentLink(comment);
      copyText(link).then(
        function () {
          clear(btn);
          btn.appendChild(icon(ICONS.check));
          btn.setAttribute("title", "Link copied");
          setTimeout(function () {
            if (!btn.isConnected) return;
            clear(btn);
            btn.appendChild(icon(ICONS.link));
            btn.setAttribute("title", "Copy link to this comment");
          }, 1500);
        },
        function () {
          // Nothing to copy with: show the address so it can be copied by
          // hand, rather than failing in silence.
          btn.setAttribute("title", link);
        },
      );
    });
    return btn;
  }

  function splitRoute(route) {
    var text = String(route || "");
    var cut = text.indexOf("#");
    return cut === -1
      ? { base: text, hash: "" }
      : { base: text.slice(0, cut), hash: text.slice(cut) };
  }

  function deepQuery(base, id) {
    return (
      (base.indexOf("?") === -1 ? "?" : "&") + DEEP_PARAM + "=" + encodeURIComponent(id)
    );
  }

  /*
   * Waiting for a screen to draw itself.
   *
   * The router is told where to go by the address bar and answers in its
   * own time, and the pin cannot be scrolled to before it exists. The
   * watcher that follows the document would get there eventually; this
   * looks a little sooner and a few times over, so the step reads as one
   * movement rather than a jump and then a correction.
   */
  function chaseMark(comment, alreadyTapped) {
    var tries = 0;
    var tapped = alreadyTapped === true;
    // The taps from the address to the screen, made one per look; see
    // `trailTo`. Only when the owner lets the overlay tap at all.
    var trail = AUTO_REOPEN && comment.trail ? comment.trail : [];
    var step = 0;
    var misses = 0;
    (function look() {
      // The reviewer moved on, or the card was closed while the screen was
      // still drawing. Either way nothing here is wanted any more.
      if (popup.hidden || selected !== comment.id || !byId(comment.id)) return;
      // A deck mid-transition may only settle on its new page after a frame
      // or two, so which page is up is re-asked on every look.
      checkView();
      // A screen a tap has just drawn is stamped now, not on the watcher's
      // next pass, or the next step of the trail cannot be found on it.
      if (trail.length) {
        var drawn = docFor(comment);
        if (drawn && (STAMP_AT_RUNTIME || drawn !== document)) stampBlocks(drawn);
        frameBlocks = Object.create(null);
      }
      blocks = blockIndex();
      /*
       * The address reached, and the page under it still another one: an
       * application whose screen is in the address, and whose tabs also
       * read as a deck, has drawn its screen now. Turned only if the
       * application did not get there itself.
       */
      if (comment.view && onThisRoute(comment) && !onThisView(comment)) {
        turnToView(comment.view);
        redrawForView();
      }
      /*
       * A frame sent to another address loads its first page; the page the
       * comment is on is turned to once it has.
       */
      if (comment.frame && comment.fview && onFrameRoute(comment) && !onFrameView(comment)) {
        if (turnToView(comment.fview, docFor(comment))) frameBlocks = Object.create(null);
      }
      /*
       * Not on the comment's screen yet, though on its address: the next
       * tap of the trail that led there. Stopped as soon as the block is in
       * sight, or the sheet it is in is shut and the control that opens it
       * is here -- that tap is the opener's, below, made once. A step not
       * drawn yet is waited for a little, and a step that never appears
       * ends the trail rather than the chase.
       */
      if (
        step < trail.length &&
        (reached(comment) || (contextClosed(comment) && openerNode(comment)))
      ) {
        step = trail.length;
      }
      if (step < trail.length) {
        var next = tappedNode(comment, trail[step].block);
        if (next) {
          tapNode(next);
          step++;
          misses = 0;
          tries = 0;
          window.setTimeout(look, 120);
          return;
        }
        if (++misses > 10) step = trail.length;
        else {
          window.setTimeout(look, 70);
          return;
        }
      }
      // A screen that has just loaded has its sheet to bring back now.
      if (!peek && peekFor(comment)) frameBlocks = Object.create(null);
      /*
       * Or to tap open, when that is what the owner asked for. Once per
       * chase: the card was opened before this screen was here to ask, so
       * `openPopup` could not, and a tap that did not raise it will not
       * the second time either.
       */
      if (AUTO_REOPEN && !tapped && !peek && contextClosed(comment) && tapOpener(comment)) {
        tapped = true;
      }
      renderPins();
      if (selected === comment.id) placePopup(comment);
      if (revealMark(comment)) {
        /*
         * It came back -- reopened by a tap, or its screen loaded. The card
         * still says it is closed, so it is redrawn, and it now follows the
         * thing shut like any card opened over an open sheet.
         */
        if (selected === comment.id && popup.querySelector(".co-shut") && contextOpen(comment)) {
          // Stamped now rather than on the watcher's next pass, or the card
          // calls the block it has just brought back "lost".
          var shown = docFor(comment);
          if (shown && (STAMP_AT_RUNTIME || shown !== document)) stampBlocks(shown);
          blocks = blockIndex();
          selectedContextOpen = true;
          renderPopup();
          placePopup(comment);
        }
        return;
      }
      // A framed screen navigating has a page to load, which takes longer
      // than a deck takes to turn.
      if (++tries > (comment.frame ? 30 : 8)) return;
      window.setTimeout(look, 70);
    })();
  }

  function resolveAndNext(comment) {
    // Resolved on GitHub, by closing the issue, by whoever can.
    if (comment.shared) return;
    var reopening = comment.resolved;
    comment.resolved = !comment.resolved;
    writeAll();
    render();
    if (!reopening) stepWithinPage(1);
  }

  /* One row of the thread: the comment itself, or one reply to it. */
  function thread(row, text, isComment) {
    var line = el("div", "co-pop-row");
    line.appendChild(el("div", "co-avatar", initial(row.author)));

    var holder = el("div", "co-pop-wrap");
    var name = el("div", "co-pop-name");
    name.appendChild(el("strong", null, row.author || "Anonymous"));
    name.appendChild(el("span", "co-time", when(row.createdAt)));
    holder.appendChild(name);

    if (isComment && editing === row.id) {
      var editField = field(
        "Edit this comment...",
        function (next) {
          row.text = next;
          editing = null;
          writeAll();
          render();
        },
        function () {
          editing = null;
          renderPopup();
        }
      );
      editField.input.value = text;
      holder.appendChild(editField.box);
      // Measured after it is in the tree, so the box opens at the height of
      // the text it is holding rather than one line.
      window.setTimeout(function () {
        editField.refresh();
        editField.input.focus();
      }, 0);
    } else {
      holder.appendChild(el("div", "co-pop-body", text));
    }

    line.appendChild(holder);
    return line;
  }

  function placePopup(comment) {
    var at = spot(comment);
    var limit = document.documentElement.scrollWidth;

    if (!at) {
      // No pin to sit beside, so it goes where it will be read: near the top
      // of what is on screen.
      popup.style.left = Math.max(8, (limit - 360) / 2) + "px";
      popup.style.top = window.pageYOffset + 80 + "px";
      return;
    }

    var left = at.left + 41;
    if (left + 360 > limit - 8) left = at.left - 360 - 8;
    popup.style.left = Math.max(8, left) + "px";
    popup.style.top = keepInWindow(popup, Math.max(8, at.top - 32), at.top) + "px";
  }

  /*
   * Where a card beside a pin goes vertically, so it ends inside the window.
   *
   * A card opens a little above its pin and hangs down from there, which is
   * right until the pin is near the bottom of the window: then most of the
   * card is below the edge, with the page's own end often stopping anyone
   * scrolling to it. So a card that would cross the bottom is turned upward
   * instead, its foot level with the point the pin marks, which keeps it
   * beside the pin rather than somewhere else on screen. It never goes above
   * the top of the window, which for a card taller than the window means its
   * head shows and the card scrolls inside itself, as it already does.
   *
   * The toolbar counts as the edge when it is docked at the bottom and the
   * card would be over it: a card raised only as far as the window's edge
   * sat on top of it, hiding the buttons that switch out of comment mode.
   *
   * `top` is where it would go, and `point` is the pin's point, both in the
   * page's coordinates. Measured, so it must be called with the card shown.
   */
  function keepInWindow(box, top, point) {
    var height = box.offsetHeight;
    if (!height) return top;
    var first = window.pageYOffset + 8;
    var last = window.pageYOffset + window.innerHeight - 8;
    var bar = notch.getBoundingClientRect();
    var card = box.getBoundingClientRect();
    if (
      bar.height &&
      bar.top > window.innerHeight / 2 &&
      card.left < bar.right &&
      card.right > bar.left
    ) {
      last = Math.min(last, window.pageYOffset + bar.top - 8);
    }
    if (top + height <= last) return top;
    var raised = Math.min(point + 8, last) - height;
    return Math.max(first, Math.min(top, raised), 8);
  }

  /* --- the popup's own menu ----------------------------------------- */

  var popMenu = null;

  function closePopMenu() {
    if (popMenu && popMenu.parentNode) popMenu.parentNode.removeChild(popMenu);
    popMenu = null;
  }

  function togglePopMenu(comment, anchor) {
    if (popMenu) {
      closePopMenu();
      return;
    }
    popMenu = el("div", "co-pop-menu");

    /*
     * Editing and deleting are authoring, so a build with commenting off
     * has neither -- and with the tracker's Send now a button in the foot,
     * that leaves nothing at all for this menu to hold. The button that
     * opens it is left off in that case rather than opening an empty card.
     */
    var edit = el("button", "co-pop-menu-item", "Edit");
    edit.addEventListener("click", function () {
      closePopMenu();
      editing = comment.id;
      renderPopup();
    });

    var remove = el("button", "co-pop-menu-item", "Delete");
    remove.setAttribute("data-danger", "");
    remove.addEventListener("click", function () {
      closePopMenu();
      var index = all.indexOf(comment);
      if (index !== -1) {
        withdraw(comment);
        all.splice(index, 1);
      }
      selected = null;
      writeAll();
      popup.hidden = true;
      render();
    });

    popMenu.appendChild(edit);
    popMenu.appendChild(remove);
    popup.appendChild(popMenu);
    // Opened upward, now that the button that opens it is in the foot: a
    // menu hung below that would fall outside a card which clips what
    // overflows it. Measured rather than guessed, since the menu's height
    // is whatever its rows come to.
    popMenu.style.top = Math.max(4, anchor.offsetTop - popMenu.offsetHeight - 4) + "px";
    popMenu.style.right = "8px";
  }

  /* --- the popup's priority menu ------------------------------------ */

  function togglePriMenu(comment, anchor) {
    if (popMenu) {
      closePopMenu();
      return;
    }
    popMenu = el("div", "co-pop-menu");
    popMenu.setAttribute("data-pri", "");

    for (var i = 0; i < PRI_ORDER.length; i++) {
      (function (level) {
        var row = el("button", "co-pop-menu-item");
        row.setAttribute("data-level", level);
        if (comment.priority === level) row.setAttribute("data-on", "");
        row.appendChild(el("span", "co-pri-mark", PRI[level].mark));
        row.appendChild(document.createTextNode(PRI[level].label));
        row.addEventListener("click", function () {
          closePopMenu();
          comment.priority = level;
          writeAll();
          render();
        });
        popMenu.appendChild(row);
      })(PRI_ORDER[i]);
    }

    popMenu.style.top = anchor.offsetTop + anchor.offsetHeight + 4 + "px";
    popMenu.style.left = anchor.offsetLeft + "px";
    popup.appendChild(popMenu);
  }

  /* --- dropping a pin ----------------------------------------------- */

  /*
   * Hovering says which block a click would mark. It is only wired up here,
   * on the sheet, so it exists exactly when a click would do something --
   * outlining blocks in view mode would be a page that flickers while it is
   * being read.
   */
  capture.addEventListener("mousemove", function (event) {
    // Frozen while a comment is being written: the outline is on the block
    // the draft is about, and it must not follow the cursor to the box.
    if (draftPoint) return;
    aimAt(event.clientX, event.clientY);
  });
  capture.addEventListener("mouseleave", function () {
    if (!draftPoint) setAim(null);
  });
  // A scroll under a still cursor changes which block is beneath it without
  // firing a move, so the measured box is no longer worth trusting. The
  // outline itself is positioned in document space and stays on its block.
  window.addEventListener(
    "scroll",
    function () {
      if (!draftPoint) aimBox = null;
    },
    { passive: true }
  );

  capture.addEventListener("click", function (event) {
    event.preventDefault();
    event.stopPropagation();
    // The sheet swallows the click, so the document handler that would have
    // dismissed an open menu never runs. Say so here instead.
    closeMenu();
    closePopMenu();
    drop(event.clientX, event.clientY);
  });

  function drop(clientX, clientY) {
    needName(function () {
      var base = host.getBoundingClientRect();
      var point = {
        x: clientX - base.left,
        y: clientY - base.top,
        block: null,
        rx: null,
        ry: null,
        text: "",
        node: null,
        context: null,
        cx: null,
        cy: null,
        frame: null,
        froute: null,
        fview: null,
        fx: null,
        fy: null,
        reveal: null,
        opener: null,
        trail: null,
      };

      /*
       * Taken from what was under the cursor rather than from the block,
       * and the two differ exactly where it matters. A point on a dialog's
       * own padding is inside the dialog and on no block at all, which is
       * the pin that used to have nothing holding it.
       */
      var hit = hitAt(clientX, clientY);

      // On a screen in a frame: which frame, which screen it was showing,
      // and where on its glass, for when nothing nearer can be named.
      var hitDoc = hit && hit.ownerDocument ? hit.ownerDocument : document;
      if (hitDoc !== document && frameOf(hitDoc)) {
        point.frame = frameKeyOf(hitDoc);
        point.froute = frameRouteOf(hitDoc);
        point.fview = currentViewKey(hitDoc) || null;
        var glass = glassOf(frameOf(hitDoc));
        point.fx = glass.width ? (clientX - glass.left) / glass.width : 0;
        point.fy = glass.height ? (clientY - glass.top) / glass.height : 0;
      }

      point.context = contextOf(hit);
      // The taps since the address last changed; replaced below by the
      // narrower trail for a pin inside a sheet.
      point.trail = trailTo(hitDoc, null);
      if (point.context) {
        var holder = contextNode(point.context, hitDoc);
        if (holder) {
          point.reveal = revealStateOf(holder);
          /*
           * The tap that opened it, when the last tap was on this screen,
           * recent, and outside the thing it opened -- a tap inside the
           * sheet was a tap on the sheet, not the one that raised it.
           */
          var tap = openerTap(holder, hitDoc);
          if (tap) point.opener = { block: tap.block, text: tap.text };
          point.trail = trailTo(hitDoc, holder);
          var area = topRect(holder);
          point.cx = area.width ? (clientX - area.left) / area.width : 0;
          point.cy = area.height ? (clientY - area.top) / area.height : 0;
        }
      }

      var target = nearestBlock(hit);
      if (target) {
        var box = topRect(target);
        point.block = target.getAttribute(BLOCK_ATTR);
        // The fraction, not the pixel offset: a paragraph that re-wraps at a
        // different width keeps the pin on roughly the same words, where a
        // stored offset would put it past the end of a shorter line.
        point.rx = box.width ? (clientX - box.left) / box.width : 0;
        point.ry = box.height ? (clientY - box.top) / box.height : 0;
        point.text = clip(target.textContent);
        // Held so the outline can stay on this block while the comment is
        // written, and so it can be re-measured if the page reflows.
        point.node = target;
      }

      openDraft(point);
    });
  }

  var ghost = null;

  function openDraft(point) {
    closeDraft();
    draftPoint = point;

    setAim(point.node);
    if (point.node) aim.setAttribute("data-locked", "");

    draftQuote.textContent = point.text || "About the page";
    draftPri = "medium";
    paintDraftPri();

    // The pin the comment will become, drawn before it exists, so the drop
    // point is visible while the comment is being written.
    ghost = el("div", "co-pin co-ghost");
    ghost.appendChild(markSvg("#d4421e"));
    ghost.appendChild(el("span", null, String(mine().length + 1)));
    ghost.style.left = point.x + "px";
    ghost.style.top = point.y + "px";
    pins.appendChild(ghost);

    var limit = document.documentElement.scrollWidth;
    var left = point.x + 41;
    if (left + 280 > limit - 8) left = point.x - 280 - 8;
    draft.style.left = Math.max(8, left) + "px";

    draftField.input.value = "";
    draftField.refresh();
    draft.hidden = false;
    // Placed once shown, since keeping it in the window measures it.
    draft.style.top = keepInWindow(draft, Math.max(8, point.y - 32), point.y) + "px";
    draftField.input.focus();
  }

  function closeDraft() {
    draft.hidden = true;
    draftPoint = null;
    aim.removeAttribute("data-locked");
    // Not left on the block it was locked to: the cursor is wherever the
    // draft's Cancel was, and the next move re-measures from there.
    setAim(null);
    if (ghost && ghost.parentNode) ghost.parentNode.removeChild(ghost);
    ghost = null;
  }

  function commit(text) {
    if (!draftPoint) return;
    var point = draftPoint;
    // Read fresh rather than trusted from the last check: the pin is about
    // to be filtered by this value, and a stale one would hide the comment
    // the moment it was written.
    checkView();

    all.push({
      id: uid(),
      page: PAGE,
      sourcePath: SOURCE_PATH,
      block: point.block,
      blockText: point.text,
      route: currentRoute(),
      view: viewKey || null,
      context: point.context,
      // Only on a comment left on a framed screen, so a review written
      // before frames were reached into reads exactly as it did.
      frame: point.frame || undefined,
      froute: point.frame ? point.froute : undefined,
      fview: (point.frame && point.fview) || undefined,
      fx: point.frame ? point.fx : undefined,
      fy: point.frame ? point.fy : undefined,
      // What it takes to bring the context back; see `peekFor`.
      reveal: point.reveal || undefined,
      opener: point.opener || undefined,
      // How to get from the address to the screen; see `trailTo`.
      trail: point.trail && point.trail.length ? point.trail : undefined,
      x: point.x,
      y: point.y,
      rx: point.rx,
      ry: point.ry,
      cx: point.cx,
      cy: point.cy,
      author: author || "Anonymous",
      text: text,
      createdAt: new Date().toISOString(),
      resolved: false,
      priority: draftPri,
      // Left by a person, in a browser. Only a tool writing into the review
      // file ever fills this in.
      agent: null,
      imported: null,
      // Nothing has been filed from it yet, and only the plugin can.
      external: null,
      replies: [],
    });

    var made = all[all.length - 1];
    if (SHARED) {
      /*
       * Posted by the reader, on GitHub, in a tab of its own. Opened here,
       * inside the click that sent the comment, which is what lets the
       * browser open a tab at all. The comment waits in this browser,
       * marked as posting, until the issue it becomes is read back.
       */
      made.pending = true;
      if (!SHARED.signin) {
        window.open(issueFormUrl(made), "_blank", "noopener");
      } else if (readAuth()) {
        postComment(made);
      } else {
        // Asked once the draft has closed, below; the buttons in it are
        // clicks of their own, which is what a new tab needs.
        window.setTimeout(function () {
          askHowToPost(made);
        }, 0);
      }
    }
    writeAll();
    closeDraft();
    render();
  }

  /* --- modes -------------------------------------------------------- */

  function setMode(next) {
    // A build with no comment mode must not be put into one by a keystroke,
    // a deep link, or anything else that calls this with a name it has no
    // button for: the capture sheet would go over the page with no visible
    // way to take it off again.
    if (next === "comment" && !CAN_COMMENT) return;
    if (next === "edit" && !EDIT) return;
    if (mode === "edit" && next !== "edit") EDIT.exit();
    mode = next;
    capture.hidden = next !== "comment";
    panel.hidden = next !== "review" && next !== "edit";
    panel.setAttribute("data-content", next === "edit" ? "edit" : "review");
    if (next !== "comment") {
      closeDraft();
      setAim(null);
    }

    for (var i = 0; i < modeBtns.length; i++) {
      if (MODES[i][0] === next) modeBtns[i].setAttribute("data-active", "");
      else modeBtns[i].removeAttribute("data-active");
    }
    modeSlider.setAttribute("data-at", String(indexOfMode(next)));
    clearPanelOfNotch();
    placeNotch();
    render();
    if (next === "edit") {
      EDIT.enter({
        shadow: shadow,
        wrap: wrap,
        notch: notch,
        panel: {
          slot: editSlot,
          box: panel,
          side: function () {
            return side;
          },
          toggleSide: moveSide,
        },
      });
    }
  }

  function indexOfMode(name) {
    for (var i = 0; i < MODES.length; i++) if (MODES[i][0] === name) return i;
    return 0;
  }

  for (var b = 0; b < modeBtns.length; b++) {
    (function (name) {
      modeBtns[b].addEventListener("click", function () {
        setMode(name);
      });
    })(MODES[b][0]);
  }

  panelClose.addEventListener("click", function () {
    setMode("view");
  });

  for (var g = 0; g < filterBtns.length; g++) {
    (function (name) {
      filterBtns[g].addEventListener("click", function () {
        filter = name;
        renderPanel();
      });
    })(FILTERS[g]);
  }

  sortBtn.addEventListener("click", function () {
    sortBy = sortBy === "priority" ? "time" : "priority";
    writePrefs();
    renderPanel();
  });

  sideBtn.addEventListener("click", moveSide);

  function moveSide() {
    side = side === "right" ? "left" : "right";
    panel.setAttribute("data-side", side);
    // Asked for on purpose, so the panel stays where it was sent and the
    // notch is the one that makes way.
    if (dockSide(dock) === side) snapNotch(mirrorDock(dock));
    else placeNotch();
    writePrefs();
    renderPanel();
  }

  /* --- resizing the panel -------------------------------------------- */

  resizer.addEventListener("mousedown", function (event) {
    event.preventDefault();
    resizer.setAttribute("data-dragging", "");
    var startX = event.clientX;
    var startWidth = width;

    function move(moveEvent) {
      var delta = side === "right" ? startX - moveEvent.clientX : moveEvent.clientX - startX;
      // The floor is where the order row stops fitting beside its label.
      width = Math.max(260, Math.min(560, startWidth + delta));
      panel.style.width = width + "px";
      placeNotch();
    }

    function stop() {
      resizer.removeAttribute("data-dragging");
      document.removeEventListener("mousemove", move, true);
      document.removeEventListener("mouseup", stop, true);
      writePrefs();
    }

    document.addEventListener("mousemove", move, true);
    document.addEventListener("mouseup", stop, true);
  });

  /* --- the notch menu ------------------------------------------------ */

  function closeMenu() {
    if (menu && menu.parentNode) menu.parentNode.removeChild(menu);
    menu = null;
    menuBtn.removeAttribute("data-open");
  }

  function item(label, iconSpec, hint, onClick) {
    var row = el("button", "co-menu-item");
    row.appendChild(icon(iconSpec));
    row.appendChild(el("span", null, label));
    if (hint) row.appendChild(el("span", "co-menu-key", hint));
    row.addEventListener("click", function () {
      if (row.hasAttribute("disabled")) return;
      closeMenu();
      onClick();
    });
    return row;
  }

  var THEME_ICONS = { light: ICONS.light, dark: ICONS.dark };

  menuBtn.addEventListener("click", function (event) {
    event.stopPropagation();
    if (menu) {
      closeMenu();
      return;
    }
    menu = el("div", "co-menu");

    // The name prefills the author of a comment, so on a build where no
    // comment can be written it is a setting with nothing to set.
    if (CAN_COMMENT) {
      menu.appendChild(
        item("Change name", ICONS.user, null, function () {
          askName(function () {
            render();
          });
        })
      );
    }
    menu.appendChild(el("div", "co-menu-rule"));

    /*
     * The two halves of carrying a review somewhere else. In the settings
     * menu rather than in the panel because they are about the review as a
     * whole, not about the list the panel is showing: exporting while a
     * filter is on still writes every comment out.
     */
    if (SHARED && SHARED.signin) {
      var auth = readAuth();
      menu.appendChild(
        auth
          ? item(
              "Sign out of GitHub" + (auth.login ? " (" + auth.login + ")" : ""),
              ICONS.user,
              null,
              signOut,
            )
          : item("Sign in with GitHub", ICONS.user, null, signIn),
      );
      menu.appendChild(el("div", "co-menu-rule"));
    }

    var out = item("Export comments", ICONS.download, null, exportComments);
    if (!ownRows().length) out.setAttribute("disabled", "");
    out.setAttribute(
      "title",
      ownRows().length
        ? "Write every comment in this review to a file"
        : "Nothing to export yet"
    );
    menu.appendChild(out);
    menu.appendChild(
      item("Import comments", ICONS.upload, null, function () {
        importComments();
      })
    );

    menu.appendChild(el("div", "co-menu-rule"));
    menu.appendChild(
      item("Clear all comments", ICONS.trash, null, function () {
        confirmClear();
      })
    );
    menu.appendChild(el("div", "co-menu-rule"));
    // Named for where it goes, not for where it is: a row labelled with the
    // current theme reads as a statement, and the reviewer has to work out
    // that it is a button.
    var next = themeChoice === "dark" ? "light" : "dark";
    menu.appendChild(
      item("Switch to " + next, THEME_ICONS[next], null, function () {
        themeChoice = next;
        writePrefs();
        paintTheme();
      })
    );
    menu.appendChild(
      item("Hide the overlay", ICONS.hide, "H", function () {
        setHidden(true);
      })
    );

    notch.appendChild(menu);
    menuBtn.setAttribute("data-open", "");
  });

  // Anywhere outside closes whichever menu is open. Both are attached to the
  // document rather than to the menu itself, because a click that lands on
  // the page never reaches the shadow tree at all.
  document.addEventListener("click", function (event) {
    if (event.target === host) return;
    closeMenu();
    closePopMenu();
  });
  shadow.addEventListener("click", function (event) {
    if (menu && !menu.contains(event.target) && event.target !== menuBtn && !menuBtn.contains(event.target)) {
      closeMenu();
    }
    if (popMenu && !popMenu.contains(event.target)) closePopMenu();
  });

  /* --- hiding --------------------------------------------------------- */

  /*
   * H takes the whole overlay off the page, pins included.
   *
   * The pins used to stay, on the reasoning that they are the comments
   * rather than the tool. In practice they are the thing most in the way:
   * the reason to press H is to look at the page as a reader will see it,
   * and a page with eleven tags hanging off its paragraphs is not that page.
   * So the hiding is done on the wrapper every visible part lives inside,
   * which means nothing can be left behind by having been forgotten here.
   *
   * The modes are still closed down on the way out rather than merely
   * covered: a capture sheet over the page with no visible way to turn it
   * off is a page that has stopped working for no stated reason, and a
   * sheet is still over it whether or not it can be seen. H brings
   * everything back, and so does the menu row that offers it, which is why
   * that row names the key.
   */
  function setHidden(next) {
    hidden = next;
    if (next) {
      closeMenu();
      closePopMenu();
      closePopup();
      setMode("view");
    }
    wrap.hidden = next;
    notch.hidden = next;
  }

  /* --- carrying a review between builds ------------------------------- */

  /*
   * Why this exists at all.
   *
   * A review lives in this browser's localStorage, and in the vault when the
   * preview is being served by the plugin. A published build has neither:
   * the site is static files on someone else's hosting, so there is nothing
   * to sync to and the comments live only in whichever browser made them.
   * Clear the site data, open the site on a laptop instead, or hand your
   * notes to the person who has to act on them, and they are gone.
   *
   * A file is the answer that needs no server. The document written here is
   * the same shape the plugin's own review file has -- `payload()` builds
   * both -- so an export from a published site imports into a preview, and
   * the plugin's import command reads it as it reads its own.
   */

  /** A filename a person can find again: the site, and the day. */
  function exportName() {
    var stem = squash(SITE).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    var day = new Date().toISOString().slice(0, 10);
    return "review-" + (stem || "site") + "-" + day + ".json";
  }

  /*
   * Whether what the publisher wrote down is somewhere to click or
   * somewhere to copy.
   *
   * An address and a web address are the two things anyone actually puts
   * here, and both are worth making clickable: a reader who has to retype
   * an email address out of a dialog is a reader who does not send the
   * file. Anything else is shown as the words it is.
   */
  function contactHref(value) {
    // Spelled out rather than matched with a pattern: this file is a
    // template literal, where a backslash belongs to the template before it
    // belongs to the regular expression, and two escapes deep is not where
    // anyone should have to reason about an email address.
    var low = value.toLowerCase();
    if (low.indexOf("http://") === 0 || low.indexOf("https://") === 0) return value;
    var at = value.indexOf("@");
    var dot = value.indexOf(".", at);
    if (at > 0 && dot > at + 1 && dot < value.length - 1 && value.indexOf(" ") === -1) {
      return "mailto:" + value;
    }
    return "";
  }

  function exportComments() {
    if (!ownRows().length) return;
    var name = exportName();
    var blob = new Blob([payload()], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = name;
    // Appended before the click: a link not in the document does not
    // download in every browser, and removing it immediately after is
    // enough because the click has already been dispatched.
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    // Deferred, because revoking the URL in the same tick cancels the
    // download it was handed to in some browsers.
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);

    reportExport(name);
  }

  /*
   * What to do with the file, said at the moment it is saved.
   *
   * A silent download is the right behaviour for a preview, where the
   * vault already has the comments and the file is a convenience. It is
   * the wrong behaviour for a published site, where the file is the only
   * way the review reaches anybody: a reviewer who finds a .json in their
   * Downloads folder and does not know who wants it has not fed back, they
   * have made a file.
   */
  function reportExport(name) {
    openModal("Review saved", function (body) {
      body.appendChild(
        el("p", null, count(all.length, "comment") + " saved as " + name + ".")
      );

      if (CONTACT) {
        var line = el("p", null, "Send it to ");
        var href = contactHref(CONTACT);
        if (href) {
          var link = el("a", "co-ext", CONTACT);
          link.setAttribute("href", href);
          link.setAttribute("target", "_blank");
          link.setAttribute("rel", "noreferrer noopener");
          line.appendChild(link);
        } else {
          line.appendChild(el("strong", null, CONTACT));
        }
        line.appendChild(document.createTextNode("."));
        body.appendChild(line);
      }

      // Only where there is no plugin behind the page. In a preview the
      // comments are already in the vault and the file is a spare copy,
      // which is a different thing to be told.
      /*
       * The two situations are different and the note says which. On a
       * published page the file is the only copy that leaves the browser,
       * and it also says what the person receiving it should do with it --
       * the review folder is the door that puts the comments back on their
       * notes, and a file sitting in an inbox is not a review.
       */
      body.appendChild(
        el(
          "p",
          "co-modal-note",
          served
            ? "Your comments are already saved in the vault. This file is a copy to keep or pass on."
            : "Comments live in this browser only, so this file is the only copy that leaves it."
        )
      );
      if (!served) {
        body.appendChild(
          el(
            "p",
            "co-modal-note",
            "Whoever receives it can drop it in their vault's review folder and run Import review comments."
          )
        );
      }

      var done = el("button", "co-submit", "Done");
      done.addEventListener("click", closeModal);
      body.appendChild(done);
    });
  }

  /*
   * Taking a review in from a file.
   *
   * Additive, never destructive. A comment whose id this browser already
   * holds is left exactly as it is: the file may be older than what is on
   * screen, and there is no way to tell from here which copy is right. So
   * an import can only ever add, which means importing the same file twice
   * changes nothing the second time and a reviewer cannot lose work by
   * picking the wrong file.
   */
  /*
   * The page-to-note mapping the plugin holds, when there is one.
   *
   * Asked for at the moment of an import and never otherwise, so an
   * ordinary page load costs nothing. A published build has no plugin to
   * ask and gets an empty mapping, which is the right answer: there is no
   * vault on the other side of it to map into.
   */
  var PAGES_API = "/api/pages";

  function withPages(then) {
    if (!served) {
      then({});
      return;
    }
    fetch(PAGES_API, { headers: { Accept: "application/json" } })
      .then(function (response) {
        return response.ok ? response.json() : null;
      })
      .then(function (data) {
        var pages = data && data.pages;
        then(pages && typeof pages === "object" ? pages : {});
      })
      .catch(function () {
        then({});
      });
  }

  function ingest(raw, fallbackName, pages) {
    var parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (e) {
      return { error: "That file is not JSON." };
    }
    if (!parsed || typeof parsed !== "object" || !parsed.comments) {
      return { error: "That file is not a review: it has no comments in it." };
    }
    if (!parsed.comments.length && !Object.prototype.hasOwnProperty.call(parsed, "comments")) {
      return { error: "That file is not a review: it has no comments in it." };
    }
    if (Object.prototype.toString.call(parsed.comments) !== "[object Array]") {
      return { error: "That file is not a review: its comments are not a list." };
    }

    var from = typeof parsed.site === "string" && parsed.site ? parsed.site : fallbackName;
    var known = Object.create(null);
    for (var i = 0; i < all.length; i++) known[all[i].id] = true;

    var added = 0;
    var already = 0;
    var unreadable = 0;
    var matched = 0;
    for (var j = 0; j < parsed.comments.length; j++) {
      var row = tidy(parsed.comments[j]);
      if (!row) {
        unreadable++;
        continue;
      }
      if (known[row.id]) {
        already++;
        continue;
      }
      /*
       * A review that came back from the published site keys its comments
       * on page URLs, because a published page must not carry vault paths.
       * Put the notes back, so the comments land on the pages they are
       * about rather than looking like they belong somewhere this build
       * has never heard of -- which is what they did before: listed under
       * a heading named after a URL, with no pin and a link that opened
       * nothing.
       */
      var note = pages && pages[row.sourcePath];
      if (note && note !== row.sourcePath) {
        row.sourcePath = note;
        matched++;
      }
      // Only on a comment that did not already name a source. One carried
      // through two imports came from wherever it was first written, and
      // saying it came from the file it most recently travelled in would
      // overwrite the true answer with a less useful one.
      if (!row.imported) row.imported = from;
      all.push(row);
      known[row.id] = true;
      added++;
    }

    if (added) {
      writeAll();
      render();
    }
    return {
      added: added,
      already: already,
      unreadable: unreadable,
      matched: matched,
      from: from,
    };
  }

  /*
   * The picker, made once and reused.
   *
   * In the shadow root but outside the overlay's own wrapper: the wrapper is
   * hidden wholesale by H, and the picker has to stay clickable from the
   * menu regardless. Not in the page's own DOM, which this overlay does not
   * write to -- the preview has to stay a faithful picture of a publish.
   */
  var picker = document.createElement("input");
  picker.setAttribute("type", "file");
  picker.setAttribute("accept", "application/json,.json");
  picker.style.display = "none";
  shadow.appendChild(picker);
  picker.addEventListener("change", function () {
    var file = picker.files && picker.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var text = String(reader.result || "");
      withPages(function (pages) {
        reportImport(ingest(text, file.name, pages));
      });
      // Cleared so that picking the same file again fires another change.
      picker.value = "";
    };
    reader.onerror = function () {
      reportImport({ error: "That file could not be read." });
      picker.value = "";
    };
    reader.readAsText(file);
  });

  function importComments() {
    picker.click();
  }

  function reportImport(result) {
    openModal(result.error ? "That did not work" : "Comments imported", function (body) {
      if (result.error) {
        body.appendChild(el("p", null, result.error));
        return;
      }
      body.appendChild(
        el(
          "p",
          null,
          result.added
            ? "Added " + count(result.added, "comment") + " from " + result.from + "."
            : "Nothing new: every comment in that file is already here."
        )
      );
      var notes = [];
      // Worth saying, because it is the difference between a review that
      // landed on the pages it is about and one that merely arrived.
      if (result.matched) {
        notes.push(
          count(result.matched, "comment") + " came from the published site and were matched to their notes"
        );
      }
      // Said rather than quietly dropped: a reviewer who imports a file and
      // sees a smaller number than they expected is owed the difference.
      if (result.already) {
        notes.push(count(result.already, "comment") + " already here, left alone");
      }
      if (result.unreadable) {
        notes.push(count(result.unreadable, "row") + " could not be read");
      }
      if (notes.length) body.appendChild(el("p", "co-modal-note", notes.join(". ") + "."));
      var done = el("button", "co-submit", "Done");
      done.addEventListener("click", closeModal);
      body.appendChild(done);
    });
  }

  /* --- the modal ------------------------------------------------------ */

  function closeModal() {
    scrim.hidden = true;
    clear(modal);
  }

  function openModal(title, build) {
    clear(modal);
    var head = el("div", "co-modal-head");
    head.appendChild(el("h3", null, title));
    var close = el("button", "co-icon-btn");
    close.setAttribute("title", "Close");
    close.appendChild(icon(ICONS.close));
    close.addEventListener("click", closeModal);
    head.appendChild(close);
    modal.appendChild(head);

    var body = el("div", "co-modal-body");
    build(body);
    modal.appendChild(body);
    scrim.hidden = false;
  }

  function askName(then) {
    openModal("What's your name?", function (body) {
      body.appendChild(el("p", null, "It is shown against the comments you leave."));

      var input = document.createElement("input");
      input.className = "co-field";
      input.setAttribute("type", "text");
      input.setAttribute("placeholder", "Alex");
      input.value = author;

      var save = el("button", "co-submit", "Save");
      save.disabled = !author.trim();

      function commitName() {
        var value = input.value.trim();
        if (!value) return;
        author = value;
        writeName(author);
        closeModal();
        if (then) then();
      }

      input.addEventListener("input", function () {
        save.disabled = !input.value.trim();
      });
      input.addEventListener("keydown", function (event) {
        event.stopPropagation();
        if (event.key === "Enter") {
          event.preventDefault();
          commitName();
        }
        if (event.key === "Escape") {
          event.preventDefault();
          closeModal();
        }
      });
      save.addEventListener("click", commitName);

      body.appendChild(input);
      body.appendChild(save);
      window.setTimeout(function () {
        input.focus();
      }, 0);
    });
  }

  /* Asks once, and only when there is nothing to attribute a comment to. */
  function needName(then) {
    if (author.trim()) {
      then();
      return;
    }
    askName(then);
  }

  /*
   * Clears the whole review, not only the page being looked at. The row says
   * "all", so the dialog counts what is about to go and names the part that
   * is out of sight: a reviewer should not have to find out afterwards that
   * comments on pages they were not looking at went with it.
   */
  function confirmClear() {
    var total = ownRows().length;
    var elsewhere = total - mine().length;
    openModal("Clear all comments?", function (body) {
      body.appendChild(
        el(
          "p",
          null,
          total
            ? count(total, "comment") +
                " will be deleted, here and in the vault" +
                (elsewhere
                  ? ", including " +
                    count(elsewhere, "comment") +
                    " on other pages."
                  : ".")
            : "There are none to delete."
        )
      );
      var go = el("button", "co-submit", "Delete");
      go.setAttribute("data-danger", "");
      go.disabled = !total;
      go.addEventListener("click", function () {
        // Only this browser's own: the shared ones are issues on GitHub,
        // and clearing a local list does not delete anybody's issue.
        var kept = [];
        for (var i = 0; i < all.length; i++) {
          if (all[i].shared) kept.push(all[i]);
          else withdraw(all[i]);
        }
        all.length = 0;
        for (var k = 0; k < kept.length; k++) all.push(kept[k]);
        selected = null;
        popup.hidden = true;
        writeAll();
        closeModal();
        render();
      });
      body.appendChild(go);
    });
  }

  scrim.addEventListener("click", function (event) {
    if (event.target === scrim) closeModal();
  });

  /* --- keyboard -------------------------------------------------------- */

  /*
   * Single letters, which is only safe because every field in here stops its
   * own keydown at the shadow boundary. Anything typed into the page's own
   * inputs is left alone by the same check the site's "/" handler uses.
   */
  document.addEventListener("keydown", function (event) {
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    var active = document.activeElement;
    if (
      active &&
      (active.tagName === "INPUT" || active.tagName === "TEXTAREA" || active.isContentEditable)
    ) {
      return;
    }

    var key = String(event.key || "").toLowerCase();

    if (key === "h") {
      event.preventDefault();
      setHidden(!hidden);
      return;
    }
    if (hidden) return;

    if (key === "escape") {
      if (!scrim.hidden) {
        closeModal();
        return;
      }
      if (menu || popMenu) {
        closeMenu();
        closePopMenu();
        return;
      }
      if (!draft.hidden) {
        closeDraft();
        return;
      }
      if (!popup.hidden) {
        closePopup();
        return;
      }
      if (mode !== "view") setMode("view");
      return;
    }

    if (key === "e") {
      if (!EDIT) return;
      event.preventDefault();
      setMode("edit");
      return;
    }
    if (key === "c" && !CAN_COMMENT) return;
    if (key === "v" || key === "c" || key === "r") {
      event.preventDefault();
      setMode(key === "v" ? "view" : key === "c" ? "comment" : "review");
    }
  });

  /* --- rendering ------------------------------------------------------- */

  function render() {
    blocks = blockIndex();
    // Latched here rather than only in the watchers: a comment just written
    // may be the first one in some dialog, and the signature has to know
    // about it before the next tick calls that a change.
    checkContexts();
    renderPins();
    renderPanel();
    if (selected && byId(selected)) renderPopup();
    else if (!popup.hidden) closePopup();
  }

  /* --- keeping pins where the text is ---------------------------------- */

  var pending = null;
  function reposition() {
    if (pending !== null) return;
    pending = window.requestAnimationFrame(function () {
      pending = null;
      renderPins();
      if (aimTarget) setAim(aimTarget);
      if (selected) {
        var comment = byId(selected);
        if (comment) placePopup(comment);
      }
    });
  }

  // Not scroll: positions are measured against the host, which scrolls with
  // the document, so they are already scroll-invariant. Reflow is what moves
  // a block relative to the page.
  window.addEventListener("resize", reposition, { passive: true });

  /*
   * Except for the pins that are not scroll-invariant, which is the ones
   * anchored inside something `fixed` or `sticky` -- a modal, a drawer, a
   * bar that stays. Those move on the page precisely because they do not
   * move in the window, so they have to be re-measured as it scrolls. See
   * `heldToViewport`: until a pin's anchor turns out to be one of these,
   * this listener does nothing at all, and `reposition` is a frame apart
   * from itself whatever calls it.
   */
  window.addEventListener(
    "scroll",
    function () {
      if (sawFixed) reposition();
    },
    { passive: true },
  );
  if (window.ResizeObserver) {
    new ResizeObserver(reposition).observe(document.body);
  }

  /*
   * Marking the page again when it changes under us.
   *
   * The first marking runs the moment this script does, which for the
   * vault's own HTML is the right time and for an application is far too
   * early: nothing has rendered, so there is nothing to mark, and a pin
   * dropped afterwards anchors to no block at all. Everything an
   * application does after that -- mounting, routing, filtering, a field
   * being typed in -- replaces the nodes that were marked.
   *
   * So the marking repeats. It can, because an anchor is a hash of a
   * block's own text rather than a position, so marking the same content
   * again produces the same anchors and a pin finds its block where it left
   * it.
   *
   * Three things make this safe to leave running on somebody else's page.
   * Attributes are deliberately not watched, so our own marking cannot
   * trigger another round -- only new nodes and changed text do. The first
   * change arms a timer and the rest are ignored until it fires, so a page
   * that mutates continuously costs one pass per interval rather than one
   * per mutation. And it ends at `reposition`, which moves the pins and
   * leaves the panel and any half-written comment alone; a full `render`
   * would rebuild the draft out from under whoever was typing in it.
   */
  /*
   * One watcher per page, whatever else is going on.
   *
   * A watcher outlives the overlay that made it: it holds the document, not
   * the host element, so clearing the page leaves it running. Two copies of
   * this script on one page would then leave the first still walking the
   * document and marking blocks for an overlay nobody can see. Replacing it
   * is one line and it makes the behaviour testable, since a test starts the
   * script more than once in a document jsdom keeps between tests.
   */
  if (window.ospStampWatcher) window.ospStampWatcher.stop();
  window.ospStampWatcher = null;

  /*
   * Redrawing when the deck turns a page.
   *
   * Both halves of the overlay's idea of a page have to be rechecked here,
   * and neither used to be. A full `render` is deliberately not called: it
   * rebuilds the popup, and a reviewer reading a comment while the deck
   * animates should not have the card torn out from under them. The pins
   * move and the panel regroups, which is the whole of what a page turn
   * changes.
   */
  function redrawForView() {
    blocks = blockIndex();
    checkContexts();
    renderPins();
    renderPanel();
  }

  function viewTurned() {
    if (!checkView()) return false;
    redrawForView();
    return true;
  }

  /*
   * Redrawing when a dialog, a panel or a menu opens or closes.
   *
   * The sibling of `viewTurned`, for the half of a prototype the deck
   * signature cannot see. Nothing in the document announces this either, so
   * it is noticed the same way: a key naming which of the contexts
   * comments were left in are on screen, compared with the last one.
   *
   * The card goes with the pin. A reviewer reading a comment about a dialog
   * that is then dismissed is left holding a card pointing at nothing, and
   * the honest thing is for it to close with the thing it was about -- but
   * only when it was open to begin with, which is what the latch in
   * `openPopup` is for.
   */
  function contextsTurned() {
    if (!checkContexts()) return false;

    blocks = blockIndex();
    var open = selected ? byId(selected) : null;
    if (open && selectedContextOpen && !contextOpen(open)) {
      // Draws the pins and the panel itself.
      closePopup();
      return true;
    }

    renderPins();
    renderPanel();
    return true;
  }

  /*
   * A router that answers the address bar, noticed when it answers.
   *
   * `onThisRoute` has filtered by `location` since routes existed, but
   * nothing ever told it to look again: the only way a navigation got
   * redrawn was the stamping timer below happening to fire because the
   * router had also changed the DOM. A hash-routed deck that moves by CSS
   * alone changes no nodes at all, so its pins never re-filtered.
   */
  if (STAMP_AT_RUNTIME) {
    var navigated = function () {
      checkView();
      blocks = blockIndex();
      renderPins();
      renderPanel();
    };
    window.addEventListener("hashchange", navigated);
    window.addEventListener("popstate", navigated);
  }

  if (STAMP_AT_RUNTIME && window.MutationObserver) {
    var restamp = null;
    var watcher = new MutationObserver(function () {
      // A record queued before the page was navigated away from, delivered
      // after it was: there is no window left to arm a timer on.
      if (typeof window === "undefined" || !window) return;
      if (restamp !== null) return;
      restamp = window.setTimeout(function () {
        restamp = null;
        stampBlocks();
        blocks = blockIndex();
        // A page turn that replaced the nodes rather than restyling them.
        if (!viewTurned() && !contextsTurned()) {
          reposition();
          /*
           * The panel's own copy of what `reposition` has just corrected.
           *
           * A pin is drawn from `blocks` every time it moves, so it was
           * always right. A panel row is not: `lost` is decided when the
           * row is built, and this path rebuilt neither the row nor the
           * popup -- so on a page that renders itself, the panel kept
           * whatever it decided before the application had mounted.
           *
           * That is the whole of "Anchor lost" appearing on a block that is
           * plainly on the screen. The overlay runs while `<app-root>` is
           * still empty, so the first stamp marks nothing and every
           * anchored comment is an orphan; the application then renders,
           * this timer re-stamps, and nothing told the panel. Leaving the
           * page and coming back rebuilt it from current state and the
           * warning went; the next route change emptied the document and
           * brought it back.
           *
           * Redrawn only when an anchor actually changed state, which keeps
           * the reason this path avoided `renderPanel` in the first place:
           * an application that mutates continuously must not have its
           * review panel rebuilt on a timer.
           */
          if (anchorsChanged()) renderPanel();
        }
      }, 150);
    });
    watcher.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    /*
     * The second watcher, for the page turn that is one class name.
     *
     * The watcher above cannot do this job. It must not look at attributes
     * at all -- it marks blocks, marking sets an attribute, and watching
     * attributes would have it wake itself forever -- and a deck that shows
     * one slide at a time turns the page by writing exactly one attribute.
     *
     * So this one watches attributes and only the ones a deck toggles, by
     * name. `data-osp-block` is not among them, which is what keeps the two
     * from feeding each other: our own marking cannot wake either watcher.
     *
     * It is also nearly free on a page that does none of this. A turn is
     * only a turn if the key changed, so a class animating every frame
     * costs one scan per interval and no redraw at all.
     */
    var recheck = null;
    var viewWatcher = new MutationObserver(function () {
      if (typeof window === "undefined" || !window) return;
      if (recheck !== null) return;
      recheck = window.setTimeout(function () {
        recheck = null;
        /*
         * `reposition` at the end, which the deck half of this never
         * needed. A pin inside something that hides in place is suppressed
         * by `showing` whether or not anything can name what it is in, and
         * without a redraw it is suppressed only the next time something
         * else repaints. It costs one pass over the pins per interval on a
         * page that animates, which is what that function is for.
         */
        if (!viewTurned() && !contextsTurned()) reposition();
      }, 120);
    });
    viewWatcher.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: [
        "class",
        "style",
        "hidden",
        "open",
        "aria-hidden",
        "aria-selected",
        "aria-current",
        "aria-expanded",
        "data-active",
        "data-state",
        "data-current",
        "data-visible",
      ],
    });
    // Disconnecting is not enough on its own: a pass already armed would
    // still fire afterwards, through this instance's closure, and mark the
    // document for an overlay that had been replaced.
    window.ospStampWatcher = {
      stop: function () {
        watcher.disconnect();
        viewWatcher.disconnect();
        if (restamp !== null) {
          window.clearTimeout(restamp);
          restamp = null;
        }
        if (recheck !== null) {
          window.clearTimeout(recheck);
          recheck = null;
        }
      },
    };
  }

  /* --- screens in frames, scrolling boxes and things in motion ----------- */

  /*
   * Anything that moves a pin without a resize, a mutation or a scroll of
   * the window: a list scrolled inside its own box, a sheet sliding up, a
   * dialog fading in, and everything a framed screen does. Each one used to
   * leave the pins where they were until something else happened to repaint
   * them -- so a pin on a sheet's button stayed at the bottom of the window
   * while the sheet rose, and arrived at the button only when the sheet
   * stopped.
   */
  var motionRuns = 0;
  var motionUntil = 0;
  var motionTick = null;

  function hasPins() {
    return mine().length > 0;
  }

  function followFrames() {
    if (motionTick !== null) return;
    motionTick = window.requestAnimationFrame(function step() {
      motionTick = null;
      reposition();
      var now = Date.now();
      // A transition that never reported its end -- its element removed
      // mid-flight -- must not keep this running, hence the cap.
      if (now < motionUntil || (motionRuns > 0 && now < motionUntil + 2000)) {
        motionTick = window.requestAnimationFrame(step);
      } else {
        motionRuns = 0;
      }
    });
  }

  function watchMotion(doc) {
    function began() {
      if (!hasPins()) return;
      motionRuns++;
      motionUntil = Date.now() + 1000;
      followFrames();
    }
    function ended() {
      motionRuns = Math.max(0, motionRuns - 1);
      if (!motionRuns) motionUntil = Math.min(motionUntil, Date.now() + 80);
    }
    doc.addEventListener("transitionrun", began, true);
    doc.addEventListener("animationstart", began, true);
    doc.addEventListener("transitionend", ended, true);
    doc.addEventListener("transitioncancel", ended, true);
    doc.addEventListener("animationend", ended, true);
    doc.addEventListener("animationcancel", ended, true);
    // A box scrolling inside the page: `scroll` does not bubble, so it is
    // caught on the way down. The window's own scroll is handled above.
    doc.addEventListener(
      "scroll",
      function (event) {
        if (!hasPins()) return;
        if (doc === document && event.target === document) return;
        reposition();
      },
      { capture: true, passive: true },
    );
  }

  watchMotion(document);

  /* Something about a framed screen changed: indexes, contexts, pins. */
  function framesChanged() {
    frameBlocks = Object.create(null);
    if (!contextsTurned()) {
      reposition();
      if (anchorsChanged()) renderPanel();
    }
  }

  var frameObservers = [];

  function watchFrame(doc) {
    if (doc.ospReviewed) return;
    doc.ospReviewed = true;
    stampBlocks(doc);

    var view = doc.defaultView;
    var settle = null;
    function changed() {
      if (settle !== null) return;
      settle = window.setTimeout(function () {
        settle = null;
        if (!doc.defaultView) return;
        stampBlocks(doc);
        watchFrames();
        framesChanged();
      }, 150);
    }
    var Observer = (view && view.MutationObserver) || window.MutationObserver;
    if (Observer && doc.documentElement) {
      var nodes = new Observer(changed);
      nodes.observe(doc.documentElement, { childList: true, subtree: true, characterData: true });
      // The same attributes the page's own watcher listens for, and for the
      // same reason: `data-osp-block` is not among them.
      var attrs = new Observer(changed);
      attrs.observe(doc.documentElement, {
        subtree: true,
        attributes: true,
        attributeFilter: [
          "class",
          "style",
          "hidden",
          "open",
          "aria-hidden",
          "aria-expanded",
          "data-state",
          "data-active",
          "data-visible",
        ],
      });
      frameObservers.push(nodes, attrs);
    }

    watchMotion(doc);
    // A screen scrolling inside the glass moves every pin on it.
    doc.addEventListener("scroll", reposition, { capture: true, passive: true });
    if (view) {
      view.addEventListener("resize", reposition);
      view.addEventListener("hashchange", framesChanged);
      view.addEventListener("popstate", framesChanged);
    }
    // A frame inside this one finishing loading.
    doc.addEventListener("load", frameLoaded, true);
    // Taps on the screen, for what a pin dropped next was opened by.
    doc.addEventListener("click", noteTap, true);
  }

  function watchFrames() {
    var frames = reviewFrames();
    for (var i = 0; i < frames.length; i++) watchFrame(frames[i].doc);
    return frames.length;
  }

  /*
   * A frame loaded or navigated. Its document is a new one each time, so
   * the watch above is set up again on it, and the pins are redrawn for
   * whichever screen it is now on.
   */
  function frameLoaded(event) {
    var target = event && event.target;
    if (!target || target.tagName !== "IFRAME") return;
    if (watchFrames()) framesChanged();
  }

  document.addEventListener("load", frameLoaded, true);
  if (watchFrames()) framesChanged();

  // Replaced on a second run of this script, as the page watcher is.
  if (window.ospFrameWatcher) window.ospFrameWatcher.stop();
  window.ospFrameWatcher = {
    stop: function () {
      for (var i = 0; i < frameObservers.length; i++) frameObservers[i].disconnect();
      frameObservers = [];
      document.removeEventListener("load", frameLoaded, true);
    },
  };

  /* --- shared comments, kept as GitHub issues ------------------------ */

  /*
   * The published site's side of `overlay/shared.ts`.
   *
   * Reading: the repository's issues, fetched without signing in -- which a
   * public repository allows, sixty requests an hour per visitor -- once per
   * visit rather than per page, kept for a few minutes in the tab's session
   * storage, and drawn as pins wherever their marker says.
   *
   * Writing: GitHub's own "new issue" form, opened prefilled, so the reader
   * posts as themselves and nothing here ever holds a token.
   */
  var SHARED_MARKER = "osp-review";
  var SHARED_TTL = 5 * 60 * 1000;
  var SHARED_PAGES = 3;
  var SHARED_TEXT_LIMIT = 4000;
  var sharedError = "";
  var sharedLoading = false;
  var sharedFetchedAt = 0;

  function sharedCacheKey() {
    return "osp-shared:" + SHARED.owner + "/" + SHARED.repo;
  }

  function readSharedCache() {
    try {
      var raw = sessionStorage.getItem(sharedCacheKey());
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      return parsed && Array.isArray(parsed.issues) ? parsed : null;
    } catch (e) {
      return null;
    }
  }

  function writeSharedCache(issues) {
    try {
      sessionStorage.setItem(
        sharedCacheKey(),
        JSON.stringify({ at: Date.now(), issues: issues }),
      );
    } catch (e) {}
  }

  /* Only what is read back, so the cache stays small. */
  function trimIssue(issue) {
    return {
      number: issue.number,
      title: issue.title || "",
      body: issue.body || "",
      state: issue.state || "",
      state_reason: issue.state_reason || null,
      html_url: issue.html_url || "",
      created_at: issue.created_at || "",
      comments: issue.comments || 0,
      user: { login: issue.user && issue.user.login ? issue.user.login : "" },
    };
  }

  /* The marker in an issue body, as `readSharedMarker` reads it. */
  function readMarker(body) {
    var match = /<!--\s*osp-review\s+(\{[\s\S]*?\})\s*-->/.exec(String(body || ""));
    if (!match) return null;
    try {
      var pin = JSON.parse(match[1]);
      if (!pin || typeof pin.id !== "string" || typeof pin.page !== "string") return null;
      return pin;
    } catch (e) {
      return null;
    }
  }

  /* What the reader wrote, as `sharedText` reads it. */
  function markerText(body, fallback) {
    var text = String(body || "");
    var cut = text.search(/(^|\n)-{3,}\s*\n/);
    var above = (cut === -1
      ? text.replace(/<!--\s*osp-review\s+(\{[\s\S]*?\})\s*-->/, "")
      : text.slice(0, cut)
    ).trim();
    var lines = above.split("\n");
    while (lines.length && /^\s*>/.test(lines[lines.length - 1])) lines.pop();
    var out = lines.join("\n").trim();
    return out || fallback || "";
  }

  /* An issue as a comment row, flagged as shared. */
  function rowFromIssue(issue) {
    var pin = readMarker(issue.body);
    if (!pin) return null;
    var closed = issue.state === "closed";
    var row = {
      id: "gh-" + SHARED.owner + "-" + SHARED.repo + "-" + issue.number,
      shared: true,
      origin: pin.id,
      page: pin.page,
      sourcePath: pin.page,
      block: pin.block || null,
      blockText: typeof pin.blockText === "string" ? pin.blockText : "",
      route: pin.route || null,
      view: pin.view || null,
      context: pin.context || null,
      frame: pin.frame || undefined,
      froute: pin.froute || null,
      fview: pin.fview || undefined,
      fx: typeof pin.fx === "number" ? pin.fx : null,
      fy: typeof pin.fy === "number" ? pin.fy : null,
      x: typeof pin.x === "number" ? pin.x : 0,
      y: typeof pin.y === "number" ? pin.y : 0,
      rx: typeof pin.rx === "number" ? pin.rx : null,
      ry: typeof pin.ry === "number" ? pin.ry : null,
      cx: typeof pin.cx === "number" ? pin.cx : null,
      cy: typeof pin.cy === "number" ? pin.cy : null,
      author: issue.user && issue.user.login ? issue.user.login : "Anonymous",
      text: markerText(issue.body, issue.title),
      createdAt: issue.created_at || "",
      // Closed is closed, here: the pin goes grey either way, and the card
      // says which kind of closed it was.
      resolved: closed,
      declined: closed && issue.state_reason === "not_planned",
      priority: pin.priority,
      replyCount: issue.comments || 0,
      agent: null,
      imported: "github",
      external: {
        provider: "github",
        key: SHARED.owner + "/" + SHARED.repo + "#" + issue.number,
        url:
          issue.html_url ||
          SHARED.web + "/" + SHARED.owner + "/" + SHARED.repo + "/issues/" + issue.number,
        filedAt: issue.created_at || "",
      },
      replies: [],
    };
    return tidy(row);
  }

  /*
   * Puts the latest shared issues in the list, in place of the last lot, and
   * lets go of this browser's own comments that have now been posted: the
   * issue is the comment from here on.
   */
  var lastIssues = [];

  function useSharedIssues(issues) {
    lastIssues = issues;
    var rows = [];
    var posted = Object.create(null);
    for (var i = 0; i < issues.length; i++) {
      var row = rowFromIssue(issues[i]);
      if (!row) continue;
      rows.push(row);
      posted[row.origin] = true;
    }

    var kept = [];
    var dropped = false;
    for (var k = 0; k < all.length; k++) {
      if (all[k].shared) continue;
      if (all[k].pending && posted[all[k].id]) {
        if (selected === all[k].id) selected = null;
        dropped = true;
        continue;
      }
      kept.push(all[k]);
    }
    all.length = 0;
    for (var m = 0; m < kept.length; m++) all.push(kept[m]);
    for (var n = 0; n < rows.length; n++) all.push(rows[n]);

    if (dropped) {
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify(ownRows()));
      } catch (e) {}
    }
    render();
  }

  function sharedPage(number) {
    return (
      SHARED.api +
      "/repos/" +
      encodeURIComponent(SHARED.owner) +
      "/" +
      encodeURIComponent(SHARED.repo) +
      "/issues?state=all&per_page=100&sort=created&direction=desc&page=" +
      number
    );
  }

  /*
   * Fetches the issues, at most a few pages of a hundred, newest first. A
   * fresh copy in the session is used instead unless `force` says the
   * reader has just posted something and is waiting to see it.
   */
  function loadShared(force) {
    if (!SHARED || !window.fetch || sharedLoading) return;
    var cached = readSharedCache();
    if (cached) useSharedIssues(cached.issues);
    if (cached && !force && Date.now() - cached.at < SHARED_TTL) return;

    sharedLoading = true;
    withToken(function (token) {
      // A private repository's issues are for signed-in readers only.
      if (SHARED.private && !token) {
        sharedLoading = false;
        sharedError = SHARED.signin
          ? "Sign in with GitHub to see this site's comments."
          : "";
        renderPanel();
        return;
      }
      fetchShared(token);
    });
  }

  function fetchShared(token) {
    var headers = { Accept: "application/vnd.github+json" };
    // Signed in, the reader has their own five thousand requests an hour,
    // and a private repository's issues to read.
    if (token) headers.Authorization = "Bearer " + token;
    var got = [];
    (function next(number) {
      fetch(sharedPage(number), { headers: headers })
        .then(function (response) {
          if (!response.ok) throw response.status;
          return response.json();
        })
        .then(function (list) {
          if (!Array.isArray(list)) throw 0;
          for (var i = 0; i < list.length; i++) {
            if (!list[i].pull_request) got.push(trimIssue(list[i]));
          }
          if (list.length === 100 && number < SHARED_PAGES) {
            next(number + 1);
            return;
          }
          sharedLoading = false;
          sharedFetchedAt = Date.now();
          sharedError = "";
          writeSharedCache(got);
          useSharedIssues(got);
        })
        .catch(function (status) {
          sharedLoading = false;
          sharedFetchedAt = Date.now();
          sharedError =
            status === 403 || status === 429
              ? "GitHub is limiting requests from this connection, so shared comments may be out of date for a while."
              : "Could not reach GitHub to load the shared comments.";
          renderPanel();
        });
    })(1);
  }

  /*
   * Back from the GitHub tab with something still posting: look again, but
   * not more than every fifteen seconds, which is one request out of sixty
   * an hour each time.
   */
  function lookForPosted() {
    if (!SHARED) return;
    var waiting = false;
    for (var i = 0; i < all.length; i++) if (all[i].pending) waiting = true;
    if (!waiting) return;
    if (Date.now() - sharedFetchedAt < 15000) return;
    loadShared(true);
  }

  if (SHARED) {
    window.addEventListener("focus", lookForPosted);
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "visible") lookForPosted();
    });
  }

  /*
   * The prefilled "new issue" form for a comment: what the reader wrote,
   * the words it is about, a link to where it was left, and the marker.
   */
  function issueFormUrl(comment) {
    var parts = issueParts(comment);
    return (
      SHARED.web +
      "/" +
      encodeURIComponent(SHARED.owner) +
      "/" +
      encodeURIComponent(SHARED.repo) +
      "/issues/new?title=" +
      encodeURIComponent(parts.title) +
      "&body=" +
      encodeURIComponent(parts.body)
    );
  }

  /* The issue a comment becomes: its title and its body, marker included. */
  function issueParts(comment) {
    var pin = { v: 1, id: comment.id, page: comment.page || SOURCE_PATH };
    var fields = [
      "block", "blockText", "route", "view", "context", "frame", "froute", "fview",
      "rx", "ry", "cx", "cy", "fx", "fy", "x", "y", "priority",
    ];
    for (var i = 0; i < fields.length; i++) {
      var value = comment[fields[i]];
      if (value === null || value === undefined || value === "") continue;
      pin[fields[i]] = typeof value === "number" ? Math.round(value * 10000) / 10000 : value;
    }
    if (pin.blockText) pin.blockText = clip(pin.blockText);

    var text = String(comment.text || "").slice(0, SHARED_TEXT_LIMIT);
    var here = location.href.split("#")[0].replace(/[?&]osp-comment=[^&]*/, "");
    var page = document.title || comment.page || "this page";
    var body =
      text +
      (comment.blockText ? "\n\n> " + clip(comment.blockText) : "") +
      "\n\n---\n" +
      "Left on [" + page.replace(/[\[\]]/g, "") + "](" + here + ")" +
      (screenName(comment) ? ", " + screenName(comment) : "") +
      ".\n\n" +
      // `>` escaped so nothing the reader wrote can close the comment early.
      "<!-- " + SHARED_MARKER + " " + JSON.stringify(pin).replace(/>/g, "\\u003e") + " -->";

    var first = text.split("\n")[0].replace(/\s+/g, " ").trim();
    var title = first.length > 80 ? first.slice(0, 79).replace(/\s+\S*$/, "") + "…" : first;
    return { title: title || "Review comment", body: body };
  }

  /* --- signing in, through the owner's own Worker --------------------- */

  /*
   * With a sign-in service (see `examples/github-signin-worker`), a reader
   * signs in with GitHub once and then posts from the page, rather than
   * through a GitHub tab per comment. The Worker only ever makes the one
   * exchange that needs the app's secret; everything else goes from here to
   * GitHub directly, with the reader's own token.
   *
   * The token is kept in this site's local storage. It is a GitHub App
   * token, so it can do no more than the owner's app was allowed -- issues,
   * on the repositories the app was installed on -- and it expires within
   * hours; the refresh token that renews it is what a reader signing out
   * throws away.
   */
  var AUTH_KEY = "osp-github-auth";
  var NONCE_KEY = "osp-auth-nonce";
  var HASH_KEY = "osp-auth-hash";
  var postErrors = Object.create(null);
  var authNote = "";

  function readAuth() {
    try {
      var raw = localStorage.getItem(AUTH_KEY);
      var auth = raw ? JSON.parse(raw) : null;
      return auth && typeof auth.access === "string" ? auth : null;
    } catch (e) {
      return null;
    }
  }

  function writeAuth(auth) {
    try {
      if (auth) localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
      else localStorage.removeItem(AUTH_KEY);
    } catch (e) {}
  }

  /* Tokens as the Worker hands them over, as the store keeps them. */
  function storeTokens(tokens, login) {
    var now = Date.now();
    var auth = {
      access: tokens.access_token,
      // No expiry means a token that does not expire: an app with expiring
      // tokens switched off, which is the owner's choice to make.
      expiresAt: tokens.expires_in ? now + tokens.expires_in * 1000 : 0,
      refresh: tokens.refresh_token || "",
      refreshExpiresAt: tokens.refresh_token_expires_in
        ? now + tokens.refresh_token_expires_in * 1000
        : 0,
      login: login || "",
    };
    writeAuth(auth);
    return auth;
  }

  function signedIn() {
    return !!(SHARED && SHARED.signin && readAuth());
  }

  /*
   * A token that works now, renewed through the Worker when it has run out,
   * or null: never signed in, signed out, or the renewal refused.
   */
  function withToken(then) {
    var auth = SHARED && SHARED.signin ? readAuth() : null;
    if (!auth) return then(null);
    if (!auth.expiresAt || auth.expiresAt - 60000 > Date.now()) return then(auth.access);
    if (!auth.refresh || (auth.refreshExpiresAt && auth.refreshExpiresAt < Date.now())) {
      writeAuth(null);
      return then(null);
    }
    fetch(SHARED.signin + "/refresh", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: auth.refresh }),
    })
      .then(function (response) {
        return response.ok ? response.json() : null;
      })
      .then(function (tokens) {
        if (!tokens || !tokens.access_token) {
          writeAuth(null);
          then(null);
          return;
        }
        then(storeTokens(tokens, auth.login).access);
      })
      .catch(function () {
        then(null);
      });
  }

  function randomNonce() {
    var out = "";
    var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    var bytes = new Uint8Array(24);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(bytes);
    else for (var i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
    for (var j = 0; j < bytes.length; j++) out += chars.charAt(bytes[j] % chars.length);
    return out;
  }

  /*
   * Off to GitHub, through the Worker, and back to this page. The fragment
   * the page had is put back afterwards: on a prototype it is the screen.
   */
  function signIn() {
    if (!SHARED || !SHARED.signin) return;
    var nonce = randomNonce();
    try {
      sessionStorage.setItem(NONCE_KEY, nonce);
      sessionStorage.setItem(HASH_KEY, location.hash || "");
    } catch (e) {}
    location.href =
      SHARED.signin +
      "/login?return=" +
      encodeURIComponent(location.href.split("#")[0]) +
      "&nonce=" +
      nonce;
  }

  function signOut() {
    writeAuth(null);
    render();
  }

  function decodeAuth(value) {
    try {
      var padded = value.replace(/-/g, "+").replace(/_/g, "/");
      var binary = atob(padded + "===".slice((padded.length + 3) % 4));
      var bytes = new Uint8Array(binary.length);
      for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch (e) {
      return null;
    }
  }

  /*
   * Back from signing in: the tokens are in the fragment, which no server
   * saw. Taken out of the address at once, checked against the nonce this
   * tab sent -- a link somebody else built, carrying their tokens, would
   * sign a reader in as them -- and then whatever was waiting is posted.
   */
  function finishSignIn() {
    if (!SHARED || !SHARED.signin) return;
    var match = /(?:^#|&)osp-auth=([^&]+)/.exec(location.hash || "");
    if (!match) return;
    var data = decodeAuth(match[1]);
    var expected = "";
    var saved = "";
    try {
      expected = sessionStorage.getItem(NONCE_KEY) || "";
      saved = sessionStorage.getItem(HASH_KEY) || "";
      sessionStorage.removeItem(NONCE_KEY);
      sessionStorage.removeItem(HASH_KEY);
    } catch (e) {}
    try {
      history.replaceState(history.state, "", location.pathname + location.search + saved);
      // A router that read the address while it held the tokens reads it again.
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    } catch (e) {}

    if (!data || !expected || data.nonce !== expected) return;
    if (data.error || !data.access_token) {
      authNote = data.error === "cancelled" ? "Sign-in was cancelled." : "GitHub did not sign you in.";
      return;
    }
    storeTokens(data, "");
    fetch(SHARED.api + "/user", {
      headers: { Authorization: "Bearer " + data.access_token, Accept: "application/vnd.github+json" },
    })
      .then(function (response) {
        return response.ok ? response.json() : null;
      })
      .then(function (user) {
        if (user && user.login) {
          var auth = readAuth();
          if (auth) {
            auth.login = user.login;
            writeAuth(auth);
          }
          // Posted as them on GitHub, so named as them here too.
          if (!author) {
            author = user.login;
            writeName(user.login);
          }
        }
      })
      .catch(function () {})
      .then(function () {
        postWaiting();
        loadShared(true);
      });
  }

  /* The comments that were waiting for the reader to sign in. */
  function postWaiting() {
    for (var i = 0; i < all.length; i++) {
      var row = all[i];
      if (row.shared || !row.pending || !row.awaitingSignin) continue;
      delete row.awaitingSignin;
      postComment(row);
    }
    writeAll();
  }

  /*
   * Posts a comment as an issue, as the signed-in reader. What GitHub hands
   * back is the issue, which goes straight into the list in place of the
   * comment it was: nobody waits for the next fetch to see it.
   */
  function postComment(comment) {
    delete postErrors[comment.id];
    withToken(function (token) {
      if (!token) {
        postErrors[comment.id] = "Sign in with GitHub again to post this.";
        redrawCard(comment);
        return;
      }
      var parts = issueParts(comment);
      fetch(
        SHARED.api +
          "/repos/" +
          encodeURIComponent(SHARED.owner) +
          "/" +
          encodeURIComponent(SHARED.repo) +
          "/issues",
        {
          method: "POST",
          headers: {
            Authorization: "Bearer " + token,
            Accept: "application/vnd.github+json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ title: parts.title, body: parts.body }),
        },
      )
        .then(function (response) {
          return response
            .json()
            .catch(function () {
              return null;
            })
            .then(function (issue) {
              return { ok: response.ok, status: response.status, issue: issue };
            });
        })
        .then(function (result) {
          if (result.ok && result.issue && result.issue.number) {
            addIssue(trimIssue(result.issue));
            return;
          }
          if (result.status === 401) writeAuth(null);
          postErrors[comment.id] =
            result.status === 401
              ? "Your GitHub sign-in has run out. Sign in again to post this."
              : result.status === 403 || result.status === 404
                ? "GitHub would not take it from this sign-in. The site's GitHub app may not be installed on " +
                  SHARED.owner + "/" + SHARED.repo + ". Post it through GitHub's form instead."
                : "GitHub did not take it (" + result.status + ").";
          redrawCard(comment);
        })
        .catch(function () {
          postErrors[comment.id] = "Could not reach GitHub to post this.";
          redrawCard(comment);
        });
    });
  }

  function redrawCard(comment) {
    if (selected === comment.id) renderPopup();
    renderPins();
  }

  /* An issue just made, into the list and the visit's copy, ahead of a fetch. */
  function addIssue(issue) {
    var cached = readSharedCache();
    var issues = (cached ? cached.issues : lastIssues).slice();
    issues.unshift(issue);
    writeSharedCache(issues);
    useSharedIssues(issues);
  }

  /*
   * How a comment gets to GitHub when the reader is not signed in yet, on a
   * site with a sign-in service: sign in once, or this one through the form.
   */
  function askHowToPost(comment) {
    openModal("Post to GitHub", function (body) {
      body.appendChild(
        el(
          "p",
          null,
          "Comments on this site are GitHub issues on " +
            SHARED.owner + "/" + SHARED.repo +
            ". Sign in with GitHub once to post from this page, or post this one through GitHub's own form.",
        ),
      );
      var go = el("button", "co-submit", "Sign in with GitHub");
      go.addEventListener("click", function () {
        comment.awaitingSignin = true;
        writeAll();
        closeModal();
        signIn();
      });
      var form = el("button", "co-reopen", "Use GitHub's form");
      form.addEventListener("click", function () {
        closeModal();
        window.open(issueFormUrl(comment), "_blank", "noopener");
      });
      var row = el("div", "co-shared-note");
      row.appendChild(form);
      row.appendChild(go);
      body.appendChild(row);
    });
  }

  /* --- arriving from another page's panel ---------------------------- */

  /*
   * The comment a link asked for, if a link asked for one.
   *
   * Tried twice. Once now, for a comment this browser already holds, and
   * again when the vault answers, for one it does not: a review opened on a
   * second machine, or in a browser whose storage has been cleared, has its
   * comments in the file and nowhere else, and the row that was clicked was
   * drawn from exactly that. It is cleared once it has been honoured, so a
   * reviewer who has started reading something else is not pulled back to
   * it by a request that has already been met.
   */
  var wanted = askedFor();

  function askedFor() {
    var query = String(location.search || "");
    var at = query.indexOf(DEEP_PARAM + "=");
    if (at === -1) return "";
    var raw = query.slice(at + DEEP_PARAM.length + 1).split("&")[0];
    try {
      return decodeURIComponent(raw);
    } catch (e) {
      return raw;
    }
  }

  function showWanted() {
    if (!wanted) return;
    var comment = byId(wanted);
    // Not here: either the id is stale, or it names a comment on a third
    // page. Neither is worth saying anything about -- the page is the page
    // the reviewer asked for either way.
    if (!comment || elsewhere(comment)) return;
    wanted = "";
    // In review mode, because that is the mode they left: the panel they
    // clicked the row in should still be open when they arrive.
    setMode("review");
    openPopup(comment.id);
    /*
     * An application loaded at the comment's address draws its screen in
     * its own time, and may need its page turned or its sheet brought back
     * once it has; `chaseMark` waits for all three, as it does for a step
     * within the page.
     */
    if (!revealMark(comment) || !reached(comment)) chaseMark(comment);
  }

  // Edit mode survives a reload, which is what "Reload to keep editing" is.
  setMode(EDIT && !hidden && EDIT.resume() ? "edit" : "view");
  showWanted();
  pull();
  finishSignIn();
  loadShared(false);
})();
