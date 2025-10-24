import { Code, BookOpen, Briefcase, Users, TrendingUp, Award, Lightbulb, Target, CheckCircle, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center mb-6">
            <Code className="w-16 h-16 mr-4" />
            <h1 className="text-5xl font-bold">How to Become a Software Development Engineer</h1>
          </div>
          <p className="text-xl text-center text-blue-100 max-w-3xl mx-auto">
            Your comprehensive guide to launching and advancing your career as a Software Development Engineer
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <section className="mb-16">
          <div className="flex items-center mb-8">
            <Target className="w-10 h-10 text-blue-600 mr-4" />
            <h2 className="text-4xl font-bold text-gray-800">What is a Software Development Engineer?</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <Card className="bg-white shadow-lg">
              <CardContent className="pt-6">
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  A Software Development Engineer (SDE) is a professional who designs, develops, tests, and maintains software applications and systems. SDEs work across various domains including web development, mobile apps, cloud infrastructure, machine learning, and more. They combine technical expertise with problem-solving skills to build solutions that impact millions of users.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  The role requires continuous learning, collaboration with cross-functional teams, and the ability to translate business requirements into scalable technical solutions.
                </p>
              </CardContent>
            </Card>
            <div className="rounded-lg overflow-hidden shadow-xl">
              <img 
                src="/images/developer-coding.jpg" 
                alt="Software developer coding at desk with multiple monitors" 
                className="w-full h-full object-cover"
                onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x400/png'; }}
              />
            </div>
          </div>
        </section>

        <section className="mb-16">
          <div className="mb-8 rounded-lg overflow-hidden shadow-xl">
            <img 
              src="/images/learning-code.jpg" 
              alt="Person learning to code on laptop with books and coffee" 
              className="w-full h-80 object-cover"
              onError={(e) => { e.currentTarget.src = 'https://placehold.co/1200x400/png'; }}
            />
          </div>
          <div className="flex items-center mb-8">
            <BookOpen className="w-10 h-10 text-blue-600 mr-4" />
            <h2 className="text-4xl font-bold text-gray-800">Educational Foundation</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                  Formal Education
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <ArrowRight className="w-5 h-5 text-blue-600 mr-2 mt-1 flex-shrink-0" />
                    <span>Bachelor's degree in Computer Science, Software Engineering, or related field</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="w-5 h-5 text-blue-600 mr-2 mt-1 flex-shrink-0" />
                    <span>Master's degree for advanced positions or research roles</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="w-5 h-5 text-blue-600 mr-2 mt-1 flex-shrink-0" />
                    <span>Focus on data structures, algorithms, operating systems, and databases</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="w-5 h-5 text-blue-600 mr-2 mt-1 flex-shrink-0" />
                    <span>Participate in internships and co-op programs</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                  Self-Learning Path
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <ArrowRight className="w-5 h-5 text-blue-600 mr-2 mt-1 flex-shrink-0" />
                    <span>Online courses: Coursera, edX, Udacity, freeCodeCamp</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="w-5 h-5 text-blue-600 mr-2 mt-1 flex-shrink-0" />
                    <span>Coding bootcamps: intensive 12-16 week programs</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="w-5 h-5 text-blue-600 mr-2 mt-1 flex-shrink-0" />
                    <span>Build personal projects and contribute to open source</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="w-5 h-5 text-blue-600 mr-2 mt-1 flex-shrink-0" />
                    <span>Practice on LeetCode, HackerRank, CodeSignal</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-16">
          <div className="flex items-center mb-8">
            <Code className="w-10 h-10 text-blue-600 mr-4" />
            <h2 className="text-4xl font-bold text-gray-800">Essential Technical Skills</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-blue-50 to-white shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl">Programming Languages</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    Python
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    JavaScript/TypeScript
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    Java
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    C++
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    Go
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-indigo-50 to-white shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl">Frameworks & Tools</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></div>
                    React, Angular, Vue
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></div>
                    Node.js, Django, Spring
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></div>
                    Git & GitHub
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></div>
                    Docker & Kubernetes
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></div>
                    CI/CD pipelines
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-white shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl">Core Concepts</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                    Data Structures
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                    Algorithms
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                    System Design
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                    Database Design
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                    API Development
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-16">
          <div className="mb-8 rounded-lg overflow-hidden shadow-xl">
            <img 
              src="/images/career-growth.jpg" 
              alt="Career growth concept with business charts and planning" 
              className="w-full h-80 object-cover"
              onError={(e) => { e.currentTarget.src = 'https://placehold.co/1200x400/png'; }}
            />
          </div>
          <div className="flex items-center mb-8">
            <Briefcase className="w-10 h-10 text-blue-600 mr-4" />
            <h2 className="text-4xl font-bold text-gray-800">Career Path & Levels</h2>
          </div>
          <div className="space-y-6">
            <Card className="bg-white shadow-lg border-l-4 border-green-500">
              <CardHeader>
                <CardTitle className="text-2xl">Entry Level: SDE I / Junior Engineer</CardTitle>
                <CardDescription className="text-base">0-2 years of experience</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-3">
                  Focus on learning codebases, fixing bugs, implementing small features under guidance, and participating in code reviews. Build foundational skills in version control, testing, and documentation.
                </p>
                <p className="text-gray-600 font-semibold">Typical Salary Range: $70,000 - $120,000</p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-lg border-l-4 border-blue-500">
              <CardHeader>
                <CardTitle className="text-2xl">Mid Level: SDE II / Software Engineer</CardTitle>
                <CardDescription className="text-base">2-5 years of experience</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-3">
                  Own entire features or components, mentor junior engineers, participate in technical design discussions, and make architectural decisions for your domain. Demonstrate independence and technical leadership.
                </p>
                <p className="text-gray-600 font-semibold">Typical Salary Range: $100,000 - $180,000</p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-lg border-l-4 border-purple-500">
              <CardHeader>
                <CardTitle className="text-2xl">Senior Level: SDE III / Senior Engineer</CardTitle>
                <CardDescription className="text-base">5-8 years of experience</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-3">
                  Lead large projects, design complex systems, influence team technical direction, mentor multiple engineers, and collaborate across teams. Drive technical excellence and best practices.
                </p>
                <p className="text-gray-600 font-semibold">Typical Salary Range: $150,000 - $250,000</p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-lg border-l-4 border-orange-500">
              <CardHeader>
                <CardTitle className="text-2xl">Staff+ Level: Staff/Principal Engineer</CardTitle>
                <CardDescription className="text-base">8+ years of experience</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-3">
                  Set technical strategy for multiple teams or the entire organization, solve the most complex technical challenges, influence company-wide architecture, and serve as a technical authority.
                </p>
                <p className="text-gray-600 font-semibold">Typical Salary Range: $200,000 - $500,000+</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-16">
          <div className="flex items-center mb-8">
            <Lightbulb className="w-10 h-10 text-blue-600 mr-4" />
            <h2 className="text-4xl font-bold text-gray-800">Interview Preparation</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-white shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-700">Technical Interviews</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg text-gray-800 mb-2">Coding Rounds</h3>
                  <p className="text-gray-700">
                    Practice 200-300 LeetCode problems focusing on arrays, strings, trees, graphs, dynamic programming, and system design. Master time and space complexity analysis.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-800 mb-2">System Design</h3>
                  <p className="text-gray-700">
                    Learn to design scalable systems like URL shorteners, social media feeds, messaging apps. Understand load balancing, caching, databases, and microservices.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-800 mb-2">Resources</h3>
                  <ul className="text-gray-700 space-y-1">
                    <li>• Cracking the Coding Interview</li>
                    <li>• System Design Interview by Alex Xu</li>
                    <li>• Grokking the System Design Interview</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-indigo-700">Behavioral Interviews</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg text-gray-800 mb-2">STAR Method</h3>
                  <p className="text-gray-700">
                    Structure answers using Situation, Task, Action, Result. Prepare stories about challenges, teamwork, leadership, failure, and conflict resolution.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-800 mb-2">Common Questions</h3>
                  <ul className="text-gray-700 space-y-1">
                    <li>• Tell me about a challenging project</li>
                    <li>• How do you handle disagreements?</li>
                    <li>• Describe a time you failed</li>
                    <li>• Why do you want to work here?</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-800 mb-2">Company Research</h3>
                  <p className="text-gray-700">
                    Understand the company's products, culture, tech stack, and recent news. Prepare thoughtful questions about team dynamics and growth opportunities.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-16">
          <div className="mb-8 rounded-lg overflow-hidden shadow-xl">
            <img 
              src="/images/team-collaboration.jpg" 
              alt="Team of software engineers collaborating in modern office" 
              className="w-full h-80 object-cover"
              onError={(e) => { e.currentTarget.src = 'https://placehold.co/1200x400/png'; }}
            />
          </div>
          <div className="flex items-center mb-8">
            <Users className="w-10 h-10 text-blue-600 mr-4" />
            <h2 className="text-4xl font-bold text-gray-800">Soft Skills That Matter</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl">Communication</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-blue-50">
                  Clearly explain technical concepts to both technical and non-technical stakeholders. Write clear documentation and participate effectively in meetings.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-indigo-500 to-indigo-600 text-white shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl">Collaboration</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-indigo-50">
                  Work effectively in cross-functional teams with designers, product managers, and other engineers. Give and receive constructive feedback.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl">Problem Solving</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-purple-50">
                  Break down complex problems into manageable pieces. Think critically and creatively to find optimal solutions under constraints.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-pink-500 to-pink-600 text-white shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl">Adaptability</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-pink-50">
                  Embrace new technologies and methodologies. Stay current with industry trends and continuously update your skill set.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-16">
          <div className="flex items-center mb-8">
            <TrendingUp className="w-10 h-10 text-blue-600 mr-4" />
            <h2 className="text-4xl font-bold text-gray-800">Building Your Portfolio</h2>
          </div>
          <Card className="bg-white shadow-lg">
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 mb-3 flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                    Personal Projects
                  </h3>
                  <p className="text-gray-700 ml-9">
                    Build 3-5 substantial projects that showcase different skills. Examples: full-stack web app, mobile app, CLI tool, data visualization dashboard, or machine learning model. Deploy them and write detailed README files.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 mb-3 flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                    Open Source Contributions
                  </h3>
                  <p className="text-gray-700 ml-9">
                    Contribute to popular open source projects on GitHub. Start with good first issues, fix bugs, improve documentation, or add features. This demonstrates collaboration skills and code quality.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 mb-3 flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                    Technical Writing
                  </h3>
                  <p className="text-gray-700 ml-9">
                    Write blog posts about technical topics, create tutorials, or document your learning journey. This improves communication skills and builds your personal brand.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 mb-3 flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                    GitHub Profile
                  </h3>
                  <p className="text-gray-700 ml-9">
                    Maintain an active GitHub profile with clean, well-documented code. Pin your best projects, write comprehensive README files, and keep your contribution graph active.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-16">
          <div className="flex items-center mb-8">
            <Award className="w-10 h-10 text-blue-600 mr-4" />
            <h2 className="text-4xl font-bold text-gray-800">Top Companies Hiring SDEs</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-blue-700">Big Tech (FAANG+)</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-700">
                  <li>• Meta (Facebook)</li>
                  <li>• Amazon</li>
                  <li>• Apple</li>
                  <li>• Netflix</li>
                  <li>• Google</li>
                  <li>• Microsoft</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-indigo-700">High-Growth Startups</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-700">
                  <li>• Stripe</li>
                  <li>• Airbnb</li>
                  <li>• Uber</li>
                  <li>• DoorDash</li>
                  <li>• Coinbase</li>
                  <li>• Databricks</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-purple-700">Other Top Employers</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-700">
                  <li>• LinkedIn</li>
                  <li>• Salesforce</li>
                  <li>• Adobe</li>
                  <li>• Oracle</li>
                  <li>• IBM</li>
                  <li>• VMware</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-16">
          <Card className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-xl">
            <CardHeader>
              <CardTitle className="text-3xl">Key Takeaways</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-lg">
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 mr-3 mt-1 flex-shrink-0" />
                  <span>Start with a strong foundation in computer science fundamentals and programming</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 mr-3 mt-1 flex-shrink-0" />
                  <span>Build real projects and contribute to open source to gain practical experience</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 mr-3 mt-1 flex-shrink-0" />
                  <span>Practice coding problems daily and prepare thoroughly for technical interviews</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 mr-3 mt-1 flex-shrink-0" />
                  <span>Develop soft skills like communication, collaboration, and problem-solving</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 mr-3 mt-1 flex-shrink-0" />
                  <span>Stay curious and commit to continuous learning throughout your career</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 mr-3 mt-1 flex-shrink-0" />
                  <span>Network with other engineers and participate in the tech community</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="text-center py-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Becoming a Software Development Engineer is a rewarding career path that offers continuous learning, creative problem-solving, and the opportunity to build products that impact millions of people.
          </p>
          <div className="flex justify-center gap-4">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg">
              Start Learning Today
            </Button>
            <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg">
              Explore Resources
            </Button>
          </div>
        </section>
      </main>

      <footer className="bg-gray-800 text-white py-8 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-300">
            Built with React, TypeScript, and Tailwind CSS
          </p>
          <p className="text-gray-400 mt-2">
            Your guide to becoming a successful Software Development Engineer
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
