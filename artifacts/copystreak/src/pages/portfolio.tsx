import { useState } from "react";
import { useListPortfolio, useDeletePortfolioItem } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trash2, ExternalLink, Calendar } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useQueryClient } from "@tanstack/react-query";
import { getListPortfolioQueryKey } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

export default function Portfolio() {
  const { data: items, isLoading } = useListPortfolio();
  const deleteMutation = useDeletePortfolioItem();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this piece?")) {
      deleteMutation.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListPortfolioQueryKey() });
          toast({ title: "Deleted successfully" });
        }
      });
    }
  };

  if (isLoading) {
    return <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
      {[1,2,3].map(i => <Skeleton key={i} className="h-64 w-full" />)}
    </div>;
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Portfolio</h1>
          <p className="text-muted-foreground mt-2">Your collection of winning copy.</p>
        </div>
      </div>

      {!items || items.length === 0 ? (
        <div className="text-center py-24 bg-muted/30 rounded-xl border border-dashed">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
            <ExternalLink className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Your portfolio is empty</h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Complete lessons and use the Sparring or Feedback tools to save your best work here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {items.map(item => (
            <Card key={item.id} className="flex flex-col overflow-hidden hover:shadow-md transition-shadow">
              <CardHeader className="pb-4 bg-muted/20">
                <div className="flex justify-between items-start">
                  <Badge variant="secondary" className="mb-2">{item.category}</Badge>
                  {item.overallScore && (
                    <Badge variant="default" className="bg-primary">Score: {item.overallScore}</Badge>
                  )}
                </div>
                <CardTitle className="line-clamp-1">{item.title}</CardTitle>
                <CardDescription className="flex items-center gap-1 text-xs">
                  <Calendar className="h-3 w-3" />
                  {new Date(item.createdAt).toLocaleDateString()}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-4 flex-1">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Final Copy</h4>
                    <p className="text-sm line-clamp-4 italic">"{item.afterCopy}"</p>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="border-t bg-muted/10 pt-4 flex justify-between">
                <div className="flex gap-2 flex-wrap">
                  {item.tags?.slice(0, 2).map(tag => (
                    <Badge key={tag} variant="outline" className="text-[10px] h-5">{tag}</Badge>
                  ))}
                  {item.tags && item.tags.length > 2 && (
                    <Badge variant="outline" className="text-[10px] h-5">+{item.tags.length - 2}</Badge>
                  )}
                </div>
                <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10 hover:text-destructive" onClick={() => handleDelete(item.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
