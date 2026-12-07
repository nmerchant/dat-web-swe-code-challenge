import { createCn } from "cn/config";

/*
  Class-name merger for the shadcn components (clsx + tailwind-merge in one
  package). Our font sizes come from the tokens as named steps (text-300),
  which the merger would otherwise read as a text color and drop when a
  color class is also present ("text-300 text-neutral-050" -> only the
  color). Registering the steps as font sizes keeps both.
*/
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [
        { text: ["050", "100", "200", "300", "400", "500", "600", "700", "800", "900", "1000"] },
      ],
    },
  },
});
