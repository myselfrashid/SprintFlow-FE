import Image from 'next/image'
import Link from 'next/link'

const Sidebar = () => {
  return (
    <div className="h-full bg-sidebar w-60">
      <div className="flex items-center px-4 py-2">
        <Image src="/images/logo-icon.png" alt="SprintFlow" width={`${32}`} height={`${32}`} />
        <Link href="/" className="text-text-sidebar font-dm-sans text-lg font-semibold ml-2">SprintFlow</Link>
      </div>
      <div className="h-px bg-border opacity-5 w-full"></div>
      <div className="flex flex-col p-4">

      </div>
    </div>
  )
}

export default Sidebar
