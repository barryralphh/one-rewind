import asyncio, subprocess, edge_tts
VOICE = {'jay': ('en-US-AndrewNeural', '+22Hz'), 'nia': ('en-US-AnaNeural', '+0Hz')}
def seconds(path):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path]))
async def main():
    inputs, parts = [], []
    for n, line in enumerate(open('lines.txt').read().split('\n')):
        if not line:
            continue
        start, end, who, text = line.split('|')
        name, pitch = VOICE[who]
        raw = f'l{n}.mp3'
        await edge_tts.Communicate(text, name, pitch=pitch).save(raw)
        room = float(end) - float(start)
        # trim the silence the voice service pads onto each line, then fit the slot
        trimmed = f't{n}.wav'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse', trimmed], check=True)
        length = seconds(trimmed)
        speed = max(1.0, min(1.35, length / room))
        print(f'{start:>6} {who} {length:.2f}s of {room:.2f}s speed {speed:.2f}', flush=True)
        inputs += ['-i', trimmed]
        ms = int(float(start) * 1000)
        i = len(parts)
        parts.append(f'[{i}:a]atempo={speed},aresample=48000,adelay={ms}:all=1[a{i}]')
    mix = ';'.join(parts) + ';' + ''.join(f'[a{i}]' for i in range(len(parts)))
    mix += f'amix=inputs={len(parts)}:normalize=0,apad,atrim=0:135[out]'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *inputs, '-filter_complex', mix, '-map', '[out]', '-b:a', '160k', 'voice.mp3'], check=True)
asyncio.run(main())
