import axios from 'axios';
import { getLxcContainers, LxcContainer } from '../services/proxmoxService';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

const mockApiResponse = [
  { vmid: 100, name: 'container-1', status: 'running' },
  { vmid: 101, name: 'container-2', status: 'stopped' },
];

describe('ProxmoxService', () => {
  beforeEach(() => {
    process.env.PROXMOX_URL = 'https://proxmox.example.com:8006';
    process.env.PROXMOX_TOKEN = 'user@pam!token=secret';
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('fetches and validates LXC containers from Proxmox API', async () => {
    mockedAxios.get.mockResolvedValueOnce({ data: { data: mockApiResponse } });

    const containers: LxcContainer[] = await getLxcContainers('pve');

    expect(mockedAxios.get).toHaveBeenCalledWith(
      'https://proxmox.example.com:8006/api2/json/nodes/pve/lxc',
      expect.objectContaining({
        headers: expect.objectContaining({
          Authorization: 'PVEAPIToken=user@pam!token=secret',
        }),
      })
    );

    expect(containers).toHaveLength(2);
    expect(containers[0]).toEqual({ vmid: 100, name: 'container-1', status: 'running' });
    expect(containers[1]).toEqual({ vmid: 101, name: 'container-2', status: 'stopped' });
  });

  it('throws a Zod validation error when API returns invalid data', async () => {
    mockedAxios.get.mockResolvedValueOnce({
      data: { data: [{ vmid: 'not-a-number', name: 123, status: 'running' }] },
    });

    await expect(getLxcContainers('pve')).rejects.toThrow();
  });
});
