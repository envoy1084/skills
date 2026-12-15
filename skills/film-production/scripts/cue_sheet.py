"""Convert integer picture cues to rational time, nearest sample and musical beats."""
import argparse
import csv
import sys
from fractions import Fraction


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("csv")
    parser.add_argument("--fps", type=Fraction, required=True)
    parser.add_argument("--bpm", type=Fraction, required=True)
    parser.add_argument("--rate", type=int, default=48000)
    parser.add_argument("--first", type=int, default=1)
    args = parser.parse_args()
    if min(args.fps, args.bpm, args.rate) <= 0:
        parser.error("fps, bpm and rate must be positive")
    out = csv.writer(sys.stdout)
    with open(args.csv, encoding="utf-8-sig", newline="") as source:
        rows = csv.DictReader(source)
        if not {"frame", "event", "role"} <= set(rows.fieldnames or []):
            parser.error("expected frame,event,role")
        out.writerow(["frame", "event", "role", "seconds", "sample", "beats_elapsed"])
        previous = args.first
        for row in rows:
            frame = int(row["frame"])
            if frame < previous:
                parser.error(f"out of order or before start at frame {frame}")
            previous = frame
            time = (frame - args.first) / args.fps
            out.writerow([frame, row["event"], row["role"], f"{float(time):.6f}",
                          round(time * args.rate), f"{float(time * args.bpm / 60):.6f}"])


if __name__ == "__main__":
    main()
