import { getCachedGlobal } from '@/utilities/getGlobals'
import { AnnouncementBar } from '@/components/AnnouncementBar'
import { HeaderClient } from './index.client'

export async function Header() {
  const header = await getCachedGlobal('header', 1)()

  return (
    <>
      <AnnouncementBar />
      <HeaderClient header={header} />
    </>
  )
}
