import Link from "next/link";
import { PopUpMeadowBook } from "@/components/PopUpMeadowBook";

export default function StoryBookPage() {
  return (
    <div className="flex flex-col">
      <div className="bg-[#001f3f] text-white px-4 py-2 text-xs flex flex-wrap justify-between items-center gap-2">
        <span>Nirmaan Picture Book Mode: Scroll slowly to turn each pop-up spread</span>
        <Link href="/games" className="text-[#f5b700] font-bold underline">
          Jump to 25 Labs &amp; Games
        </Link>
      </div>
      <PopUpMeadowBook />
    </div>
  );
}
