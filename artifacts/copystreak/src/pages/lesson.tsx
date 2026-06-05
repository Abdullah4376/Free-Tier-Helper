import { useState, useRef, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { 
  useGetLesson, 
  getGetLessonQueryKey,
  useCompleteLesson, 
  useSubmitQuiz,
  useRequestFeedback,
  useCreatePortfolioItem
} from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, CheckCircle2, PlayCircle, BookOpen, PenTool, Sparkles, Save, Trophy, AlertTriangle } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

function toEmbedUrl(url: string): string {
  try {
    const u = new URL(url);
    // Playlist: youtube.com/playlist?list=...
    if (u.hostname.includes("youtube.com") && u.searchParams.has("list") && !u.searchParams.has("v")) {
      return `https://www.youtube.com/embed/videoseries?list=${u.searchParams.get("list")}`;
    }
    // Watch URL: youtube.com/watch?v=...
    if (u.hostname.includes("youtube.com") && u.searchParams.has("v")) {
      const v = u.searchParams.get("v");
      const t = u.searchParams.get("t");
      return `https://www.youtube.com/embed/${v}${t ? `?start=${t}` : ""}`;
    }
    // Short URL: youtu.be/ID
    if (u.hostname === "youtu.be") {
      return `https://www.youtube.com/embed${u.pathname}`;
    }
    return url;
  } catch {
    return url;
  }
}

export default function LessonDetail() {
  const { id } = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: lesson, isLoading } = useGetLesson(id, { 
    query: { enabled: !!id, queryKey: getGetLessonQueryKey(id) } 
  });

  const completeLesson = useCompleteLesson();
  const submitQuiz = useSubmitQuiz();
  const requestFeedback = useRequestFeedback();
  const createPortfolioItem = useCreatePortfolioItem();

  const [activeTab, setActiveTab] = useState("learn");
  
  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizResult, setQuizResult] = useState<any>(null);

  // Practice state
  const [copyText, setCopyText] = useState("");
  const [feedbackResult, setFeedbackResult] = useState<any>(null);
  
  // Lesson completion
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (lesson?.isCompleted) {
      setCompleted(true);
    }
  }, [lesson]);

  if (isLoading) {
    return <div className="p-8 space-y-8 animate-pulse max-w-4xl mx-auto">
      <Skeleton className="h-8 w-32" />
      <Skeleton className="h-12 w-3/4" />
      <Skeleton className="h-[400px] w-full" />
    </div>;
  }

  if (!lesson) return <div className="p-8 text-center">Lesson not found.</div>;

  const handleQuizSubmit = () => {
    if (Object.keys(quizAnswers).length < lesson.quizQuestions.length) {
      toast({ title: "Please answer all questions", variant: "destructive" });
      return;
    }

    // Convert map of id->index to array of indices in order
    const answersArray = lesson.quizQuestions.map(q => quizAnswers[q.id]);

    submitQuiz.mutate({
      id: lesson.id,
      data: { answers: answersArray }
    }, {
      onSuccess: (res) => {
        setQuizResult(res);
        if (res.passed) {
          toast({ title: "Quiz passed! Proceed to practice." });
          setActiveTab("practice");
        } else {
          toast({ title: "Keep trying! Review the explanations.", variant: "destructive" });
        }
      }
    });
  };

  const handleGetFeedback = () => {
    if (!copyText.trim()) return;

    requestFeedback.mutate({
      data: {
        copy: copyText,
        lessonId: lesson.id,
        promptContext: lesson.practicePrompt
      }
    }, {
      onSuccess: (res) => {
        setFeedbackResult(res);
        toast({ title: "Feedback received!" });
      }
    });
  };

  const handleComplete = () => {
    completeLesson.mutate({
      id: lesson.id,
      data: {
        writtenCopy: copyText,
        wordCount: copyText.split(/\s+/).filter(w => w.length > 0).length,
        quizScore: quizResult?.percentage || 0
      }
    }, {
      onSuccess: (res) => {
        setCompleted(true);
        queryClient.invalidateQueries({ queryKey: getGetLessonQueryKey(id) });
        toast({ 
          title: "Lesson Completed! 🎉", 
          description: `You earned ${res.xpAwarded} XP! ${res.leveledUp ? 'Level up!' : ''}`
        });
      }
    });
  };

  const handleSaveToPortfolio = () => {
    createPortfolioItem.mutate({
      data: {
        title: `${lesson.title} Practice`,
        category: "Lesson Practice",
        afterCopy: copyText,
        lessonId: lesson.id,
        overallScore: feedbackResult?.overallScore || null,
        tags: lesson.skillTags
      }
    }, {
      onSuccess: () => {
        toast({ title: "Saved to portfolio!" });
        setLocation("/portfolio");
      }
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-32 animate-in fade-in duration-500">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => setLocation("/learn")}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight">{lesson.title}</h1>
            {completed && <Badge className="bg-green-500 hover:bg-green-600"><CheckCircle2 className="w-4 h-4 mr-1"/> Completed</Badge>}
          </div>
          <p className="text-muted-foreground">{lesson.description}</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-8">
          <TabsTrigger value="learn" className="font-bold"><PlayCircle className="w-4 h-4 mr-2" /> Learn</TabsTrigger>
          <TabsTrigger value="quiz" className="font-bold" disabled={!lesson.quizQuestions || lesson.quizQuestions.length === 0}><BookOpen className="w-4 h-4 mr-2" /> Quiz</TabsTrigger>
          <TabsTrigger value="practice" className="font-bold"><PenTool className="w-4 h-4 mr-2" /> Practice</TabsTrigger>
        </TabsList>

        <TabsContent value="learn" className="space-y-8 mt-0">
          {lesson.videoUrls && lesson.videoUrls.length > 0 && (
            <Card className="overflow-hidden border-primary/20 shadow-md">
              <div className="aspect-video bg-black">
                <iframe
                  src={toEmbedUrl(lesson.videoUrls[0])}
                  title={lesson.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </Card>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Key Concepts</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {lesson.keyConcepts?.map((concept, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="text-primary mt-1 font-bold">•</span>
                      <span>{concept}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Frameworks</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {lesson.frameworks?.map((fw, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="text-primary mt-1 font-bold">•</span>
                      <span className="font-mono text-sm bg-muted px-1.5 py-0.5 rounded">{fw}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-end">
            <Button size="lg" onClick={() => setActiveTab("quiz")}>Continue to Quiz <ArrowLeft className="ml-2 h-4 w-4 rotate-180" /></Button>
          </div>
        </TabsContent>

        <TabsContent value="quiz" className="space-y-8 mt-0">
          <Card>
            <CardHeader>
              <CardTitle>Knowledge Check</CardTitle>
              <CardDescription>Verify your understanding before practicing.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              {lesson.quizQuestions?.map((q, qIdx) => (
                <div key={q.id} className="space-y-4">
                  <h4 className="font-bold text-lg">{qIdx + 1}. {q.question}</h4>
                  <RadioGroup 
                    value={quizAnswers[q.id]?.toString()} 
                    onValueChange={(val) => setQuizAnswers(prev => ({...prev, [q.id]: parseInt(val)}))}
                    disabled={!!quizResult}
                  >
                    {q.options.map((opt, oIdx) => {
                      const isCorrect = quizResult?.correctAnswers[qIdx] === oIdx;
                      const isSelected = quizAnswers[q.id] === oIdx;
                      const isWrong = !!quizResult && isSelected && !isCorrect;

                      return (
                        <div key={oIdx} className={`flex items-center space-x-2 border p-3 rounded-lg transition-colors ${
                          isCorrect ? "bg-green-500/10 border-green-500/50" : 
                          isWrong ? "bg-destructive/10 border-destructive/50" : 
                          "hover:bg-muted"
                        }`}>
                          <RadioGroupItem value={oIdx.toString()} id={`q${q.id}-o${oIdx}`} />
                          <Label htmlFor={`q${q.id}-o${oIdx}`} className="flex-1 cursor-pointer font-normal">
                            {opt}
                          </Label>
                          {isCorrect && <CheckCircle2 className="h-4 w-4 text-green-500" />}
                          {isWrong && <AlertTriangle className="h-4 w-4 text-destructive" />}
                        </div>
                      );
                    })}
                  </RadioGroup>
                  {quizResult && quizResult.explanations[qIdx] && (
                    <div className="bg-muted p-3 rounded-md text-sm mt-2">
                      <span className="font-bold">Explanation:</span> {quizResult.explanations[qIdx]}
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
            <CardFooter>
              {!quizResult ? (
                <Button onClick={handleQuizSubmit} disabled={submitQuiz.isPending} className="w-full">
                  {submitQuiz.isPending ? "Checking..." : "Submit Answers"}
                </Button>
              ) : (
                <Button onClick={() => setActiveTab("practice")} className="w-full" variant={quizResult.passed ? "default" : "secondary"}>
                  {quizResult.passed ? "Proceed to Practice" : "Try Again Later"}
                </Button>
              )}
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="practice" className="space-y-8 mt-0">
          <Card className="border-primary">
            <CardHeader className="bg-primary/5 pb-4">
              <CardTitle className="text-lg flex items-center gap-2">
                <PenTool className="h-5 w-5 text-primary" /> Practice Prompt
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="whitespace-pre-wrap">{lesson.practicePrompt}</p>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <Textarea 
              className="min-h-[300px] font-mono text-sm resize-y" 
              placeholder="Write your copy here..."
              value={copyText}
              onChange={e => setCopyText(e.target.value)}
              disabled={completed}
            />
            
            {!completed ? (
              <div className="flex gap-4">
                <Button 
                  variant="outline" 
                  onClick={handleGetFeedback} 
                  disabled={requestFeedback.isPending || !copyText.trim()}
                  className="flex-1"
                >
                  <Sparkles className="mr-2 h-4 w-4" /> Get AI Critique
                </Button>
                <Button 
                  onClick={handleComplete} 
                  disabled={completeLesson.isPending || !copyText.trim()}
                  className="flex-1 bg-primary hover:bg-primary/90"
                >
                  <Trophy className="mr-2 h-4 w-4" /> Complete Lesson
                </Button>
              </div>
            ) : (
              <div className="flex gap-4">
                <Button onClick={handleSaveToPortfolio} className="flex-1 bg-green-600 hover:bg-green-700 text-white">
                  <Save className="mr-2 h-4 w-4" /> Save to Portfolio
                </Button>
                <Button variant="outline" onClick={() => setLocation("/learn")} className="flex-1">
                  Back to Curriculum
                </Button>
              </div>
            )}
          </div>

          {feedbackResult && (
            <Card className="mt-8 border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" /> AI Feedback
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold">Score</span>
                  <span className="text-xl font-black text-primary">{feedbackResult.overallScore}/100</span>
                </div>
                <Progress value={feedbackResult.overallScore} className="h-2 mb-6" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="font-bold text-green-600 dark:text-green-400">Strengths</h4>
                    <ul className="text-sm space-y-1">
                      {feedbackResult.strengths.map((s: string, i: number) => <li key={i}>• {s}</li>)}
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-destructive">Areas to Improve</h4>
                    <ul className="text-sm space-y-1">
                      {feedbackResult.weaknesses.map((w: string, i: number) => <li key={i}>• {w}</li>)}
                    </ul>
                  </div>
                </div>

                <div className="space-y-4 mt-4 pt-4 border-t">
                  <h4 className="font-bold">Specific Notes</h4>
                  {feedbackResult.specificFeedback.map((fb: any, i: number) => (
                    <div key={i} className="bg-background rounded p-3 text-sm border">
                      <strong className="block mb-1 text-primary">{fb.aspect}</strong>
                      <p>{fb.comment}</p>
                      <p className="mt-2 text-muted-foreground italic">Try: {fb.improvement}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Temporary Badge component since it might be needed for the CheckCircle2
function Badge({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${className}`} {...props}>
      {children}
    </div>
  )
}
