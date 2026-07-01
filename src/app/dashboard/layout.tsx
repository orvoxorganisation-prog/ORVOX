import { DashboardShell } from "@/components/app/dashboard-shell";
import { getAccount } from "@/lib/repo";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const account = await getAccount();
  return (
    <DashboardShell
      user={{ name: account.name, role: `${account.school}`, accent: account.avatarAccent }}
      notifications={account.announcements.length}
    >
      {children}
    </DashboardShell>
  );
}
