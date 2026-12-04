import type { Metadata, Viewport } from "next";
import Image from "next/image";
import { profiles, type Language } from "../_content/profile";
import styles from "./greeting.module.css";

export const greetingViewport: Viewport = { themeColor: "#f8f6f1", colorScheme: "light" };

export function greetingMetadata(lang: Language): Metadata {
  const languages = { ru: "https://maratg2.ru/", en: "https://maratg2.ru/en" };
  return { title: profiles[lang].name, alternates: { canonical: languages[lang], languages } };
}

export default function Greeting({ lang }: { lang: Language }) {
  const name = profiles[lang].name;
  return (
    <main className={styles.page}>
      <div className={styles.intro}>
        <h1 className={styles.title}>
          <span className={styles.hello}>{lang === "ru" ? "Привет!" : "Hi!"}</span>{" "}
          {lang === "ru" ? "Я" : "I’m"} {name}
        </h1>
        <Image className={styles.portrait} src="/hero/portrait.webp" alt={name}
          width={960} height={960} sizes="(max-width: 640px) 65vw, (max-width: 1120px) 32vw, 360px" preload />
      </div>
    </main>
  );
}
