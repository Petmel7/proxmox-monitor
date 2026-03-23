import axios from 'axios';
import { z } from 'zod';

const LxcContainerSchema = z.object({
  vmid: z.number(),
  name: z.string(),
  status: z.string(),
});

export type LxcContainer = z.infer<typeof LxcContainerSchema>;

const mockContainers = [
  { vmid: 100, name: 'web-server',        status: 'running' },
  { vmid: 101, name: 'database-primary',  status: 'running' },
  { vmid: 102, name: 'backup-node',       status: 'stopped' },
  { vmid: 103, name: 'test-env',          status: 'paused'  },
  { vmid: 104, name: 'redis-cache',       status: 'running' },
];

export async function getLxcContainers(node: string): Promise<LxcContainer[]> {
  if (process.env.NODE_ENV === 'development') {
    return z.array(LxcContainerSchema).parse(mockContainers);
  }

  const baseUrl = process.env.PROXMOX_URL;
  const token = process.env.PROXMOX_TOKEN;

  const response = await axios.get(`${baseUrl}/api2/json/nodes/${node}/lxc`, {
    headers: {
      Authorization: `PVEAPIToken=${token}`,
    },
  });

  return z.array(LxcContainerSchema).parse(response.data.data);
}
