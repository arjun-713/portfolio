"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { ShaderBackground } from "@/components/ui/adisyon-shader";

type Expression = "smile" | "blush" | "heart" | "sad" | "flat" | "sweating";

const messages: Record<Expression, string[]> = {
  smile: [
    "Hey! Are you here to see Arjun?",
    "Welcome. I'm Arjun's tiny pixel supervisor.",
    "Arjun built the portfolio. I provide emotional support.",
    "Feel free to look around. I guard the pixels.",
    "Projects, AI, questionable amounts of coding... it's all in here.",
  ],
  blush: ["Oh. You noticed me already.", "That was fast. Hi.", "Hehe. I was hoping you'd hover.", "Careful, you're making my pixels blush.", "Okay... maybe you're nicer than the average visitor."],
  heart: ["Okay, you're officially my favourite visitor.", "You came back again?! I like you.", "Forget the portfolio, we're friends now.", "Arjun gets the projects. I get the fans.", "I'll put in a good word for you with Arjun."],
  sad: ["You could at least say hi.", "I'll just... stand here then.", "Arjun said visitors would be friendly.", "Maybe my hover area is too small...", "I even tidied my pixels for this."],
  flat: ["Right. Very busy. I understand.", "Cool. I'll just be part of the UI then.", "No no, don't mind me.", "Excellent interaction. Ten out of ten.", "I'll tell Arjun you were very... focused."],
  sweating: ["Wait... are you here to evaluate Arjun?", "Oh no. You opened the résumé.", "Okay Arjun, act employable. Someone's looking.", "You're checking the projects pretty carefully...", "I hope this isn't the part where you reject us."],
};

const expressionImages: Record<Expression, string> = {
  smile: "/illustrations/smile_blob.png",
  blush: "/illustrations/blush_blob.png",
  heart: "/illustrations/heart%20eyes_blob.png",
  sad: "/illustrations/sad_blob.png",
  flat: "/illustrations/flat%20smile_blob.png",
  sweating: "/illustrations/sweating_blob.png",
};

const ignoredMessages = ["I'll just keep Arjun's portfolio company then...", "You could at least say hi.", "Right. Very busy. I understand."];
const returnMessages = ["Oh NOW you notice me?", "I knew you'd come back.", "Okay, we're cool again."];

function pick(list: string[], previous: string) {
  const options = list.filter((item) => item !== previous);
  return options[Math.floor(Math.random() * options.length)] ?? list[0];
}

function HeroRobot() {
  const [expression, setExpression] = useState<Expression>("smile");
  const [message, setMessage] = useState(messages.smile[0]);
  const [isHovered, setIsHovered] = useState(false);
  const [floating, setFloating] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [hoverCount, setHoverCount] = useState(0);
  const [projectsViewed, setProjectsViewed] = useState(0);
  const [resumeViewed, setResumeViewed] = useState(false);
  const [contactViewed, setContactViewed] = useState(false);
  const messageRef = useRef(message);
  const stageRef = useRef(0);
  const interactionRef = useRef(false);

  const speak = (nextExpression: Expression, options = messages[nextExpression]) => {
    const nextMessage = pick(options, messageRef.current);
    messageRef.current = nextMessage;
    setExpression(nextExpression);
    setMessage(nextMessage);
  };

  useEffect(() => {
    setMounted(true);
    const onScroll = () => {
      const shouldFloat = window.scrollY > Math.max(180, window.innerHeight * .32);
      setFloating(shouldFloat);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const timers = [
      window.setTimeout(() => { if (!interactionRef.current) { stageRef.current = 1; speak("smile", [ignoredMessages[0]]); } }, 8000),
      window.setTimeout(() => { if (!interactionRef.current) { stageRef.current = 2; speak("sad"); } }, 15000),
      window.setTimeout(() => { if (!interactionRef.current) { stageRef.current = 3; speak("flat"); } }, 23000),
    ];
    return () => timers.forEach(window.clearTimeout);
  }, []);

  useEffect(() => {
    const onDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const link = target.closest("a");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      if (href.includes("Resume") || href.includes("resume")) {
        setResumeViewed(true);
        interactionRef.current = true;
        speak("sweating");
      } else if (href.includes("#contact")) {
        setContactViewed(true);
        interactionRef.current = true;
        speak("heart", ["WAIT. Are we getting an interview?!"]);
      } else if (href.includes("#work") || href.includes("/projects") || href.includes("github.com")) {
        setProjectsViewed((count) => count + 1);
        interactionRef.current = true;
        if (resumeViewed) speak("sweating", ["You're checking the projects pretty carefully..."]); else speak("smile");
      }
    };
    document.addEventListener("click", onDocumentClick);
    return () => document.removeEventListener("click", onDocumentClick);
  }, [resumeViewed]);

  const showInteraction = () => {
    interactionRef.current = true;
    setIsHovered(true);
    setHoverCount((current) => {
      const nextCount = current + 1;
      if (stageRef.current >= 2) speak("blush", returnMessages);
      else if (nextCount >= 3 || contactViewed) speak("heart");
      else speak("blush");
      return nextCount;
    });
  };

  const robot = (
    <div className={`hero-robot${floating ? " is-floating" : ""}`} tabIndex={0} role="img" aria-label="A pixel robot companion for the portfolio" onMouseEnter={showInteraction} onMouseLeave={() => setIsHovered(false)} onFocus={showInteraction} onBlur={() => setIsHovered(false)}>
      <span className="hero-robot-bubble" role="status">{message}</span>
      <Image src={expressionImages[expression]} alt="" fill priority sizes="(max-width: 700px) 0px, 32vw" />
      <span className="sr-only">{projectsViewed > 1 && "The robot remembers that you explored multiple projects."}{contactViewed && " The robot is excited that you opened contact."}</span>
    </div>
  );

  return floating && mounted ? createPortal(robot, document.body) : robot;
}

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <ShaderBackground className="hero-shader" />
      <HeroRobot />
      <div className="hero-copy">
        <p className="hero-identity">Mallikarjun G D · Bengaluru, India</p>
        <h1 className="hero-title" id="hero-title">I build AI systems that retrieve the right answer, not just an answer.</h1>
        <p className="hero-intro">Second-year Computer Science and Design student, currently working as a Google Summer of Code contributor with Jenkins. I spend most of my time on retrieval, evaluation, and the parts of an AI system that decide whether it can actually be trusted.</p>
        <div className="action-row">
          <a className="button button-primary" href="#work">View projects <span aria-hidden="true">↗</span></a>
          <a className="button button-quiet" href="/resume/Mallikarjun_GD_Resume_AI_ENGG.pdf" download>View résumé</a>
          <a className="hero-github" href="https://github.com/arjun-713" target="_blank" rel="noreferrer"><Image src="/icons/github.svg" alt="" width={19} height={19} /><span>GitHub</span><span className="hero-github-arrow" aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
}
