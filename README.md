# Scriptwerk

Studio for Bitcoin miniscript wallets: build a policy in stages, inspect the descriptor and checksum, assign keys (master / child), check it against Bitcoin Core, register it on Ledger or BitBox.

Desktop and mobile, English / German. The Bitcoin node may live on another machine.

## Features

- **Easy / Expert** — toggle in the header; Easy is the default. Expert adds the **Expert** tab (desktop and mobile): max relative timelock, structure, key reuse, miniscript operators. Easy hides that tab and the extra stage options.
- **Stages** — k-of-n, relative timelock (`older` / CSV) or absolute block height (`after` / CLTV), keys that must always co-sign (`A + (B or C)`), several recovery stages. One key and no timelock is native SegWit singlesig (`wpkh`) or Taproot key-path (`tr(KEY)`). An imported `wsh(pk(…))` stays that descriptor.
- **Timelock ceiling (Expert)** — 65534 (default, Nunchuk-compatible) or 65535 (Bitcoin maximum). Nunchuk rejects 65535.
- **Structure (Expert)** — late or early first in the descriptor (same paths, different checksum)
- **pk / pkh and 2-of-2 (Expert)** — per stage `pk` or `pkh`; 2-of-2 as `multi` or `and_v`. Standard mode compiles the compact variant: Taproot `pk` / `multi_a`, SegWit `pk` / `multi`. The Expert tab has a `pkh` fallback for both Taproot and SegWit. Switching changes addresses. Saved `pkh` policies keep their addresses.
- **Policy tree** — zoom; tapping a stage highlights its branch. A button next to the zoom controls colors open and locked paths.
- **Keys** — name, fingerprint, A Master / A1 Child kept separate; import via text, QR, file, USB. Each key shows used / unused; **Delete unused** button. Drag a key by the handle onto another slot to change the assignment: dropping D onto A shifts A→B, B→C, C→D, and empty slots move with them. A global key library in this browser collects real keys from saved wallets, lets you add a key with **Add key**, and stores rotation status (Active, Rotated, Compromised, Lost) with the reason. A library key that is not in the current wallet shows **Unused**; otherwise it shows the slot. Tap a library key, or drag it onto a slot (including a new empty slot from the Stages tab). Drag a filled wallet key onto the library to unassign it when the wallet is unused and unlocked; if the wallet is locked or has held UTXOs, Scriptwerk opens key rotation with that key selected. A used wallet auto-locks: stages and key order stay read-only until the header lock is opened after a backup. **Export all keys** writes `scriptwerk-keys.json` (xpubs included); the same file can be imported again. Wallet exports still contain only the keys used by that wallet. Saved wallets keep their own frozen key copies.
- **Key reuse (Expert)** — Off: one fingerprint = one signing slot; import child keys A1, A2, … On: the same xpub with an incrementing derivation in several stages
- **Checksums (Expert)** — key order and derivation `0/*` vs `<0;1>/*`; search for a known checksum
- **Import / Export** — descriptor, miniscript, BSMS (Nunchuk: descriptor, `No path restrictions`, first receive address), `wallet.json`, the keys file, and a separate BIP-329 labels file. When the policy has a name, downloads use it (`Haus.keys.txt`, `Haus-wallet.json`, `Haus-labels.jsonl`). With no name they stay `scriptwerk.keys.txt` and `wallet.json`. Key names live only in the keys file and in `wallet.json`. Coin and address tags are in that JSON and in the labels file. Import asks before replacing a tag that is already set. Ledger and BitBox stay QR, copy, and USB — no device JSON file. QR stays comment-free. A public descriptor that does not map 1:1 onto Scriptwerk stages stays watch-only (frozen original). Taproot `tr()` descriptors, including nested script trees, import and export with keys. Script-tree wallets use a BIP-388 NUMS xpub as the unspendable internal key so Ledger and BitBox02 can register the policy. The USB / Ledger window shows the BIP-388 template length, parsed policy size, and nesting against the Nano S caps (192 / 320 / depth 10 / Taproot tree 4). Ledger can reject a template under 192 bytes when the parsed policy exceeds 320 bytes. The parser meter uses the Nano S ABI sizes. MuSig is rejected.
- **Key rotation** — **Rotate keys** clones the wallet under a new name, replaces the chosen keys, then save/export/recovery sheet. Step 4 opens a single Export dialog. Step 5 checks the new receive address on the node or on Ledger/BitBox (USB is optional; air-gapped devices such as Specter DIY use the node). One successful check is enough. Until then the right-hand button reads **Continue without check**. On a phone the rotation panel scrolls and **Continue** stays at the bottom of the panel.
- **Saved policies** — named copies in this browser (same name overwrites). Load restores stages, keys, expert flags, and SegWit or Taproot. A new design is titled **New / unsaved**; editing a loaded policy shows **modified** until you save.
- **Recovery sheet** — print stages, named keys, checksum QR, receive addresses and watch-only descriptor. Preview is the full document.
- **Watch-only wallet** — Descriptor tab → **Wallet**: the current policy as a watch-only wallet (no signing). With Core connected, descriptor check and UTXO scan run on load. Changing keys or stages (new addresses) drops the previous wallet's balance immediately — coins only display when the scan checksum matches this descriptor. Refresh derives receive/change via Core and lists coins via Electrum/Fulcrum. Coin list shows amount, then the label on its own line at the same size (the line stays empty when there is no label), age, and per-stage spendability. The address and the txid fill the row; copy and QR sit on the right. BIP-329 JSONL import/export for address and coin labels (Sparrow, Labelbase, Electrum). Balance, used addresses, per-address UTXOs with sum. A coin's tag starts that UTXO line. Used empty addresses leave the list and open from a button. Units: Bitcoin / satoshi icons / Auto (each amount on its own; below 0.1 BTC as sats). BTC always eight decimals, locale separators. Coin amounts always BTC.
- **Spend-path check** — Descriptor tab → **Check**: tap the devices you have with you. Shows which stage can spend now, which keys are missing, and how many CSV blocks are left (height from Core, Electrum, or the last UTXO scan).
- **Transactions** — Descriptor tab → **Tx**, three steps. **Build** from scanned coins (a payment, or one recovery transaction per coin whose timelock has opened). The UTXO picker shows BIP-329 address and coin labels. There is no automatic coin selection: every checked UTXO is spent, and the rest goes to the change address. The change amount is shown next to that address. By default the fee comes from the amount; leftover of at least 546 sat goes as one output to the unused change address, and a smaller leftover joins the fee. A short selection fails at build. Fee is sat/vB or absolute sats; the other value is calculated. **Finalize**: export the PSBT as a file or a static QR, and import it as a file or a QR video; USB signs and tells a Ledger from a BitBox. A trash icon deletes the PSBT. A QR video (UR, BBQr, Specter) is read as a sequence, not one frame. Signatures for the same transaction stay together. **Send** the finished transaction to the node, or save it as a file. Send stays disabled until every input has the signatures for the chosen path. No seed is stored; the policy must already be registered on the device. Loading or importing a policy clears the previous UTXO list. Scanning coins through Electrum works in the production server as well as in dev, including derivation and grouped address history. Recovery: each fully signed transaction has Send, and Send all sits next to Sign all.
- **Bitcoin Core** — `getdescriptorinfo` via host proxy or node bridge. On StartOS: optional dependency; Scriptwerk creates RPC user `scriptwerk_xxxx` itself. Self-host + remote StartOS: use that RPC user (not the `scriptwerk` placeholder). HTTP 401 = wrong user/password; the diagnosis shows the name and password length.
- **Hardware** — Ledger Bitcoin app and BitBox02 (WebHID), demo without a device. Register the policy, then compare receive/change addresses from the device with Bitcoin Core. After a full match (or after Core accepts the descriptor): **Check UTXOs** asks Electrs/Fulcrum for the first N receive and change addresses (default 20). Bitcoin Core only derives addresses — Scriptwerk does not run `scantxoutset` (that scan times out on a Pi). On StartOS, Fulcrum (preferred) or Electrs on the same device is used automatically over the internal bridge. Self-host: set Electrum in the Node dialog, on your LAN (`host.local:50001`) or a remote server. A remote Electrum or RPC host is allowed; the dialog warns that you have to trust it. Watch-only is the descriptor (not a single wallet xpub); cosigner account xpubs sit next to it. Copy icons on addresses and fingerprints. Ledger HMAC stays in this Scriptwerk session and does not replace Nunchuk/Sparrow. BitBox stores the policy on the device (firmware 9.15+). After a full match: check the same addresses in wallet software.
- **Self-host** — one script for Debian / Raspberry Pi (Docker or Node)
- **StartOS** — wrapper in `deploy/startos`, sideload the `.s9pk` or Community Registry. Bitcoin Core, Fulcrum and Electrs are optional; Scriptwerk starts without them. Fulcrum is preferred when both Electrum servers are installed.

## Requirements

- Debian or Raspberry Pi OS (or Linux with Docker **or** Node)
- Optional: Bitcoin Core on the LAN or a remote RPC you trust (StartOS, your own node). Not required just to design.
- Browser: Chrome or Edge for USB and camera

## Install

```bash
git clone https://github.com/kwadde-cmyk/scriptwerk-startos.git
cd scriptwerk-startos
./deploy/install.sh --probe
./deploy/install.sh
```

`--probe` prints OS, occupied ports, and a port suggestion. Without `SCRIPTWERK_PORT` the script asks in the terminal.

Then e.g. `http://127.0.0.1:8081` or `http://<Pi-IP>:8081`.

Without Docker: `npm ci` + Node. Without either, the script aborts and names the Docker install.

## Update

```bash
cd scriptwerk-startos
git pull
SCRIPTWERK_PORT=8081 ./deploy/install.sh
```

Port and RPC live in `deploy/.env` (overwritten on install). Pass the same port as before.

Stop (Docker):

```bash
docker compose --env-file deploy/.env -f deploy/docker-compose.yml down
```

Node start: PID in `/tmp/scriptwerk.pid`, log `/tmp/scriptwerk.log`.

## Parameters

| Variable / flag | Meaning |
|---|---|
| `SCRIPTWERK_PORT` | HTTP port. Default from `--probe` (often 8081 if 80/8080 are taken). |
| `BITCOIND_RPC_URL` | Node RPC, including on another machine. Empty = UI only, connect via the bridge. |
| `BITCOIND_RPC_USER` | RPC user |
| `BITCOIND_RPC_PASSWORD` | RPC password |
| `--probe` | Check the host only, do not install |
| `--dry-run` | Show port/RPC, do not start |
| `--simulate raspi` | Probe with a sample Pi |
| `--help` | Short help |

Example remote node (StartOS):

```bash
SCRIPTWERK_PORT=8081 \
BITCOIND_RPC_URL=https://node.local:57521 \
BITCOIND_RPC_USER=scriptwerk \
BITCOIND_RPC_PASSWORD='…' \
./deploy/install.sh
```

## Node without direct RPC

In the UI: **Node → Bridge**. Keep the bookmarklet/tab open on the node; Core speaks POST only. GET errors in the diagnosis are normal.

StartOS: Bitcoin Core → Interfaces → RPC LAN address (`.local` + https). Trust the root CA in the browser, then create an RPC user.

## Browser on LAN (http, no HTTPS)

Edge/Chrome do not treat `http://192.168.x.x:8081` as secure (USB, camera, LAN).

1. `edge://flags/#unsafely-treat-insecure-origin-as-secure` (Chrome: `chrome://flags/#unsafely-treat-insecure-origin-as-secure`)
2. Enable, add origin: `http://<Pi-IP>:8081`
3. Restart the browser, allow local network

Or SSH tunnel: `ssh -L 8081:127.0.0.1:8081 pi@pi4` → `http://127.0.0.1:8081`

## Nginx in front

If 80/443 already run a web server, leave Scriptwerk on 8081. Reverse-proxy with `deploy/nginx-scriptwerk.conf`: `server_name` = the DNS name, TLS cert paths, `proxy_pass` to `127.0.0.1:8081`. Do **not** `listen 8081` and do **not** `root`/`alias` the git clone (that is a 403). No subpath — the app must be `/` of that vhost. Nginx Proxy Manager: scheme http, port 8081, turn off “Block common exploits” / access lists if you get 403. Log: `sudo tail /var/log/nginx/error.log`.

## Development

```bash
npm ci
npm run dev
```

UI on port 8080. Tests: `node --experimental-strip-types --test src/lib/miniscript/miniscript.test.ts`

## StartOS

Wrapper and community docs: [`deploy/startos/README.md`](deploy/startos/README.md). Pack:

```bash
cd deploy/startos
./prepare.sh
make x86    # scriptwerk_x86_64.s9pk
make arm    # scriptwerk_aarch64.s9pk
```

In the StartOS GUI enable **Bitcoin Core** on Scriptwerk. Scriptwerk creates the RPC user `scriptwerk_xxxx` itself.

For UTXO lookup, enable **Fulcrum** (preferred) or **Electrs** on the same device. Scriptwerk talks to it over the internal StartOS network (plaintext port 50001). You do not paste the LAN `ssl://` wallet address.

Community Registry: send the public repo to [submissions@start9.com](mailto:submissions@start9.com). Tag form `v{upstream}_{downstream}` is in `deploy/startos/UPDATING.md`.

## License / notice

MIT — see [LICENSE](LICENSE). A tool to design policies and spend coins you already control. It does not store a seed. Signing is on Ledger or BitBox. Verify descriptor and checksum on Bitcoin Core and on the device before coins sit on it.

@teh_jenz on X

---

# Deutsch

Studio für Bitcoin-Miniscript-Wallets: Policy als Stufen bauen, Descriptor und Checksumme sehen, Keys (Master/Child) zuordnen, auf Bitcoin Core prüfen, auf Ledger oder BitBox registrieren.

Desktop und Mobil, Deutsch/Englisch. Bitcoin-Node darf auf einer anderen Maschine liegen.

## Features

- **Einfach / Experte** — Umschalter in der Kopfleiste, Einfach ist Standard. Experte blendet den Tab **Experte** ein (Desktop und Mobil): max. relatives Timelock, Struktur, Key-Wiederverwendung, Miniscript-Operatoren. Einfach blendet den Tab und die erweiterten Stufen-Optionen aus.
- **Stufen** — k-von-n, relatives Timelock (`older` / CSV) oder absolute Blockhöhe (`after` / CLTV), Keys die immer mitunterschreiben (`A + (B oder C)`), mehrere Recovery-Stufen. Ein Key ohne Timelock ist natives SegWit-Singlesig (`wpkh`) oder Taproot-Key-Path (`tr(KEY)`). Ein importiertes `wsh(pk(…))` bleibt dieser Descriptor.
- **Timelock-Maximum (Experte)** — 65534 (Default, Nunchuk-kompatibel) oder 65535 (Bitcoin-Maximum). Nunchuk lehnt 65535 ab.
- **Struktur (Experte)** — Spät oder früh zuerst im Descriptor (gleiche Pfade, andere Checksumme)
- **pk / pkh und 2-von-2 (Experte)** — je Stufe `pk` oder `pkh`; 2-von-2 als `multi` oder `and_v`. Der Standardmodus kompiliert die kompakte Variante: Taproot `pk` / `multi_a`, SegWit `pk` / `multi`. Im Tab Experte gibt es einen `pkh`-Fallback für Taproot und SegWit. Umschalten ändert die Adressen. Gespeicherte `pkh`-Policies behalten ihre Adressen.
- **Policy-Baum** — Zoom, Stufen antippen hebt den Zweig hervor. Ein Button neben den Zoom-Icons färbt offene und gesperrte Pfade.
- **Keys** — Name, Fingerprint, A Master / A1 Child getrennt; Import per Text, QR, Datei, USB. Jeder Key zeigt genutzt/unbenutzt; Button **Unbenutzte löschen**. Am Griff lässt sich ein Key auf einen anderen Slot ziehen: D auf A schiebt A→B, B→C, C→D, leere Slots rutschen mit. Eine globale Key-Bibliothek in diesem Browser sammelt echte Keys aus gespeicherten Wallets, legt mit **Key hinzufügen** einen Key direkt an — Import wie beim Slot: Text, Datei, QR, Ledger oder BitBox — und speichert den Tausch-Status (Aktiv, Getauscht, Kompromittiert, Verloren) mit Grund. Ein Bibliotheks-Key ohne Slot in der aktuellen Wallet zeigt **Unbenutzt**, sonst den Slot. Die Bibliotheksliste klappt wie die Slot-Liste Master und Child-Keys auf; nochmal antippen öffnet die Bearbeitung. **In Slot setzen** oder Ziehen setzt ihn in einen Slot, auch in einen neuen leeren Slot aus dem Stufen-Tab. Einen belegten Wallet-Key auf die Bibliothek ziehen löst ihn aus dem Slot, wenn die Wallet unbenutzt und entsperrt ist; ist sie gesperrt oder hat sie UTXOs gehalten, öffnet Scriptwerk den Key-Tausch mit diesem Key. Eine benutzte Wallet sperrt sich automatisch: Stufen und Key-Reihenfolge bleiben fest, bis das Schloss in der Kopfzeile nach einem Backup geöffnet wird. **Alle Keys exportieren** schreibt `scriptwerk-keys.json` (inklusive xpubs); dieselbe Datei lässt sich wieder einlesen. Wallet-Exporte enthalten weiter nur die Keys dieser Wallet. Gespeicherte Wallets behalten ihre eigenen eingefrorenen Key-Kopien.
- **Key-Wiederverwendung (Experte)** — Aus: ein Fingerprint = ein Signing-Slot, Child-Keys A1, A2 … importieren. An: derselbe xpub mit hochzählender Ableitung in mehreren Stufen
- **Checksummen (Experte)** — Key-Reihenfolge und Ableitung `0/*` vs `<0;1>/*`; Suche nach bekannter Checksumme
- **Import / Export** — Descriptor, Miniscript, BSMS (Nunchuk: Descriptor, `No path restrictions`, erste Empfangsadresse), `wallet.json`, die Keys-Datei und eine eigene BIP-329-Labels-Datei. Hat die Policy einen Namen, heißen die Downloads danach (`Haus.keys.txt`, `Haus-wallet.json`, `Haus-labels.jsonl`). Ohne Namen bleiben es `scriptwerk.keys.txt` und `wallet.json`. Key-Namen nur in der Keys-Datei und in `wallet.json`. Coin- und Adress-Tags stehen in dieser JSON und in der Labels-Datei. Der Import fragt, bevor ein vorhandener Tag überschrieben wird. Ledger und BitBox bleiben QR, Kopieren und USB — keine Geräte-JSON-Datei. QR bleibt ohne Kommentare. Ein öffentlicher Descriptor, der nicht 1:1 auf Scriptwerk-Stufen passt, bleibt Watch-only (Original eingefroren). Taproot-`tr()`-Descriptoren, auch mit verschachteltem Script-Baum, lassen sich mit Keys exportieren und wieder einlesen. Script-Tree-Wallets nutzen einen BIP-388-NUMS-xpub als nicht ausgebbaren internen Key, damit Ledger und BitBox02 die Policy registrieren können. Das USB-/Ledger-Fenster zeigt Template-Länge, Parser-Größe und Verschachtelung gegen die Nano-S-Limits (192 / 320 / Tiefe 10 / Taproot-Baum 4). Ledger kann ein Template unter 192 Bytes ablehnen, wenn die Parser-Größe 320 Bytes übersteigt. Die Parseranzeige nutzt die Nano-S-ABI-Größen. MuSig wird abgelehnt.
- **Key tauschen** — klont die Wallet unter neuem Namen, ersetzt die gewählten Keys, danach speichern/exportieren/Recovery-Blatt. Schritt 4 öffnet genau einen Export-Dialog. Schritt 5 prüft die neue Empfangsadresse an der Node oder per Ledger/BitBox (USB ist optional; Air-Gap-Geräte wie Specter DIY nutzen die Node). Eine erfolgreiche Prüfung reicht. Bis dahin heißt der rechte Button **Weiter ohne Prüfung**. Auf dem Handy scrollt das Panel, **Weiter** bleibt unten im Panel.
- **Gespeicherte Policies** — benannte Kopien in diesem Browser (gleicher Name überschreibt). Laden stellt Stufen, Keys, Expert-Flags und SegWit oder Taproot wieder her. Ein neuer Entwurf heißt **Neu / ungespeichert**; eine geladene Policy zeigt **geändert**, bis du speicherst.
- **Recovery-Blatt** — Stufen, benannte Keys, Checksummen-QR, Empfangsadressen und Watch-only-Descriptor. Vorschau ist das volle Dokument.
- **Watch-only-Wallet** — Descriptor-Tab → **Wallet**: die aktuelle Policy als Beobachtungs-Wallet (kein Signing). Mit Core verbunden laufen Descriptor-Check und UTXO-Scan beim Laden. Wechsel von Keys oder Stufen (neue Adressen) verwirft den alten Saldo sofort — Coins erscheinen nur, wenn die Scan-Checksumme zu diesem Descriptor passt. Aktualisieren leitet Empfang/Wechsel über Core ab und listet Coins über Electrum/Fulcrum. Coin-Liste: Betrag, darunter das Label in derselben Größe (die Zeile bleibt leer, wenn keins gesetzt ist), Alter und Spendbarkeit je Stufe. Adresse und txid füllen die Zeile; Kopieren und QR sitzen rechts. BIP-329 JSONL Import/Export für Adress- und Coin-Labels (Sparrow, Labelbase, Electrum). Saldo, benutzte Adressen, UTXOs je Adresse mit Summe. Der Tag eines Coins steht am Anfang der UTXO-Zeile. Benutzte leere Adressen verlassen die Liste und öffnen sich über einen Knopf. Einheiten: Bitcoin-/Satoshi-Icons / Auto (jeder Betrag für sich; unter 0,1 BTC als Sats). BTC immer acht Nachkommastellen, lokale Trennzeichen. Coins-Liste unten immer BTC.
- **Ausgabepfad-Check** — Descriptor-Tab → **Prüfen**: Geräte antippen, die du dabei hast. Zeigt, welche Stufe jetzt spendbar ist, welche Keys fehlen, und wie viele CSV-Blöcke noch fehlen (Höhe von Core/Electrum oder letzter UTXO-Scan).
- **Transaktionen** — Descriptor-Tab → **Tx**, drei Schritte. **Bauen** aus gescannten Coins (eine Zahlung, oder je Coin mit offenem Timelock eine Recovery-Transaktion). Die UTXO-Auswahl zeigt BIP-329-Adress- und Coin-Labels. Es gibt keine automatische Coin-Auswahl: jeder angehakte UTXO wird ausgegeben, der Rest geht an die Wechseladresse. Der Wechselbetrag steht neben dieser Adresse. Standardmäßig kommt die Gebühr vom Betrag; Rest ab 546 sat geht als ein Ausgang an die freie Wechseladresse, kleinerer Rest geht in die Gebühr. Eine zu knappe Auswahl scheitert beim Bauen. Die Gebühr ist sat/vB oder absolute sats; der andere Wert wird ausgerechnet. **Finalisieren**: PSBT als Datei oder statischen QR exportieren, als Datei oder QR-Video importieren; USB signiert und erkennt Ledger und BitBox selbst. Ein Mülleimer löscht die PSBT. Ein QR-Video (UR, BBQr, Specter) ist eine Folge, kein einzelnes Bild. Signaturen derselben Transaktion bleiben zusammen. **Abschicken** schickt die fertige Transaktion an die Node oder speichert sie als Datei. Abschicken bleibt gesperrt, bis jede Eingabe die Signaturen des gewählten Pfads hat. Kein Seed; die Policy muss auf dem Gerät schon registriert sein. Laden oder Import einer Policy leert die vorherige UTXO-Liste. Coins über Electrum suchen geht auch auf dem Produktions-Server, inklusive Ableitung und gruppierter Adress-History. Recovery: jede fertig signierte Transaktion hat Senden, und Alle senden steht neben Alle signieren.
- **Bitcoin Core** — `getdescriptorinfo` über Host-Proxy oder Node-Brücke. Auf StartOS: optionale Abhängigkeit; Scriptwerk legt RPC-Nutzer `scriptwerk_xxxx` selbst an. Self-host + Remote-StartOS: diesen RPC-Nutzer verwenden (nicht den Platzhalter `scriptwerk`). HTTP 401 = falscher Nutzer/Passwort; die Diagnose zeigt Name und Passwortlänge.
- **Hardware** — Ledger Bitcoin-App und BitBox02 (WebHID), Demo ohne Gerät. Policy registrieren, dann Empfangs-/Wechsel-Adressen vom Gerät mit Bitcoin Core abgleichen. Nach vollständigem Match (oder nachdem Core den Descriptor bestätigt): **Prüfe auf UTXOs** fragt Electrs/Fulcrum nach den ersten N Empfangs- und Wechseladressen (Standard 20). Bitcoin Core leitet nur Adressen ab — kein `scantxoutset` (das läuft auf einem Pi in Timeouts). Auf StartOS wird Fulcrum (bevorzugt) oder Electrs auf demselben Gerät intern angebunden. Self-host: Electrum im Node-Dialog, im LAN (`host.local:50001`) oder ein Remote-Server. Electrum und RPC dürfen remote sein; der Dialog warnt, dass du diesem Server vertrauen musst. Watch-only ist der Descriptor (kein einzelner Wallet-xpub); daneben die Account-xpubs der Cosigner. Kopier-Icons an Adressen und Fingerprints. Ledger-HMAC nur in dieser Scriptwerk-Session, ersetzt nicht Nunchuk/Sparrow. BitBox speichert die Policy auf dem Gerät (Firmware 9.15+). Nach vollständigem Match: dieselben Adressen in der Walletsoftware prüfen.
- **Selbst hosten** — ein Skript für Debian / Raspberry Pi (Docker oder Node)
- **StartOS** — Wrapper in `deploy/startos`, Sideload der `.s9pk` oder Community-Registry. Bitcoin Core, Fulcrum und Electrs sind optional; Scriptwerk startet ohne sie. Fulcrum hat Vorrang, wenn beide Electrum-Server installiert sind.

## Voraussetzungen

- Debian oder Raspberry Pi OS (oder ein Linux mit Docker **oder** Node)
- Optional: Bitcoin Core im LAN oder ein Remote-RPC, dem du vertraust (StartOS, eigener Node). Nicht nötig zum reinen Bauen.
- Browser: Chrome oder Edge für USB und Kamera

## Installation

```bash
git clone https://github.com/kwadde-cmyk/scriptwerk-startos.git
cd scriptwerk-startos
./deploy/install.sh --probe
./deploy/install.sh
```

`--probe` zeigt OS, belegte Ports und einen Port-Vorschlag. Ohne `SCRIPTWERK_PORT` fragt das Skript im Terminal.

Danach z. B. `http://127.0.0.1:8081` oder `http://<Pi-IP>:8081`.

Ohne Docker: `npm ci` + Node. Ohne beides bricht das Skript ab und nennt den Docker-Install.

## Aktualisieren

```bash
cd scriptwerk-startos
git pull
SCRIPTWERK_PORT=8081 ./deploy/install.sh
```

Port und RPC stehen in `deploy/.env` (wird beim Install überschrieben). Gleicher Port wie zuvor mitgeben.

Stoppen (Docker):

```bash
docker compose --env-file deploy/.env -f deploy/docker-compose.yml down
```

Node-Start: PID in `/tmp/scriptwerk.pid`, Log `/tmp/scriptwerk.log`.

## Parameter

| Variable / Flag | Bedeutung |
|---|---|
| `SCRIPTWERK_PORT` | HTTP-Port. Vorgabe aus `--probe` (oft 8081, wenn 80/8080 belegt). |
| `BITCOIND_RPC_URL` | RPC der Node, auch auf einem anderen Rechner. Leer = nur UI, Verbindung per Brücke. |
| `BITCOIND_RPC_USER` | RPC-Nutzer |
| `BITCOIND_RPC_PASSWORD` | RPC-Passwort |
| `--probe` | Nur Host prüfen, nichts installieren |
| `--dry-run` | Port/RPC anzeigen, nichts starten |
| `--simulate raspi` | Probe mit Beispiel-Pi |
| `--help` | Kurzhilfe |

Beispiel Remote-Node (StartOS):

```bash
SCRIPTWERK_PORT=8081 \
BITCOIND_RPC_URL=https://node.local:57521 \
BITCOIND_RPC_USER=scriptwerk \
BITCOIND_RPC_PASSWORD='…' \
./deploy/install.sh
```

## Node ohne direkten RPC

In der UI: **Node → Brücke**. Bookmarklet/Tab auf der Node offen lassen; Core spricht nur POST. GET-Fehler in der Diagnose sind normal.

StartOS: Bitcoin Core → Interfaces → RPC-LAN-Adresse (`.local` + https). Root-CA im Browser vertrauen, dann RPC-User anlegen.

## Browser im LAN (http, kein HTTPS)

Edge/Chrome behandeln `http://192.168.x.x:8081` nicht als sicher (USB, Kamera, LAN).

1. `edge://flags/#unsafely-treat-insecure-origin-as-secure` (Chrome: `chrome://flags/#unsafely-treat-insecure-origin-as-secure`)
2. Enable, Origin eintragen: `http://<Pi-IP>:8081`
3. Browser neu starten, lokales Netzwerk zulassen

Oder SSH-Tunnel: `ssh -L 8081:127.0.0.1:8081 pi@pi4` → `http://127.0.0.1:8081`

## Nginx davor

Wenn 80/443 schon ein Webserver ist, Scriptwerk auf 8081 lassen. Reverse-Proxy: `deploy/nginx-scriptwerk.conf` — `server_name` = DNS-Name, Zertifikatpfade, `proxy_pass` auf `127.0.0.1:8081`. **Nicht** `listen 8081`, **nicht** `root`/`alias` aufs Git-Repo (das ist 403). Kein Unterpfad, die App muss `/` dieses vhosts sein. Nginx Proxy Manager: Scheme http, Port 8081, „Block common exploits“ / Access List aus bei 403. Log: `sudo tail /var/log/nginx/error.log`.

## Entwicklung

```bash
npm ci
npm run dev
```

UI unter Port 8080. Tests: `node --experimental-strip-types --test src/lib/miniscript/miniscript.test.ts`

## StartOS

Wrapper und Community-Doku: [`deploy/startos/README.md`](deploy/startos/README.md). Packen:

```bash
cd deploy/startos
./prepare.sh
make x86    # scriptwerk_x86_64.s9pk
make arm    # scriptwerk_aarch64.s9pk
```

In der StartOS-GUI bei Scriptwerk **Bitcoin Core** einschalten. Scriptwerk legt den RPC-Nutzer `scriptwerk_xxxx` selbst an.

Für UTXOs **Fulcrum** (bevorzugt) oder **Electrs** auf demselben Gerät einschalten. Scriptwerk spricht intern mit dem Klartext-Port 50001 — nicht die LAN-`ssl://`-Adresse aus Interfaces.

Community-Registry: öffentliches Repo an [submissions@start9.com](mailto:submissions@start9.com). Tag-Form `v{upstream}_{downstream}` steht in `deploy/startos/UPDATING.md`.

## Lizenz / Hinweis

MIT — siehe [LICENSE](LICENSE). Werkzeug zum Entwerfen von Policies und zum Ausgeben von Coins, die du schon kontrollierst. Kein Seed. Signieren passiert auf Ledger oder BitBox. Descriptor und Checksumme an Bitcoin Core und am Gerät verifizieren, bevor Coins darauf liegen.

@teh_jenz on X
