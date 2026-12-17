const text = (key, label, options = {}) => ({
  key,
  label,
  type: 'text',
  ...options,
})
const list = (key, label, options) => ({ key, label, type: 'select', options })
const body = (key, label) => ({ key, label, type: 'textarea' })
const publication = list('status', 'Status', ['Published', 'Draft', 'Archived'])
const visibility = list('status', 'Status', ['Active', 'Inactive'])
const linkFields = [
  text('name', 'Label', { required: true }),
  text('url', 'URL', { required: true }),
  text('parent', 'Group for additional links (optional)'),
  text('order', 'Display order', { type: 'number' }),
  visibility,
]

export const adminModules = {
  'header-menu': {
    title: 'Header Menu',
    name: 'menu item',
    fields: linkFields,
  },
  'footer-menu': {
    title: 'Footer Menu',
    name: 'menu item',
    fields: linkFields,
  },
  pages: {
    title: 'Page List',
    name: 'page',
    createRoute: '/admin/create-page',
    fields: [
      text('name', 'Page title', { required: true }),
      text('slug', 'Page URL', { required: true }),
      body('description', 'Content (HTML; existing layout is preserved)'),
      text('metaTitle', 'Meta title'),
      body('metaDescription', 'Meta description'),
      publication,
    ],
  },
  casestudies: {
    title: 'Case Studies List',
    name: 'case study',
    createRoute: '/admin/create-casestudy',
    fields: [
      text('name', 'Title', { required: true }),
      text('slug', 'URL', { required: true }),
      text('company', 'Company'),
      text('image', 'Image URL'),
      body('description', 'Case study'),
      publication,
    ],
  },
  inquiries: {
    title: 'Inquiry',
    name: 'inquiry',
    fields: [
      text('name', 'Name', { required: true }),
      text('email', 'Email address', { type: 'email' }),
      text('phone', 'Phone number', { type: 'tel' }),
      text('subject', 'Subject'),
      body('message', 'Message'),
      list('status', 'Status', ['New', 'In progress', 'Resolved']),
      body('notes', 'Internal notes'),
    ],
  },
  'admin-list': {
    title: 'Admin List',
    name: 'administrator',
    endpoint: '/api/staff',
    createRoute: '/admin/add-admin',
    fields: [
      text('name', 'Name', { required: true }),
      text('email', 'Email address', { required: true, type: 'email' }),
      text('password', 'Password', { type: 'password', createRequired: true }),
      text('role', 'Role (super-admin, staff, or an active custom role)', { required: true }),
      list('status', 'Status', ['active', 'pending', 'inactive']),
    ],
  },
  'role-permissions': {
    title: 'Role Permissions',
    name: 'role permission',
    collection: 'roles',
    fields: [
      text('name', 'Role name', { required: true }),
      body('description', 'Access description'),
      text('modules', 'Allowed modules (comma separated: pages, blogs, faqs, inquiries, media, products, services, settings, notifications, categories, tags, header-menu, footer-menu, casestudies, faq-seo, analytics, seo)'),
      list('scope', 'Access level', [
        'Read only',
        'Read and write',
        'Administrator',
      ]),
      visibility,
    ],
  },
  'activity-logs': {
    title: 'Activity Logs',
    endpoint: '/api/activity',
    readOnly: true,
    fields: [
      text('name', 'Administrator'),
      text('type', 'Action'),
      text('detail', 'Details'),
      text('at', 'Date and time'),
    ],
  },
}

adminModules.layouts = { title: 'Shared Layouts', name: 'layout', existingOnly: true, fields: [text('name', 'Layout name'), body('description', 'Layout HTML')] }
adminModules.email = { title: 'Email Delivery', name: 'email', endpoint: '/api/email', readOnly: true, fields: [text('recipient', 'Recipient'), text('subject', 'Subject'), text('state', 'Status'), text('attempts', 'Attempts'), text('last_error', 'Last error'), text('created_at', 'Created')] }

for (const key of ['products', 'services']) adminModules[key] = {
  title: key === 'products' ? 'Products' : 'Services', name: key.slice(0, -1),
  fields: [text('name', 'Name', { required: true }), text('slug', 'Public URL', { required: true }), text('image', 'Image URL'), body('description', 'Content (HTML)'), text('serviceId', 'Related service ID (products only, optional)'), text('metaTitle', 'Meta title'), body('metaDescription', 'Meta description'), text('canonical', 'Canonical URL'), publication],
}
adminModules.settings = { title: 'Website Settings', name: 'setting', fields: [list('name', 'Setting', ['siteName', 'phone', 'email', 'whatsapp', 'address', 'siteUrl', 'metaDescription']), body('value', 'Value')] }
adminModules.notifications = { title: 'Website Notifications', name: 'notification', fields: [text('name', 'Title', { required: true }), body('message', 'Message'), text('url', 'Link URL'), publication] }
adminModules.media = { title: 'Media Library', name: 'media', endpoint: '/api/media', fields: [text('name', 'Name'), text('alt', 'Alternative text'), text('url', 'Public URL', { readOnly: true })] }
adminModules.seo = { title: 'SEO', name: 'SEO entry', endpoint: '/api/seo', existingOnly: true, fields: [text('name', 'Page', { readOnly: true }), text('slug', 'URL', { readOnly: true }), text('metaTitle', 'Meta title'), body('metaDescription', 'Meta description'), text('canonical', 'Canonical URL')] }
adminModules['retailer-enrollments'] = { title: 'Saved customer drafts', name: 'customer draft', collection: 'enrollments', existingOnly: true, fields: [text('name', 'Customer name', { required: true }), text('mobile', 'Mobile', { required: true }), text('email', 'Email', { type: 'email' }), body('address', 'Address'), text('price', 'Device price', { type: 'number' }), text('down', 'Down payment', { type: 'number' }), text('months', 'EMI months', { type: 'number' }), text('date', 'First EMI date', { type: 'date' })] }
adminModules['retailer-imei'] = { title: 'Saved IMEI drafts', name: 'IMEI draft', collection: 'imei-drafts', existingOnly: true, fields: [text('type', 'Key type', { readOnly: true }), text('firstImei', 'IMEI 1', { required: true, pattern: '[0-9]{15}' }), text('secondImei', 'IMEI 2', { required: true, pattern: '[0-9]{15}' })] }
adminModules['retailer-credit-requests'] = { title: 'Credit check requests', name: 'credit check request', collection: 'credit-requests', existingOnly: true, fields: [text('name', 'Customer name', { required: true }), text('mobile', 'Mobile', { required: true }), text('panSuffix', 'PAN last four characters', { readOnly: true }), text('status', 'Status', { readOnly: true })] }
adminModules['retailer-orders'] = { title: 'Credit purchase requests', name: 'purchase request', collection: 'orders', existingOnly: true, fields: [list('package', 'Package', ['Starter', 'Growth', 'Professional', 'Business']), text('amount', 'Amount', { type: 'number', readOnly: true }), text('status', 'Status', { readOnly: true })] }
for (const key of ['categories', 'tags']) adminModules[key] = { title: key === 'categories' ? 'Categories' : 'Tags', name: key.slice(0, -1), fields: [text('name', 'Name', { required: true }), text('slug', 'Slug', { required: true }), body('description', 'Description')] }

export const adminEditors = {
  'create-page': ['pages', 'Create Page'],
  'create-casestudy': ['casestudies', 'Create Case Study'],
  'add-admin': ['admin-list', 'Add New Admin'],
}
