'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Profession, Level, Template } from '@/types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const professions: { value: Profession; label: string; icon: string }[] = [
  { value: 'Software / IT', label: 'Software / IT', icon: '💻' },
  { value: 'HR / Recruiting', label: 'HR / Recruiting', icon: '👥' },
  { value: 'Sales / Marketing', label: 'Sales / Marketing', icon: '📊' },
  { value: 'Finance / Accounting', label: 'Finance / Accounting', icon: '💰' },
  { value: 'Operations / Business', label: 'Operations / Business', icon: '⚙️' },
  { value: 'Student / Fresher', label: 'Student / Fresher', icon: '🎓' },
];

const levels: { value: Level; label: string; description: string }[] = [
  { value: 'Fresher', label: 'Fresher', description: 'Entry-level or recent graduate' },
  { value: 'Experienced', label: 'Experienced', description: 'Professional with work experience' },
];

const templates: { value: Template; label: string; description: string }[] = [
  { value: 'ats-simple', label: 'ATS Simple', description: 'Clean and ATS-friendly' },
  { value: 'modern', label: 'Modern', description: 'Contemporary design with subtle colors' },
  { value: 'elegant', label: 'Elegant', description: 'Professional and sophisticated' },
];

export default function CreateResumePage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [profession, setProfession] = useState<Profession | null>(null);
  const [level, setLevel] = useState<Level | null>(null);
  const [template, setTemplate] = useState<Template>('ats-simple');

  const handleNext = () => {
    if (step === 1 && profession) {
      setStep(2);
    } else if (step === 2 && level) {
      setStep(3);
    } else if (step === 3 && template) {
      router.push(
        `/resume/build?profession=${encodeURIComponent(profession!)}&level=${encodeURIComponent(level!)}&template=${template}`
      );
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-blue-600">Create Resume</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`h-2 w-20 rounded ${
                    s <= step ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">Step {step} of 3</span>
          </div>
        </div>

        {step === 1 && (
          <div>
            <h2 className="text-3xl font-bold mb-2">Select Your Profession</h2>
            <p className="text-gray-600 mb-8">
              Choose the profession that best matches your role
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              {professions.map((prof) => (
                <Card
                  key={prof.value}
                  className={`cursor-pointer transition-all ${
                    profession === prof.value
                      ? 'ring-2 ring-blue-600 bg-blue-50'
                      : 'hover:shadow-md'
                  }`}
                  onClick={() => setProfession(prof.value)}
                >
                  <CardHeader>
                    <div className="text-4xl mb-2">{prof.icon}</div>
                    <CardTitle>{prof.label}</CardTitle>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-3xl font-bold mb-2">Select Your Experience Level</h2>
            <p className="text-gray-600 mb-8">
              This helps us tailor the resume to your experience
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              {levels.map((lvl) => (
                <Card
                  key={lvl.value}
                  className={`cursor-pointer transition-all ${
                    level === lvl.value
                      ? 'ring-2 ring-blue-600 bg-blue-50'
                      : 'hover:shadow-md'
                  }`}
                  onClick={() => setLevel(lvl.value)}
                >
                  <CardHeader>
                    <CardTitle>{lvl.label}</CardTitle>
                    <CardDescription>{lvl.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-3xl font-bold mb-2">Choose a Template</h2>
            <p className="text-gray-600 mb-8">
              Select a template that matches your style
            </p>

            <div className="grid md:grid-cols-3 gap-4">
              {templates.map((tmpl) => (
                <Card
                  key={tmpl.value}
                  className={`cursor-pointer transition-all ${
                    template === tmpl.value
                      ? 'ring-2 ring-blue-600 bg-blue-50'
                      : 'hover:shadow-md'
                  }`}
                  onClick={() => setTemplate(tmpl.value)}
                >
                  <CardHeader>
                    <div className="h-40 bg-gray-100 rounded mb-4 flex items-center justify-center text-gray-400">
                      Preview
                    </div>
                    <CardTitle className="text-lg">{tmpl.label}</CardTitle>
                    <CardDescription>{tmpl.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={step === 1}
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <Button
            onClick={handleNext}
            disabled={
              (step === 1 && !profession) ||
              (step === 2 && !level) ||
              (step === 3 && !template)
            }
          >
            {step === 3 ? 'Start Building' : 'Next'}
            {step < 3 && <ChevronRight className="h-4 w-4 ml-2" />}
          </Button>
        </div>
      </main>
    </div>
  );
}
