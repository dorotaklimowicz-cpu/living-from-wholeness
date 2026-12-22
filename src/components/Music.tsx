"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Music.module.css";

type Track = { title: string; url: string };

export default function Music({ tracks }: { tracks: Track[] }) {
  const [remote, setRemote] = useState(false);
  const [separate, setSeparate] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (new URLSearchParams(location.search).get("listen") !== "private") return;
    setSeparate(true);
    const host = window.opener;
    if (!host) return;
    function receive(event: MessageEvent) {
      if (event.source !== host || event.origin !== "null" || event.data?.type !== "lfw-state") return;
      setRemote(true);
      setPaused(Boolean(event.data.paused));
    }
    function quiet() { host.postMessage("lfw-pause", "*"); }
    window.addEventListener("message", receive);
    document.addEventListener("play", quiet, true);
    host.postMessage("lfw-ready", "*");
    return () => {
      window.removeEventListener("message", receive);
      document.removeEventListener("play", quiet, true);
    };
  }, []);
  if (remote) return <aside className={styles.dock} aria-label="Music">
    <div className={styles.bar}>
      <button onClick={() => window.opener?.postMessage("lfw-toggle", "*")}>{paused ? "♪ Play music" : "Ⅱ Pause music"}</button>
      <button onClick={() => window.opener?.postMessage("lfw-focus", "*")}>Tracks &amp; volume</button>
    </div>
  </aside>;
  if (separate) return <aside className={styles.dock}><div className={styles.bar}><span style={{padding: "0.65rem 1rem"}}>♪ Music controls in the listening tab</span></div></aside>;
  return tracks.length ? <Playlist tracks={tracks} /> : null;
}

function Playlist({ tracks }: { tracks: Track[] }) {
  const audio = useRef<HTMLAudioElement>(null);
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
    };
  }, []);

  function play(i: number) {
    const el = audio.current;
    if (!el || !tracks[i]) return;
    setError("");
    setIndex(i);
    if (el.getAttribute("src") !== tracks[i].url || el.error) el.src = tracks[i].url;
    el.play().catch(e => {
      if (e.name !== "AbortError") {
        setPlaying(false);
        setError("This track couldn’t start. Press Play again or try another track.");
        setExpanded(true);
      }
    });
  }

  return <aside aria-label="Music" className={styles.dock} onKeyDown={e => {
    if (e.key === "Escape") setExpanded(false);
  }}>
    <audio ref={audio} preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
      onEnded={() => play((index + 1) % tracks.length)} loop={tracks.length === 1} />
    <div id="music-options" hidden={!expanded} className={styles.panel}>
      <p>Music for this visit</p>
      <span>Matthew Liam Nicholson · {tracks.length} tracks</span>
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
      <button onClick={() => play((index + 1) % tracks.length)}>Next track</button>
      {error && <span role="alert">{error}</span>}
    </div>
    <div className={styles.bar}>
      <button onClick={() => playing ? audio.current?.pause() : play(index)}>
        {playing ? "Ⅱ Pause music" : "♪ Play music"}
      </button>
      <button aria-controls="music-options" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        {expanded ? "Close" : "Tracks & volume"}
      </button>
    </div>
  </aside>;
}
