import { getLxcContainers } from '../../services/proxmoxService';
import { ContainerCard } from '../../components/ContainerCard';
import { RefreshButton } from '../../components/RefreshButton';

export default async function ContainersPage() {
  const containers = await getLxcContainers('pve');
  const lastUpdated = new Date().toLocaleTimeString();

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">LXC Containers</h1>
        <RefreshButton />
      </div>

      {containers.length === 0 ? (
        <p className="text-gray-500">No containers found.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {containers.map((container) => (
            <ContainerCard key={container.vmid} {...container} />
          ))}
        </div>
      )}

      <p className="mt-8 text-xs text-gray-400">Last updated: {lastUpdated}</p>
    </main>
  );
}
