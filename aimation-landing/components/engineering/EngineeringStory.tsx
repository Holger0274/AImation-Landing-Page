import { frames } from './frames';
import { storyMarkup } from './markup';
import StoryControls from './StoryControls';
import './engineering-story.css';

export default function EngineeringStory({ en }: { en: boolean }) {
  // Static SVG and localized text, never user-provided HTML. Keep the renderer
  // on the server so opening a lead form cannot reset the current chapter.
  return <>
    <link rel="preload" as="image" href={frames[0]} fetchPriority="high" />
    <div key={en ? 'en' : 'de'} dangerouslySetInnerHTML={{ __html: storyMarkup(en) }} />
    <StoryControls en={en} />
  </>;
}
