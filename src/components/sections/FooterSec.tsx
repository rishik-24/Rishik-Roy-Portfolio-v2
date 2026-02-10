import { Doto as DotoFont } from "next/font/google";

const dotoFont = DotoFont({
  weight: ["400", "600"],
});

const FooterSec = () => {
  return (
    <>
      <div className="pb-10">
        <div
          className={`${dotoFont.className} text-blue-400 text-3xl font-bold`}>
          RIK
        </div>
        <div className="text-sm text-gray-400 mt-2">
          That&apos;s all, folks | Designed & built with more headache... © 2026
          Rishik Roy. All rights reserved.
        </div>
      </div>
    </>
  );
};

export default FooterSec;
