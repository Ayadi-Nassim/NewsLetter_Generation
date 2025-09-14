import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Separator } from "./ui/separator";
import { Mail, Phone, Github, Linkedin, MapPin, Calendar, Code, Database, Server, Globe, Download, Printer, Share2 } from "lucide-react";
import { languageContent } from '../utils/language-content';

interface CompanyConfig {
  companyName: string;
  companyDescription: string;
  primaryColor: string;
  companyLogo: string;
  language: 'en' | 'fr';
}

interface DynamicNewsletterProps {
  config: CompanyConfig;
  language: 'en' | 'fr';
}

export default function DynamicNewsletter({ config, language }: DynamicNewsletterProps) {
  const content = languageContent[language];
  // Helper function to generate color variations
  const getColorVariations = (primaryColor: string) => {
    return {
      primary: primaryColor,
      light: primaryColor + '20', // 20% opacity
      lighter: primaryColor + '10', // 10% opacity
      border: primaryColor + '40', // 40% opacity
      gradient: `linear-gradient(to right, ${primaryColor}, ${primaryColor}dd)`, // Darker gradient
    };
  };

  const colors = getColorVariations(config.primaryColor);

  // Export functions
  const handlePrintToPDF = () => {
    window.print();
  };

  const handleCopyURL = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      alert('Newsletter URL copied to clipboard!');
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
    <title>Nassim Ayadi - Newsletter - ${config.companyName}</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
    ${document.querySelector('.max-w-4xl')?.outerHTML}
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nassim-ayadi-newsletter-${config.companyName.toLowerCase().replace(/\s+/g, '-')}.html`;
    document.body.appendChild(a);
    a.click();
    URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  const projects = content.projects;

  const workExperience = content.workExperience;

  const skills = content.skills;

  return (
    <div className="max-w-4xl mx-auto bg-white">
      {/* Export Controls - Only visible on screen, hidden when printing */}
      <div className="fixed top-4 right-4 z-50 flex gap-2 print:hidden">
        <Button
          onClick={handlePrintToPDF}
          className="text-white shadow-lg"
          style={{ backgroundColor: config.primaryColor }}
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
      
      {/* Header */}
      <div 
        className="text-white p-8"
        style={{ background: colors.gradient }}
      >
        <div className="flex items-start justify-between gap-8">
          <div className="flex-1">
            <h1 className="text-3xl mb-2">{content.title}</h1>
            <p className="text-xl mb-2">
              {content.subtitle}
            </p>
            <p className="mb-4 max-w-2xl text-sm">
              {content.description}
            </p>
            <p className="mb-6 max-w-2xl">
              {content.intro} {config.companyName}.
            </p>
            
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>{content.contactInfo.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>{content.contactInfo.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>{content.contactInfo.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Linkedin className="w-4 h-4" />
                <a href="https://www.linkedin.com/in/nassim-ayadi-78aa2225a" target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {content.contactInfo.linkedin}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Github className="w-4 h-4" />
                <a href="https://github.com/Ayadi-Nassim" target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {content.contactInfo.github}
                </a>
              </div>
            </div>
          </div>
          
          {/* Profile and Company Logo Section */}
          <div className="flex-shrink-0 flex items-center gap-6">
            {/* Profile Image */}
            <div className="flex flex-col items-center">
              <img 
                src='src\assets\nassim-photo.jpg' 
                alt="Nassim Ayadi" 
                className="w-28 h-28 rounded-lg border-4 border-white/20 object-cover"
              />
            </div>
            {/* Company Logo */}
            {config.companyLogo && (
              <div className="flex flex-col items-center">
              <img 
                src={config.companyLogo} 
                alt={`${config.companyName} logo`}  
                className="w-28 h-28 rounded-lg border-4 border-white/20 object-cover"
              />
            </div>
            )}
          </div>
        </div>
      </div>

      {/* Introduction Section */}
      <div className="p-8" style={{ backgroundColor: colors.lighter }}>
        <Card>
          <CardHeader>
            <h2 className="text-2xl flex items-center gap-2">
              <Globe className="w-6 h-6" style={{ color: config.primaryColor }} />
              Why {config.companyName}?
            </h2>
          </CardHeader>
          <CardContent>
            <p className="mb-4">
              As a software engineering student with extensive backend development experience, I'm excited about the opportunity to contribute to {config.companyName}. {config.companyDescription}
            </p>
            <p className="mb-4">
              Having worked with Spring Boot APIs, database migrations, and security implementations, I understand the importance of reliable, efficient systems that meet modern business requirements—exactly what {config.companyName} delivers to its clients.
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" style={{ backgroundColor: colors.lighter, color: config.primaryColor }}>
                API Development
              </Badge>
              <Badge variant="secondary" style={{ backgroundColor: colors.lighter, color: config.primaryColor }}>
                Database Optimization
              </Badge>
              <Badge variant="secondary" style={{ backgroundColor: colors.lighter, color: config.primaryColor }}>
                Security Compliance
              </Badge>
              <Badge variant="secondary" style={{ backgroundColor: colors.lighter, color: config.primaryColor }}>
                Microservices
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Current Work Experience */}
      <div className="p-8">
        <h2 className="text-2xl mb-6 flex items-center gap-2">
          <Server className="w-6 h-6" style={{ color: config.primaryColor }} />
          Professional Experience
        </h2>
        <div className="space-y-6">
          {workExperience.map((job, index) => (
            <Card key={index} className="border-l-4" style={{ borderLeftColor: config.primaryColor }}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl">{job.role}</h3>
                    <p style={{ color: config.primaryColor }}>{job.company}</p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>{job.period}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="mb-4">{job.description}</p>
                <ul className="space-y-2">
                  {job.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <div 
                        className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                        style={{ backgroundColor: config.primaryColor }}
                      ></div>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Featured Projects */}
      <div className="p-8 bg-gray-50">
        <h2 className="text-2xl mb-6 flex items-center gap-2">
          <Code className="w-6 h-6" style={{ color: config.primaryColor }} />
          Featured Academic Projects
        </h2>
        <div className="grid gap-6">
          {projects.map((project, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl">{project.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>{project.period}</span>
                  </div>
                </div>
                <p className="text-gray-700">{project.description}</p>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <Badge key={i} variant="outline" className="bg-white">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  {project.highlights.map((highlight, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <div 
                        className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                        style={{ backgroundColor: config.primaryColor }}
                      ></div>
                      <span className="text-sm">{highlight}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Skills Section */}
      <div className="p-8">
        <h2 className="text-2xl mb-6 flex items-center gap-2">
          <Database className="w-6 h-6" style={{ color: config.primaryColor }} />
          Technical Skills
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {Object.entries(skills).map(([category, skillList]) => (
            <Card key={category}>
              <CardHeader>
                <h3 className="text-lg">{category}</h3>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skillList.map((skill, i) => (
                    <Badge key={i} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="p-8" style={{ backgroundColor: colors.lighter }}>
        <Card>
          <CardHeader>
            <h2 className="text-2xl">Education</h2>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl">National Institute of Applied Science and Technology - INSAT</h3>
                <p style={{ color: config.primaryColor }}>Software Engineering degree</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>Sep 2021 - Sep 2026</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Call to Action */}
      <div 
        className="p-8 text-white text-center"
        style={{ background: colors.gradient }}
      >
        <h2 className="text-2xl mb-4">Ready to Contribute to {config.companyName}'s Success</h2>
        <p className="mb-6 max-w-2xl mx-auto">
          I'm excited to bring my backend development expertise, API design skills, and passion for building robust systems to {config.companyName}'s innovative platform. Let's discuss how I can contribute to your team during my final-year internship.
        </p>
      </div>

      {/* Footer */}
      <div className="p-6 bg-gray-100 text-center text-sm text-gray-600">
        <p>This newsletter was created to showcase my qualifications for the {config.companyName} internship position.</p>
        <p className="mt-2">Looking forward to discussing how I can contribute to your innovative solutions.</p>
      </div>
    </div>
  );
}