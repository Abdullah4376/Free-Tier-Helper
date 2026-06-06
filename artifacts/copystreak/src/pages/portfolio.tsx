import { useListPortfolio, useDeletePortfolioItem } from "@workspace/api-client-react";
import { Trash2, Calendar, FolderOpen } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useQueryClient } from "@tanstack/react-query";
import { getListPortfolioQueryKey } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

export default function Portfolio() {
  const { data: items, isLoading } = useListPortfolio();
  const deleteMutation = useDeletePortfolioItem();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const handleDelete = (id: number) => {
    if (confirm("Delete this piece from your portfolio?")) {
      deleteMutation.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListPortfolioQueryKey() });
          toast({ title: "Deleted successfully" });
        }
      });
    }
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {[1, 2, 3].map(i => (
          <div key={i} className="glass-card rounded-2xl h-64 animate-shimmer" />
        ))}
      </div>
    );
  }

  const empty = !items || items.length === 0;

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <div className="flex justify-between items-end animate-slide-up">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-white">Portfolio</h1>
          <p className="text-white/40 text-sm mt-1">Your collection of winning copy.</p>
        </div>
        {!empty && (
          <div
            className="text-[11px] font-bold px-3 py-1.5 rounded-full"
            style={{ background: "rgba(249,115,22,0.1)", color: "#fb923c", border: "1px solid rgba(249,115,22,0.2)" }}
          >
            {items!.length} {items!.length === 1 ? "piece" : "pieces"}
          </div>
        )}
      </div>

      {empty ? (
        <div
          className="rounded-2xl py-24 flex flex-col items-center justify-center text-center animate-bounce-in"
          style={{ background: "rgba(255,255,255,0.02)", border: "1px dashed rgba(255,255,255,0.1)" }}
        >
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl mb-5"
            style={{ background: "rgba(249,115,22,0.08)", border: "1px solid rgba(249,115,22,0.15)" }}
          >
            📁
          </div>
          <h2 className="text-2xl font-black text-white mb-2">Empty for now</h2>
          <p className="text-white/40 text-sm max-w-md mb-6 leading-relaxed">
            Complete lessons or use Sparring and AI Feedback to save your best work here.
          </p>
          <Link href="/learn">
            <button className="btn-glow font-bold text-white px-5 py-2.5 rounded-xl text-sm flex items-center gap-2">
              <FolderOpen className="w-4 h-4" />
              Start a Lesson →
            </button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {items!.map((item, i) => {
            const score = item.overallScore;
            const scoreColor = !score ? null : score >= 80 ? "#22c55e" : score >= 60 ? "#f59e0b" : "#ef4444";

            return (
              <div
                key={item.id}
                className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-1 transition-all duration-300 animate-bounce-in flex flex-col"
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                {/* Card header */}
                <div
                  className="p-5 relative overflow-hidden"
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: "radial-gradient(ellipse at top left, rgba(249,115,22,0.1) 0%, transparent 60%)" }}
                  />
                  <div className="flex items-start justify-between gap-3 relative">
                    <span
                      className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shrink-0"
                      style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.08)" }}
                    >
                      {item.category}
                    </span>
                    {score && scoreColor && (
                      <div
                        className="text-xs font-black px-2.5 py-1 rounded-full shrink-0"
                        style={{ background: `${scoreColor}18`, color: scoreColor, border: `1px solid ${scoreColor}33` }}
                      >
                        {score}/100
                      </div>
                    )}
                  </div>
                  <h3 className="font-black text-white text-base mt-3 line-clamp-1 relative">{item.title}</h3>
                  <div className="flex items-center gap-1 text-[11px] text-white/25 mt-1 relative">
                    <Calendar className="w-3 h-3" />
                    {new Date(item.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
                  </div>
                </div>

                {/* Copy preview */}
                <div className="p-5 flex-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-white/25 mb-2">Final Copy</div>
                  <p className="text-sm text-white/50 line-clamp-4 leading-relaxed italic">"{item.afterCopy}"</p>
                </div>

                {/* Footer */}
                <div
                  className="px-5 py-4 flex items-center justify-between"
                  style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <div className="flex gap-1.5 flex-wrap">
                    {item.tags?.slice(0, 2).map(tag => (
                      <span
                        key={tag}
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                        style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.35)", border: "1px solid rgba(255,255,255,0.08)" }}
                      >
                        {tag}
                      </span>
                    ))}
                    {item.tags && item.tags.length > 2 && (
                      <span
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                        style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.25)" }}
                      >
                        +{item.tags.length - 2}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="text-white/20 hover:text-red-400 transition-colors p-1.5 rounded-lg hover:bg-red-500/10"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
