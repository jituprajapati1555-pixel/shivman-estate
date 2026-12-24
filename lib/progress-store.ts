type Listener = () => void;

let progress = 0;
const listeners = new Set<Listener>();

// Smoothed value updated by the camera rig inside the canvas, read by
// scene components to time events (gate opening, lights, sky transition).
export const smoothed = { value: 0 };

export const progressStore = {
  get: () => progress,
  set(v: number) {
    progress = v;
    listeners.forEach((l) => l());
  },
  subscribe(l: Listener) {
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  },
};
