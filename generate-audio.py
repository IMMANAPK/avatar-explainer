import asyncio
import edge_tts
import json
from mutagen.mp3 import MP3

# Read config
with open("config.json", "r", encoding="utf-8") as f:
    config = json.load(f)

TEXT = config["text"]
VOICE = config["voice"]
OUTPUT_AUDIO = "public/voiceover.mp3"
OUTPUT_TIMESTAMPS = "public/timestamps.json"

async def generate_audio():
    print(f"Generating audio in {config['language']}...")  # emoji remove
    tts = edge_tts.Communicate(TEXT, VOICE)
    await tts.save(OUTPUT_AUDIO)
    print("Audio saved!")

def generate_timestamps():
    audio = MP3(OUTPUT_AUDIO)
    duration = audio.info.length
    print(f"Duration: {duration:.2f}s")

    words = TEXT.replace("\n", " ").split()
    
    weights = []
    for word in words:
        if any(p in word for p in [".", ",", "।", "!", "?"]):
            weights.append(1.5)
        else:
            weights.append(1.0)
    
    total_weight = sum(weights)
    time_per_unit = duration / total_weight

    result = []
    current_time = 0.0
    for i, word in enumerate(words):
        word_duration = weights[i] * time_per_unit
        start = round(current_time, 3)
        end = round(current_time + word_duration, 3)
        result.append({"word": word, "start": start, "end": end})
        current_time = end

    output = {"duration": round(duration, 3), "words": result}

    with open(OUTPUT_TIMESTAMPS, "w", encoding="utf-8") as f:
        json.dump(output, f, ensure_ascii=False, indent=2)

    print(f"Done! {len(result)} words saved!")

asyncio.run(generate_audio())
generate_timestamps()