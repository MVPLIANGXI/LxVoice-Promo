param([switch]$FromScratch)
$ErrorActionPreference='Stop'
Set-Location -LiteralPath $PSScriptRoot
$env:WIDTH='3840'
function Assert-VideoStep([string]$Step) {
    if ($LASTEXITCODE -ne 0) { throw "$Step failed ($LASTEXITCODE)" }
}
if ($FromScratch) {
    ffmpeg -y -loglevel error -i orbit.wav -map 0:a -ac 1 -ar 24000 -f f32le mono.raw
    Assert-VideoStep "Decode"
    python beats.py
    Assert-VideoStep "Beat analysis"
    python sound.py
    Assert-VideoStep "Mix"
    python render.py 0 2048 act1
    Assert-VideoStep "Act 1"
    python render.py 2048 3987 act2
    Assert-VideoStep "Act 2"
    python render.py 3987 5412 act3
    Assert-VideoStep "Act 3"
}
$master='../LXV-Resonance-4K60.mp4'
$copy='../LXV-Resonance-1080p60.mp4'
ffmpeg -v error -y -f concat -safe 0 -i acts.txt -i mix.wav -map 0:v -map 1:a -c:v copy -af "volume=1.4dB" -c:a aac -b:a 320k -movflags +faststart -metadata title="LXV / Resonance" $master
Assert-VideoStep "UHD"
ffmpeg -loglevel error -xerror -y -hwaccel cuda -i $master -vf "scale=1920:1080:flags=lanczos,format=yuv420p" -c:v h264_nvenc -preset p6 -tune hq -rc vbr -cq 21 -b:v 6M -maxrate 14M -bufsize 20M -g 120 -c:a copy -movflags +faststart $copy
Assert-VideoStep "HD"
foreach($movie in @($master,$copy)){
    ffprobe -v error -show_entries stream=width,height,nb_frames,avg_frame_rate,duration,start_time,codec_name,sample_rate,channels -of compact $movie
    Assert-VideoStep "Timing"
}
ffmpeg -v error -xerror -y -i $copy -vf "select='eq(n,521)+eq(n,655)+eq(n,1030)+eq(n,1127)+eq(n,1290)+eq(n,1837)+eq(n,1987)+eq(n,2220)+eq(n,2795)+eq(n,3020)+eq(n,3357)+eq(n,3705)+eq(n,4430)+eq(n,4720)+eq(n,5350)',scale=640:360,tile=3x5:padding=6:margin=6:color=0x090e17" -frames:v 1 -q:v 2 ../Frames.jpg
Assert-VideoStep "Contact sheet"

