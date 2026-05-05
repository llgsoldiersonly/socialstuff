import "./index.css";
import { Composition, Folder } from "remotion";
import { MivCarAccidentAd } from "./miv-car-accident-ugc/Composition";
import {
  FPS,
  HEIGHT,
  TOTAL_DURATION_SECONDS,
  WIDTH,
} from "./miv-car-accident-ugc/tokens";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="MyInjuryValue">
        <Composition
          id="MivCarAccidentUgc"
          component={MivCarAccidentAd}
          durationInFrames={Math.round(TOTAL_DURATION_SECONDS * FPS)}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
      </Folder>
    </>
  );
};
