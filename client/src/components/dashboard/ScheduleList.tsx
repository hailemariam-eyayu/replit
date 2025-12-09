import { MoreHorizontal, Video, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const appointments = [
  {
    id: 1,
    title: "Product Strategy Sync",
    time: "10:00 AM - 11:00 AM",
    attendees: ["Sarah K.", "Mike R."],
    type: "Zoom",
    status: "upcoming"
  },
  {
    id: 2,
    title: "Design Review: Mobile App",
    time: "1:30 PM - 2:30 PM",
    attendees: ["Alex D.", "Team Design"],
    type: "Google Meet",
    status: "upcoming"
  },
  {
    id: 3,
    title: "Quick Catch-up",
    time: "4:00 PM - 4:15 PM",
    attendees: ["Jason M."],
    type: "Phone",
    status: "pending"
  }
];

export function ScheduleList() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-display font-semibold text-lg">Today's Schedule</h3>
        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">View Calendar</Button>
      </div>

      <div className="space-y-3">
        {appointments.map((apt) => (
          <div key={apt.id} className="group flex items-center gap-4 p-4 rounded-2xl bg-white border border-border/40 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300">
            <div className="flex flex-col items-center justify-center w-14 h-14 rounded-xl bg-secondary/30 text-secondary-foreground font-medium shrink-0">
              <span className="text-xs uppercase opacity-70">Dec</span>
              <span className="text-lg font-bold">09</span>
            </div>
            
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-foreground truncate group-hover:text-primary transition-colors">{apt.title}</h4>
              <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                <span className="flex items-center gap-1">
                  <Clock size={12} />
                  {apt.time}
                </span>
                <span className="flex items-center gap-1">
                  <Video size={12} />
                  {apt.type}
                </span>
              </div>
            </div>

            <div className="flex -space-x-2 shrink-0">
              {apt.attendees.map((a, i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-muted border-2 border-white flex items-center justify-center text-[10px] font-bold text-muted-foreground">
                  {a.charAt(0)}
                </div>
              ))}
            </div>

            <Button variant="ghost" size="icon" className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
              <MoreHorizontal size={18} />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
