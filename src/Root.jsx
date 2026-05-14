import "./index.css";
import {Composition} from "remotion";
import {
  DURATION_IN_FRAMES,
  FPS,
  HEIGHT,
  RevenueQualitySummaryVideo,
  WIDTH,
} from "./RevenueQualitySummaryVideo";

export const RemotionRoot = () => {
  return (
    <Composition
      id="RevenueQualitySignal"
      component={RevenueQualitySummaryVideo}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
