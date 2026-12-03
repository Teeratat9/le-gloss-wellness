'use client';

import { useEffect } from 'react';

export default function RevealWrapper({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));

    // Also watch elements added later (knowledge tab switches, "ดูเพิ่มเติม"),
    // otherwise they keep .reveal's opacity: 0 and the section looks empty.
    const mutations = new MutationObserver(() => {
      document.querySelectorAll('.reveal:not(.visible)').forEach((el) => observer.observe(el));
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, []);

  return <>{children}</>;
}
