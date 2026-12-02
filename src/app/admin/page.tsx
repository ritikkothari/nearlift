import { Card } from "@/components/ui/card";
import { LoginForm } from "@/features/admin/components/login-form";

export default function AdminLoginPage() {
  return (
    <Card className="mx-auto max-w-sm p-7">
      <h1 className="text-2xl font-medium">Owner sign in</h1>
      <p className="mb-6 mt-1 text-sm text-muted">Enter your admin key to see website and ads requests.</p>
      <LoginForm />
    </Card>
  );
}
