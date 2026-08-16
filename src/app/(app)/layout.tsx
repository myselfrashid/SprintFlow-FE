import Header from '@/src/components/common/Header';
import Sidebar from '@/src/components/common/Sidebar';

const layout = ({ children }: LayoutProps<"/">
) => {
  return (
    <div>
      <Header />
      <div>
        <Sidebar />
        {children}
      </div>
    </div>
  )
}

export default layout
