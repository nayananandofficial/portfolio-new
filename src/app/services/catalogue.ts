export const services = [
  {
    id: 'landing', name: 'Landing page development',
    audience: 'Campaign owners and independent professionals',
    summary: 'Give one offer a dedicated page with a clear next step.',
    items: ['Responsive design', 'Contact form', 'Basic SEO', 'Deployment'],
    india: '₹5,000', international: 'US$150',
  },
  {
    id: 'business', name: 'Business website development',
    audience: 'Small businesses',
    summary: 'Introduce your business and turn visits into enquiries.',
    items: ['Multiple responsive pages', 'Business enquiry form', 'SEO', 'Deployment'],
    india: '₹12,000', international: 'US$350',
  },
  {
    id: 'app', name: 'Web application development',
    audience: 'Teams with custom workflows',
    summary: 'Bring a workflow online with tools built around your team.',
    items: ['Custom functionality', 'Authentication', 'Database', 'API integrations'],
    india: 'Custom quote', international: 'Custom quote',
  },
  {
    id: 'updates', name: 'Website improvements & maintenance',
    audience: 'Existing website owners',
    summary: 'Fix problems or add features to the site you already have.',
    items: ['Bug fixes', 'Responsive fixes', 'Performance improvements', 'Feature updates'],
    india: '₹1,500', international: 'US$50',
  },
];

export const startingPrice = `${services[0].india} / ${services[0].international}`;
export const terms = "*Every project is quoted individually based on its requirements, complexity and timeline. You'll receive a clear scope and fixed quotation before development begins.";

export const timelines = ['Within a month', '1–3 months', 'Later than 3 months', 'Flexible', 'Not sure yet'];
export const currencies = ['Not sure yet', 'INR', 'USD'];
export const limits = {
  name: 100, email: 254, website: 500, service: 25, description: 2500,
  currency: 20, amount: 12, timeline: 40, companyFax: 100, intent: 10,
};
export type Field = keyof typeof limits;
export type Errors = Partial<Record<Field, string>>;

export function validate(input: Record<string, unknown>) {
  const errors: Errors = {};
  const data = {} as Record<Field, string>;
  for (const key of Object.keys(limits) as Field[]) {
    const value = input[key] ?? '';
    data[key] = typeof value === 'string' ? value.trim() : '';
    if (typeof value !== 'string' || value.length > limits[key]) errors[key] = 'Check this field’s length.';
  }
  if (!data.name || /[\r\n]/.test(data.name)) errors.name = 'Enter your name.';
  const [local, domain, extra] = data.email.split('@');
  if (extra !== undefined || !local || local.length > 64 || !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/i.test(local)
    || local.startsWith('.') || local.endsWith('.') || local.includes('..')
    || !domain?.includes('.') || !domain.split('.').every(part => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(part))) {
    errors.email = 'Enter a valid email address.';
  }
  if (data.website) {
    try {
      const url = new URL(data.website);
      if (!/^https?:\/\/\S+$/i.test(data.website) || url.username || url.password) throw Error();
    } catch { errors.website = 'Enter a website starting with https:// or http://.'; }
  }
  if (!services.some(item => item.id === data.service)) errors.service = 'Select a service.';
  if (!data.description) errors.description = 'Tell me a little about your project.';
  if (!timelines.includes(data.timeline)) errors.timeline = 'Select a timeline.';
  if (!currencies.includes(data.currency)) errors.currency = 'Choose a currency or Not sure yet.';
  if (data.currency !== currencies[0] && !/^[1-9]\d{0,11}$/.test(data.amount)) errors.amount = 'Enter a positive whole amount.';
  if (!['quote', 'call'].includes(data.intent)) errors.intent = 'Invalid request.';
  if (data.companyFax) errors.companyFax = 'Leave this field blank.';
  return { errors, data };
}

export function message(data: Record<Field, string>) {
  return [
    'Service: ' + services.find(item => item.id === data.service)?.name,
    'Name: ' + data.name, 'Email: ' + data.email,
    'Website: ' + (data.website || 'None supplied'),
    'Budget: ' + (data.currency === currencies[0] ? data.currency : data.currency + ' ' + data.amount),
    'Timeline: ' + data.timeline, '', data.description,
  ].join('\n');
}
