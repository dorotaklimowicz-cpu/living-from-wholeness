"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Music.module.css";

type Track = { title: string; url: string };

export default function Music() {
  const audio = useRef<HTMLAudioElement>(null);
  const picker = useRef<HTMLInputElement>(null);
  const local = useRef<Track[]>([]);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [error, setError] = useState("");
  const [level, setLevel] = useState(12);

  useEffect(() => {
    const music = audio.current!;
    music.volume = .12;
    function onPlay(event: Event) {
      if (!(event.target instanceof HTMLMediaElement)) return;
      if (event.target !== music) music.pause();
      else document.querySelectorAll<HTMLMediaElement>("audio, video").forEach(el => {
        if (el !== music && !el.paused) el.pause();
      });
    }
    document.addEventListener("play", onPlay, true);
    return () => {
      document.removeEventListener("play", onPlay, true);
      music.pause();
      local.current.forEach(t => URL.revokeObjectURL(t.url));
    };
  }, []);

  function play(i: number, list = tracks) {
    const el = audio.current;
    if (!el || !list[i]) return;
    setError("");
    setIndex(i);
    if (el.src !== list[i].url) el.src = list[i].url;
    el.play().catch(e => {
      if (e.name !== "AbortError") {
        setError("Please try another track or choose an MP3 file.");
        setExpanded(true);
      }
    });
  }

  return <aside aria-label="Music" className={styles.dock} onKeyDown={e => {
    if (e.key === "Escape") setExpanded(false);
  }}>
    <audio ref={audio} onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
      onEnded={() => play((index + 1) % tracks.length)} loop={tracks.length === 1} />
    <input hidden type="file" multiple accept="audio/*,.mp3,.m4a,.wav,.aac" ref={picker}
      onChange={e => {
        const files = Array.from(e.currentTarget.files ?? []);
        if (!files.length) return;
        e.currentTarget.value = "";
        audio.current?.pause();
        local.current.forEach(t => URL.revokeObjectURL(t.url));
        const list = files.map(f => ({title:f.name.replace(/\.[^.]+$/, ""),url:URL.createObjectURL(f)}));
        local.current = list;
        setTracks(list);
        setIndex(0);
        setError("");
        setExpanded(true);
      }} />
    <div id="music-options" hidden={!expanded} className={styles.panel}>
      <p>Music for this visit</p>
      {tracks.length ? <>
        <select aria-label="Choose a track" value={index} onChange={e => play(Number(e.target.value))}>
          {tracks.map((t,i) => <option key={t.url} value={i}>{t.title}</option>)}
        </select>
        <label>Volume · {level}%
          <input type="range" min="0" max="100" value={level} onChange={e => {
            const value = Number(e.target.value);
            setLevel(value);
            if (audio.current) audio.current.volume = value / 100;
          }} />
        </label>
      </> : <span>Choose one or more songs from your device. They stay on your device as you explore the site.</span>}
      {error && <span role="alert">{error}</span>}
      <button onClick={() => picker.current?.click()}>{tracks.length ? "Change music" : "Choose music"}</button>
    </div>
    <div className={styles.bar}>
      {tracks.length > 0 && <button onClick={() => playing ? audio.current?.pause() : play(index)}>
        {playing ? "Ⅱ Pause music" : "♪ Play music"}
      </button>}
      <button aria-controls="music-options" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        {expanded ? "Close" : tracks.length ? "Tracks & volume" : "♪ Enter with music"}
      </button>
    </div>
  </aside>;
}
