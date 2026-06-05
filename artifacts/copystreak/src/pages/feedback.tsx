import { useState } from "react";
import { useRequestFeedback } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, AlertTriangle, Lightbulb, Sparkles, Loader2 } from "lucide-react";

export default function Feedback() {
  const [copy, setCopy] = useState("");
  const [context, setContext] = useState("");
  const [skills, setSkills] = useState("");

  const requestFeedback = useRequestFeedback();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!copy || !context) return;
    
    requestFeedback.mutate({
      data: {
        copy,
        promptContext: context,
        skillFocus: skills ? skills.split(",").map(s => s.trim()) : undefined
      }
    });
  };

  const result = requestFeedback.data;

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">AI Feedback Lab</h1>
        <p className="text-muted-foreground mt-2">Paste your copy, set the context, get instant brutal critique.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-primary/20 h-fit">
          <CardHeader>
            <CardTitle>Submit Copy</CardTitle>
            <CardDescription>What are we reviewing today?</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="context">Context & Goal</Label>
                <Input 
                  id="context" 
                  placeholder="e.g. A Facebook ad selling running shoes to marathon beginners" 
                  value={context}
                  onChange={e => setContext(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="skills">Specific Skills to Focus On (Optional, comma separated)</Label>
                <Input 
                  id="skills" 
                  placeholder="e.g. Hook, Call to Action, Tone" 
                  value={skills}
                  onChange={e => setSkills(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="copy">Your Copy</Label>
                <Textarea 
                  id="copy" 
                  className="min-h-[200px] resize-y font-mono text-sm"
                  placeholder="Paste your masterpiece here..."
                  value={copy}
                  onChange={e => setCopy(e.target.value)}
                  required
                />
              </div>

              <Button 
                type="submit" 
                className="w-full font-bold" 
                size="lg"
                disabled={requestFeedback.isPending || !copy || !context}
              >
                {requestFeedback.isPending ? (
                  <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Analyzing...</>
                ) : (
                  <><Sparkles className="mr-2 h-5 w-5" /> Get Feedback</>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          {requestFeedback.isPending && (
            <Card className="h-[500px] flex items-center justify-center bg-muted/20 border-dashed">
              <div className="text-center space-y-4">
                <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
                <p className="text-muted-foreground animate-pulse">Running it through the gauntlet...</p>
              </div>
            </Card>
          )}

          {!requestFeedback.isPending && !result && (
            <Card className="h-[500px] flex items-center justify-center bg-muted/10 border-dashed">
              <div className="text-center p-8">
                <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-bold text-muted-foreground">Awaiting Input</h3>
                <p className="text-sm text-muted-foreground/70 mt-2 max-w-[250px] mx-auto">
                  Submit your copy on the left to receive a detailed breakdown of strengths and weaknesses.
                </p>
              </div>
            </Card>
          )}

          {result && (
            <div className="space-y-6 animate-in slide-in-from-right-8 duration-500">
              <Card className="bg-primary/5 border-primary/20 overflow-hidden relative">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Sparkles className="h-24 w-24" />
                </div>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold">Overall Score</h3>
                    <span className="text-3xl font-black text-primary">{result.overallScore}/100</span>
                  </div>
                  <Progress value={result.overallScore} className="h-3" />
                </CardContent>
              </Card>

              <div className="grid grid-cols-2 gap-4">
                <Card className="border-green-500/30 bg-green-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2 text-green-700 dark:text-green-400">
                      <CheckCircle className="h-4 w-4" /> Strengths
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      {result.strengths.map((s, i) => (
                        <li key={i} className="flex gap-2"><span className="text-green-500">•</span> {s}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-destructive/30 bg-destructive/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2 text-destructive">
                      <AlertTriangle className="h-4 w-4" /> Weaknesses
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      {result.weaknesses.map((w, i) => (
                        <li key={i} className="flex gap-2"><span className="text-destructive">•</span> {w}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-yellow-500" /> Specific Feedback
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {result.specificFeedback.map((fb, i) => (
                    <div key={i} className="space-y-2 border-b border-border/50 pb-4 last:border-0 last:pb-0">
                      <h4 className="font-bold text-sm bg-muted px-2 py-1 rounded w-fit">{fb.aspect}</h4>
                      <p className="text-sm">{fb.comment}</p>
                      <div className="bg-primary/10 text-primary-foreground p-3 rounded-md text-sm border border-primary/20">
                        <span className="font-bold block mb-1 text-primary">How to fix it:</span>
                        <span className="text-foreground">{fb.improvement}</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
