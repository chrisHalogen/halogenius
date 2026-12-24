import json
from subprocess import check_output

def run(*command):
    return check_output(command, text=True)

battery = json.loads(run("termux-battery-status"))
level = battery["percentage"]
plugged = battery["plugged"] != "UNPLUGGED"

if plugged:
    message = f"{level} percent, and plugged in."
elif level <= 20:
    message = f"Only {level} percent. Charge me!"
    run("termux-notification",
        "--title", "Low battery",
        "--content", message)
else:
    message = f"{level} percent. All good."

print(message)
run("termux-toast", message)
run("termux-tts-speak", message)
