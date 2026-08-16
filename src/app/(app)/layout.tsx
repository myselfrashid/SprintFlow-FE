import Header from '@/src/components/common/Header';
import Sidebar from '@/src/components/common/Sidebar';

const layout = ({ children }: LayoutProps<"/">
) => {
  return (
    <div className="h-screen flex">
      <Sidebar />
      <div className="flex flex-col h-full w-full">
        <Header />
        {children}
      </div>
    </div>
  )
}

export default layout
