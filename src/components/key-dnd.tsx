import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { GripVertical } from "lucide-react";

export type KeyDragPayload =
  | { kind: "slot"; name: string; label: string }
  | { kind: "library"; id: string; label: string };

type KeyDragContextValue = {
  dragging: KeyDragPayload | null;
  dropSlot: string | null;
  startDrag: (event: ReactPointerEvent, payload: KeyDragPayload) => void;
};

const KeyDragContext = createContext<KeyDragContextValue | null>(null);

function slotFromPoint(x: number, y: number): string | null {
  const hit = document.elementFromPoint(x, y);
  if (!hit) return null;
  const slot = hit.closest("[data-slot-drop]");
  return slot?.getAttribute("data-slot-drop") || null;
}

function scrollParent(start: Element | null): HTMLElement | null {
  let node: Element | null = start;
  while (node && node !== document.body) {
    if (node instanceof HTMLElement) {
      const style = getComputedStyle(node);
      const oy = style.overflowY;
      if ((oy === "auto" || oy === "scroll") && node.scrollHeight > node.clientHeight + 4) {
        return node;
      }
    }
    node = node.parentElement;
  }
  return null;
}

function autoScroll(x: number, y: number) {
  const hit = document.elementFromPoint(x, y);
  const scroller = scrollParent(hit);
  if (!scroller) return;
  const rect = scroller.getBoundingClientRect();
  const edge = 36;
  if (y < rect.top + edge) scroller.scrollTop -= 18;
  else if (y > rect.bottom - edge) scroller.scrollTop += 18;
}

export function KeyDragProvider({
  onDrop,
  children,
}: {
  onDrop: (payload: KeyDragPayload, slotName: string) => void;
  children: ReactNode;
}) {
  const [dragging, setDragging] = useState<KeyDragPayload | null>(null);
  const [dropSlot, setDropSlot] = useState<string | null>(null);
  const [ghost, setGhost] = useState<{ x: number; y: number; label: string } | null>(null);
  const payloadRef = useRef<KeyDragPayload | null>(null);
  const dropRef = useRef<string | null>(null);
  const onDropRef = useRef(onDrop);
  onDropRef.current = onDrop;

  const stop = useCallback(() => {
    payloadRef.current = null;
    dropRef.current = null;
    setDragging(null);
    setDropSlot(null);
    setGhost(null);
  }, []);

  const startDrag = useCallback((event: ReactPointerEvent, payload: KeyDragPayload) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    event.preventDefault();
    event.stopPropagation();
    payloadRef.current = payload;
    dropRef.current = slotFromPoint(event.clientX, event.clientY);
    setDragging(payload);
    setDropSlot(dropRef.current);
    setGhost({ x: event.clientX, y: event.clientY, label: payload.label });

    const move = (ev: PointerEvent) => {
      if (!payloadRef.current) return;
      ev.preventDefault();
      autoScroll(ev.clientX, ev.clientY);
      const slot = slotFromPoint(ev.clientX, ev.clientY);
      dropRef.current = slot;
      setDropSlot(slot);
      setGhost({ x: ev.clientX, y: ev.clientY, label: payloadRef.current.label });
    };
    const up = (ev: PointerEvent) => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      const current = payloadRef.current;
      const slot = slotFromPoint(ev.clientX, ev.clientY) ?? dropRef.current;
      stop();
      if (!current || !slot) return;
      if (current.kind === "slot" && current.name === slot) return;
      onDropRef.current(current, slot);
    };
    window.addEventListener("pointermove", move, { passive: false });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  }, [stop]);

  useEffect(() => {
    if (!dragging) return;
    const prev = document.body.style.userSelect;
    document.body.style.userSelect = "none";
    return () => {
      document.body.style.userSelect = prev;
    };
  }, [dragging]);

  const value = useMemo(
    () => ({ dragging, dropSlot, startDrag }),
    [dragging, dropSlot, startDrag],
  );

  return (
    <KeyDragContext.Provider value={value}>
      {children}
      {ghost
        ? createPortal(
            <div
              className="pointer-events-none fixed z-[80] max-w-56 truncate rounded-md border border-border-strong bg-elevated px-2.5 py-1.5 text-xs text-fg shadow-lg"
              style={{ left: ghost.x + 12, top: ghost.y + 12 }}
            >
              {ghost.label}
            </div>,
            document.body,
          )
        : null}
    </KeyDragContext.Provider>
  );
}

export function useKeyDrag(): KeyDragContextValue {
  const ctx = useContext(KeyDragContext);
  if (!ctx) {
    return {
      dragging: null,
      dropSlot: null,
      startDrag: () => {},
    };
  }
  return ctx;
}

export function KeyDragHandle({
  payload,
  label,
}: {
  payload: KeyDragPayload;
  label: string;
}) {
  const { startDrag } = useKeyDrag();
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className="flex shrink-0 cursor-grab touch-none items-center px-1.5 text-fg-muted hover:text-fg active:cursor-grabbing"
      style={{ touchAction: "none" }}
      onPointerDown={(event) => startDrag(event, payload)}
    >
      <GripVertical className="size-3.5" />
    </button>
  );
}
