import random, select

name = input("Who is the card for? ")
colours = ["\033[31m", "\033[33m", "\033[36m", "\033[35m"]

try:
    while True:
        print("\033[2J\033[H", end="")
        for line in range(3):
            snow = ""
            for x in range(27):
                snow += random.choice("     .*")
            print("\033[37m" + snow)
        print("\033[33m" + "*".center(27))
        for width in range(3, 22, 2):
            row = ""
            for x in range(width):
                if random.random() < 0.25:
                    row += random.choice(colours) + "@"
                else:
                    row += "\033[32m^"
            print(" " * ((27 - width) // 2) + row)
        print("\033[33m" + "||".center(27))
        print(random.choice(colours) + f"Merry Christmas, {name}!".center(27))
        select.select([], [], [], 0.6)
except KeyboardInterrupt:
    print("\033[0m")
