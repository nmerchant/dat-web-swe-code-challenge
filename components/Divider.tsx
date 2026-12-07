/*
  Section divider from the Figma frames: 1px neutral-200, inset 16px on
  phone, 48px from 960, and 62px at 1440 (1316px wide, so it runs past the
  1216px content column). Above 1440 it stays 1316px and centers.
*/
export default function Divider() {
  return (
    <hr className="mx-4 border-neutral-200 tablet:mx-12 desktop:mx-auto desktop:max-w-[1316px]" />
  );
}
