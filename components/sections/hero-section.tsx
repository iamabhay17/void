import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin } from "lucide-react";
import UserAvatar from "@/assets/avatar.jpg";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import * as FancyButton from "@/components/ui/fancy-button";
import { ISTTime } from "../molecules/time";
import { RotatingText } from "../molecules/rotating-text";
import { TextGenerate } from "../molecules/text-generate";
import * as Fade from "@/components/motion/fade";
import { AuroraShader } from "../molecules/aurora-shader";
import { heroAurora } from "@/lib/tints";

const PROFILE = {
  name: "Abhay Bhardwaj",
  initials: "AB",
  role: "Software Engineer 2",
  company: "HROne",
  bio: "Fullstack engineer, 3+ years in production. Founding engineer at Cosmocloud, acquired by HROne. I own architecture on the platform team.",
  location: "Noida, India",
  github: "https://github.com/iamabhay17",
  mail: "mailto:hello@abhaybhardwaj.in",
} as const;

/**
 * Aurora shader banner. A bottom fade hands off to the solid card so the
 * avatar, name and buttons never sit on colour.
 */
const HeroBanner = () => (
  <div aria-hidden="true" className="relative h-40 overflow-hidden sm:h-52">
    <AuroraShader colors={heroAurora} fill={0.85} intensity={1.15} className="absolute inset-0 size-full" />
    <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-card to-transparent" />
  </div>
);

const MetaChip = ({
  icon: Icon,
  children,
  className,
}: {
  icon: React.ElementType;
  children: React.ReactNode;
  className: string;
}) => (
  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-2.5 py-1 text-label-xs text-muted-foreground">
    <Icon className={`size-3.5 ${className}`} aria-hidden="true" />
    {children}
  </span>
);

export const HeroSection = () => (
  <Fade.Item>
    <header className="relative w-full overflow-hidden rounded-xl border border-border bg-card">
      <HeroBanner />

      <div className="relative px-5 pb-6 sm:px-8 sm:pb-8">
        {/* Avatar + actions */}
        <div className="-mt-12 flex items-end justify-between gap-4 sm:-mt-14">
          <div className="relative">
            <Avatar className="size-24 border-4 border-card shadow-sm sm:size-28">
              <AvatarImage
                src={UserAvatar.src}
                alt={PROFILE.name}
                className="object-cover"
              />
              <AvatarFallback className="bg-muted text-foreground text-title-h5">
                {PROFILE.initials}
              </AvatarFallback>
            </Avatar>
          </div>
          <div className="flex gap-2 pb-1">
            <FancyButton.Root
              asChild
              variant="neutral"
              size="small"
              rounded="full"
            >
              <Link
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
                <ArrowUpRight className="size-3.5" />
              </Link>
            </FancyButton.Root>
            <FancyButton.Root
              asChild
              variant="basic"
              size="small"
              rounded="full"
            >
              <a href={PROFILE.mail}>
                <Mail className="size-3.5" />
                <span className="hidden sm:inline">Email</span>
                <span className="sr-only sm:hidden">Email</span>
              </a>
            </FancyButton.Root>
          </div>
        </div>

        {/* Identity */}
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
          <h1 className="text-title-h6 md:text-title-h5 text-foreground">
            {PROFILE.name}
          </h1>
        </div>

        {/* Who I am — the line the eye should land on */}
        <p className="mt-5 text-title-h6 sm:text-title-h5 md:text-title-h4 text-foreground text-balance">
          I am{" "}
          <RotatingText
            words={[
              "a fullstack engineer",
              "a founding engineer",
              "a platform architect",
              "an AI product builder",
            ]}
            className="text-aurora"
          />
        </p>

        <TextGenerate
          text={PROFILE.bio}
          className="mt-3 max-w-xl text-paragraph-sm md:text-paragraph-md text-muted-foreground"
        />

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <MetaChip icon={MapPin} className="text-sky-700 dark:text-sky-400">
            {PROFILE.location}
          </MetaChip>
          <MetaChip icon={Clock} className="text-amber-700 dark:text-amber-400">
            <ISTTime />
          </MetaChip>
        </div>
      </div>
    </header>
  </Fade.Item>
);
