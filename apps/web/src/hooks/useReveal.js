import { useEffect, useRef } from 'react';

export default function useReveal() {
    const ref = useRef(null);
    useEffect(() => {
        const nodes = ref.current
            ? ref.current.querySelectorAll('.reveal')
            : document.querySelectorAll('.reveal');
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add('in-view');
                        io.unobserve(e.target);
                    }
                });
            },
            { threshold: 0.15 }
        );
        nodes.forEach((n) => io.observe(n));
        return () => io.disconnect();
    }, []);
    return ref;
}
