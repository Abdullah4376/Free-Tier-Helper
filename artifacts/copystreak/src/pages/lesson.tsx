import React from "react";
import { useParams } from "wouter";

export default function LessonDetail() {
  const { id } = useParams();
  
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Lesson {id}</h1>
      <p className="text-muted-foreground">Train your skills.</p>
    </div>
  );
}