"use client";
import React from "react";
import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";

const BLUR_FADE_DELAY = 0.04;

export function HeroSection() {
  return (
    <section id="hero">
      <div className="mx-auto w-full max-w-2xl space-y-8">
        <div className="gap-6 flex justify-between items-center">
          <div className="flex-col flex flex-1 space-y-1.5">
            <BlurFadeText
              animateByCharacter
              delay={0.02}
              className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none mb-5"
              yOffset={8}
              text={`Hi, I'm ${DATA.name.split(" ")[1]} 👋`}
            />
            <BlurFadeText
              className="md:text-xl text-neutral-600 dark:text-neutral-400"
              delay={BLUR_FADE_DELAY}
              text={DATA.description}
            />
          </div>
          <BlurFade delay={BLUR_FADE_DELAY}>
            <Avatar className="pointer-events-none select-none ring-8 ring-foreground/20 w-44 md:w-56 flex items-center justify-center rounded-full overflow-hidden">
              <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
              <AvatarFallback
                title={DATA.name}
                className="text-8xl font-bold text-center w-full"
              >
                MA
              </AvatarFallback>
            </Avatar>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
