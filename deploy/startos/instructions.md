# Scriptwerk on StartOS

After install, open **Interfaces → UI**. The studio is a website on your LAN (`.local` + StartOS TLS).

## Bitcoin Core (optional)

In **Config / Dependencies**, enable **Bitcoin Core**. Scriptwerk then:

1. Creates a unique RPC user `scriptwerk_` plus a random suffix (Core does not allow a hyphen in the name).
2. Talks to Core over the internal network — no bookmarklet.
3. Locks the Node dialog on those credentials. Unlock to point at another RPC; **Reset** restores the StartOS values.

If Core is not installed, the UI still works. Enter any RPC URL when unlocked. Core checks the descriptor and can receive a finished transaction.

## UTXOs (optional)

Enable **Fulcrum** (preferred) or **Electrs** on the same device. Scriptwerk uses the internal plaintext port 50001. Do not paste the LAN `ssl://` address from Interfaces. If neither is installed, enter an Electrum host in the Node dialog, on your LAN or a remote server. A remote Electrum or RPC host warns that you have to trust it.

## Transactions

Descriptor tab → **Tx**, three steps:

1. **Build** from scanned coins. The UTXO picker shows address and coin labels. Every checked UTXO is spent; the rest goes to the change address, and the change amount is shown next to that address. Send, or one recovery transaction per coin whose timelock has opened.
2. **Finalize.** Export the PSBT as a file or a static QR. Import it as a file or a QR video, or sign over USB; the browser tells a Ledger from a BitBox. A trash icon deletes the loaded PSBT. A QR video (UR, BBQr, Specter) is read as a sequence, not one frame. Signatures for the same transaction stay together.
3. **Send** the finished transaction to the node, or save it as a file. Send stays disabled until every input has the signatures for the chosen path.

USB and the camera need desktop Chrome or Edge with WebHID. The StartOS webview cannot register or sign on hardware.

## Keys

The Keys tab keeps a global key library in the browser. Real keys from saved wallets are collected automatically. **Add key** stores a key in the library without putting it in a slot; unused library keys show **Unused**. Drag a wallet key by the handle onto another slot to shift the assignment, or drag an unused library key onto a slot, including a new empty slot from the Stages tab. Drag a filled wallet key onto the library to unassign it when the wallet is unused and unlocked; if the wallet is locked or has held UTXOs, key rotation opens with that key selected. A used wallet auto-locks stages and key order until the header lock is opened after a backup. You can still tap a library key to place it, mark a key Active, Rotated, Compromised, or Lost, and export or import the whole library as `scriptwerk-keys.json`. That file includes xpubs. A finished key rotation records why the old key was replaced. Wallet exports still contain only the keys used by that wallet. Saved wallets keep their own frozen key copies.

## Key rotation

**Rotate keys** clones the wallet under a new name. Step 4 opens one Export dialog. Step 5 checks the new receive address on the node or on Ledger/BitBox; one check is enough. Until then the right-hand button reads **Continue without check**. On a phone the rotation panel scrolls and **Continue** stays at the bottom of the panel. After the replacement keys are in place, the old keys keep their rotation reason in the global library.

## Backup

Policy state lives in the **browser** (`localStorage`), not in the service volume. Export descriptors or BSMS before wiping the service. The USB / Ledger window shows the BIP-388 template length and Nano S parser limits. Standard mode uses compact `pk` / `multi_a` (Taproot) or `pk` / `multi` (SegWit). The Expert tab has a `pkh` fallback; switching changes addresses. Saved `pkh` policies keep their addresses. A StartOS backup of this package does not contain your keys. Scriptwerk does not store a seed.