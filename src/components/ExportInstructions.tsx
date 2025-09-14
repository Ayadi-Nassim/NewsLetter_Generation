import { Card, CardContent, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Download, Printer, Share2, Mail, FileText, Camera, Globe, ArrowLeft } from "lucide-react";

export default function ExportInstructions() {
  return (
    <div className="max-w-4xl mx-auto p-8 bg-gray-50 min-h-screen">
      <div className="text-center mb-8">
        <h1 className="text-3xl mb-4">📧 How to Download & Share Your Newsletter</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Your professional newsletter is ready! Choose from multiple export options below to share with potential employers.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* PDF Export */}
        <Card className="border-2 border-orange-200">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Printer className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h3 className="text-lg">Export as PDF</h3>
                <Badge variant="secondary" className="bg-orange-100 text-orange-800">Recommended</Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Perfect for email attachments and job applications. High-quality, professional format.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span>Click "Print/PDF" button in the top-right corner</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span>Select "Save as PDF" in the print dialog</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span>Choose location and save</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Share URL */}
        <Card className="border-2 border-blue-200">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Share2 className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg">Share Live URL</h3>
                <Badge variant="secondary" className="bg-blue-100 text-blue-800">Interactive</Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Share the live, interactive version that recruiters can view in any browser.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Click "Share URL" to copy the link</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Paste in emails or LinkedIn messages</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Works on all devices</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* HTML Download */}
        <Card className="border-2 border-green-200">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Download className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg">Download HTML</h3>
                <Badge variant="secondary" className="bg-green-100 text-green-800">Technical</Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Get the standalone HTML file that you can host anywhere or send as an attachment.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Click "Download HTML" button</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>File saves as "nassim-ayadi-newsletter.html"</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Can be opened in any web browser</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Screenshots */}
        <Card className="border-2 border-purple-200">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Camera className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h3 className="text-lg">Take Screenshots</h3>
                <Badge variant="secondary" className="bg-purple-100 text-purple-800">Visual</Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Capture sections for social media posts, portfolio presentations, or quick previews.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>Use built-in screenshot tools (Cmd+Shift+4 on Mac)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>Perfect for LinkedIn posts</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>Combine multiple sections</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Usage Tips */}
      <Card className="mb-8">
        <CardHeader>
          <h3 className="text-xl">💡 Usage Tips for Job Applications</h3>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="mb-3 flex items-center gap-2">
                <Mail className="w-4 h-4 text-orange-600" />
                Email Applications
              </h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Attach PDF version to your application email</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Include live URL in email signature</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Mention it in your cover letter</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 flex items-center gap-2">
                <Globe className="w-4 h-4 text-blue-600" />
                Online Presence
              </h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Share URL on LinkedIn profile</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Post screenshots with project highlights</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Include in portfolio website</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* CTA */}
      <div className="text-center">
        <Button 
          onClick={() => window.location.reload()}
          className="bg-orange-600 hover:bg-orange-700 text-white"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Newsletter
        </Button>
      </div>
    </div>
  );
}