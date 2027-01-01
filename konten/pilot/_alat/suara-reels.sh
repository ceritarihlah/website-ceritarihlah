#!/bin/sh
# Tambah instrumen lembut + efek pergantian slide ke Reels. Semua suara disintesis ffmpeg (bebas hak cipta).
# Pakai (Git Bash): sh konten/pilot/_alat/suara-reels.sh masuk.mp4 keluar.mp4
# Jadwal potongan mengikuti Reels CR-P11: 0,3,7,12,16,21 (total 24 detik).
FF="ffmpeg"; command -v $FF >/dev/null || FF=$(ls "$HOME"/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg*/*/bin/ffmpeg.exe | head -1)
IN="$1"; OUT="$2"
ARGS=""; F=""; MIX=""; n=1
tambah() { # $1=sumber lavfi, $2=mulai (ms), $3=filter tambahan
  ARGS="$ARGS -f lavfi -i $1"
  F="$F[$n:a]${3}adelay=$2|$2[a$n];"; MIX="$MIX[a$n]"; n=$((n+1))
}
# Akor per slide: mulai durasi nada1 nada2 nada3 (D, Bm, G, Em, A, D)
while read s d a b c; do
  N="mod(t\,0.5)"; K="mod(floor(t/0.5)\,4)"
  FQ="(eq($K\,0)*$a+eq($K\,1)*$b+eq($K\,2)*$c+eq($K\,3)*$b)*2"
  petik="0.16*(sin(2*PI*$FQ*$N)+0.25*sin(4*PI*$FQ*$N))*exp(-5*$N)*min(1\,$N/0.008)"
  pad="0.045*(sin(2*PI*$a*t)+sin(2*PI*$b*t)+sin(2*PI*$c*t)+sin(PI*$a*t))*min(1\,t/0.6)*min(1\,($d+0.6-t)/0.6)"
  tambah "aevalsrc=$petik:d=$d:s=44100" $((s*1000)) ""
  tambah "aevalsrc=$pad:d=$d.6:s=44100" $((s*1000)) ""
done <<'AKOR'
0 3 293.66 369.99 440.00
3 4 246.94 293.66 369.99
7 5 196.00 246.94 293.66
12 4 164.81 196.00 246.94
16 5 220.00 277.18 329.63
21 3 293.66 369.99 440.00
AKOR
# Whoosh sebelum potongan, denting tepat di potongan
for c in 3 7 12 16 21; do
  tambah "anoisesrc=color=pink:d=0.6:s=44100:a=0.5" $((c*1000-400)) "bandpass=f=1400:w=1600,afade=t=in:d=0.4:curve=exp,afade=t=out:st=0.4:d=0.2,volume=0.55,"
  tambah "aevalsrc=0.09*(sin(2*PI*1174.66*t)+0.35*sin(2*PI*2349.32*t))*exp(-5*t)*min(1\,t/0.005):d=0.9:s=44100" $((c*1000)) ""
done
F="$F${MIX}amix=inputs=$((n-1)):normalize=0:duration=longest,aecho=0.8:0.7:110|230:0.25|0.15,atrim=0:24,afade=t=out:st=22.5:d=1.5,loudnorm=I=-16:TP=-1.5,aresample=44100[a]"
"$FF" -y -loglevel error -i "$IN" $ARGS -filter_complex "$F" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ac 2 -t 24 -movflags +faststart "$OUT"
