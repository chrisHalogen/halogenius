import json
import subprocess
import time

box = subprocess.run(["termux-dialog", "counter", "-t", "Minutes?", "-r", "1,60,3"],
    capture_output=True, text=True)
answer = json.loads(box.stdout)

if answer["code"] == -1:
    subprocess.run(["termux-wake-lock"])
    time.sleep(int(answer["text"]) * 60)
    subprocess.run(["termux-vibrate", "-d", "1000"])
    subprocess.run(["termux-notification", "--sound", "-t", "Time is up"])
    subprocess.run(["termux-wake-unlock"])
