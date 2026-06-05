import { useGetDashboardSummary, useGetActivityHistory } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Flame, Trophy, Target, FileText, ArrowRight, Zap } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const { data: summary, isLoading: isLoadingSummary } = useGetDashboardSummary();
  const { data: history, isLoading: isLoadingHistory } = useGetActivityHistory({ days: 7 });

  if (isLoadingSummary || isLoadingHistory) {
    return <div className="p-8 space-y-8 animate-pulse">
      <Skeleton className="h-12 w-64" />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[1,2,3,4].map(i => <Skeleton key={i} className="h-32 w-full" />)}
      </div>
    </div>;
  }

  if (!summary) return null;

  const xpProgress = (summary.totalXp / (summary.totalXp + summary.xpToNextLevel)) * 100;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Welcome back.</h1>
          <p className="text-muted-foreground text-lg mt-1">Ready to write some copy?</p>
        </div>
        
        {summary.nextLesson && (
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold">
            <Link href={`/lesson/${summary.nextLesson.id}`}>
              <Zap className="mr-2 h-5 w-5" />
              Continue: {summary.nextLesson.title}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
            <Flame className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">{summary.currentStreak} Days</div>
            <p className="text-xs text-muted-foreground mt-1">Longest: {summary.longestStreak}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Level {summary.level}</CardTitle>
            <Trophy className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.levelName}</div>
            <div className="flex items-center gap-2 mt-2">
              <Progress value={xpProgress} className="h-2" />
              <span className="text-xs text-muted-foreground whitespace-nowrap">{summary.xpToNextLevel} to next</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Words</CardTitle>
            <Target className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{summary.totalWordsWritten.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Across {summary.totalLessonsCompleted} lessons</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Portfolio Items</CardTitle>
            <FileText className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{summary.portfolioCount}</div>
            <Link href="/portfolio" className="text-xs text-primary hover:underline mt-1 inline-block">View Portfolio</Link>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Activity (Last 7 Days)</CardTitle>
            <CardDescription>Words written per day</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            {history && history.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={history}>
                  <XAxis dataKey="date" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => new Date(val).toLocaleDateString(undefined, {weekday: 'short'})} />
                  <YAxis fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip cursor={{fill: 'var(--color-muted)'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                  <Bar dataKey="wordsWritten" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-muted-foreground">No recent activity</div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Skill Weaknesses</CardTitle>
            <CardDescription>Areas to focus your training</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            {summary.weakestSkills && summary.weakestSkills.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={summary.weakestSkills}>
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis dataKey="skillName" fontSize={12} />
                  <PolarRadiusAxis angle={30} domain={[0, 5]} />
                  <Radar name="Mastery" dataKey="masteryLevel" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.3} />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-muted-foreground">Not enough data to map skills</div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
