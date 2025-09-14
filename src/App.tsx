import { useState } from "react";
import Newsletter from "./components/Newsletter";
import NewsletterConfig from "./components/NewsletterConfig";
import DynamicNewsletter from "./components/DynamicNewsletter";
import ExportInstructions from "./components/ExportInstructions";
import CoverLetter from "./components/CoverLetter";
import { Button } from "./components/ui/button";
import { HelpCircle, FileText, Settings, ArrowLeft } from "lucide-react";

interface CompanyConfig {
  companyName: string;
  companyDescription: string;
  primaryColor: string;
  companyLogo: string;
  language: 'en' | 'fr';
}

export default function App() {
  const [currentView, setCurrentView] = useState<'config' | 'newsletter' | 'dynamic-newsletter' | 'instructions' | 'cover-letter'>('config');
  const [companyConfig, setCompanyConfig] = useState<CompanyConfig | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'fr'>('en');

  const handleConfigGenerate = (config: CompanyConfig) => {
    setCompanyConfig(config);
    setSelectedLanguage(config.language);
    setCurrentView('dynamic-newsletter');
  };

  const handleBackToConfig = () => {
    setCurrentView('config');
    setCompanyConfig(null);
  };

  if (currentView === 'config') {
    return <NewsletterConfig onGenerate={handleConfigGenerate} />;
  }

  if (currentView === 'instructions') {
    return <ExportInstructions />;
  }

  if (currentView === 'cover-letter') {
    return <CoverLetter />;
  }

  if (currentView === 'newsletter') {
    return (
      <div className="min-h-screen bg-gray-100 relative">
        {/* Navigation Buttons */}
        <div className="fixed top-4 left-4 z-50 flex gap-2 print:hidden">
          <Button
            onClick={handleBackToConfig}
            variant="outline"
            className="bg-white shadow-lg"
            size="sm"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Config
          </Button>
          <Button
            onClick={() => setCurrentView('instructions')}
            variant="outline"
            className="bg-white shadow-lg"
            size="sm"
          >
            <HelpCircle className="w-4 h-4 mr-2" />
            How to Download?
          </Button>
          <Button
            onClick={() => setCurrentView('cover-letter')}
            className="bg-orange-600 hover:bg-orange-700 text-white shadow-lg"
            size="sm"
          >
            <FileText className="w-4 h-4 mr-2" />
            Cover Letter
          </Button>
        </div>
        
        <Newsletter language={selectedLanguage} />
      </div>
    );
  }

  if (currentView === 'dynamic-newsletter' && companyConfig) {
    return (
      <div className="min-h-screen bg-gray-100 relative">
        {/* Navigation Buttons */}
        <div className="fixed top-4 left-4 z-50 flex gap-2 print:hidden">
          <Button
            onClick={handleBackToConfig}
            variant="outline"
            className="bg-white shadow-lg"
            size="sm"
          >
            <Settings className="w-4 h-4 mr-2" />
            New Company
          </Button>
          <Button
            onClick={() => setCurrentView('newsletter')}
            variant="outline"
            className="bg-white shadow-lg"
            size="sm"
          >
            <FileText className="w-4 h-4 mr-2" />
            Original Newsletter
          </Button>
          <Button
            onClick={() => setCurrentView('instructions')}
            variant="outline"
            className="bg-white shadow-lg"
            size="sm"
          >
            <HelpCircle className="w-4 h-4 mr-2" />
            How to Download?
          </Button>
        </div>
        
        <DynamicNewsletter config={companyConfig} language={selectedLanguage} />
      </div>
    );
  }

  return null;
}