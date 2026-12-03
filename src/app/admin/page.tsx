import { isAdminAuthenticated } from "@/lib/cms-auth";
import { getCmsData, getStorageMode } from "@/lib/cms-store";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return <AdminLogin />;
  }

  const data = await getCmsData();
  const storageMode = getStorageMode();

  return <AdminDashboard initialData={data} storageMode={storageMode} />;
}
