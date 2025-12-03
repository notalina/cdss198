import React from 'react';
import { BookOpen, Users, Brain, Target, Zap, MessageCircle, Feather } from 'lucide-react';
import { Topic } from './types';

export const REFLECTION_TOPICS: Topic[] = [
  {
    id: 1,
    title: "Active Listening",
    icon: <MessageCircle className="w-6 h-6" />,
    prompt: "True listening requires the suspension of self.",
    content: (
      <div className="space-y-4">
        <p>Active listening is when you not only hear what someone is saying, but also attune to their thoughts and feelings. It turns a conversation into an active, non-competitive, two-way interaction</p>
        <ul className="list-disc pl-5 space-y-2 marker:text-rose-400">
          <li><strong>Cognitive:</strong> Paying attention to all the information, both explicit and implicit, that you are receiving from the other person, comprehending, and integrating that information.</li>
          <li><strong>Emotional:</strong> Staying calm and compassionate during the conversation, including managing any emotional reactions (annoyance, boredom) you might experience.</li>
          <li><strong>Behavioral:</strong> Conveying interest and comprehension verbally and nonverbally.</li>
        </ul>
      </div>
    ),
    position: { x: 20, y: 30 }
  },
  {
    id: 2,
    title: "Clifton Strengths",
    icon: <Zap className="w-6 h-6" />,
    prompt: "Harnessing unique talents into performance.",
    content: (
      <div className="space-y-4">
        <p>Your signature themes are your paintbrush in this watercolor world.</p>
        <ul className="list-disc pl-5 space-y-2 marker:text-rose-400">
          <li><strong>Analytical:</strong> Searching for reasons and causes. Thinking about all the factors that might affect a situation.</li>
          <li><strong>Adaptability:</strong> Living in the “now.” I discover my future one choice at a time.</li>
          <li><strong>Restorative:</strong> Adept at dealing with problems. Good at figuring out what is wrong and resolving it.</li>
          <li><strong>Relator:</strong> Enjoying close relationships with others. Finding deep satisfaction in working hard with friends.</li>
          <li><strong>Ideation:</strong> Fascinated by ideas. I am able to find connections between seemingly disparate phenomena.</li>
        </ul>
      </div>
    ),
    position: { x: 50, y: 15 }
  },
  {
    id: 3,
    title: "Cognitive Biases",
    icon: <Brain className="w-6 h-6" />,
    prompt: "The ripples that distort our view.",
    content: (
      <div className="space-y-4">
        <p>How We Can Think Better</p>
        <ul className="list-disc pl-5 space-y-2 marker:text-rose-400">
          <li><strong>Recognize</strong> that we all have biases</li>
          <li><strong>Increase</strong> awareness and spot biases when making decisions</li>
          <li><strong>Utilize</strong> decision-making frameworks</li>
          <li><strong>Explore</strong> your strengths and vulnerabilities</li>
          <li><strong>Practice</strong> active listening, understanding, and empathy</li>
          <li><strong>Use</strong> multiple communication channels and provide clear explanations</li>
          <li><strong>Prioritize</strong>, <strong>summarize</strong> information, and <strong>break down</strong> information</li>
          <li><strong>Address</strong> concerns and objections</li>
          <li><strong>Use</strong> analogies, examples, and storytelling</li>
        </ul>
      </div>
    ),
    position: { x: 80, y: 30 }
  },
  {
    id: 4,
    title: "Storytelling",
    icon: <BookOpen className="w-6 h-6" />,
    prompt: "Ink on paper, etching memory into emotion.",
    content: (
      <div className="space-y-4">
        <p>Storytelling is how ideas come alive. More than facts or slides, stories connect logic with emotion by showing real struggle, doubt, and change.</p>
        <p>When we share honest narratives that include obstacles and growth, people listen more deeply and remember longer. Storytelling builds trust, inspires action, and helps us understand both others and ourselves.</p>
      </div>
    ),
    position: { x: 35, y: 60 }
  },
  {
    id: 5,
    title: "Partnering",
    icon: <Users className="w-6 h-6" />,
    prompt: "Roots entangled beneath the surface.",
    content: (
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-3 font-serif text-lg text-stone-700 bg-stone-50/50 p-6 rounded border border-stone-200 my-4">
          <span className="italic font-bold text-xl">Trust</span>
          <span className="text-xl">=</span>
          <div className="flex flex-col items-center">
            <div className="border-b-2 border-stone-400 px-4 pb-2 mb-1 text-center italic">
              Credibility + Reliability + Intimacy
            </div>
            <div className="pt-1 text-center italic">
              Self-Orientation
            </div>
          </div>
        </div>
        <p>Networking is not about self-promotion. It is about building quiet, steady bridges before you need to cross them. By reaching out early, seeking diverse connections, and offering value in return, you learn faster, avoid hidden pitfalls, and grow with stronger support. True networks thrive on curiosity, courage, and reciprocity, turning individual effort into shared momentum.</p>
      </div>
    ),
    position: { x: 70, y: 60 }
  },
  {
    id: 6,
    title: "Teaming",
    icon: <Feather className="w-6 h-6" />,
    prompt: "Moving together with the current.",
    content: (
      <div className="space-y-4">
        <p>Most high-performing teams go through five stages of team development.</p>
        <ul className="list-disc pl-5 space-y-2 marker:text-rose-400">
          <li><strong>Forming:</strong> where the team first comes together, marked by uncertainty, polite interactions, and a search for direction and leadership.</li>
          <li><strong>Storming:</strong> follows as personalities and opinions clash, causing conflict, competition, and potential drops in performance as members navigate differences.</li>
          <li><strong>Norming:</strong> emerges once conflicts begin to resolve, roles become clear, trust grows, and collaboration strengthens.</li>
          <li><strong>Performing:</strong> when the team reaches peak effectiveness — members are aligned, productive, and able to handle challenges constructively.</li>
          <li><strong>Adjourning:</strong> where the team completes its work, reflects on accomplishments, and disbands, often with a mix of closure and transition.</li>
        </ul>
      </div>
    ),
    position: { x: 15, y: 75 }
  },
  {
    id: 7,
    title: "Performance",
    icon: <Target className="w-6 h-6" />,
    prompt: "The bloom at the right season.",
    content: (
      <div className="space-y-4">
        <p>The 12 elements of engagement</p>
        <ul className="list-disc pl-5 space-y-2 marker:text-rose-400">
          <li>This last year, I’ve had opportunities at work to learn and grow</li>
          <li>In the last six months, someone at work has talked to me about my progress</li>
          <li>I have a best friend at work</li>
          <li>My associates or fellow employees are committed to doing quality work</li>
          <li>The mission or purpose of my company makes me feel my job is important</li>
          <li>At work, my opinions seem to count</li>
          <li>There is someone at work who encourages my development</li>
          <li>My supervisor, or someone at work, seems to care about me as a person</li>
          <li>In the last seven days, I have received recognition or praise for doing good work</li>
          <li>At work, I have the opportunity to do what I do best every day</li>
          <li>I have the materials and equipment I need to do my work right</li>
          <li>I know what is expected of me at work</li>
        </ul>
      </div>
    ),   
    position: { x: 85, y: 80 }
  }
];