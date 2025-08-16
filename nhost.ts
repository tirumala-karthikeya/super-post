import { NhostClient } from '@nhost/react'

const nhost = new NhostClient({
  subdomain: process.env.NEXT_PUBLIC_NHOST_SUBDOMAIN || 'cejbfyjqcwmynfwwkdby',
  region: process.env.NEXT_PUBLIC_NHOST_REGION || 'ap-south-1',
})

export default nhost
