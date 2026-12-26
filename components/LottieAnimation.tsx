"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";

type Props = {
  src: string;
  className?: string;
  loop?: boolean;
  autoplay?: boolean;
  speed?: number;
};

export default function LottieAnimation({
  src,
  className = "",
  loop = true,
  autoplay = true,
  speed = 1,
}: Props) {
  return (
    <DotLottieReact
      src={src}
      loop={loop}
      autoplay={autoplay}
      speed={speed}
      className={className}
      style={{ width: "100%", height: "100%" }}
    />
  );
}
