"""Starter code for the sample laboratory exercises.

Python 3.9 or later. Nothing to install.
Run: python labs.py
"""
import random


# Exercise 1: find the faulty line ------------------------------------------

def mean_latency(samples):
    """Average response time, in milliseconds."""
    total = 0
    for ms in samples:
        total += ms
    return total / len(samples)


# Exercise 2: does the split change the answer? -----------------------------

def make_lines(count=20000, seed=1):
    """Made-up lines of code, oldest first. About 1 in 10 is faulty.

    `depth` is how deeply the line is nested, `calls` how many functions it
    calls. What makes a line risky changes partway through the history.
    """
    rng = random.Random(seed)
    lines = []
    for day in range(count):
        depth, calls = rng.randint(0, 5), rng.randint(0, 5)
        cause = depth if day < count * 0.7 else calls
        lines.append({"day": day, "depth": depth, "calls": calls,
                      "faulty": rng.random() < 0.04 * cause})
    return lines


def train(lines):
    """Learn how often lines with each depth and each call count are faulty."""
    def rate(name, value):
        same = [line["faulty"] for line in lines if line[name] == value]
        return sum(same) / len(same) if same else 0
    table = {(name, value): rate(name, value)
             for name in ("depth", "calls") for value in range(6)}
    return lambda line: table["depth", line["depth"]] + table["calls", line["calls"]]


def recall_at_20(model, lines):
    """Share of the faulty lines found in the riskiest 20% of lines."""
    ranked = sorted(lines, key=model, reverse=True)
    top = ranked[:len(ranked) // 5]
    return sum(line["faulty"] for line in top) / sum(line["faulty"] for line in lines)


def random_split(lines, seed=1):
    mixed = lines[:]
    random.Random(seed).shuffle(mixed)
    cut = len(mixed) * 8 // 10
    return mixed[:cut], mixed[cut:]


def time_split(lines):
    """Exercise 2: train on the oldest 80% and test on the newest 20%."""
    raise NotImplementedError("Write this function")


# Exercise 3: make a result repeatable --------------------------------------

def noisy_experiment():
    """Prints a different answer each time. Make it repeatable."""
    lines = make_lines(seed=random.randrange(10**6))
    training, test = random_split(lines, seed=random.randrange(10**6))
    return recall_at_20(train(training), test)


if __name__ == "__main__":
    print("Exercise 1:", mean_latency([120, 80, 100]), "ms")
    training, test = random_split(make_lines())
    print("Exercise 2, random split:", round(recall_at_20(train(training), test), 3))
    print("Exercise 3:", round(noisy_experiment(), 3))
