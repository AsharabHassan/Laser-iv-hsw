import { describe, it, expect, vi, beforeEach } from 'vitest';

const fetchMock = vi.fn();
vi.stubGlobal('fetch', fetchMock);

beforeEach(() => {
  fetchMock.mockReset();
  process.env.GHL_WEBHOOK_URL = 'https://ghl.example/hook';
});

describe('submitLead', () => {
  it('posts the lead to GHL and returns ok', async () => {
    fetchMock.mockResolvedValueOnce({ ok: true, status: 200, text: async () => 'OK' });
    const { submitLead } = await import('@/app/actions/submit-lead');

    const result = await submitLead({
      name: 'Jane Smith',
      phone: '07700900123',
      email: 'jane@example.co.uk',
      website: '',
      submittedAt: Date.now() - 3000,
      source: { utm_source: 'google', utm_campaign: 'iv-drips', page: '/' },
    });

    expect(result.ok).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('https://ghl.example/hook');
    const body = JSON.parse((init as RequestInit).body as string);
    expect(body.phone).toBe('+447700900123');
    expect(body.name).toBe('Jane Smith');
    expect(body.utm_source).toBe('google');
  });

  it('returns an error result when validation fails', async () => {
    const { submitLead } = await import('@/app/actions/submit-lead');
    const result = await submitLead({
      name: 'J', phone: 'x', email: 'bad', website: '', submittedAt: Date.now() - 3000, source: { page: '/' },
    });
    expect(result.ok).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('returns ok=false when GHL responds non-2xx', async () => {
    fetchMock.mockResolvedValueOnce({ ok: false, status: 500, text: async () => 'oops' });
    const { submitLead } = await import('@/app/actions/submit-lead');
    const result = await submitLead({
      name: 'Jane Smith', phone: '07700900123', email: 'jane@example.co.uk', website: '',
      submittedAt: Date.now() - 3000, source: { page: '/' },
    });
    expect(result.ok).toBe(false);
  });
});
