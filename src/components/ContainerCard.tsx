import { LxcContainer } from '../services/proxmoxService';

export function ContainerCard({ vmid, name, status }: LxcContainer) {
  const isRunning = status === 'running';

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-gray-400">VMID {vmid}</span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
            isRunning
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-600'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isRunning ? 'bg-green-500' : 'bg-red-500'
            }`}
          />
          {status}
        </span>
      </div>
      <p className="mt-3 truncate text-base font-semibold text-gray-900">{name}</p>
    </div>
  );
}
