import { onMounted, onUnmounted } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function useMotion() {
  const media = gsap.matchMedia();
  onMounted(() =>
    media.add("(prefers-reduced-motion: no-preference)", () => {
      ScrollTrigger.create({
        trigger: ".timeline",
        start: "top 95%",
        once: true,
        onEnter: () =>
          document.querySelector(".timeline")?.classList.add("revealed"),
      });
      gsap.from(".intro", { y: 10, duration: 0.5 });
      document.querySelectorAll(".sections section").forEach((el) =>
        gsap.from(el, {
          y: 14,
          duration: 0.45,
          scrollTrigger: { trigger: el, start: "top 98%" },
        }),
      );
    }),
  );
  onUnmounted(() => media.revert());
}
