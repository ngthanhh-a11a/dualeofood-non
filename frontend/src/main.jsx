import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux' // Import Provider
import { store } from './redux/store' // Import Store
import { SocketProvider } from './contexts/SocketContext' // Import SocketProvider
import { GoogleOAuthProvider } from '@react-oauth/google' // Import Google OAuth
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

// Client ID Google OAuth (công khai, không phải bí mật). Biến môi trường được làm sạch
// (bỏ dấu cách / dấu nháy thừa); nếu sai định dạng thì dùng ID mặc định đã kiểm tra.
const DEFAULT_GOOGLE_CLIENT_ID = '324631093343-ludn23fp9ubehia1tnq5gabqtpv0dppa.apps.googleusercontent.com'
const envGoogleClientId = (import.meta.env.VITE_GOOGLE_CLIENT_ID || '').trim().replace(/^['"]|['"]$/g, '').trim()
const GOOGLE_CLIENT_ID = /^[0-9]+-[a-z0-9]+\.apps\.googleusercontent\.com$/.test(envGoogleClientId)
  ? envGoogleClientId
  : DEFAULT_GOOGLE_CLIENT_ID

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // Không tự động gọi lại API khi user chuyển tab
      retry: 1, // Thử lại 1 lần nếu lỗi
    },
  },
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
          <SocketProvider>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </SocketProvider>
        </GoogleOAuthProvider>
        <ReactQueryDevtools initialIsOpen={false} position="bottom-right" />
      </QueryClientProvider>
    </Provider>
  </React.StrictMode>,
)

// Đăng ký PWA Service Worker an toàn
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('PWA ServiceWorker đã sẵn sàng:', registration.scope);
      })
      .catch((error) => {
        console.warn('Lỗi đăng ký PWA ServiceWorker:', error);
      });
  });
}