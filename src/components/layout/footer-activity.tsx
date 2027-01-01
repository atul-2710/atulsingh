import { getCurrentBook, getLastPlayed } from "@/lib/data/activity";

function Cover({ src }: { src: string | null }) {
  return src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" className="h-28 w-20 shrink-0 rounded-md object-cover" />
  ) : (
    <div aria-hidden="true" className="h-28 w-20 shrink-0 rounded-md border bg-muted" />
  );
}

export async function FooterActivity() {
  const [song, book] = await Promise.all([getLastPlayed(), getCurrentBook()]);

  return (
    <section aria-label="Listening and reading" className="space-y-4 border-t pt-6">
      <h2 className="text-xs text-muted-foreground">Listening &amp; Reading</h2>

      <div className="grid gap-6 sm:grid-cols-2">
        {song && (
          <a href={song.url} className="flex items-center gap-4 hover:text-brand">
            <Cover src={song.image} />
            <span className="min-w-0">
              <span className="block text-xs text-muted-foreground">Last played on Spotify</span>
              <span className="block font-medium break-words">{song.title}</span>
              <span className="block text-sm text-muted-foreground">{song.artist}</span>
            </span>
          </a>
        )}

        <div className="flex items-center gap-4">
          <Cover src={book?.cover_url ?? null} />
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">Reading</p>
            <p className="font-medium break-words">{book?.title ?? "Nothing right now"}</p>
            {book && <p className="text-sm text-muted-foreground">{book.authors}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
