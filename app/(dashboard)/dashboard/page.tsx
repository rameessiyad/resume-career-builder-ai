import Link from "next/link";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function DashboardHome() {
  const session = await auth();

  const resumes = session?.user?.id
    ? await db.resume.findMany({
        where: { userId: session.user.id },
        orderBy: { updatedAt: "desc" },
        select: { id: true, title: true, updatedAt: true },
      })
    : [];

  return (
    <div className="p-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Your resumes</h1>
        <Button>
          <Link href="/dashboard/resumes/new">+ New resume</Link>
        </Button>
      </div>

      {resumes.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>Create your first resume</CardTitle>
          </CardHeader>
          <CardContent>
            <Button>
              <Link href="/dashboard/resumes/new">Start from a template</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resumes.map((r) => (
            <Link key={r.id} href={`/dashboard/resumes/${r.id}/edit`}>
              <Card className="transition-colors hover:border-primary">
                <CardHeader>
                  <CardTitle className="text-base">{r.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">
                    Updated {r.updatedAt.toLocaleDateString()}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
