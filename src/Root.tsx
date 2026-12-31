// Registers the video chosen by the VIDEO env var (render.command asks). Story = src/videos/<VIDEO>/.
import {Composition} from 'remotion';
import {Video, TOTAL} from './engine/render/Video';
export const Root = () => (<>
  <Composition id="Video" component={Video} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
  <Composition id="H1080" component={Video} durationInFrames={TOTAL} fps={30} width={1920} height={1080} />
  <Composition id="H720" component={Video} durationInFrames={TOTAL} fps={30} width={1280} height={720} />
  <Composition id="H360" component={Video} durationInFrames={TOTAL} fps={30} width={640} height={360} />
  <Composition id="Preview" component={Video} durationInFrames={TOTAL} fps={30} width={540} height={960} />
</>);
