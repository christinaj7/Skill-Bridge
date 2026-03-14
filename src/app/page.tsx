"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Sparkles, Search, Briefcase, Zap, Star, Trophy, ArrowRight, Upload, Calendar, Clock, DollarSign, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { matchStudentToTasks } from "@/lib/matching";
import { toast } from "sonner";

export default function Home() {
  const [studentSkills, setStudentSkills] = useState<string[]>(["React", "TypeScript"]);
  const [newSkill, setNewSkill] = useState("");
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const matchedTasks = matchStudentToTasks(studentSkills);

  const addSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSkill && !studentSkills.includes(newSkill)) {
      setStudentSkills([...studentSkills, newSkill]);
      setNewSkill("");
      toast.success(`Skill "${newSkill}" added to your profile!`);
    }
  };

  const removeSkill = (skill: string) => {
    setStudentSkills(studentSkills.filter((s) => s !== skill));
    toast.error(`Removed "${skill}" from your skills.`);
  };

  const handleApply = (taskTitle: string) => {
    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 1500)),
      {
        loading: 'Submitting application...',
        success: `Successfully applied for: ${taskTitle}! 🚀`,
        error: 'Failed to submit application.',
      }
    );
    setSelectedTask(null);
  };

  const scrollToMarketplace = () => {
    document.getElementById('marketplace')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleUploadResume = () => {
    toast.info("Mock resume upload triggered. AI is analyzing...", {
      description: "In a real app, this would use a PDF parser + LLM extract logic."
    });
    setTimeout(() => {
      if (!studentSkills.includes("Node.js")) {
        setStudentSkills(prev => [...prev, "Node.js"]);
        toast.success("AI Analysis Complete: Added 'Node.js' to your skills!", {
          icon: <Sparkles className="w-4 h-4 text-indigo-400" />
        });
      } else {
        toast.success("AI Analysis Complete: Your profile is already sharp!");
      }
    }, 2500);
  };

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="px-6 pt-20 md:pt-32 text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/10 text-sm font-medium text-indigo-400">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>AI-Powered Micro-Internships</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight">
            Bridge the Gap Between <br />
            <span className="text-gradient">Learning and Industry</span>
          </h1>
          
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Gain real-world experience through bite-sized technical tasks. 
            Get matched with startups using AI and build your professional portfolio automatically.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button 
              size="lg" 
              onClick={scrollToMarketplace}
              className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-8 gap-2 group"
            >
              Start Your Journey <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={() => toast.info("Switching to Company view... (Coming soon)")}
              className="rounded-full px-8 glass border-white/10 hover:bg-white/5"
            >
              Hire Student Talent
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Marketplace Section */}
      <section id="marketplace" className="px-6 max-w-7xl mx-auto w-full space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-white">Marketplace</h2>
            <p className="text-slate-400">Discover short-term tasks that match your skills.</p>
          </div>
          
          <div className="flex gap-4 w-full md:w-auto">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <Input 
                className="pl-10 glass border-white/10 focus:ring-indigo-500" 
                placeholder="Search tasks..." 
                onKeyDown={(e) => e.key === 'Enter' && toast.info(`Searching for "${e.currentTarget.value}"...`)}
              />
            </div>
          </div>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="glass border-white/10 p-1 mb-8">
            <TabsTrigger value="all">All Tasks</TabsTrigger>
            <TabsTrigger value="recommended">AI Recommended</TabsTrigger>
            <TabsTrigger value="frontend">Frontend</TabsTrigger>
            <TabsTrigger value="backend">Backend</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {matchedTasks.map((task, index) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="glass border-white/10 hover:border-indigo-500/50 transition-all duration-300 group overflow-hidden h-full flex flex-col">
                    <CardHeader>
                      <div className="flex justify-between items-start mb-2">
                        <Badge variant="secondary" className="bg-indigo-500/10 text-indigo-400 border-indigo-500/20">
                          {task.matchScore}% Match
                        </Badge>
                        <span className="text-emerald-400 font-bold text-lg">${task.budget}</span>
                      </div>
                      <CardTitle className="text-white group-hover:text-indigo-400 transition-colors text-xl">
                        {task.title}
                      </CardTitle>
                      <CardDescription className="text-slate-400 line-clamp-2">
                        {task.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 flex-grow">
                      <div className="flex flex-wrap gap-2">
                        {task.requirements.map((req) => (
                          <Badge key={req} variant="outline" className="border-white/10 text-xs text-slate-300">
                            {req}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Briefcase className="w-3 h-3" />
                        {task.company} • 2 days ago
                      </div>
                    </CardContent>
                    <CardFooter className="pt-0">
                      <Button 
                        onClick={() => setSelectedTask(task)}
                        className="w-full bg-indigo-600/10 hover:bg-indigo-600 text-indigo-400 hover:text-white border border-indigo-500/30 transition-all"
                      >
                        View Details
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="recommended" className="mt-0">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {matchedTasks.filter(t => t.matchScore > 70).map((task) => (
                <Card key={task.id} className="glass border-indigo-500/30 h-full flex flex-col">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <Badge className="bg-indigo-500 text-white">High Match</Badge>
                      <span className="text-emerald-400 font-bold">${task.budget}</span>
                    </div>
                    <CardTitle className="text-white">{task.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-slate-400 text-sm mb-4">{task.description}</p>
                    <div className="flex flex-wrap gap-2">
                        {task.requirements.map((req) => (
                          <Badge key={req} variant="outline" className="border-white/10 text-xs text-slate-300">
                            {req}
                          </Badge>
                        ))}
                      </div>
                  </CardContent>
                  <CardFooter>
                     <Button 
                        onClick={() => setSelectedTask(task)}
                        className="w-full bg-indigo-600"
                      >
                        Details & Apply
                      </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </section>

      {/* Task Details Dialog */}
      <Dialog open={!!selectedTask} onOpenChange={(open) => !open && setSelectedTask(null)}>
        <DialogContent className="glass-dark border-white/10 sm:max-w-[600px] text-white overflow-hidden p-0 gap-0">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[80px] rounded-full -z-10" />
          
          {selectedTask && (
            <>
              <div className="p-8 space-y-6">
                <DialogHeader className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="bg-indigo-500/20 text-indigo-400 border-indigo-500/30">
                      {selectedTask.matchScore}% Match
                    </Badge>
                    <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                      <DollarSign className="w-4 h-4" />
                      <span>{selectedTask.budget}</span>
                    </div>
                  </div>
                  <DialogTitle className="text-3xl font-bold text-white leading-tight">
                    {selectedTask.title}
                  </DialogTitle>
                  <div className="flex items-center gap-4 text-sm text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <Briefcase className="w-4 h-4" />
                      <span>{selectedTask.company}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      <span>2 Weeks Duration</span>
                    </div>
                  </div>
                </DialogHeader>

                <div className="space-y-4">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Description</h4>
                  <p className="text-slate-300 leading-relaxed">
                    {selectedTask.description} Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                    Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </p>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Requirements</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedTask.requirements.map((req: string) => (
                      <div key={req} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                        {req}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4">
                   <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                      <p className="text-xs text-slate-500 uppercase">Difficulty</p>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((level) => (
                          <div 
                            key={level} 
                            className={`h-1.5 flex-grow rounded-full ${level <= selectedTask.difficulty ? 'bg-indigo-500' : 'bg-white/10'}`} 
                          />
                        ))}
                      </div>
                   </div>
                   <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                      <p className="text-xs text-slate-500 uppercase">Est. Time</p>
                      <p className="text-sm font-medium">10 - 15 Hours</p>
                   </div>
                </div>
              </div>

              <DialogFooter className="p-6 bg-white/5 border-t border-white/5 gap-3">
                <Button variant="ghost" onClick={() => setSelectedTask(null)} className="hover:bg-white/5 text-white">
                  Cancel
                </Button>
                <Button 
                  onClick={() => handleApply(selectedTask.title)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-8"
                >
                  Apply for Task
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* AI Profiler Section */}
      <section className="px-6 max-w-4xl mx-auto w-full">
        <div className="glass-dark p-8 rounded-3xl border border-white/5 space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[80px] rounded-full" />
          
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold text-white">Your AI Profile</h2>
            <p className="text-slate-400">Update your skills to improve your task recommendations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <div className="space-y-4">
                <label className="text-sm font-medium text-slate-300">Current Skills</label>
                <div className="flex flex-wrap gap-2">
                  <AnimatePresence>
                    {studentSkills.map((skill) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                      >
                        <Badge className="flex items-center gap-1 bg-indigo-500/20 text-indigo-300 border-indigo-500/30 pr-1">
                          {skill}
                          <button onClick={() => removeSkill(skill)} className="hover:bg-white/20 rounded-full p-0.5">
                            <Zap className="w-2 h-2" />
                          </button>
                        </Badge>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              <form onSubmit={addSkill} className="flex gap-2">
                <Input 
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="Add a skill (e.g. Node.js)" 
                  className="glass border-white/10"
                />
                <Button type="submit" variant="secondary">Add</Button>
              </form>
            </div>

            <div className="space-y-6 flex flex-col items-center justify-center p-6 bg-white/5 rounded-2xl border border-white/5">
              <div className="w-20 h-20 rounded-full bg-indigo-500/20 flex items-center justify-center mb-4">
                <Upload className="w-8 h-8 text-indigo-400" />
              </div>
              <div className="text-center">
                <h3 className="font-semibold text-white">AI Resume Analysis</h3>
                <p className="text-sm text-slate-500 mb-4">Upload your resume and let our AI extract your skills automatically.</p>
                <Button 
                  variant="outline" 
                  onClick={handleUploadResume}
                  className="glass border-white/10"
                >
                  Upload PDF
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gamification Stats */}
      <section className="px-6 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: Trophy, label: "XP Points", value: "2,450", color: "text-amber-500" },
          { icon: Star, label: "Skill Badges", value: "12 Earned", color: "text-indigo-400" },
          { icon: Zap, label: "Leaderboard", value: "Top 5%", color: "text-emerald-400" },
        ].map((stat, i) => (
          <div 
            key={i} 
            onClick={() => toast.info(`Viewing ${stat.label}... (Leaderboard active soon)`)}
            className="glass p-6 rounded-2xl border border-white/10 flex items-center gap-4 cursor-pointer hover:bg-white/5 transition-colors"
          >
            <div className={`p-3 rounded-xl bg-white/5 ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">{stat.label}</p>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
