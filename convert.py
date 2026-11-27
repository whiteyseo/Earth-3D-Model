import csv

heights = [[0 for j in range(181)] for i in range(91)]

with open("etopo180_d478_1406_4e5a.csv", "r") as f:
    reader = csv.reader(f)

    next(reader)
    next(reader)

    for row in reader:
        lat = float(row[0])
        lon = float(row[1])
        h = int(row[2])

        i = int((lat + 90) / 2)
        j = int((lon + 180) / 2)

        heights[i][j] = h

with open("height.js", "w") as f:
    f.write("var heights = ")
    f.write(str(heights))
    f.write(";")

print("height.js created")