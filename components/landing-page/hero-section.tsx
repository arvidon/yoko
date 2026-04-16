import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRightIcon,
  EyeIcon,
  RocketIcon,
  SparkleIcon,
  UsersIcon,
} from "lucide-react";
import StatsCard from "./stats";

const LiveBadge = () => {
  return (
    <Badge
      variant="outline"
      className="px-4 py-2 mb-6 text-sm backdrop-blur-sm flex items-center gap-2 w-fit"
    >
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
      </span>

      <span className="text-muted-foreground">
        Join thousands of creators sharing their work
      </span>
    </Badge>
  );
};

const statsData = [
  {
    icon: RocketIcon,
    value: "2.5k+",
    label: "Projects Shared",
  },
  {
    icon: UsersIcon,
    value: "10k+",
    label: "Active Creators",
    hasBorder: true
  },
  {
    icon: EyeIcon,
    value: "50k+",
    label: "Monthly Visitors",
  },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-background via-background to-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center py-16 lg:py-24">
          
          {/* LEFT SIDE */}
          <div className="text-center lg:text-left">
            <LiveBadge />

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 max-w-2xl">
              Share What You&apos;ve Built, Discover What&apos;s Launching
            </h1>
          </div>

          {/* RIGHT SIDE */}
          <div className="text-center lg:text-left">
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
              A community platform for creators to showcase their apps, AI tools,
              SaaS products, and creative projects. Authentic launches, real
              builders, genuine feedback.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button asChild size="lg" className="text-base px-8 shadow-lg">
                <Link href="/submit">
                  <SparkleIcon className="size-5" />
                  Share Your Project
                </Link>
              </Button>

              <Button asChild size="lg" className="text-base px-8 shadow-lg">
                <Link href="/explore">
                  <ArrowRightIcon className="size-5" />
                  Explore Projects
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 max-w-md mx-auto lg:mx-0">
              {statsData.map((stat) => (
                <StatsCard key={stat.label} {...stat} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}