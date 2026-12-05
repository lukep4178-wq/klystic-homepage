import { useEffect, useRef, useState } from "react";
import WaveBackground from "@/components/WaveBackground";
import CommandHeader from "@/components/CommandHeader";
import PlatformBento from "@/components/PlatformBento";
import StatusSidebar from "@/components/StatusSidebar";
import CalendarPopover from "@/components/CalendarPopover";
import SiteFooter from "@/components/SiteFooter";
import { useHealthStore } from "@/store/useHealthStore";

function useNow() {
  const [now, setNow] = useState<Date>(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000 * 30);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

export default function Home() {
  const now = useNow();
  const [calendarOpen, setCalendarOpen] = useState(false);
  const dateTriggerRef = useRef<HTMLButtonElement | null>(null);
  const runAllChecks = useHealthStore((s) => s.runAllChecks);

  useEffect(() => {
    void runAllChecks();
    const id = window.setInterval(() => {
      void runAllChecks();
    }, 1000 * 60 * 3);
    return () => window.clearInterval(id);
  }, [runAllChecks]);

  return (
    <div className="relative flex min-h-screen w-full flex-col">
      <WaveBackground />
      <CommandHeader
        now={now}
        calendarOpen={calendarOpen}
        onToggleCalendar={() => setCalendarOpen((o) => !o)}
        dateTriggerRef={dateTriggerRef}
      />

      <main className="relative z-10 mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_350px] xl:grid-cols-[minmax(0,1fr)_380px]">
          <PlatformBento now={now} />
          <StatusSidebar
            now={now}
            onOpenCalendar={() => setCalendarOpen(true)}
          />
        </div>
      </main>

      <CalendarPopover
        open={calendarOpen}
        onClose={() => setCalendarOpen(false)}
        anchorRef={dateTriggerRef as React.RefObject<HTMLElement>}
        initialDate={now}
      />

      <SiteFooter />
    </div>
  );
}
