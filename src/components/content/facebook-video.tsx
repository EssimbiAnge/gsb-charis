/** Props for {@link FacebookVideo}. */
export interface FacebookVideoProps {
  /** Public Facebook video or reel URL, e.g. "https://www.facebook.com/reel/1343254677927563/". */
  url: string;
  /** Accessible title describing the video. */
  title: string;
  orientation?: "vertical" | "horizontal";
}

/**
 * Embeds a public Facebook video or reel inside article MDX bodies.
 * Reels render in a portrait frame, regular videos in 16:9. The iframe is
 * lazy-loaded, so nothing is fetched until it nears the viewport.
 *
 * @example
 * <FacebookVideo url="https://www.facebook.com/reel/1343254677927563/" title="Cultural Day highlights" />
 */
export function FacebookVideo({
  url,
  title,
  orientation = "horizontal",
}: FacebookVideoProps) {
  const isReel = orientation === "vertical";
  //   const isReel = url.includes("/reel/");
  const src = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
    url
  )}&show_text=true&width=560`;

  return (
    <div
      className={`relative my-6 overflow-hidden rounded-lg bg-muted 
          ${isReel ? "mx-auto aspect-9/16 max-w-sm" : "aspect-video"}
        `}
    >
      <iframe
        src={src}
        title={title}
        loading="lazy"
        allowFullScreen
        allow="clipboard-write; encrypted-media; picture-in-picture; web-share"
        className="absolute inset-0 h-full w-full border-0"
      />
    </div>
  );
}
