import { useState } from "react";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Plus, Clock, Video, User, Sparkles } from "lucide-react";
import heroBg from "@assets/generated_images/soft_abstract_gradient_background.png";
import { format } from "date-fns";

export default function Schedule() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20">
      <div 
        className="fixed inset-0 z-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div className="relative z-10 flex">
        <AppSidebar />
        
        <main className="flex-1 md:ml-64 p-6 md:p-12 max-w-7xl mx-auto w-full">
          <header className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-display font-bold text-foreground">Schedule</h1>
              <p className="text-muted-foreground mt-1">Manage your time and availability.</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="bg-white/50 border-white/40">
                <Sparkles size={16} className="mr-2 text-primary" />
                Optimize Schedule
              </Button>
              <Button className="rounded-full bg-primary hover:bg-primary/90 text-white shadow-lg">
                <Plus size={18} className="mr-2" />
                New Event
              </Button>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              <div className="glass-panel p-8 rounded-3xl min-h-[600px]">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-md w-full"
                  classNames={{
                    months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0 w-full",
                    month: "space-y-4 w-full",
                    caption: "flex justify-start pt-1 relative items-center mb-4 px-2",
                    caption_label: "text-2xl font-display font-bold text-foreground pl-2",
                    nav: "space-x-1 flex items-center absolute right-2",
                    table: "w-full border-collapse space-y-1",
                    head_row: "flex w-full mb-4",
                    head_cell: "text-muted-foreground rounded-md w-full font-normal text-[0.8rem] uppercase tracking-wider",
                    row: "flex w-full mt-2 gap-2",
                    cell: "h-24 w-full text-center text-sm p-0 relative [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
                    day: "h-24 w-full p-2 font-normal aria-selected:opacity-100 hover:bg-secondary/50 rounded-xl transition-colors flex flex-col items-start justify-start gap-1",
                    day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
                    day_today: "bg-accent text-accent-foreground",
                    day_outside: "text-muted-foreground opacity-50",
                    day_disabled: "text-muted-foreground opacity-50",
                    day_range_middle: "aria-selected:bg-accent aria-selected:text-accent-foreground",
                    day_hidden: "invisible",
                  }}
                  components={{
                    // @ts-ignore
                    DayContent: (props: any) => (
                      <div className="w-full h-full flex flex-col items-start p-1">
                        <span className="text-sm font-medium">{props.date.getDate()}</span>
                        {/* Mock Events */}
                        {props.date.getDay() === 2 && (
                          <div className="w-full mt-1 p-1 rounded bg-secondary/80 text-[10px] text-left truncate text-secondary-foreground font-medium">
                            Product Sync
                          </div>
                        )}
                        {props.date.getDay() === 4 && (
                          <div className="w-full mt-1 p-1 rounded bg-primary/20 text-[10px] text-left truncate text-primary font-medium">
                            Deep Work
                          </div>
                        )}
                      </div>
                    )
                  }}
                />
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="glass-panel p-6 rounded-3xl">
                <h3 className="font-display font-semibold text-lg mb-4">
                  {date ? format(date, "MMMM do, yyyy") : "Select a date"}
                </h3>
                
                <div className="space-y-4">
                  {/* Timeline Item 1 */}
                  <div className="relative pl-6 border-l-2 border-primary/20 pb-6 last:pb-0">
                    <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-white" />
                    <span className="text-xs font-bold text-primary block mb-1">09:00 AM - 10:00 AM</span>
                    <h4 className="font-medium text-foreground">Team Standup</h4>
                    <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                      <Video size={12} />
                      <span>Zoom</span>
                      <span className="w-1 h-1 rounded-full bg-border" />
                      <User size={12} />
                      <span>8 attendees</span>
                    </div>
                  </div>

                  {/* Timeline Item 2 */}
                  <div className="relative pl-6 border-l-2 border-primary/20 pb-6 last:pb-0">
                    <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-secondary ring-4 ring-white" />
                    <span className="text-xs font-bold text-muted-foreground block mb-1">11:00 AM - 12:30 PM</span>
                    <h4 className="font-medium text-foreground">Deep Work Block</h4>
                    <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                      <Sparkles size={12} className="text-purple-500" />
                      <span className="text-purple-600 font-medium">AI Scheduled Focus Time</span>
                    </div>
                  </div>
                  
                  {/* Empty State / Add Slot */}
                  <button className="w-full py-3 border-2 border-dashed border-border rounded-xl text-sm text-muted-foreground hover:border-primary/50 hover:text-primary transition-colors flex items-center justify-center gap-2">
                    <Plus size={16} />
                    Add slot
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
