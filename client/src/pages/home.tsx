import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { isUnlocked } from "@/lib/timezone";
import { Countdown } from "@/components/countdown";
import { Slideshow } from "@/components/slideshow";
import type { Photo, Message } from "@shared/schema";

export default function Home() {
  const [unlocked, setUnlocked] = useState(isUnlocked());

  const { data: photos } = useQuery<Photo[]>({
    queryKey: ["/api/photos"],
    enabled: unlocked,
  });

  const { data: messages } = useQuery<Message[]>({
    queryKey: ["/api/messages"],
    enabled: unlocked,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const nowUnlocked = isUnlocked();
      if (nowUnlocked !== unlocked) {
        setUnlocked(nowUnlocked);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [unlocked]);

  if (unlocked) {
    return <Slideshow photos={photos} messages={messages} />;
  }

  return <Countdown />;
}
