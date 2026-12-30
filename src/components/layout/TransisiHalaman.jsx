import {useLayoutEffect} from "react";
import {useLocation} from "react-router-dom";
import {motion} from "motion/react";
import {useLenis} from "lenis/react";

export default function TransisiHalaman({children}) {
  const {pathname} = useLocation();
  const lenis = useLenis();

  // tiap pindah halaman, kembali ke atas
  useLayoutEffect(() => {
    if (lenis) lenis.scrollTo(0, {immediate: true, force: true});
    else window.scrollTo(0, 0);
  }, [pathname, lenis]);

  return (
    <motion.div
      key={pathname}
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      transition={{duration: 0.45, ease: "easeOut"}}
    >
      {children}
    </motion.div>
  );
}
