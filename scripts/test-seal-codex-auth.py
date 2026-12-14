"""Run with Python 3 + PyNaCl. Only synthetic credentials and ephemeral keys."""
import base64
import hashlib
import json
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory

from nacl.public import PrivateKey, SealedBox


def test_rotation():
    with TemporaryDirectory() as tmp:
        home = Path(tmp)
        auth = home / "auth.json"
        output = home / "output"
        key = PrivateKey.generate()
        env = {
            "CODEX_HOME": tmp,
            "GITHUB_OUTPUT": str(output),
            "PUBLIC_KEY": base64.b64encode(bytes(key.public_key)).decode(),
        }
        script = Path(__file__).with_name("seal-codex-auth.py")

        def seal():
            return subprocess.run(
                [sys.executable, "-I", script], env=env, capture_output=True
            )

        auth.write_bytes(b"{}")
        (home / "before").write_text(hashlib.sha256(auth.read_bytes()).hexdigest())
        assert seal().returncode == 0 and not output.exists()
        auth.write_bytes(b'{"auth_mode":"chatgpt","tokens":{}}')
        assert seal().returncode != 0 and not output.exists()

        tokens = {"access_token": "fake-access-token", "refresh_token": "fake-refresh-token"}
        auth.write_text(json.dumps({"auth_mode": "chatgpt", "tokens": tokens}))
        result = seal()
        assert result.returncode == 0 and not result.stdout and not result.stderr
        name, ciphertext = output.read_text().strip().split("=", 1)
        assert name == "sealed"
        encoded = SealedBox(key).decrypt(base64.b64decode(ciphertext, validate=True))
        assert base64.b64decode(encoded, validate=True) == auth.read_bytes()


if __name__ == "__main__":
    test_rotation()
