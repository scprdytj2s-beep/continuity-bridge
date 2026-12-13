# Building Continuity Bridge

## Local Builds (Recommended)

Each platform build is done locally due to GitHub Actions runner limitations.

### Silicon Mac
On your Silicon Mac:
```bash
./build-silicon.sh
```
Produces: `ContinuityBridge-Silicon-X.Y.Z.dmg`

### Intel Mac
On an Intel Mac:
```bash
./build-intel.sh
```
Produces: `ContinuityBridge-Intel-X.Y.Z.dmg`

#### Intel-build op Apple Silicon
`./build-intel.sh` werkt ook op een M-Mac: hij bouwt dan via Rosetta met een
x86_64-venv in `~/cb-build-venv-x86` (andere plek: `CB_X86_VENV=...`). Eenmalig opzetten:
```bash
uv python install cpython-3.13-macos-x86_64-none
P=$(uv python find cpython-3.13-macos-x86_64-none)
arch -x86_64 "$P" -m venv ~/cb-build-venv-x86
arch -x86_64 ~/cb-build-venv-x86/bin/python -m pip install pyinstaller==6.20.0 pdfplumber==0.11.9 \
  pillow==12.2.0 certifi pyavb==1.4.0 pyobjc-core==12.1 pyobjc-framework-Cocoa==12.1 cryptography==46.0.7
```
`cryptography` staat vast op 46.0.7: de x86_64-wheel van 51.x crasht bij importeren.

### Windows
On a Windows machine with Python 3.13+:
```batch
build-windows.bat
```
Then upload the .exe manually:
```bash
gh release upload v1.3.4 "dist/ContinuityBridge-1.3.4.exe" --clobber
```

## Release Workflow

1. Update version in `ale_merger_gui.py` and `continuity_bridge.spec`
2. Commit & tag: `git tag vX.Y.Z && git push --tags`
3. Build Silicon on Silicon Mac: `./build-silicon.sh`
4. Build Intel on Intel Mac: `./build-intel.sh`
5. Build Windows on Windows machine & upload manually
6. Assets appear on GitHub release page with versioned filenames

All downloads automatically have version numbers:
- `ContinuityBridge-Silicon-1.3.4.dmg`
- `ContinuityBridge-Intel-1.3.4.dmg`
- `ContinuityBridge-1.3.4.exe`
