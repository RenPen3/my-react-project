import { createRoot } from 'react-dom/client';
import './index.css';
import Header from './components/Header';

const root = createRoot(document.getElementById('root'))

export default function MyPage() {
  return (
    <>
      <Header />
    </>
  )
}

root.render(
  <MyPage />
)


