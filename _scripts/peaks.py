import array
import json
import subprocess
import sys

BARS = 100
SAMPLE_RATE = 8000

for path in sys.argv[1:]:
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(SAMPLE_RATE), "-f", "s16le", "-"],
        check=True,
        capture_output=True,
    ).stdout
    samples = array.array("h")
    samples.frombytes(raw)
    size = len(samples) // BARS
    levels = []
    for i in range(BARS):
        chunk = samples[i * size:(i + 1) * size]
        levels.append((sum(s * s for s in chunk) / len(chunk)) ** 0.5)
    top = max(levels)
    peaks = [round((level / top) ** 0.6, 3) for level in levels]
    with open(path + ".json", "w") as out:
        json.dump(peaks, out)
