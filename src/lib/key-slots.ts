import { applyLibraryKeyToSlot, findLibraryKey, type GlobalKey } from "./key-library.ts";
import { keyIsFilled, normalizeKeyEntry, type KeyChild, type KeyEntry } from "./miniscript/keys.ts";

/** Key material that moves between fixed slot letters. Slot `id` and `name` stay put. */
export type SlotMaterial = Pick<
  KeyEntry,
  "fingerprint" | "derivation" | "xpub" | "multipath" | "childPath" | "children" | "note"
>;

function cloneChildren(children: KeyChild[] | undefined): KeyChild[] {
  return (children ?? []).map((c) => ({ ...c }));
}

export function slotMaterial(entry: KeyEntry): SlotMaterial {
  const k = normalizeKeyEntry(entry);
  return {
    fingerprint: k.fingerprint,
    derivation: k.derivation,
    xpub: k.xpub,
    multipath: k.multipath,
    childPath: k.childPath,
    children: cloneChildren(k.children),
    note: k.note,
  };
}

export function applySlotMaterial(slot: KeyEntry, material: SlotMaterial): KeyEntry {
  return normalizeKeyEntry({
    ...slot,
    fingerprint: material.fingerprint,
    derivation: material.derivation,
    xpub: material.xpub,
    multipath: material.multipath,
    childPath: material.childPath,
    children: cloneChildren(material.children),
    note: material.note,
    id: slot.id,
    name: slot.name,
  });
}

/**
 * Move key material from `fromName` onto `toName`. Slot letters stay in order.
 * D onto A: D, A, B, C. A onto D: B, C, D, A. Empty slots shift like filled ones.
 */
export function shiftSlotMaterials(
  slots: readonly KeyEntry[],
  fromName: string,
  toName: string,
): KeyEntry[] {
  const ordered = slots.map(normalizeKeyEntry);
  const from = ordered.findIndex((s) => s.name === fromName);
  const to = ordered.findIndex((s) => s.name === toName);
  if (from < 0 || to < 0 || from === to) {
    return ordered.map((s) => applySlotMaterial(s, slotMaterial(s)));
  }
  const materials = ordered.map(slotMaterial);
  const [moved] = materials.splice(from, 1);
  materials.splice(to, 0, moved!);
  return ordered.map((slot, i) => applySlotMaterial(slot, materials[i]!));
}

export function assignLibraryKeyToNamedSlot(
  keys: readonly KeyEntry[],
  slotName: string,
  global: GlobalKey,
): KeyEntry[] {
  return keys.map((k) => (k.name === slotName ? applyLibraryKeyToSlot(normalizeKeyEntry(k), global) : normalizeKeyEntry(k)));
}

export function walletSlotsForLibraryKey(
  walletKeys: readonly KeyEntry[],
  global: GlobalKey,
): string[] {
  return walletKeys
    .filter((k) => keyIsFilled(k) && Boolean(findLibraryKey([global], k)))
    .map((k) => k.name);
}

export function isLibraryKeyUnused(walletKeys: readonly KeyEntry[], global: GlobalKey): boolean {
  return walletSlotsForLibraryKey(walletKeys, global).length === 0;
}
