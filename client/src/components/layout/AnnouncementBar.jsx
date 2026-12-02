import { storeConfig } from "../../config/store";

export default function AnnouncementBar() {
  return (
    <div className="bg-ink-900 text-white w-full overflow-hidden">
  <div className="mx-auto max-w-7xl px-4 py-2 text-center text-[11px] sm:text-sm truncate">
    {storeConfig.announcement}
  </div>
</div>
  );
}