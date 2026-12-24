import os, random, time

green = "\033[32m"
lights = ["\033[31m", "\033[33m", "\033[34m", "\033[35m"]
size = 12

def draw():
    os.system("clear")
    print(" " * size + "\033[33m*")
    for row in range(size):
        leaves = ""
        for spot in range(2 * row + 1):
            if random.random() < 0.3:
                leaves += random.choice(lights) + "o"
            else:
                leaves += green + "*"
        print(" " * (size - row) + leaves)
    print(" " * (size - 1) + "\033[33m| |")

try:
    while True:
        draw()
        time.sleep(0.5)
except KeyboardInterrupt:
    print("\n\033[0mMerry Christmas!")
