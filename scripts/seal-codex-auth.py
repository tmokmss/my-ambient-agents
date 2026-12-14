"""Send only a GitHub-encrypted, rotated session to the isolated writer job."""
import base64
import hashlib
import json
import os
from pathlib import Path

from nacl.public import PublicKey, SealedBox

home = Path(os.environ["CODEX_HOME"])
auth = (home / "auth.json").read_bytes()
if hashlib.sha256(auth).hexdigest() == (home / "before").read_text().strip():
    raise SystemExit(0)

session = json.loads(auth)
tokens = session.get("tokens", {})
if session.get("auth_mode") != "chatgpt" or not all(
    isinstance(tokens.get(k), str) and tokens[k] for k in ("access_token", "refresh_token")
):
    raise ValueError("Invalid ChatGPT session")
encoded = base64.b64encode(auth)
if len(encoded) > 48 * 1024:
    raise ValueError("Session exceeds the GitHub secret size limit")
key = PublicKey(base64.b64decode(os.environ["PUBLIC_KEY"], validate=True))
sealed = SealedBox(key).encrypt(encoded)
with open(os.environ["GITHUB_OUTPUT"], "a") as out:
    print("sealed=" + base64.b64encode(sealed).decode("ascii"), file=out)
