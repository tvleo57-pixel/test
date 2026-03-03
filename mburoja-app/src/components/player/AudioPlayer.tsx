export function AudioPlayer({ audioUrl }: { audioUrl: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-sm font-medium text-slate-700">Audio Player</p>
      <audio controls preload="none" className="mt-3 w-full" src={audioUrl}>
        <track kind="captions" />
      </audio>
    </div>
  );
}
