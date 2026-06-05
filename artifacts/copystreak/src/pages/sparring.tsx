import { useState } from "react";
import { useStartSparring, useGetSparringFeedback } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Loader2, Swords, Send, RefreshCw, Trophy, FileText, Target } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

function BadgePill({ className = "", variant = "default", children }: { className?: string; variant?: string; children: React.ReactNode }) {
  const base = "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors";
  return <div className={`${base} ${className}`}>{children}</div>;
}

export default function Sparring() {
  const [format, setFormat] = useState("Email Sequence");
  const [difficulty, setDifficulty] = useState("Intermediate");
  const [copyText, setCopyText] = useState("");

  const { toast } = useToast();

  const startSparring = useStartSparring();
  const getFeedback = useGetSparringFeedback();

  const handleStart = () => {
    startSparring.mutate(
      { data: { format, difficulty, niche: null } },
      {
        onSuccess: () => {
          setCopyText("");
          getFeedback.reset();
        },
      }
    );
  };

  const handleSubmit = () => {
    if (!copyText.trim() || !startSparring.data) return;

    getFeedback.mutate(
      {
        data: {
          briefId: startSparring.data.id,
          brief: startSparring.data,
          copy: copyText,
        },
      },
      {
        onSuccess: () => {
          toast({ title: "Feedback generated! Review your results." });
        },
      }
    );
  };

  const renderSetup = () => (
    <Card className="max-w-xl mx-auto mt-12 border-primary/20 shadow-lg">
      <CardHeader className="text-center pb-8">
        <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
          <Swords className="w-8 h-8 text-primary" />
        </div>
        <CardTitle className="text-2xl">Configure Match</CardTitle>
        <CardDescription>Select parameters for your simulated client brief.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>Copy Format</Label>
          <Select value={format} onValueChange={setFormat}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Email Sequence">Email Sequence</SelectItem>
              <SelectItem value="Landing Page Hero">Landing Page Hero</SelectItem>
              <SelectItem value="Facebook Ad">Facebook Ad</SelectItem>
              <SelectItem value="Product Description">Product Description</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Difficulty</Label>
          <Select value={difficulty} onValueChange={setDifficulty}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Beginner">Beginner</SelectItem>
              <SelectItem value="Intermediate">Intermediate</SelectItem>
              <SelectItem value="Expert">Expert (Harsh Critique)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button className="w-full font-bold h-12 text-lg" onClick={handleStart}>
          Generate Brief
        </Button>
      </CardContent>
    </Card>
  );

  const renderLoading = () => (
    <Card className="max-w-xl mx-auto mt-12 py-24 flex flex-col items-center justify-center border-dashed">
      <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
      <p className="text-muted-foreground font-medium animate-pulse">Contacting client...</p>
    </Card>
  );

  const renderEditor = () => (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-4 space-y-6">
        <Card className="sticky top-4 max-h-[calc(100vh-100px)] overflow-y-auto">
          <CardHeader className="bg-muted/50 pb-4 border-b">
            <div className="flex justify-between items-start mb-2">
              <BadgePill variant="outline" className="border">{startSparring.data!.format}</BadgePill>
              <BadgePill className="bg-primary/20 text-primary border-0">{difficulty}</BadgePill>
            </div>
            <CardTitle className="text-xl leading-tight">Client Brief</CardTitle>
            <CardDescription className="text-foreground font-medium mt-1">
              {startSparring.data!.clientName}
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6 space-y-6 text-sm">
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground uppercase tracking-wider">Product</Label>
              <p className="font-medium">{startSparring.data!.product}</p>
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                <Target className="w-3 h-3" /> Target Audience
              </Label>
              <p>{startSparring.data!.targetAudience}</p>
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                <Trophy className="w-3 h-3" /> Primary Goal
              </Label>
              <p>{startSparring.data!.goal}</p>
            </div>
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground uppercase tracking-wider">Key Messages</Label>
              <ul className="list-disc pl-4 space-y-1 text-muted-foreground">
                {startSparring.data!.keyMessages.map((msg: string, i: number) => (
                  <li key={i}>{msg}</li>
                ))}
              </ul>
            </div>
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground uppercase tracking-wider">Constraints</Label>
              <div className="flex flex-wrap gap-2">
                {startSparring.data!.constraints.map((c: string, i: number) => (
                  <span key={i} className="bg-destructive/10 text-destructive text-xs px-2 py-1 rounded font-mono">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </CardContent>
          <CardFooter className="border-t bg-muted/20 pt-4">
            <Button variant="outline" className="w-full" onClick={() => startSparring.reset()}>
              <RefreshCw className="w-4 h-4 mr-2" /> New Brief
            </Button>
          </CardFooter>
        </Card>
      </div>

      <div className="lg:col-span-8 space-y-6">
        {getFeedback.data ? renderResults() : renderWritingPanel()}
      </div>
    </div>
  );

  const renderWritingPanel = () => (
    <Card className="flex flex-col">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" /> Your Copy
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <Textarea
          className="flex-1 min-h-[400px] font-mono resize-none border-dashed focus-visible:border-solid text-sm p-4"
          placeholder="Start drafting here..."
          value={copyText}
          onChange={(e) => setCopyText(e.target.value)}
          disabled={getFeedback.isPending}
        />
        <div className="mt-4 flex justify-between items-center text-sm text-muted-foreground">
          <span>{copyText.split(/\s+/).filter((w) => w.length > 0).length} words</span>
          <Button
            onClick={handleSubmit}
            disabled={getFeedback.isPending || !copyText.trim()}
            className="font-bold"
          >
            {getFeedback.isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Evaluating...
              </>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" /> Submit for Review
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const renderResults = () => (
    <div className="space-y-6">
      <Card className="bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle>Client Feedback</CardTitle>
          <CardDescription>Based on your brief and selected difficulty.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <span className="font-bold text-lg">Score</span>
            <span className="text-4xl font-black text-primary">{getFeedback.data!.overallScore}/100</span>
          </div>
          <Progress value={getFeedback.data!.overallScore} className="h-3 mb-8" />

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/20">
              <h4 className="font-bold text-green-700 dark:text-green-400 mb-2">What Worked</h4>
              <ul className="space-y-2 text-sm">
                {getFeedback.data!.strengths.map((s: string, i: number) => (
                  <li key={i} className="flex gap-2">
                    <span>+</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-destructive/10 rounded-lg p-4 border border-destructive/20">
              <h4 className="font-bold text-destructive mb-2">Missed the Mark</h4>
              <ul className="space-y-2 text-sm">
                {getFeedback.data!.weaknesses.map((w: string, i: number) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-destructive">-</span>
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
        <CardFooter className="bg-muted/50 border-t flex gap-4 pt-4">
          <Button variant="outline" className="flex-1" onClick={() => getFeedback.reset()}>
            Edit Copy & Retry
          </Button>
          <Button className="flex-1 bg-primary text-primary-foreground" onClick={handleStart}>
            Next Brief
          </Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Detailed Breakdown</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {getFeedback.data!.specificFeedback.map((fb: any, i: number) => (
            <div key={i} className="space-y-2 pb-4 border-b last:border-0 last:pb-0">
              <h4 className="font-bold text-sm bg-muted inline-block px-2 py-1 rounded">{fb.aspect}</h4>
              <p className="text-sm">{fb.comment}</p>
              <p className="text-sm text-primary mt-1 font-medium">Suggestion: {fb.improvement}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500 pb-24">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">AI Sparring Partner</h1>
        <p className="text-muted-foreground mt-2">Simulate real client briefs and test your skills.</p>
      </div>

      {startSparring.isPending && renderLoading()}
      {!startSparring.data && !startSparring.isPending && renderSetup()}
      {startSparring.data && !startSparring.isPending && renderEditor()}
    </div>
  );
}
