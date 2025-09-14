import { Card, CardContent, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Mail, Phone, MapPin, Calendar, Building, User, Download, Printer, Share2, ArrowLeft } from "lucide-react";
import image_3d4bbcad7b94667a7ece07795233c1ba07c22f4a from 'figma:asset/3d4bbcad7b94667a7ece07795233c1ba07c22f4a.png';
import crewmeisterLogo from 'figma:asset/4f0270a1e7270954ba0e8b658130f76e3af74efe.png';

export default function CoverLetter() {
  // Export functions
  const handlePrintToPDF = () => {
    window.print();
  };

  const handleCopyURL = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      alert('Cover Letter URL copied to clipboard!');
    } catch (err) {
      alert('Failed to copy URL. Please copy manually: ' + window.location.href);
    }
  };

  const handleDownloadHTML = () => {
    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Nassim Ayadi - Cover Letter - Crewmeister</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
    ${document.querySelector('.max-w-4xl').outerHTML}
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nassim-ayadi-cover-letter-crewmeister.html';
    document.body.appendChild(a);
    a.click();
    URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  const currentDate = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="max-w-4xl mx-auto bg-white min-h-screen">
      {/* Navigation & Export Controls */}
      <div className="fixed top-4 left-4 z-50 print:hidden">
        <Button
          onClick={() => window.location.reload()}
          variant="outline"
          className="bg-white shadow-lg"
          size="sm"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Newsletter
        </Button>
      </div>

      {/* Export Controls - Only visible on screen, hidden when printing */}
      <div className="fixed top-4 right-4 z-50 flex gap-2 print:hidden">
        <Button
          onClick={handlePrintToPDF}
          className="bg-orange-600 hover:bg-orange-700 text-white shadow-lg"
          size="sm"
        >
          <Printer className="w-4 h-4 mr-2" />
          Print/PDF
        </Button>
        <Button
          onClick={handleCopyURL}
          variant="outline"
          className="bg-white shadow-lg"
          size="sm"
        >
          <Share2 className="w-4 h-4 mr-2" />
          Share URL
        </Button>
        <Button
          onClick={handleDownloadHTML}
          variant="outline"
          className="bg-white shadow-lg"
          size="sm"
        >
          <Download className="w-4 h-4 mr-2" />
          Download HTML
        </Button>
      </div>

      {/* Header with Contact Info */}
      <div className="p-8 bg-white border-b-2 border-orange-100">
        <div className="flex items-start justify-between gap-8 mb-6">
          <div className="flex-1">
            <h1 className="text-3xl mb-2 text-gray-900">Nassim Ayadi</h1>
            <p className="text-lg text-gray-600 mb-4">Software Engineering Student</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-orange-600" />
                <span>nassim.ayadi.main@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-orange-600" />
                <span>(+216) 56 554 661</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-orange-600" />
                <span>Tunis, Tunisia (Relocating to Germany)</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-orange-600" />
                <span>{currentDate}</span>
              </div>
            </div>
          </div>
          <div className="flex-shrink-0">
            <img 
              src={image_3d4bbcad7b94667a7ece07795233c1ba07c22f4a} 
              alt="Nassim Ayadi" 
              className="w-24 h-24 rounded-full border-2 border-orange-200 object-cover"
            />
          </div>
        </div>

        {/* Company Info */}
        <div className="flex items-center gap-4">
          <img 
            src={crewmeisterLogo} 
            alt="Crewmeister Logo" 
            className="w-16 h-16 rounded-lg border border-gray-200 object-contain p-2"
          />
          <div>
            <h2 className="text-xl">Crewmeister GmbH</h2>
            <p className="text-gray-600">Hiring Team</p>
            <p className="text-gray-600">Software Development Department</p>
          </div>
        </div>
      </div>

      {/* Main Letter Content */}
      <div className="p-8">
        <Card className="border-l-4 border-l-orange-600 shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-3 mb-4">
              <Building className="w-6 h-6 text-orange-600" />
              <h2 className="text-2xl">Application for Software Developer Internship Position</h2>
            </div>
            <p className="text-lg text-gray-700">
              <strong>Subject:</strong> Final-Year Internship Application - Backend Development Specialist
            </p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Opening Paragraph */}
            <div>
              <p className="mb-4">
                <strong>Dear Crewmeister Hiring Team,</strong>
              </p>
              <p>
                I am writing to express my strong interest in the Software Developer internship position at Crewmeister. As a final-year Software Engineering student at INSAT with extensive hands-on experience in backend development, I am excited about the opportunity to contribute to your innovative time tracking and workforce management solutions while completing my degree requirements.
              </p>
            </div>

            <Separator />

            {/* Technical Alignment Section */}
            <div>
              <h3 className="text-xl mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Perfect Technical Alignment
              </h3>
              
              <p className="mb-4">
                Your job requirements align exceptionally well with my technical background and experience:
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="bg-orange-50 border-orange-200">
                  <CardHeader className="pb-3">
                    <h4>Programming Languages & Frameworks</h4>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm mb-3">
                      <strong>Your Requirement:</strong> Experience in Python, Java, C#, JavaScript, PHP, or any other language
                    </p>
                    <p className="text-sm mb-3">
                      <strong>My Experience:</strong> Proficient in Java, JavaScript, TypeScript, Python, PHP, and C++
                    </p>
                    <div className="flex flex-wrap gap-1">
                      <Badge variant="secondary" className="text-xs">Java</Badge>
                      <Badge variant="secondary" className="text-xs">Spring Boot</Badge>
                      <Badge variant="secondary" className="text-xs">JavaScript</Badge>
                      <Badge variant="secondary" className="text-xs">React</Badge>
                      <Badge variant="secondary" className="text-xs">Python</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-blue-50 border-blue-200">
                  <CardHeader className="pb-3">
                    <h4>Database & Backend Expertise</h4>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm mb-3">
                      <strong>Your Requirement:</strong> Experience with SQL, MySQL, PostgreSQL, MongoDB, backend development
                    </p>
                    <p className="text-sm mb-3">
                      <strong>My Experience:</strong> Extensive work with PostgreSQL, MongoDB, SQL Server, and API development
                    </p>
                    <div className="flex flex-wrap gap-1">
                      <Badge variant="secondary" className="text-xs">PostgreSQL</Badge>
                      <Badge variant="secondary" className="text-xs">MongoDB</Badge>
                      <Badge variant="secondary" className="text-xs">SQL Server</Badge>
                      <Badge variant="secondary" className="text-xs">API Design</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-green-50 border-green-200">
                  <CardHeader className="pb-3">
                    <h4>DevOps & Cloud Technologies</h4>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm mb-3">
                      <strong>Your Requirement:</strong> Git, CI/CD, DevOps tools, cloud platforms (AWS, Azure, Google Cloud)
                    </p>
                    <p className="text-sm mb-3">
                      <strong>My Experience:</strong> Hands-on with Jenkins CI/CD, Docker, Kubernetes, Git workflows
                    </p>
                    <div className="flex flex-wrap gap-1">
                      <Badge variant="secondary" className="text-xs">Jenkins</Badge>
                      <Badge variant="secondary" className="text-xs">Docker</Badge>
                      <Badge variant="secondary" className="text-xs">Kubernetes</Badge>
                      <Badge variant="secondary" className="text-xs">Git</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-purple-50 border-purple-200">
                  <CardHeader className="pb-3">
                    <h4>Academic & Professional Foundation</h4>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm mb-3">
                      <strong>Your Requirement:</strong> Computer Science/IT degree, problem-solving passion
                    </p>
                    <p className="text-sm mb-3">
                      <strong>My Background:</strong> Software Engineering degree (INSAT), 1.5+ years professional experience
                    </p>
                    <div className="flex flex-wrap gap-1">
                      <Badge variant="secondary" className="text-xs">INSAT</Badge>
                      <Badge variant="secondary" className="text-xs">Software Engineering</Badge>
                      <Badge variant="secondary" className="text-xs">Professional Experience</Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <Separator />

            {/* Relevant Experience Section */}
            <div>
              <h3 className="text-xl mb-4">Why I'm the Perfect Fit for Crewmeister</h3>
              
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-4 rounded-lg border border-orange-200">
                  <h4 className="mb-2">🔒 Security & Compliance Experience</h4>
                  <p className="text-sm">
                    At PredictorEarct, I developed Spring Boot APIs with advanced user permissions systems, preventing unauthorized access across 12 modules and achieving 99% security compliance. This experience is directly relevant to Crewmeister's need for secure time tracking systems that comply with German minimum wage documentation requirements.
                  </p>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
                  <h4 className="mb-2">📊 Large-Scale Data Management</h4>
                  <p className="text-sm">
                    I successfully migrated 10,000+ records from MySQL to Supabase with 99% data integrity, and built JPA entities managing complex relational databases. This experience handling large datasets is valuable for Crewmeister's workforce management systems that process extensive employee data.
                  </p>
                </div>

                <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
                  <h4 className="mb-2">⚡ Performance Optimization</h4>
                  <p className="text-sm">
                    Through my microservices migration project, I reduced average response time by 30% and implemented API Gateway routing strategies. My Big Data project with Apache Spark demonstrates my ability to build scalable systems that can handle real-time processing—essential for time tracking applications.
                  </p>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200">
                  <h4 className="mb-2">🚀 Modern Development Practices</h4>
                  <p className="text-sm">
                    I've implemented complete CI/CD pipelines using Jenkins, Docker, and Kubernetes, reducing deployment time by 60%. My experience with Agile methodologies and collaborative development makes me ready to contribute immediately to your cross-functional teams.
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Germany Relocation & Language Section */}
            <div>
              <h3 className="text-xl mb-4">Relocation & Language Readiness</h3>
              <p className="mb-4">
                I am fully committed to relocating to Germany for this internship opportunity. As a Software Engineering student, I understand the importance of immersing myself in Germany's innovative tech ecosystem. I am fluent in English and actively learning German to better integrate into the local tech community and contribute more effectively to Crewmeister's mission.
              </p>
              <p>
                My internship timeline aligns perfectly with completing my final year requirements while providing substantial value to your development team through my proven track record of delivering high-quality, secure, and scalable backend solutions.
              </p>
            </div>

            <Separator />

            {/* Closing Section */}
            <div>
              <h3 className="text-xl mb-4">Ready to Contribute from Day One</h3>
              <p className="mb-4">
                What excites me most about Crewmeister is your commitment to solving real business problems through innovative technology. Your time tracking solutions directly impact businesses globally, and I'm eager to contribute my backend development expertise, security implementation experience, and passion for building robust systems to help achieve your goals.
              </p>
              
              <p className="mb-6">
                I would welcome the opportunity to discuss how my technical skills, professional experience, and enthusiasm for problem-solving can benefit your development team. Thank you for considering my application.
              </p>

              <div className="flex flex-col gap-2">
                <p><strong>Sincerely,</strong></p>
                <p><strong>Nassim Ayadi</strong></p>
                <p className="text-sm text-gray-600">Software Engineering Student | Backend Developer</p>
              </div>
            </div>

            {/* Attachments Note */}
            <div className="bg-gray-50 p-4 rounded-lg border">
              <h4 className="mb-2">📎 Attachments & Additional Resources</h4>
              <ul className="text-sm space-y-1">
                <li>• Interactive Portfolio Newsletter (showcasing projects and experience)</li>
                <li>• Complete CV with detailed project descriptions</li>
                <li>• GitHub repository links with code samples</li>
                <li>• Professional references available upon request</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <div className="p-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white text-center">
        <p>This cover letter demonstrates my alignment with Crewmeister's technical requirements and company values.</p>
        <p className="mt-2">Ready to contribute to innovative workforce management solutions in Germany.</p>
      </div>
    </div>
  );
}