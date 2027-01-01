const PATHS = {
  text: "M2.6 4 H13.4 M2.6 8 H13.4 M2.6 12 H9",
  link: "M6.6 9.4 L9.4 6.6 M7.4 4.6 L8.6 3.4 A2.9 2.9 0 0 1 12.7 7.4 L11.5 8.6 M8.6 11.4 L7.4 12.6 A2.9 2.9 0 0 1 3.3 8.6 L4.5 7.4",
  image:
    "M3.6 2.8 H12.4 A1.6 1.6 0 0 1 14 4.4 V11.6 A1.6 1.6 0 0 1 12.4 13.2 H3.6 A1.6 1.6 0 0 1 2 11.6 V4.4 A1.6 1.6 0 0 1 3.6 2.8 Z M2.6 11.6 L6.2 8 L9 10.6 L10.8 9 L13.6 11.6",
  code: "M5.6 4.6 L2.4 8 L5.6 11.4 M10.4 4.6 L13.6 8 L10.4 11.4 M9 3.4 L7 12.6",
  file: "M4.4 2.4 H9 L12 5.4 V12.4 A1.2 1.2 0 0 1 10.8 13.6 H4.4 A1.2 1.2 0 0 1 3.2 12.4 V3.6 A1.2 1.2 0 0 1 4.4 2.4 Z M9 2.6 V5.6 H12",
  color: "M8 2.2 C10.6 5.2 12.2 7.6 12.2 9.6 A4.2 4.2 0 0 1 3.8 9.6 C3.8 7.6 5.4 5.2 8 2.2 Z",
  screenshot:
    "M2.4 5.4 V4 A1.6 1.6 0 0 1 4 2.4 H5.4 M10.6 2.4 H12 A1.6 1.6 0 0 1 13.6 4 V5.4 M13.6 10.6 V12 A1.6 1.6 0 0 1 12 13.6 H10.6 M5.4 13.6 H4 A1.6 1.6 0 0 1 2.4 12 V10.6",
  search: "M7 2.4 A4.6 4.6 0 1 0 7.01 2.4 M10.4 10.4 L13.6 13.6",
  tick: "M3.4 8.4 L6.6 11.4 L12.6 5",
};

export default function Icon({ name, size = 15, weight = 1.9 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
