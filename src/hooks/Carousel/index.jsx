"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./carousel.module.css";

const IMAGES = [
    "/img/imagem1.jpeg",
    "/img/imagem2.jpeg",
    "/img/imagem3.jpeg",
    
    "/img/imagem5.jpeg",
    "/img/imagem6.jpeg",
    "/img/imagem7.jpeg",
];

export default function Carousel({
    images = IMAGES,
    interval = 6000,
    showBullets = true,
    autoplay = true,
}) {
    const[index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const timer = useRef(null);


    const goTo = (i) => {
        const len = images.length;
        setIndex((i + len) % len);
    };

    const next = () => goTo(index + 1);
    const prev = () => goTo(index - 1);

    useEffect(() => {
        if (!autoplay || paused || images.length <= 1) return;
        if (timer.current) clearInterval(timer.current);
        timer.current = setInterval(() => {
            setIndex((prev) => {
                const len = images.length || 1;
                return (prev + 1) % len;
            });
        }, interval);

        return () => {
            if (timer.current) clearInterval(timer.current);
        };
    }, [autoplay, paused, interval, images.length]);

    // Arraste simples (opcional)
    const startX = useRef(0);
    const dragging = useRef(false);

    const onPointerDown = (e) => {
        dragging.current = true;
        startX.current = e.clientX ?? 0;
    };

    const onPointerUp = (e) => {
        if (!dragging.current) return;
        dragging.current = false;
        const dx = (e.clientX ?? 0) - startX.current;
        if (Math.abs(dx) > 50) (dx < 0 ? next() : prev());
    };

    const onPointerLeave = () => {
        dragging.current = false;
    };

    return (
        <section className={styles.wrap} aria-label="Galeria de imagens">
            <div
                className={styles.viewport}
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
            >
                <div
                    className={styles.track}
                    style={{ transform: `translateX(${-index * 100}%)` }}
                >
                    {images.map((src, i) => (
                        <div className={styles.slide} key={i}>
                            <Image
                                src={src}
                                alt={`Imagem ${i + 1}`}
                                fill
                                sizes="(max-width: 900px) 100vw, 900px"
                                className={styles.img}
                                priority={i === 0}
                            />
                            {/* efeito gradual-blur na entrada de cada slide */}
                            <div className={styles.blurMask} />
                        </div>
                    ))}
                </div>
            </div>

            <button className={`${styles.nav} ${styles.prev}`} onClick={prev} aria-label="Anterior">‹</button>
            <button className={`${styles.nav} ${styles.next}`} onClick={next} aria-label="Próximo">›</button>

            {showBullets && (
                <div className={styles.bullets} role="tablist" aria-label="Selecionar slide">
                    {images.map((_, i) => (
                        <button
                            key={i}
                            className={`${styles.bullet} ${i === index ? styles.active : ""}`}
                            onClick={() => goTo(i)}
                            aria-label={`Ir para o slide ${i + 1}`}
                            aria-selected={i === index}
                            role="tab"
                        />
                    ))}
                </div>
            )}
        </section>
    );
}
