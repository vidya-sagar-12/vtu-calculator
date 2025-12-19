import { useEffect } from "react";

export default function Cursor() {
  useEffect(() => {
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorRing = document.querySelector(".cursor-ring");

    const moveCursor = (e) => {
      const { clientX, clientY } = e;

      cursorDot.style.left = `${clientX}px`;
      cursorDot.style.top = `${clientY}px`;

      cursorRing.animate(
        {
          left: `${clientX}px`,
          top: `${clientY}px`
        },
        {
          duration: 120,
          fill: "forwards"
        }
      );
    };

    const addHover = () => cursorRing.classList.add("cursor-hover");
    const removeHover = () => cursorRing.classList.remove("cursor-hover");

    window.addEventListener("mousemove", moveCursor);

    document.querySelectorAll(
      "a, button, input, select, textarea, label"
    ).forEach(el => {
      el.addEventListener("mouseenter", addHover);
      el.addEventListener("mouseleave", removeHover);
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <>
      <div className="cursor-dot"></div>
      <div className="cursor-ring"></div>
    </>
  );
}
