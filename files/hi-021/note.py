import json
import subprocess
import time

box = subprocess.run(["termux-dialog", "text", "-t", "Quick note"],
    capture_output=True, text=True)
note = json.loads(box.stdout)["text"]

if note:
    with open("notes.txt", "a") as file:
        file.write(time.strftime("%d %b %H:%M  ") + note + "\n")
    subprocess.run(["termux-toast", "Saved"])
