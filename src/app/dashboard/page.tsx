import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { FileText, FilePlus, LogOut } from 'lucide-react';
import { signOut } from '@/auth';

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user?.email) {
    redirect('/auth/signin');
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      resumes: {
        orderBy: { updatedAt: 'desc' },
        take: 10,
      },
      coverLetters: {
        orderBy: { updatedAt: 'desc' },
        take: 10,
      },
    },
  });

  if (!user) {
    redirect('/auth/signin');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-blue-600">AI Resume Builder</h1>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">{user.email}</span>
              <form
                action={async () => {
                  'use server';
                  await signOut({ redirectTo: '/' });
                }}
              >
                <Button type="submit" variant="ghost" size="sm">
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </Button>
              </form>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Welcome back!</h2>
          <p className="text-gray-600">Create and manage your resumes and cover letters</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Link href="/resume/create">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <FilePlus className="h-12 w-12 text-blue-600 mb-4" />
                <CardTitle>Create New Resume</CardTitle>
                <CardDescription>
                  Build a professional resume with AI assistance
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/cover-letter/create">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <FilePlus className="h-12 w-12 text-green-600 mb-4" />
                <CardTitle>Create Cover Letter</CardTitle>
                <CardDescription>
                  Generate a tailored cover letter for your job application
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>

        <div className="mb-8">
          <h3 className="text-2xl font-bold mb-4">My Resumes</h3>
          {user.resumes.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-gray-500">
                No resumes yet. Create your first resume to get started!
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {user.resumes.map((resume) => (
                <Card key={resume.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">
                          {(resume.personalInfo as any)?.fullName || 'Untitled Resume'}
                        </CardTitle>
                        <CardDescription>
                          {resume.profession} • {resume.level} • {resume.template}
                          {resume.isPaid && (
                            <span className="ml-2 text-green-600 font-semibold">✓ Paid</span>
                          )}
                        </CardDescription>
                      </div>
                      <Link href={`/resume/${resume.id}`}>
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                      </Link>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-4">My Cover Letters</h3>
          {user.coverLetters.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-gray-500">
                No cover letters yet. Create your first cover letter!
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {user.coverLetters.map((letter) => (
                <Card key={letter.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">
                          {letter.jobTitle} at {letter.company}
                        </CardTitle>
                        <CardDescription>
                          {letter.profession} • {letter.level}
                          {letter.isPaid && (
                            <span className="ml-2 text-green-600 font-semibold">✓ Paid</span>
                          )}
                        </CardDescription>
                      </div>
                      <Link href={`/cover-letter/${letter.id}`}>
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                      </Link>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
