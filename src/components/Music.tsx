"use client";

import { useEffect, useRef, useState } from "react";
import { readAlbum } from "./readAlbum";
import styles from "./Music.module.css";

type Track = { byMatt: boolean; title: string; url: string };

export default function Music() {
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
  return <LocalMusic />;
}

function LocalMusic() {
  const audio = useRef<HTMLAudioElement>(null);
  const picker = useRef<HTMLInputElement>(null);
  const local = useRef<Track[]>([]);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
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
    <input hidden type="file" multiple accept=".zip,application/zip,audio/*,.mp3,.m4a,.wav,.aac" ref={picker}
      onChange={async e => {
        let files = Array.from(e.currentTarget.files ?? []);
        if (!files.length) return;
        e.currentTarget.value = "";
        setBusy(true);
        setError("");
        try {
          const groups = await Promise.all(files.map(f => /\.zip$/i.test(f.name) ? readAlbum(f) : [f]));
          files = groups.flat();
        } catch {
          setError("Please double-click the ZIP in Finder, then choose the MP3 files inside.");
          return;
        } finally {
          setBusy(false);
        }
        if (!audio.current) return;
        audio.current.pause();
        local.current.forEach(t => URL.revokeObjectURL(t.url));
        const list = files.map(f => ({byMatt:/^Matthew Liam Nicholson - /i.test(f.name),title:f.name.replace(/^Matthew Liam Nicholson - /i, "").replace(/\.[^.]+$/, "").trim(),url:URL.createObjectURL(f)}));
        local.current = list;
        setTracks(list);
        setIndex(0);
        setError("");
        setExpanded(true);
      }} />
    <div id="music-options" hidden={!expanded} className={styles.panel}>
      <p>Music for this visit</p>
      {tracks.length > 0 && tracks.every(t => t.byMatt) && <span>Matthew Liam Nicholson · {tracks.length} {tracks.length === 1 ? "track" : "tracks"}</span>}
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
      </> : <span>Choose Matt’s Soundtrackish ZIP or individual songs, then press Play music. Files stay on your device.</span>}
      {error && <span role="alert">{error}</span>}
      <button disabled={busy} onClick={() => picker.current?.click()}>{busy ? "Opening music…" : tracks.length ? "Change music" : "Choose music"}</button>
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
