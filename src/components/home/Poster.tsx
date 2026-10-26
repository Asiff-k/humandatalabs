import { videos, videoPath } from "@/content/videos";
import { useImageExists, VideoPlaceholder } from "@/components/site/VideoMedia";
import { PlaceholderPill } from "@/components/site/Placeholder";

export function Poster({ slug, className = "" }: { slug: string; className?: string }) {
  const item = videos.find(video => video.slug === slug);
  const path = videoPath(slug).poster;
  const exists = useImageExists(path);
  return <div className={`editorial-poster ${className}`}>
    {exists ? <><img src={path} alt={item?.task ?? "Workplace task"} loading="lazy" /><PlaceholderPill show={item?.placeholder ?? true} onDark className="absolute bottom-3 right-3" /></> : <VideoPlaceholder label={item?.task ?? "Workplace task"} />}
  </div>;
}