"use client";

/**
 * True transparent photorealistic frosted winter pine & glass snowflake ornaments
 * draped naturally from the top corners of the Hero with zero dark box artifacts.
 */
export default function ChristmasDecorations() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-20 overflow-hidden select-none"
    >
      {/* Top-Left True Transparent Frosted Pine & Glass Baubles */}
      <div className="absolute -top-2 -left-2 w-24 sm:w-44 md:w-56 opacity-75 sm:opacity-90">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/realistic-corner-ornaments.png"
          alt=""
          className="block w-full h-auto"
        />
      </div>

      {/* Top-Right Mirrored True Transparent Frosted Pine & Glass Baubles */}
      <div className="absolute -top-2 -right-2 w-24 sm:w-44 md:w-56 opacity-75 sm:opacity-90 -scale-x-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/realistic-corner-ornaments.png"
          alt=""
          className="block w-full h-auto"
        />
      </div>
    </div>
  );
}
