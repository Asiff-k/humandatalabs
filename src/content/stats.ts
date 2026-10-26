export type Stat = { value: string; label: string; placeholder: boolean };

export const stats: Stat[] = [
  { value: "[X]+", label: "Hours captured", placeholder: true },
  { value: "[X]", label: "Countries", placeholder: true },
  { value: "[X]+", label: "Contributors", placeholder: true },
  { value: "[X]%", label: "QA pass rate", placeholder: true },
];

export const specSheet = {
  placeholder: true,
  rows: [
    ["Capture method", "Head-mounted smartphone"],
    ["Perspective", "First-person (egocentric)"],
    ["Resolution", "1920 x 1080"],
    ["Frame rate", "30 fps constant"],
    ["Codec", "H.264 MP4"],
    ["Orientation", "Landscape"],
    ["Audio", "On or removed, per project"],
    ["Hands visible", "Required"],
    ["Clip details", "Task, environment, device, duration"],
    ["Review", "Human QA approved"],
  ] as [string, string][],
};
