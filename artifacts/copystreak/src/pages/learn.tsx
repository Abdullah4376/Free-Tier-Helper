import { useGetCurriculum } from "@workspace/api-client-react";
import { Link } from "wouter";
import { CheckCircle2, Lock, Play, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

export default function Learn() {
  const { data: curriculum, isLoading } = useGetCurriculum();

  if (isLoading) {
    return <div className="p-8 space-y-12 animate-pulse">
      {[1, 2].map(i => (
        <div key={i} className="space-y-4">
          <div className="h-10 w-48 bg-muted rounded"></div>
          <div className="flex flex-col gap-6 items-center">
            {[1, 2, 3].map(j => <div key={j} className="h-20 w-20 rounded-full bg-muted"></div>)}
          </div>
        </div>
      ))}
    </div>;
  }

  if (!curriculum) return null;

  return (
    <div className="max-w-3xl mx-auto py-8 space-y-16 pb-32">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-mono uppercase tracking-tighter">The Path</h1>
        <p className="text-muted-foreground mt-2">Master copywriting one lesson at a time.</p>
      </div>

      {curriculum.map((section, sIdx) => (
        <div key={section.id} className="space-y-8 relative">
          <div className="sticky top-0 z-10 bg-background/95 backdrop-blur py-4 border-b border-border/50">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <span className="text-primary">Section {sIdx + 1}:</span> {section.title}
            </h2>
            <p className="text-muted-foreground">{section.description}</p>
          </div>

          <div className="space-y-12 px-4">
            {section.units.map((unit, uIdx) => (
              <div key={unit.id} className="space-y-8">
                <Card className="bg-muted/50 p-4 border-dashed">
                  <h3 className="font-bold text-lg">Unit {uIdx + 1}: {unit.title}</h3>
                  <p className="text-sm text-muted-foreground">{unit.description}</p>
                </Card>

                <div className="flex flex-col items-center gap-6 relative">
                  {/* Path connection line */}
                  <div className="absolute top-0 bottom-0 w-2 bg-muted -z-10 left-1/2 -translate-x-1/2 rounded-full" />
                  
                  {unit.lessons.map((lesson, lIdx) => {
                    // Zig zag logic
                    const offset = lIdx % 2 === 0 ? "translate-x-0" : lIdx % 4 === 1 ? "translate-x-12" : "-translate-x-12";
                    
                    const isCompleted = lesson.isCompleted;
                    
                    return (
                      <Link key={lesson.id} href={`/lesson/${lesson.id}`}>
                        <div className={cn(
                          "relative group cursor-pointer transition-transform hover:scale-110 active:scale-95 duration-200",
                          offset
                        )}>
                          <div className={cn(
                            "w-20 h-20 rounded-full flex items-center justify-center shadow-lg border-4 relative",
                            isCompleted 
                              ? "bg-primary border-primary-foreground text-primary-foreground shadow-primary/20" 
                              : "bg-muted border-muted-foreground/20 text-muted-foreground hover:bg-muted/80"
                          )}>
                            {isCompleted ? <CheckCircle2 className="w-10 h-10" /> : <Play className="w-8 h-8 ml-1" />}
                            
                            {/* XP Reward Badge */}
                            {!isCompleted && (
                              <div className="absolute -bottom-2 bg-background text-foreground text-xs font-bold px-2 py-0.5 rounded-full border shadow-sm flex items-center gap-1">
                                <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                                {lesson.xpReward}
                              </div>
                            )}
                          </div>
                          
                          {/* Tooltip-like label */}
                          <div className="absolute top-1/2 -translate-y-1/2 left-full ml-4 w-48 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                            <div className="bg-popover text-popover-foreground text-sm font-semibold p-2 rounded shadow-md border">
                              {lesson.title}
                            </div>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
