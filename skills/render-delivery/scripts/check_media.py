"""Check a constant-rate delivery against its declared picture and audio contract."""
import argparse
import json
import subprocess
from fractions import Fraction


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("movie")
    parser.add_argument("--frames", type=int, required=True)
    parser.add_argument("--fps", type=Fraction, required=True)
    parser.add_argument("--size", required=True, help="WIDTHxHEIGHT")
    parser.add_argument("--rate", type=int, required=True, help="audio sample rate")
    args = parser.parse_args()
    if min(args.frames, args.fps, args.rate) <= 0:
        parser.error("frames, fps and rate must be positive")
    probe = subprocess.check_output([
        "ffprobe", "-v", "error", "-count_frames", "-show_streams",
        "-of", "json", "-i", args.movie,
    ])
    streams = json.loads(probe)["streams"]
    video = next((s for s in streams if s["codec_type"] == "video"), None)
    audio = next((s for s in streams if s["codec_type"] == "audio"), None)
    if not video or not audio:
        parser.error("expected both picture and sound")
    subprocess.run([
        "ffmpeg", "-nostdin", "-v", "error", "-xerror", "-i", args.movie,
        "-map", "0:v:0", "-map", "0:a:0", "-f", "null", "-",
    ], check=True)
    actual = {
        "frames": video.get("nb_read_frames"),
        "fps": video.get("avg_frame_rate"),
        "size": f"{video['width']}x{video['height']}",
        "rate": audio.get("sample_rate"),
    }
    print(json.dumps(actual))
    errors = []
    for key in ("frames", "size", "rate"):
        if actual[key] != str(getattr(args, key)):
            errors.append(f"{key}: expected {getattr(args, key)}, found {actual[key]}")
    if actual["fps"] in (None, "0/0") or Fraction(actual["fps"]) != args.fps:
        errors.append(f"expected average fps {args.fps}, found {actual['fps']}")
    duration = args.frames / args.fps
    for stream in (video, audio):
        for key, target in (("start_time", 0), ("duration", duration)):
            value = stream.get(key)
            if value in (None, "N/A") or abs(Fraction(value) - target) > 1 / (2 * args.fps):
                errors.append(f"{stream['codec_type']} {key}: expected {target}, found {value}")
    if errors:
        parser.error("\n".join(errors))
    print("Decode and contract checks passed. Review content sync separately.")


if __name__ == "__main__":
    main()
