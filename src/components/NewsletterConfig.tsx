import { useState } from "react";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Building, Palette, FileText, Upload, Globe } from "lucide-react";

interface CompanyConfig {
  companyName: string;
  companyDescription: string;
  primaryColor: string;
  companyLogo: string;
  language: 'en' | 'fr';
}

interface NewsletterConfigProps {
  onGenerate: (config: CompanyConfig) => void;
}

export default function NewsletterConfig({ onGenerate }: NewsletterConfigProps) {
  const [config, setConfig] = useState<CompanyConfig>({
    companyName: '',
    companyDescription: '',
    primaryColor: '#ea580c', // Default orange
    companyLogo: '',
    language: 'en'
  });

  const [logoPreview, setLogoPreview] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (config.companyName && config.companyDescription) {
      onGenerate(config);
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setLogoPreview(result);
        setConfig(prev => ({ ...prev, companyLogo: result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogoUrlChange = (url: string) => {
    setConfig(prev => ({ ...prev, companyLogo: url }));
    setLogoPreview(url);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl mb-4">📧 Newsletter Configuration</h1>
          <p className="text-gray-600">
            Configure your personalized newsletter for any company application
          </p>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <h2 className="text-2xl flex items-center gap-2">
              <Building className="w-6 h-6 text-blue-600" />
              Company Information
            </h2>
            <p className="text-gray-600">
              Fill in the details for the company you're applying to
            </p>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Company Name */}
              <div className="space-y-2">
                <Label htmlFor="companyName">Company Name *</Label>
                <Input
                  id="companyName"
                  type="text"
                  placeholder="e.g., Crewmeister, Microsoft, Google..."
                  value={config.companyName}
                  onChange={(e) => setConfig(prev => ({ ...prev, companyName: e.target.value }))}
                  required
                />
              </div>

              {/* Language Selection */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  Newsletter Language
                </Label>
                <Select value={config.language} onValueChange={(value: 'en' | 'fr') => setConfig(prev => ({ ...prev, language: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">🇺🇸 English</SelectItem>
                    <SelectItem value="fr">🇫🇷 Français</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-gray-500">
                  Choose the language for your newsletter content
                </p>
              </div>

              {/* Company Description */}
              <div className="space-y-2">
                <Label htmlFor="companyDescription">Company Description *</Label>
                <Textarea
                  id="companyDescription"
                  placeholder="Brief description of what the company does and why you're interested in working there..."
                  rows={4}
                  value={config.companyDescription}
                  onChange={(e) => setConfig(prev => ({ ...prev, companyDescription: e.target.value }))}
                  required
                />
                <p className="text-sm text-gray-500">
                  This will be used in the "Why [Company]?" section of your newsletter
                </p>
              </div>

              {/* Primary Color */}
              <div className="space-y-2">
                <Label htmlFor="primaryColor" className="flex items-center gap-2">
                  <Palette className="w-4 h-4" />
                  Brand Color
                </Label>
                <div className="flex gap-3 items-center">
                  <Input
                    id="primaryColor"
                    type="color"
                    value={config.primaryColor}
                    onChange={(e) => setConfig(prev => ({ ...prev, primaryColor: e.target.value }))}
                    className="w-16 h-10 p-1 rounded cursor-pointer"
                  />
                  <Input
                    type="text"
                    value={config.primaryColor}
                    onChange={(e) => setConfig(prev => ({ ...prev, primaryColor: e.target.value }))}
                    placeholder="#ea580c"
                    className="flex-1"
                  />
                  <div 
                    className="w-10 h-10 rounded border-2 border-gray-200"
                    style={{ backgroundColor: config.primaryColor }}
                  />
                </div>
                <p className="text-sm text-gray-500">
                  Pick the company's primary brand color for the newsletter theme
                </p>
              </div>

              {/* Company Logo */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Upload className="w-4 h-4" />
                  Company Logo (Optional)
                </Label>
                
                <div className="space-y-4">
                  {/* File Upload */}
                  <div>
                    <Label htmlFor="logoUpload" className="text-sm">Upload Logo File</Label>
                    <Input
                      id="logoUpload"
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="mt-1"
                    />
                  </div>
                  
                  {/* URL Input */}
                  <div>
                    <Label htmlFor="logoUrl" className="text-sm">Or enter logo URL</Label>
                    <Input
                      id="logoUrl"
                      type="url"
                      placeholder="https://company.com/logo.png"
                      value={config.companyLogo}
                      onChange={(e) => handleLogoUrlChange(e.target.value)}
                      className="mt-1"
                    />
                  </div>

                  {/* Logo Preview */}
                  {logoPreview && (
                    <div className="flex items-center gap-3">
                      <span className="text-sm">Preview:</span>
                      <img 
                        src={logoPreview} 
                        alt="Company logo preview" 
                        className="w-16 h-16 object-contain border border-gray-200 rounded p-1"
                      />
                    </div>
                  )}
                </div>
                <p className="text-sm text-gray-500">
                  Company logo will appear in the header alongside your profile photo
                </p>
              </div>

              {/* Preview Color Scheme */}
              <div className="space-y-2">
                <Label>Color Preview</Label>
                <div className="grid grid-cols-3 gap-3 p-4 rounded-lg border border-gray-200">
                  <div 
                    className="h-12 rounded flex items-center justify-center text-white text-sm"
                    style={{ backgroundColor: config.primaryColor }}
                  >
                    Primary
                  </div>
                  <div 
                    className="h-12 rounded flex items-center justify-center text-gray-700 text-sm border"
                    style={{ backgroundColor: config.primaryColor + '20' }}
                  >
                    Background
                  </div>
                  <div 
                    className="h-12 rounded flex items-center justify-center text-sm border"
                    style={{ 
                      backgroundColor: config.primaryColor + '10',
                      borderColor: config.primaryColor + '40'
                    }}
                  >
                    Accent
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <Button 
                type="submit" 
                className="w-full"
                style={{ 
                  backgroundColor: config.primaryColor,
                  borderColor: config.primaryColor 
                }}
                disabled={!config.companyName || !config.companyDescription}
              >
                <FileText className="w-4 h-4 mr-2" />
                Generate Newsletter
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Instructions */}
        <Card className="mt-6 border-blue-200 bg-blue-50">
          <CardContent className="pt-6">
            <h3 className="mb-3 flex items-center gap-2">
              💡 Tips for Best Results
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>Research the company's brand colors from their website or logo</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>Write a specific description that shows you understand their business</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>Use their official logo for a more professional appearance</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>You can generate multiple newsletters for different companies</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}