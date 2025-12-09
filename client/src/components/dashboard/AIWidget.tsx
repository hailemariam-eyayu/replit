import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import robotAvatar from "@assets/generated_images/friendly_3d_robot_avatar.png";

export function AIWidget() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="glass-panel rounded-3xl p-6 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Sparkles size={120} />
      </div>

      <div className="flex items-start gap-4 relative z-10">
        <div className="w-16 h-16 rounded-full bg-secondary/30 p-1 border-2 border-white shadow-sm shrink-0">
          <img src={robotAvatar} alt="AI Assistant" className="w-full h-full object-cover rounded-full" />
        </div>
        
        <div className="flex-1 space-y-4">
          <div>
            <h3 className="font-display font-semibold text-lg">Morning, Alex!</h3>
            <p className="text-muted-foreground text-sm">
              I noticed you have back-to-back meetings on Thursday. Should I block out a 30-min recharge break at 2 PM?
            </p>
          </div>

          <div className="flex gap-3">
            <Button size="sm" className="bg-primary text-white hover:bg-primary/90 rounded-full px-6 shadow-md hover:shadow-lg transition-all">
              <Check size={16} className="mr-2" />
              Yes, book it
            </Button>
            <Button size="sm" variant="ghost" className="text-muted-foreground hover:text-foreground rounded-full">
              <X size={16} className="mr-2" />
              Dismiss
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function InsightCard({ title, value, trend, trendUp }: { title: string, value: string, trend: string, trendUp: boolean }) {
  return (
    <div className="p-5 rounded-2xl bg-white/60 border border-white/40 shadow-sm hover:shadow-md transition-all cursor-default">
      <p className="text-sm text-muted-foreground font-medium mb-1">{title}</p>
      <div className="flex items-end justify-between">
        <h4 className="text-2xl font-display font-bold text-foreground">{value}</h4>
        <div className={`text-xs font-medium px-2 py-1 rounded-full ${trendUp ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {trend}
        </div>
      </div>
    </div>
  );
}
