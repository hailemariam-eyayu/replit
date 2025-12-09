import { AppSidebar } from "@/components/layout/AppSidebar";
import { AIWidget, InsightCard } from "@/components/dashboard/AIWidget";
import { ScheduleList } from "@/components/dashboard/ScheduleList";
import heroBg from "@assets/generated_images/soft_abstract_gradient_background.png";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20">
      {/* Background Image Layer */}
      <div 
        className="fixed inset-0 z-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Content Layer */}
      <div className="relative z-10 flex">
        <AppSidebar />
        
        <main className="flex-1 md:ml-64 p-6 md:p-12 max-w-7xl mx-auto w-full">
          <header className="flex items-center justify-between mb-10">
            <div>
              <h1 className="text-3xl font-display font-bold text-foreground">Dashboard</h1>
              <p className="text-muted-foreground mt-1">Here's what your day looks like.</p>
            </div>
            <Button className="rounded-full bg-primary hover:bg-primary/90 text-white px-6 shadow-lg hover:shadow-primary/25 transition-all">
              <Plus size={18} className="mr-2" />
              New Booking
            </Button>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <AIWidget />
              <ScheduleList />
            </div>

            {/* Right Column - Stats & Quick Actions */}
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <InsightCard 
                  title="Focus Time" 
                  value="4h 30m" 
                  trend="+12%" 
                  trendUp={true} 
                />
                <InsightCard 
                  title="Meetings" 
                  value="12" 
                  trend="-2" 
                  trendUp={true} 
                />
              </div>

              <div className="glass-panel p-6 rounded-3xl space-y-4">
                <h3 className="font-display font-semibold">Quick Actions</h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start rounded-xl border-border/50 hover:bg-white/50 bg-white/30 h-12">
                    Set Out of Office
                  </Button>
                  <Button variant="outline" className="w-full justify-start rounded-xl border-border/50 hover:bg-white/50 bg-white/30 h-12">
                    Block Focus Time
                  </Button>
                  <Button variant="outline" className="w-full justify-start rounded-xl border-border/50 hover:bg-white/50 bg-white/30 h-12">
                    Share Availability
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
