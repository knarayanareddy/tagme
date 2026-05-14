import { useEffect, useRef } from 'react';
import { useCanvasStore } from '../store/canvasStore';

interface ToneNode {
  oscillator: OscillatorNode;
  gainNode: GainNode;
  pannerNode: StereoPannerNode;
  zoneId: string;
  active: boolean;
}

// Generate ambient tones using Web Audio API
export function useAudioZones() {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const tonesRef = useRef<Map<string, ToneNode>>(new Map());
  const { audioEnabled, mouseWorldX, mouseWorldY } = useCanvasStore();

  useEffect(() => {
    if (!audioEnabled) {
      // Fade out all tones
      tonesRef.current.forEach((tone) => {
        tone.gainNode.gain.setTargetAtTime(0, audioCtxRef.current!.currentTime, 0.5);
        tone.active = false;
      });
      return;
    }

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContext();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    // Audio zone definitions (synthetic - using oscillators as ambient drones)
    const audioZones = [
      { id: 'zone-1', worldX: 4800, worldY: 4600, radius: 600, frequency: 55, pan: -0.3 },
      { id: 'zone-2', worldX: 6200, worldY: 3800, radius: 600, frequency: 65, pan: 0.4 },
      { id: 'zone-3', worldX: 3600, worldY: 6200, radius: 600, frequency: 45, pan: -0.5 },
      { id: 'zone-4', worldX: 6800, worldY: 6600, radius: 600, frequency: 80, pan: 0.6 },
    ];

    audioZones.forEach((zone) => {
      const dist = Math.hypot(mouseWorldX - zone.worldX, mouseWorldY - zone.worldY);
      const inZone = dist < zone.radius;
      const volume = inZone ? Math.max(0, (1 - dist / zone.radius) * 0.03) : 0;

      if (!tonesRef.current.has(zone.id)) {
        // Create nodes
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        const pannerNode = ctx.createStereoPanner();

        oscillator.type = 'sine';
        oscillator.frequency.value = zone.frequency;
        gainNode.gain.value = 0;
        pannerNode.pan.value = zone.pan;

        // Add subtle modulation
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.value = 0.08;
        lfoGain.gain.value = 2;
        lfo.connect(lfoGain);
        lfoGain.connect(oscillator.frequency);
        lfo.start();

        oscillator.connect(gainNode);
        gainNode.connect(pannerNode);
        pannerNode.connect(ctx.destination);
        oscillator.start();

        tonesRef.current.set(zone.id, {
          oscillator,
          gainNode,
          pannerNode,
          zoneId: zone.id,
          active: inZone,
        });
      }

      const tone = tonesRef.current.get(zone.id)!;
      tone.gainNode.gain.setTargetAtTime(volume, ctx.currentTime, 1.5);
      tone.active = inZone;
    });
  }, [audioEnabled, mouseWorldX, mouseWorldY]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      tonesRef.current.forEach((tone) => {
        try {
          tone.oscillator.stop();
          tone.gainNode.disconnect();
        } catch {}
      });
      audioCtxRef.current?.close();
    };
  }, []);
}
